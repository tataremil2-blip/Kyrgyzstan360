import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';

const cache = new Map();
function load(file) {
  file = resolve(file);
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { exports, URL, process, require: (id) => load(resolve(id.startsWith('@/') ? '.' : dirname(file), id.replace(/^@\//, '') + '.ts')) });
  return exports;
}
const seo = load('lib/seo.ts');
const robots = load('app/robots.ts').default;
const sitemap = load('app/sitemap.ts').default;
const entries = seo.publicSeoEntries();

test('sitemap covers each published EN/RU page exactly once; excludes noncanonical and private URLs', () => {
  const urls = sitemap();
  assert.equal(urls.length, Object.keys(entries).length * 2);
  assert.equal(new Set(urls.map(x => x.url)).size, urls.length);
  assert.ok(urls.every(x => /^https:\/\/www\.kyrgyzstan360\.com\/(en|ru)(\/|$)/.test(x.url)));
  assert.ok(urls.every(x => !/\/admin|\/account|\/api|\/route-pdf|\/plan-my-trip|\?|\/detail$/.test(x.url)));
  for (const { url, alternates } of urls) {
    const { languages } = alternates;
    assert.ok([languages.en, languages.ru].includes(url));
    assert.equal(languages['x-default'], languages.en);
    assert.ok(urls.find(x => x.url === languages.en));
    assert.ok(urls.find(x => x.url === languages.ru));
  }
});

test('the bilingual tour catalogue has its own canonical URLs and remains separate from stories and ideas', () => {
  const urls = sitemap();
  for (const lang of ['en', 'ru']) {
    const meta = seo.metadataFor(lang, '/tours');
    const url = seo.siteOrigin + '/' + lang + '/tours';
    assert.equal(meta.alternates.canonical, url);
    assert.match(meta.title, lang === 'ru' ? /Летние и зимние туры/ : /Summer and Winter Tours/);
    assert.ok(urls.some(row => row.url === url));
    for (const path of ['/trips', '/journeys', '/tours/individual', '/tours/group', '/winter-freeride']) {
      assert.ok(urls.some(row => row.url === seo.canonical(lang, path)));
    }
    const graph = seo.pageSchema(lang, '/tours')['@graph'];
    assert.ok(graph.some(row => row['@type'] === 'CollectionPage' && row.url === url));
    assert.ok(!graph.some(row => row['@type'] === 'TouristTrip'));
  }
});

test('unique localized metadata and existing social images for every public route', () => {
  const titles = new Set(), descriptions = new Set();
  for (const path of Object.keys(entries)) {
    for (const locale of ['en', 'ru']) {
      const metadata = seo.metadataFor(locale, path);
      assert.ok(!titles.has(metadata.title), metadata.title);
      assert.ok(!descriptions.has(metadata.description), metadata.description);
      titles.add(metadata.title); descriptions.add(metadata.description);
      assert.equal(metadata.alternates.canonical, seo.canonical(locale, path));
      assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
      assert.equal(metadata.openGraph.description, metadata.description);
      assert.equal(metadata.openGraph.locale, locale === 'en' ? 'en_US' : 'ru_RU');
      const image = new URL(metadata.openGraph.images[0].url);
      if (image.origin === seo.siteOrigin) assert.ok(existsSync('public' + decodeURIComponent(image.pathname)), image.pathname);
    }
  }
});

test('robots exposes public crawling in production and blocks preview; private routes remain excluded', () => {
  const prior = process.env.VERCEL_ENV;
  try {
    process.env.VERCEL_ENV = 'production';
    assert.equal(robots().rules.allow, '/');
    assert.ok(robots().rules.disallow.includes('/admin'));
    assert.equal(robots().sitemap, seo.siteOrigin + '/sitemap.xml');
    assert.equal(seo.metadataFor('en', '').robots, undefined);
    process.env.VERCEL_ENV = 'preview';
    assert.equal(robots().rules.disallow, '/');
    assert.equal(seo.metadataFor('ru', '').robots.index, false);
  } finally {
    if (prior === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = prior;
  }
});

test('structured data describes real pages without fabricated ratings, pricing or offers', () => {
  const site = seo.siteSchema();
  assert.ok(site['@graph'].some(x => x['@type'] === 'TravelAgency'));
  assert.ok(site['@graph'].some(x => x['@type'] === 'Person'));
  for (const path of Object.keys(entries).filter(Boolean)) {
    for (const locale of ['en', 'ru']) {
      const data = seo.pageSchema(locale, path);
      const serialized = JSON.stringify(data);
      assert.ok(data['@graph'].some(x => x['@type'] === 'BreadcrumbList'));
      assert.ok(!/aggregateRating|"offers"|"price"/.test(serialized));
    }
  }
});

test('winter weekend products have localized prices, published metadata and linked travel cards', () => {
  const winter = load('lib/winter-weekends.ts');
  const ideas = load('lib/travel-ideas.ts').travelIdeas;
  for (const slug of winter.weekendSlugs) {
    for (const locale of ['en', 'ru']) {
      const copy = winter.weekendCopy(slug, locale);
      const path = '/tours/' + slug;
      assert.equal(copy.days.length, 3);
      assert.ok(copy.price.includes(slug.endsWith('bishkek') ? (locale === 'ru' ? '17 000' : '17,000') : '26 200 KGS (≈ $300)'));
      assert.ok(entries[path]);
      assert.ok(ideas[locale].some(item => item.href === path));
      assert.ok(seo.pageSchema(locale, path)['@graph'].some(x => x['@type'] === 'TouristTrip'));
    }
  }
});

test('Kel-Suu winter expedition has localized itinerary, per-expedition price and booking lead time', () => {
  const kel = load('lib/kel-suu-winter.ts');
  const path = '/tours/' + kel.kelSuuWinterSlug;
  for (const locale of ['en', 'ru']) {
    const copy = kel.kelSuuWinterCopy(locale);
    assert.equal(copy.itinerary.length, 3);
    assert.ok(copy.price.includes('262 300 KGS (≈ $3,000)'));
    assert.ok(copy.leadTime.includes('14'));
    assert.ok(copy.priceLabel.includes(locale === 'ru' ? 'за экспедицию' : 'per expedition'));
    assert.ok(entries[path]);
    assert.ok(load('lib/travel-ideas.ts').travelIdeas[locale].some(item => item.href === path));
  }
});

test('Enilchek winter expedition has localized itinerary, starting price, hotel inclusions and booking lead time', () => {
  const enil = load('lib/enilchek-winter.ts');
  const path = '/tours/' + enil.enilchekWinterSlug;
  for (const locale of ['en', 'ru']) {
    const copy = enil.enilchekWinterCopy(locale);
    assert.equal(copy.itinerary.length, 3);
    assert.ok(copy.price.includes('104 900 KGS (≈ $1,200)'));
    assert.ok(copy.leadTime.includes('14'));
    assert.equal(copy.includes.length, 3);
    assert.ok(entries[path]);
    assert.ok(load('lib/travel-ideas.ts').travelIdeas[locale].some(item => item.href === path));
  }
});

test('Winter experience lists all five bookable tours with consistent localized links and pricing units', () => {
  const { winterOffers,winterExperiencePath } = load('lib/winter-offers.ts');
  const enil = load('lib/enilchek-winter.ts');
  for(const locale of ['en','ru']){
    const offers=winterOffers(locale);
    assert.equal(offers.length,5);
    assert.equal(offers.filter(o=>o.category==='ski').length,3);
    assert.equal(offers.filter(o=>o.category==='expedition').length,2);
    for(const o of offers){
      assert.ok(entries[o.href]);
      assert.ok(existsSync('public'+o.image));
      assert.ok(o.price&&o.priceLabel&&o.duration);
    }
    const enilOffer=offers.find(o=>o.href.endsWith(enil.enilchekWinterSlug));
    assert.equal(enilOffer.priceLabel,enil.enilchekWinterCopy(locale).priceLabel);
    assert.match(enilOffer.priceLabel,locale==='ru'?/за всю экспедицию/:/per expedition/);
    assert.equal(enilOffer.imageCredit.license,'CC BY-SA 4.0');
    assert.equal(seo.pageSchema(locale,winterExperiencePath)['@graph'].find(x=>x['@type']==='ItemList').itemListElement.length,5);
  }
});

test('travel idea photos exist, use photographic sources and preserve Kel-Suu credits', () => {
  const {travelIdeas} = load('lib/travel-ideas.ts');
  const {winterOffers} = load('lib/winter-offers.ts');
  const {kelSuuWinterSlug, kelSuuWinterImages, kelSuuPhotoCredit} = load('lib/kel-suu-winter.ts');
  const path = '/tours/' + kelSuuWinterSlug;
  for (const locale of ['en', 'ru']) {
    const ideas = travelIdeas[locale];
    const offer = winterOffers(locale).find(item => item.href === path);
    for (const item of [...ideas, offer]) {
      assert.doesNotMatch(item.image, /-concept\.|winter-freeride-snowcat/);
      assert.ok(existsSync('public' + item.image));
      assert.doesNotMatch(item.alt + ' ' + (item.imageNote ?? ''), /AI illustration|ИИ-иллюстрация/i);
    }
    for (const card of [ideas.find(item => item.href === path), offer]) {
      assert.equal(card.image, kelSuuWinterImages.lake);
      assert.equal(card.imageCredit.source, kelSuuPhotoCredit.source);
      assert.equal(card.imageCredit.license, 'CC BY 3.0');
      assert.match(card.imageNote, /2013/);
    }
    assert.equal(entries[path].image, kelSuuWinterImages.lake);
  }
  for (const image of Object.values(kelSuuWinterImages)) assert.ok(existsSync('public' + image));
});
