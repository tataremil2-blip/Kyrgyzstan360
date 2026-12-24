import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import vm from 'node:vm';
import ts from 'typescript';
import { guestOverview } from '../lib/travel/place-categories.mjs';

const cache = new Map();
function load(file) {
  file = resolve(file);
  if (file.endsWith(".json")) return { default: JSON.parse(readFileSync(file, "utf8")) };
  if (cache.has(file)) return cache.get(file);
  const exports = {};
  cache.set(file, exports);
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  vm.runInNewContext(code, { exports, URL, process, require: (id) => load(resolve(id.startsWith('@/') ? '.' : dirname(file), id.replace(/^@\//, '') + (id.endsWith('.json') ? '' : '.ts'))) });
  return exports;
}
const seo = load('lib/seo.ts');
const robots = load('app/robots.ts').default;
const sitemap = load('app/sitemap.ts').default;
const entries = seo.publicSeoEntries();

test("regional place lists link 25 distinct attractions with matching localized metadata and schema", () => {
  const { placeSlugs, isPlaceSlug } = load("lib/place-slugs.ts");
  const { regions, placeIndex, placeCopy, placeInfo } = load("lib/places/catalog.ts");
  const ordered = regions.flatMap(region => region.places);
  assert.equal(ordered.length, 25);
  assert.equal(new Set(ordered).size, ordered.length);
  assert.equal(new Set(regions.map(r => r.id)).size, regions.length);
  for (const ids of [placeSlugs, Object.keys(placeInfo), Object.keys(placeCopy)]) {
    assert.equal(ids.length, ordered.length);
    assert.deepEqual(new Set(ids), new Set(ordered));
  }
  assert.equal(isPlaceSlug("__proto__"), false);
  const pages = new Map(sitemap().map(page => [page.url, page]));
  const languages = ["en", "ru", "fr", "it"];
  for (const lang of languages) {
    for (const region of regions) assert.ok(region.name[lang]?.trim() && region.places.length, region.id);
    const index = seo.pageSchema(lang, "/places")["@graph"];
    assert.ok(index.some(node => node["@type"] === "CollectionPage"));
    const list = index.find(node => node["@type"] === "ItemList").itemListElement;
    assert.equal(list.length, ordered.length);
    for (const [i, slug] of [...ordered, null].entries()) {
      const path = slug ? "/places/" + slug : "/places";
      const copy = slug ? placeCopy[slug][lang] : placeIndex[lang];
      const url = seo.canonical(lang, path);
      const metadata = seo.metadataFor(lang, path);
      assert.ok(copy.title.trim() && copy.description.trim(), url);
      assert.equal(metadata.openGraph.title, copy.title);
      assert.equal(metadata.description, copy.description);
      assert.equal(metadata.alternates.canonical, url);
      const page = pages.get(url);
      assert.ok(page?.lastModified, url);
      for (const alternate of [metadata.alternates.languages, page.alternates.languages]) {
        for (const locale of languages) assert.equal(alternate[locale], seo.canonical(locale, path));
        assert.equal(alternate["x-default"], seo.canonical("en", path));
      }
      if (!slug) continue;
      assert.equal(list[i].position, i + 1);
      assert.equal(list[i].url, url);
      assert.equal(list[i].name, copy.name);
      for (const field of ["name", "intro", "season", "duration", "base", "highlight", "story", "access", "plan", "tip", "question", "answer"]) {
        assert.ok(copy[field]?.trim(), url + " " + field);
      }
      assert.equal(/[А-Яа-яЁё]/.test(copy.story), lang === "ru", url);
      const graph = seo.pageSchema(lang, path)["@graph"];
      const attraction = graph.find(node => node["@type"] === "TouristAttraction");
      const webPage = graph.find(node => node["@type"] === "WebPage");
      const crumbs = graph.find(node => node["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(webPage.inLanguage, lang);
      assert.equal(webPage.mainEntity["@id"], attraction["@id"]);
      assert.equal(attraction.mainEntityOfPage["@id"], url + "#webpage");
      assert.equal(attraction.url, url);
      assert.equal(attraction.name, copy.name);
      assert.equal(attraction.description, copy.description);
      assert.equal(attraction.image, new URL(placeInfo[slug].image, seo.siteOrigin).href);
      assert.equal(attraction.image, metadata.openGraph.images[0].url);
      assert.equal(crumbs[1].item, seo.canonical(lang, "/places"));
      assert.equal(crumbs[2].item, url);
      assert.deepEqual(new Set(webPage.relatedLink), new Set([
        seo.canonical(lang, "/guides/" + placeInfo[slug].guide), seo.canonical(lang, placeInfo[slug].tour),
      ]));
    }
  }
});

test("place photos, credits, video captions and onward links resolve to public resources", () => {
  const { placeInfo, placeCopy } = load("lib/places/catalog.ts");
  const { findGuide } = load("lib/travel-guides.ts");
  const { tourClips, eastClips, winterClips } = load("lib/field-clips.ts");
  const tours = load("lib/trip-pdf/tour-routes.json").default;
  const points = load("lib/trip-pdf/catalog.json").default.points;
  for (const [slug, info] of Object.entries(placeInfo)) {
    assert.ok(existsSync("public" + info.image), info.image);
    if (info.credit || ["/map-photos/", "/winter/", "/ala-kul-lake.jpg"].some(prefix => info.image.startsWith(prefix))) {
      const credit = info.credit;
      assert.ok(credit?.name.trim(), slug);
      assert.match(credit.url, /^https:\/\/commons\.wikimedia\.org\/wiki\/File:.+/);
      assert.match(credit.license, /^CC BY-SA [34]\.0$/);
      assert.equal(credit.terms, "https://creativecommons.org/licenses/by-sa/" + credit.license.split(" ").at(-1) + "/");
    }
    const clip = [...tourClips, ...eastClips, ...winterClips].find(c => c.id === info.clip);
    if (info.clip) {
      assert.ok(clip, info.clip);
      for (const ending of [".mp4", "-poster.webp"]) assert.ok(existsSync("public/field/" + clip.id + ending), clip.id + ending);
    }
    assert.notEqual(info.nearby, slug);
    assert.ok(Object.hasOwn(placeInfo, info.nearby), info.nearby);
    const guide = findGuide(info.guide);
    const labels = [info.alt, info.tourLabel, info.mapLabel, clip].filter(Boolean);
    const langs = ["en", "ru", "fr", "it"];
    for (const field of ["intro", "story", "tip"]) {
      assert.equal(new Set(langs.map(lang => placeCopy[slug][lang][field])).size, langs.length, slug + " " + field);
    }
    for (const lang of langs) {
      assert.ok(info.alt?.[lang] && info.tourLabel?.[lang] && labels.every(label => label[lang]?.trim()), slug + " " + lang);
      assert.ok(guide?.[lang]?.title && entries["/guides/" + info.guide]?.[lang], info.guide);
      assert.ok(entries[info.tour]?.[lang]?.title, info.tour);
    }
    const map = new URL(info.map, seo.siteOrigin);
    assert.equal(map.origin, seo.siteOrigin);
    assert.equal(map.pathname, "/map");
    assert.equal(map.searchParams.size, 1);
    if (map.searchParams.has("tour")) {
      assert.ok(tours.some(tour => tour.id === map.searchParams.get("tour")), info.map);
    } else {
      const id = map.searchParams.get("place");
      assert.ok(Object.hasOwn(points, id) && guestOverview.some(([key]) => key === id), info.map);
    }
  }
});

test("article dates, public IDs and bilingual enquiry contexts match published guides only", () => {
  const { travelGuides, findGuide } = load("lib/travel-guides.ts");
  const { publicArticleId } = load("app/[lang]/analytics-attribution.ts");
  for (const lang of ["en", "ru", "it", "fr"]) {
    const prompts = new Set();
    for (const guide of travelGuides) {
      const path = "/guides/" + guide.slug;
      const article = seo.pageSchema(lang, path)["@graph"].find(x => x["@type"] === "Article");
      assert.equal(article.datePublished, guide.published);
      assert.equal(article.dateModified, guide.updated);
      assert.ok(Date.parse(guide.updated) >= Date.parse(guide.published));
      assert.equal(publicArticleId("/" + lang + path), guide.slug);
      const { label, context } = findGuide(guide.slug).inquiry[lang];
      assert.ok(label && context && context.length <= 1500 && !prompts.has(context));
      assert.equal(/[А-Яа-яЁё]/.test(context), lang === "ru");
      prompts.add(context);
    }
  }
  for (const input of ["unpublished", "__proto__", "foo@example.com"]) {
    assert.equal(findGuide(input), undefined);
    assert.equal(publicArticleId("/en/guides/" + input), undefined);
  }
});

test("each short journey has its own bilingual trip idea, original gallery and relevant public links", () => {
  const { journeys } = load("lib/journeys.ts");
  const { journeyIdea, journeyReading } = load("app/[lang]/journeys/[slug]/journey-ideas.ts");
  const headings = new Set();
  for (const journey of journeys.filter(j => !j.article)) {
    assert.ok(journeyReading[journey.slug]?.length, journey.slug);
    for (const lang of ["ru", "en", "it", "fr"]) {
      const article = journeyIdea(journey, lang);
      assert.ok(article?.title && article.subtitle && article.ctaLabel && article.ctaParagraphs.length, journey.slug);
      assert.ok(article.sections.length >= 2);
      assert.ok(!headings.has(article.title));
      headings.add(article.title);
      for (const section of article.sections) {
        assert.ok(section.heading && section.paragraphs.length);
        assert.equal(/[А-Яа-яЁё]/.test(section.paragraphs.join(" ")), lang === "ru");
      }
      assert.equal(article.photoAlbum.images.length, journey.galleryImages.length);
      for (const [i, photo] of article.photoAlbum.images.entries()) {
        assert.equal(photo.src, journey.galleryImages[i]);
        assert.ok(photo.alt[lang] && existsSync("public" + photo.src), photo.src);
      }
    }
  }
  for (const [slug, links] of Object.entries(journeyReading)) {
    assert.ok(entries["/journeys/" + slug]);
    for (const { href, en, ru } of links) assert.ok(entries[href] && en && ru && en !== ru, href);
  }
  for (const slug of ["12-days-kyrgyzstan", "25-days-central-asia"]) {
    assert.ok(journeyReading[slug].some(link => link.href === "/guides/central-asia-itinerary"));
  }
});

test("KOLFEST presents two camping options without taking bookings or advertising a price", () => {
  const journey = load("lib/journeys.ts").getJourney("summer-festival-adventure");
  const { journeyIdea } = load("app/[lang]/journeys/[slug]/journey-ideas.ts");
  for (const lang of ["ru", "en", "it", "fr"]) {
    const article = journeyIdea(journey, lang);
    assert.match(article.title, /KOLFEST.*Kyrgyzstan 360/);
    assert.equal(article.sections.length, 2);
    assert.match(article.sections[0].heading, /свою палатку|own tent|tua tenda|votre propre tente/);
    const equipment = article.sections[1].paragraphs.join(" ");
    for (const gear of [/палатке|tent|tenda/, /карематы|sleeping mats|materassini|matelas/, /спальные мешки|sleeping bags|sacchi a pelo|sacs de couchage/, /стол|table|tavolo/, /стулья|chairs|sedie|chaises/]) {
      assert.match(equipment, gear);
    }
    assert.match(article.ctaParagraphs[0], /не закрепляется|won’t reserve|non riserva un posto|ne réserve pas de place/);
    assert.doesNotMatch(JSON.stringify(article), /USD|KGS|\d\s*сом|[$€]/);
    const meta = seo.metadataFor(lang, "/journeys/" + journey.slug);
    assert.match(meta.title, /KOLFEST 2027/);
    assert.match(meta.description, /40/);
  }
});

for (const [id, journey, data, count, start, end] of [
  ["osh-to-bishkek", "12-days-kyrgyzstan", "kyrgyzstan-12", 12, "osh", "bishkek"],
  ["central-asia-25-days", "25-days-central-asia", "central-asia", 25, "tas", "ala"],
]) {
  test(id + " connects its story to a summer tour with the same estimate and itinerary", () => {
    const path = "/tours/" + id;
    const story = load("lib/journeys.ts").getJourney(journey);
    const programme = load("lib/" + data + "-days.ts");
    const days = programme.expeditionDays ?? programme.kyrgyzstanDays;
    const stages = programme.expeditionStages ?? programme.kyrgyzstanStages;
    const offer = load("lib/travel/tour-offers.json").default[id];
    const route = load("lib/" + data + "-route.json").default;
    assert.equal(route.days.length, count);
    assert.equal(days.length, count);
    assert.deepEqual(stages.flatMap(s => days.slice(s.start - 1, s.end)), days);
    assert.equal(route.days[0][0], start);
    assert.equal(route.days.at(-1).at(-1), end);
    for (const lang of ["ru", "en", "it", "fr"]) {
      const article = story.article[lang];
      assert.equal(offer[lang].source, id);
      assert.ok(article.ctaLinks.some(link => link.href === path));
      assert.ok(article.pricingSummary.includes(offer[lang].amount));
      assert.ok(article.photoAlbum.images.every(image => image.alt[lang] && existsSync("public" + image.src)));
      assert.ok(days.every(day => day[lang].route && day[lang].description && day[lang].overnight));
      assert.ok(seo.pageSchema(lang, path)["@graph"].some(x => x["@type"] === "TouristTrip"));
      assert.ok(seo.pageSchema(lang, "/journeys/" + story.slug)["@graph"].some(x => x["@type"] === "Article"));
    }
  });
}

test("English expedition journals and private tours have distinct search intent and linked itineraries", () => {
  const { expeditions } = load('lib/expedition-highlights.ts');
  const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
  for (const [id, expedition] of Object.entries(expeditions)) {
    const kg = id === "osh-to-bishkek";
    const stages = kg ? load("lib/kyrgyzstan-12-days.ts").kyrgyzstanStages : load("lib/central-asia-days.ts").expeditionStages;
    assert.equal(stages.length, expedition.stages.length);
    const tour = "/tours/" + id;
    const journal = "/journeys/" + expedition.journey;
    const tourPage = seo.metadataFor("en", tour);
    const storyPage = seo.metadataFor("en", journal);
    assert.match(tourPage.title, kg ? /12-Day Kyrgyzstan Jeep Tour/ : /25-Day Private Central Asia Tour/);
    assert.match(storyPage.title, kg ? /12 Days.*Osh to Bishkek/ : /25 Days.*Tashkent to Almaty/);
    assert.notEqual(tourPage.description, storyPage.description);
    for (const path of [tour, journal]) {
      const url = seo.canonical("en", path);
      const metadata = seo.metadataFor("en", path);
      assert.equal(metadata.alternates.canonical, url);
      assert.equal(metadata.alternates.languages["x-default"], url);
      assert.equal(dates.get(url), "2026-12-23");
      for (const locale of ["ru", "fr", "it"]) {
        const other = seo.canonical(locale, path);
        assert.equal(metadata.alternates.languages[locale], other);
        if (locale === "ru") {
          assert.equal(dates.get(other), undefined);
          assert.equal(seo.pageSchema(locale, path)["@graph"][0].relatedLink, undefined);
        }
      }
      const graph = seo.pageSchema("en", path)["@graph"];
      assert.equal(graph[0].relatedLink, seo.canonical("en", path === journal ? tour : journal));
      const crumbs = graph.find(item => item["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs[1].item, seo.canonical("en", path === journal ? "/journeys" : "/tours"));
      if (path === journal) {
        const article = graph.find(item => item["@type"] === "Article");
        assert.equal(article.headline, load("lib/journeys.ts").getJourney(expedition.journey).article.en.title);
        assert.equal(article.author["@id"], seo.siteOrigin + "/#emil");
      } else {
        const trip = graph.find(item => item["@type"] === "TouristTrip");
        assert.equal(trip.mainEntityOfPage["@id"], url + "#webpage");
        assert.equal(trip.image, metadata.openGraph.images[0].url);
        assert.equal(trip.offers, undefined);
        const places = trip.itinerary.itemListElement;
        assert.equal(places[0].item.name, kg ? "Osh" : "Tashkent");
        assert.equal(places.at(-1).item.name, kg ? "Bishkek" : "Almaty");
        assert.ok(places.every((item, i) => item.position === i + 1 && item.item.name === expedition.stages.flat()[i]));
      }
    }
  }
});

for (const lang of ["fr", "it"]) {
  test(lang + " long itineraries connect each story to its private tour and localize the places in order", () => {
    const { expeditions, expeditionEditions } = load("lib/expedition-highlights.ts");
    const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
    const metaTitles = new Set();
    const descriptions = new Set();
    for (const [id, base] of Object.entries(expeditions)) {
      const tour = "/tours/" + id;
      const journal = "/journeys/" + base.journey;
      const edition = expeditionEditions[lang][id];
      const kg = id === "osh-to-bishkek";
      assert.equal(edition.stages.length, base.stages.length);
      assert.equal(edition.questions.length, kg ? 3 : 4);
      for (const path of [tour, journal]) {
        const url = seo.canonical(lang, path);
        const meta = seo.metadataFor(lang, path);
        assert.match(meta.title, new RegExp((kg ? "12" : "25") + (lang === "fr" ? " jours" : " giorni")));
        assert.notEqual(meta.description, seo.metadataFor("en", path).description);
        metaTitles.add(meta.title);
        descriptions.add(meta.description);
        assert.equal(meta.alternates.canonical, url);
        assert.equal(meta.alternates.languages[lang], url);
        assert.equal(meta.alternates.languages["x-default"], seo.canonical("en", path));
        assert.equal(dates.get(url), "2026-12-23");
        const graph = seo.pageSchema(lang, path)["@graph"];
        assert.equal(graph[0].relatedLink, seo.canonical(lang, path === journal ? tour : journal));
        const crumbs = graph.find(item => item["@type"] === "BreadcrumbList").itemListElement;
        assert.equal(crumbs[1].item, seo.canonical(lang, path === journal ? "/journeys" : "/tours"));
        if (path === journal) {
          const article = graph.find(item => item["@type"] === "Article");
          assert.equal(article.headline, load("lib/journeys.ts").getJourney(base.journey).article[lang].title);
          assert.equal(article.author["@id"], seo.siteOrigin + "/#emil");
          assert.equal(article.genre, lang === "fr" ? "Carnet de voyage" : "Diario di viaggio");
        } else {
          const trip = graph.find(item => item["@type"] === "TouristTrip");
          assert.equal(trip.inLanguage, lang);
          const places = trip.itinerary.itemListElement;
          assert.equal(places.length, base.stages.flat().length);
          assert.ok(places.every((item, i) => item.position === i + 1 && item.item.name === edition.stages.flat()[i]));
          assert.equal(places[0].item.name, kg ? "Osh" : lang === "fr" ? "Tachkent" : "Tashkent");
          assert.equal(places.at(-1).item.name, kg ? lang === "fr" ? "Bichkek" : "Bishkek" : "Almaty");
        }
      }
    }
    assert.equal(metaTitles.size, 4);
    assert.equal(descriptions.size, 4);
  });
}

test("the summer edition retains all 25 days and leaves the autumn trip dates in the journal", () => {
  const { centralAsiaSummerDays, expeditionDays } = load("lib/central-asia-days.ts");
  for (const lang of ["ru", "en", "it", "fr"]) {
    const summer = centralAsiaSummerDays(lang);
    assert.equal(summer.length, 25);
    summer.forEach((day, index) => {
      const original = expeditionDays[index];
      assert.equal(day.day, original.day);
      assert.equal(day.route, original[lang].route);
      assert.equal(day.km, original.km);
      assert.equal(day.date, "");
      assert.ok(day.overnight && day.description);
      assert.ok(original[lang].date);
      assert.doesNotMatch(day.description, /октября|ноября|October|November|ottobre|octobre|novembre/i);
    });
    assert.match(expeditionDays[0][lang].description, /8 (October|октября|ottobre|octobre)/);
    assert.match(summer[23].description, /reserve|запасе|riserva|réserve|marge/);
    assert.match(summer[24].overnight, /Airport|Аэропорт|Aeroporto|Aéroport/);
  }
});

test("guide index, article metadata and real map destinations agree in both languages", () => {
  const { travelGuides, findGuide } = load("lib/travel-guides.ts");
  const tours = JSON.parse(readFileSync("lib/trip-pdf/tour-routes.json", "utf8"));
  const points = JSON.parse(readFileSync("lib/trip-pdf/catalog.json", "utf8")).points;
  assert.equal(findGuide("missing"), undefined);
  assert.equal(new Set(travelGuides.map(g => g.slug)).size, travelGuides.length);
  assert.ok(travelGuides.length >= 20);
  const { guideTopics, relatedGuides } = load("lib/travel-guides.ts");
  assert.deepEqual(guideTopics.flatMap(topic => topic.guides), travelGuides.slice(1));
  assert.equal(new Set(guideTopics.map(t => t.id)).size, guideTopics.length);
  assert.deepEqual(new Set(travelGuides.flatMap(relatedGuides)), new Set(travelGuides));
  for (const lang of ["en", "ru", "it", "fr"]) {
    const index = seo.pageSchema(lang, "/guides")["@graph"];
    assert.ok(index.some(x => x["@type"] === "CollectionPage"));
    const list = index.find(x => x["@type"] === "ItemList").itemListElement;
    assert.equal(list.length, travelGuides.length);
    for (const [i, guide] of travelGuides.entries()) {
      const path = "/guides/" + guide.slug;
      const text = guide[lang];
      const url = seo.canonical(lang, path);
      assert.equal(list[i].url, url);
      assert.equal(list[i].name, text.title);
      assert.equal(seo.metadataFor(lang, path).openGraph.type, "article");
      const graph = seo.pageSchema(lang, path)["@graph"];
      const article = graph.find(x => x["@type"] === "Article");
      assert.equal(article.author["@id"], seo.siteOrigin + "/#emil");
      assert.equal(article.headline, text.title);
      assert.equal(article.mainEntityOfPage["@id"], url + "#webpage");
      const crumbs = graph.find(x => x["@type"] === "BreadcrumbList").itemListElement;
      assert.equal(crumbs[1].item, seo.canonical(lang, "/guides"));
      assert.equal(crumbs[2].item, url);
      assert.ok(text.rows.length && text.sections.length && text.alt && text.tip);
      for (const href of [guide.map, guide.related, ...text.sections.flatMap(s => s.map ? [s.map] : [])]) {
        const u = new URL(href, seo.siteOrigin);
        assert.equal(u.origin, seo.siteOrigin);
        if (u.pathname !== "/map") assert.ok(entries[u.pathname], href);
        else if (u.searchParams.has("tour")) assert.ok(tours.some(t => t.id === u.searchParams.get("tour")));
        else {
          const ids = (u.searchParams.get("stops") || u.searchParams.get("place")).split(",");
          for (const [i, id] of ids.entries()) {
            assert.ok(Object.hasOwn(points, id) && guestOverview.some(([key]) => key === id), id);
            assert.notEqual(id, ids[i-1]);
          }
        }
      }
    }
  }
});

test("guide maps, real photos and further reading work across languages", () => {
  const { travelGuides, relatedGuides } = load("lib/travel-guides.ts");
  const routes = copy => copy.sections.map(s => s.map);
  for (const guide of travelGuides) {
    assert.deepEqual(routes(guide.en), routes(guide.ru), guide.slug);
    const more = relatedGuides(guide);
    assert.equal(new Set(more).size, 2);
    assert.ok(more.every(item => item !== guide && travelGuides.includes(item)));
    for (const lang of ["ru", "en", "it", "fr"]) {
      for (const section of guide[lang].sections) {
        assert.ok(section.heading && section.paragraphs.length);
        if (section.map) assert.ok(section.mapLabel && section.map.startsWith("/map?"));
        const photo = section.photo;
        if (photo) {
          assert.ok(photo.alt && photo.caption && existsSync("public" + photo.src), photo.src);
          if (photo.src.startsWith("/map-photos/")) assert.ok(photo.credit?.url && photo.credit?.license);
        }
      }
    }
  }
});

test("new planning guides have localized search and inquiry paths", () => {
  const { findGuide } = load("lib/travel-guides.ts");
  const { publicAnalyticsPath } = load("app/[lang]/analytics-attribution.ts");
  const pages = sitemap();
  const contexts = new Set();
  for (const slug of [
    "kyrgyzstan-motorcycle-rental", "kyrgyzstan-4x4-gpx", "ala-kul-trek-karakol",
    "kyrgyzstan-summer-2027", "issyk-kul-family-holiday", "song-kul-yurt-packing-list",
    "kyrgyzstan-14-day-itinerary", "kyrgyzstan-may-or-september", "kyrgyzstan-nomadic-life", "kyrgyzstan-travel-safety",
    "kyrgyzstan-travel-tips", "kyrgyzstan-self-drive-or-guided",
  ]) {
    const guide = findGuide(slug);
    assert.ok(guide?.sources?.length && guide.sources.every(s => new URL(s.href).protocol === "https:"));
    const path = "/guides/" + slug;
    for (const lang of ["en", "fr", "it", "ru"]) {
      const url = seo.canonical(lang, path);
      const meta = seo.metadataFor(lang, path);
      assert.equal(meta.alternates.canonical, url);
      assert.equal(meta.alternates.languages[lang], url);
      assert.equal(meta.alternates.languages["x-default"], seo.canonical("en", path));
      assert.deepEqual(Array.from(pages.filter(p => p.url === url), p => p.lastModified), [guide.updated]);
      assert.equal(publicAnalyticsPath("/" + lang + path), "/" + lang + path);
      const { label, context } = guide.inquiry[lang];
      assert.ok(label.trim() && context.trim() && !contexts.has(context), url);
      contexts.add(context);
    }
  }
});

test("the summer 2027 collection connects each reader to the matching itinerary", () => {
  const { guideTopics } = load("lib/travel-guides.ts");
  const { guides } = guideTopics.find(t => t.id === "summer-2027");
  const [months, family, packing] = guides;
  assert.equal(months.related, "/tours/group#departures");
  assert.equal(months.map, "/map?tour=group");
  const calendar = readFileSync("app/[lang]/tours/GroupTour.tsx", "utf8");
  const dateNumbers = value => Array.from(value.matchAll(/\d+/g), m => Number(m[0]));
  const departures = ["June", "July", "August"].map(month => {
    const dates = calendar.match(new RegExp('month: "' + month + '", dates: \\[(.*?)\\]'));
    assert.ok(dates, month);
    return dateNumbers(dates[1]);
  });
  assert.equal(family.map, "/map?stops=bishkek,bokonbaevo,bishkek");
  assert.equal(packing.packingList, true);
  assert.equal(packing.map.split(",").at(-1), "sonkol");
  for (const lang of ["ru", "en", "fr", "it"]) {
    for (const guide of guides) {
      assert.match(guide[lang].description + guide[lang].title, /2027/);
      assert.match(guide.inquiry[lang].context, /2027/);
    }
    departures.forEach((days, i) => assert.deepEqual(dateNumbers(months[lang].rows[i][1]), days, lang));
    assert.ok(packing[lang].rows.length >= 4);
    assert.equal(new Set(packing[lang].rows.map(([name]) => name)).size, packing[lang].rows.length);
  }
});

test("guide attribution never includes arbitrary slugs, routes or user input", () => {
  const { publicAnalyticsPath } = load("app/[lang]/analytics-attribution.ts");
  assert.equal(publicAnalyticsPath("/ru/guides"), "/ru/guides");
  assert.equal(publicAnalyticsPath("/en/guides/personal-text"), "/en/guides/detail");
  assert.equal(publicAnalyticsPath("/ru/guides/foo/bar"), undefined);
});

test('trip planning pages target routes and costs separately in English, French and Italian', () => {
  const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
  for (const lang of ['en', 'fr', 'it']) {
    const rent = load('app/[lang]/rent/rental-copy.ts').rentalCopy[lang];
    assert.match(rent.planner, /1.*2.*5/);
    assert.match(rent.calculator, /2.*4/);
    for (const path of ['/trip-calculator', '/road-trip-planner']) {
      const url = seo.canonical(lang, path);
      const meta = seo.metadataFor(lang, path);
      assert.equal(dates.get(url), '2026-12-23');
      assert.equal(dates.get(seo.canonical('ru', path)), undefined);
      assert.equal(meta.alternates.canonical, url);
      assert.equal(meta.alternates.languages['x-default'], seo.canonical('en', path));
      assert.equal(meta.openGraph.url, url);
      assert.equal(meta.twitter.description, meta.description);
      assert.match(meta.description, lang === 'fr' ? /Issyk-Koul/ : /Issyk-Kul/);
      assert.equal(seo.pageSchema(lang, path)['@graph'][0].description, meta.description);
      if (path === '/road-trip-planner') assert.match(meta.title, /1.*2.*5/);
      else assert.match(meta.title + meta.description, /2.*4/);
      for (const other of ['/rent', '/kyrgyzmap', '/trip-calculator', '/road-trip-planner']) {
        if (other !== path) assert.notEqual(meta.title, seo.metadataFor(lang, other).title);
      }
    }
  }
});

test('guidebook search previews use the local PDF, its cover and its canonical URL', () => {
  const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
  for (const lang of ['en', 'fr', 'it']) {
    const path = '/guide-book';
    const url = seo.canonical(lang, path);
    const meta = seo.metadataFor(lang, path);
    const cover = lang === 'en' ? '/guide-2027.webp' : '/guidebook-sample/' + lang + '/cover.png';
    assert.match(meta.title, /2027 \(PDF\)/);
    assert.match(meta.description, /21/);
    assert.equal(meta.alternates.canonical, url);
    assert.equal(meta.alternates.languages[lang], url);
    assert.equal(meta.alternates.languages['x-default'], seo.canonical('en', path));
    assert.equal(meta.openGraph.images[0].url, seo.siteOrigin + cover);
    assert.equal(meta.twitter.images[0], seo.siteOrigin + cover);
    assert.ok(existsSync('public' + cover));
    assert.equal(dates.get(url), '2026-12-23');
    const graph = seo.pageSchema(lang, path)['@graph'];
    const book = graph.find(item => item['@type'] === 'Book');
    assert.equal(book.inLanguage, lang);
    assert.equal(book.mainEntityOfPage['@id'], url + '#webpage');
    assert.equal(book.encodingFormat, 'application/pdf');
    assert.equal(book.image, meta.openGraph.images[0].url);
    assert.equal(book.numberOfPages, lang === 'en' && process.env.VERCEL_ENV === 'production' ? 72 : 94);
    assert.equal(book.description, meta.description);
    assert.equal(book.offers, undefined);
  }
  assert.equal(dates.get(seo.canonical('ru', '/guide-book')), undefined);
});

test('the English production PDF keeps its own page count and routes until the expanded edition ships', () => {
  const source = ts.transpileModule(readFileSync('lib/guide-edition.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  for (const stage of ['preview', 'production']) {
    const editions = {};
    vm.runInNewContext(source, { exports: editions, process: { env: { VERCEL_ENV: stage } } });
    for (const lang of ['en', 'fr', 'it']) {
      const edition = editions.guideEdition(lang);
      const original = stage === 'production' && lang === 'en';
      assert.equal(edition.expanded, !original);
      assert.equal(edition.pages, original ? 72 : 94);
      assert.equal(edition.routes, original ? 9 : 12);
      assert.ok(editions.guideDescription[lang].includes(String(edition.routes)));
    }
  }
});

test('Public KyrgyzMap pages are distinct from itinerary guides and the private map', () => {
  const byUrl = new Map(sitemap().map(page => [page.url, page]));
  for (const lang of ['en','fr','it']) {
    const url = seo.canonical(lang, '/kyrgyzmap');
    const meta = seo.metadataFor(lang, '/kyrgyzmap');
    assert.equal(meta.alternates.canonical, url);
    assert.equal(meta.alternates.languages[lang], url);
    assert.equal(meta.alternates.languages['x-default'], seo.canonical('en', '/kyrgyzmap'));
    assert.equal(byUrl.get(url).lastModified, '2026-12-22');
    assert.equal(byUrl.has(seo.canonical(lang, '/map')), false);
    assert.notEqual(meta.title, seo.metadataFor(lang, '/road-trip-planner').title);
    assert.match(meta.title, /KyrgyzMap/);
    assert.match(meta.description, /offline|hors ligne/);
    assert.equal(meta.openGraph.url, url);
    assert.equal(seo.pageSchema(lang, '/kyrgyzmap')['@graph'][0].description, meta.description);
  }
  assert.equal(byUrl.get(seo.canonical('ru', '/kyrgyzmap')).lastModified, undefined);
});

test('rental landing pages have distinct local search titles, alternates and edit dates', () => {
  const locations = { en: 'Bishkek', fr: 'Bichkek', it: 'Bishkek', ru: 'Бишкек' };
  const rentalUrls = sitemap().filter(item => item.url.endsWith('/rent'));
  assert.equal(rentalUrls.length, 4);
  for (const [lang, city] of Object.entries(locations)) {
    const meta = seo.metadataFor(lang, '/rent');
    const url = seo.canonical(lang, '/rent');
    assert.equal(meta.alternates.canonical, url);
    assert.equal(meta.alternates.languages[lang], url);
    assert.equal(meta.alternates.languages['x-default'], seo.canonical('en', '/rent'));
    assert.ok(meta.title.includes(city) && meta.title.includes('4×4'));
    assert.match(meta.description, /Land Cruiser 100.+Lexus LX 470/);
    assert.notEqual(meta.title, seo.metadataFor(lang, '/guides/kyrgyzstan-car-rental').title);
    assert.equal(rentalUrls.find(item => item.url === url).lastModified, '2026-12-24');
  }
});

test("rental services have a dedicated localized page, category, provider and breadcrumb", () => {
  const { rentalDetails } = load("lib/rental-details.ts");
  const { publicAnalyticsPath } = load("app/[lang]/analytics-attribution.ts");
  const pages = new Map(sitemap().map(page => [page.url, page]));
  for (const path of ["/rent/motorcycles", "/rent/camping-gear"]) {
    const detail = rentalDetails[path];
    assert.ok(entries[detail.guide]);
    assert.ok(existsSync("public" + detail.image));
    for (const lang of ["en", "ru", "it", "fr"]) {
      const url = seo.canonical(lang, path);
      const meta = seo.metadataFor(lang, path);
      assert.equal(meta.alternates.canonical, url);
      assert.equal(meta.description, detail[lang].description);
      assert.notEqual(meta.title, seo.metadataFor(lang, detail.guide).title);
      assert.equal(meta.alternates.languages["x-default"], seo.canonical("en", path));
      assert.equal(pages.get(url)?.lastModified, "2026-12-24");
      const graph = seo.pageSchema(lang, path)["@graph"];
      const service = graph.find(node => node["@type"] === "Service");
      assert.equal(service.provider["@id"], seo.siteOrigin + "/#organization");
      assert.equal(service["@id"], graph[0].mainEntity["@id"]);
      assert.equal(service.url, url);
      assert.equal(graph[1].itemListElement[1].item, seo.canonical(lang, "/rent"));
      assert.equal(publicAnalyticsPath("/" + lang + path), "/" + lang + path);
      assert.equal(publicAnalyticsPath("/" + lang + path + "/private"), undefined);
      assert.equal(publicAnalyticsPath("/" + lang + "/rent/private"), undefined);
    }
  }
});

test("experience links lead to rental and photography pages in every language", () => {
  const { experienceArticle } = load("lib/experience-articles.ts");
  const { localizedHref } = load("lib/i18n.ts");
  const homes = { en: "Home", ru: "Главная", it: "Home", fr: "Accueil" };
  for (const lang of Object.keys(homes)) {
    const crumbs = seo.pageSchema(lang, "/rent")["@graph"].find(x => x["@type"] === "BreadcrumbList");
    assert.equal(crumbs.itemListElement[0].name, homes[lang]);
    for (const [slug, target] of [
      ["4x4-expeditions", "/rent#vehicles"],
      ["mountains-hiking", "/rent/camping-gear"],
      ["mountains-hiking", "/experiences/nature-photography"],
    ]) {
      const story = experienceArticle(slug, lang);
      const links = [...story.more, ...story.sections.flatMap(section => section.links ?? [])];
      const link = links.find(([, href]) => href === target);
      assert.ok(link?.[0], lang + " " + target);
      assert.ok(entries[target.split("#")[0]]);
      assert.equal(localizedHref(link[1], lang), "/" + lang + target);
    }
  }
});

test('sitemap covers each published EN/RU/IT/FR page exactly once; excludes noncanonical and private URLs', () => {
  const urls = sitemap();
  assert.equal(urls.length, Object.keys(entries).length * 4);
  assert.equal(new Set(urls.map(x => x.url)).size, urls.length);
  assert.ok(urls.every(x => /^https:\/\/www\.kyrgyzstan360\.com\/(en|ru|it|fr)(\/|$)/.test(x.url)));
  assert.ok(urls.every(x => !/\/admin|\/account|\/api|\/route-pdf|\/plan-my-trip|\?|\/detail$/.test(x.url)));
  for (const { url, alternates } of urls) {
    const { languages } = alternates;
    assert.ok([languages.en, languages.ru, languages.it, languages.fr].includes(url));
    assert.ok(urls.find(x => x.url === languages.it));
    assert.ok(urls.find(x => x.url === languages.fr));
    assert.equal(languages['x-default'], languages.en);
    assert.ok(urls.find(x => x.url === languages.en));
    assert.ok(urls.find(x => x.url === languages.ru));
  }
});

test('sitemap dates reflect tour and guide updates without stamping unrelated pages', () => {
  const byUrl = new Map(sitemap().map(page => [page.url, page.lastModified]));
  for (const path of ['/tours/individual', '/experiences/4x4-expeditions']) {
    for (const locale of ['en', 'fr', 'it']) {
      assert.equal(byUrl.get(seo.canonical(locale, path)), '2026-12-22');
    }
    assert.equal(byUrl.get(seo.canonical('ru', path)), undefined);
  }
  assert.equal(byUrl.get(seo.canonical('en', '/tours/highland-loop')), undefined);
  for (const lang of ['ru', 'en', 'fr', 'it']) {
    for (const path of ['', '/tours', '/tours/group', '/winter-freeride', '/tours/enilchek-winter-expedition']) {
      assert.equal(byUrl.get(seo.canonical(lang, path)), '2026-12-24');
    }
    for (const guide of load('lib/travel-guides.ts').travelGuides) {
      assert.ok(byUrl.get(seo.canonical(lang, '/guides/' + guide.slug)) >= guide.updated, guide.slug);
    }
  }
});

test('Russian winter itineraries and group tour use the same locations and links as the public pages', () => {
  const { winterExperiencePath: hub, winterOffers } = load('lib/winter-offers.ts');
  assert.match(seo.metadataFor('ru', hub).description, /снегоходы в Каркыре/);
  for (const { href } of winterOffers('ru')) {
    const graph = seo.pageSchema('ru', href)['@graph'];
    const destinations = graph.find(n => n['@type'] === 'TouristTrip').itinerary.itemListElement;
    assert.equal(graph[1].itemListElement[1].item, seo.canonical('ru', hub));
    assert.equal(destinations[0].item.name, href.endsWith('almaty') ? 'Алматы' : 'Бишкек');
    assert.ok(destinations.every(({item}) => /[а-яё]/i.test(item.name)));
  }
  const group = seo.pageSchema('ru', '/tours/group')['@graph'];
  assert.ok(group[0].description.includes(load('lib/travel/tour-offers.json').default.group.ru.amount));
  assert.equal(group[1].itemListElement[1].item, seo.canonical('ru', '/tours'));
});

for (const locale of ['fr', 'it']) {
  test(locale + ' 4×4 pages separate the price per seat from the budget for two', () => {
    const fare = load('lib/travel/tour-offers.json').default.group[locale].amount;
    const group = seo.metadataFor(locale, '/tours/group');
    const individual = seo.metadataFor(locale, '/tours/individual');
    const it = locale === 'it';
    assert.match(group.title, it ? /Tour di gruppo in 4×4.+7 giorni/ : /7 jours en groupe/);
    assert.ok(group.description.includes(fare + (it ? ' a persona' : ' par personne')));
    assert.match(individual.title, it ? /Tour privato in 4×4.+6 giorni/ : /Circuit privé en 4×4.+6 jours/);
    assert.match(individual.description, it ? /costi per due persone/ : /budget pour deux/);
    assert.ok(!individual.description.includes(fare));
    for (const path of ['/tours/individual', '/tours/group']) {
      const graph = seo.pageSchema(locale, path)['@graph'];
      const crumbs = graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement;
      assert.deepEqual(Array.from(crumbs, c => c.item), ['', '/tours', path].map(p => seo.canonical(locale, p)));
      assert.equal(graph.find(node => node['@type'] === 'TouristTrip').name, seo.metadataFor(locale, path).openGraph.title);
    }
    assert.match(seo.metadataFor(locale, '/experiences/4x4-expeditions').description, /GPX/);
  });
}

test('English jeep tours distinguish a seat from a private itinerary and link back to the catalogue', () => {
  const trips = load('lib/trip-pdf/tour-routes.json').default;
  const fare = load('lib/travel/tour-offers.json').default.group.en.amount;
  for (const slug of ['group', 'individual']) {
    const path = '/tours/' + slug;
    const route = trips.find(t => t.id === slug);
    const en = seo.metadataFor('en', path);
    assert.match(en.title, new RegExp(route.days.length + '-Day ' + (slug === 'group' ? 'Group' : 'Private') + ' Jeep Tour in Kyrgyzstan'));
    assert.match(en.description, /Bishkek/);
    assert.match(en.description, /Kel-Suu/);
    if (slug === 'group') {
      assert.ok(en.description.includes(fare + ' per person'));
      assert.match(en.description, /Tash Rabat/);
    } else {
      assert.match(en.description, /self-drive/);
      assert.match(en.description, /for two/);
      assert.ok(!en.description.includes(fare));
    }
    const graph = seo.pageSchema('en', path)['@graph'];
    const trip = graph.find(node => node['@type'] === 'TouristTrip');
    assert.equal(trip.name, en.openGraph.title);
    assert.equal(trip.description, en.description);
    const crumbs = graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement;
    assert.deepEqual(Array.from(crumbs, c => c.item), ['', '/tours', path].map(p => seo.canonical('en', p)));
    for (const lang of ['ru', 'it', 'fr']) {
      assert.equal(en.alternates.languages[lang], seo.canonical(lang, path));
      assert.doesNotMatch(seo.metadataFor(lang, path).title, /Jeep Tour in Kyrgyzstan/);
    }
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
  const agency = site["@graph"].find(x => x["@type"] === "TravelAgency");
  assert.ok(agency);
  assert.ok(agency.sameAs.includes("https://tourist.com/p/135330/kyrgyzstan360_adventures"));
  const founder = site["@graph"].find(x => x["@id"] === agency.founder["@id"]);
  assert.equal(founder["@type"], "Person");
  assert.ok(founder.sameAs.includes("https://www.instagram.com/zakirov_emil_trvl"));
  assert.ok(!agency.sameAs.some(profile => founder.sameAs.includes(profile)));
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

test('English winter trips, comparison guide and journals have distinct search intent and current URLs', () => {
  const { winterExperiencePath: hub, winterOffers } = load('lib/winter-offers.ts');
  const stories = ['/journeys/freeride-in-jyrgalan', '/journeys/winter-adventures-kyrgyzstan'];
  const tours = Array.from(winterOffers('en'), offer => offer.href);
  const paths = [hub, ...tours, ...stories, '/guides/karakol-jyrgalan-skiing'];
  const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
  assert.equal(new Set(paths.map(path => entries[path].en.title)).size, 9);
  for (const path of paths) {
    const url = seo.canonical('en', path);
    const meta = seo.metadataFor('en', path);
    assert.equal(meta.alternates.canonical, url);
    assert.equal(dates.get(url), [hub, '/winter-freeride', '/tours/enilchek-winter-expedition', '/tours/kel-suu-winter-expedition'].includes(path) ? '2026-12-24' : '2026-12-23');
    for (const lang of ['en', 'ru', 'it', 'fr']) {
      assert.equal(meta.alternates.languages[lang], seo.canonical(lang, path));
    }
    const graph = seo.pageSchema('en', path)['@graph'];
    if (tours.includes(path)) {
      const trip = graph.find(node => node['@type'] === 'TouristTrip');
      assert.equal(trip.mainEntityOfPage['@id'], url + '#webpage');
      const places = trip.itinerary.itemListElement;
      const origin = path.endsWith('almaty') ? 'Almaty' : 'Bishkek';
      assert.equal(places[0].item.name, origin);
      assert.equal(places.at(-1).item.name, origin);
      assert.equal(graph[1].itemListElement[1].item, seo.canonical('en', hub));
    } else if (path !== hub) {
      assert.equal(meta.openGraph.type, 'article');
      assert.ok(graph.find(node => node['@type'] === 'Article').author['@id'].endsWith('#emil'));
    }
  }
  assert.match(entries[hub].en.description, /snowmobile tours in Karkyra/i);
  assert.match(entries['/winter-freeride'].en.description, /Karakol Gorge and Jyrgalan/);
  const catalog = readFileSync('app/[lang]/experiences/[slug]/WinterExperiences.tsx', 'utf8');
  assert.match(catalog, /id="karkyra"/);
  assert.match(catalog, /href="#karkyra"/);
  assert.match(catalog, /trip: ".*snowmobile ride in Karkyra/);
  assert.ok(existsSync('public/winter/expedition/snowmobile-crossing.jpg'));
  const enilchek = readFileSync('app/[lang]/tours/EnilchekWinter.tsx', 'utf8');
  assert.match(enilchek, /zakirov_emil_trvl\/reel\/DVOHJUniCGo/);
});

test('French and Italian winter search pages link to local tips, dates and routes in the same language', () => {
  const { winterExperiencePath: hub, winterOffers } = load('lib/winter-offers.ts');
  const { journeyIdea } = load('app/[lang]/journeys/[slug]/journey-ideas.ts');
  const { journeys } = load('lib/journeys.ts');
  const dates = new Map(sitemap().map(page => [page.url, page.lastModified]));
  const catalog = readFileSync('app/[lang]/experiences/[slug]/WinterExperiences.tsx', 'utf8');
  for (const lang of ['fr', 'it']) {
    const tours = Array.from(winterOffers(lang), offer => offer.href);
    const journal = ['freeride-in-jyrgalan', 'winter-adventures-kyrgyzstan'];
    const paths = [hub, ...tours, ...journal.map(s => '/journeys/' + s), '/guides/karakol-jyrgalan-skiing'];
    const origin = lang === 'fr' ? 'Bichkek' : 'Bishkek';
    const vehicle = lang === 'fr' ? /motoneige/i : /motoslitta/i;
    assert.equal(new Set(paths.map(path => entries[path][lang].title)).size, 9);
    assert.match(entries[hub][lang].description, vehicle);
    assert.match(catalog, lang === 'fr' ? /trip: ".*motoneige à Karkyra/ : /trip: ".*motoslitta a Karkyra/);
    for (const path of paths) {
      const url = seo.canonical(lang, path);
      const meta = seo.metadataFor(lang, path);
      assert.equal(meta.alternates.canonical, url);
      assert.equal(meta.alternates.languages['x-default'], seo.canonical('en', path));
      assert.equal(dates.get(url), [hub, '/winter-freeride', '/tours/enilchek-winter-expedition', '/tours/kel-suu-winter-expedition'].includes(path) ? '2026-12-24' : '2026-12-23');
      assert.notEqual(meta.description, entries[path].en.description);
      const graph = seo.pageSchema(lang, path)['@graph'];
      if (tours.includes(path)) {
        const trip = graph.find(n => n['@type'] === 'TouristTrip');
        assert.equal(trip.inLanguage, lang);
        assert.equal(trip.itinerary.itemListElement[0].item.name, path.endsWith('almaty') ? 'Almaty' : origin);
        assert.equal(graph[1].itemListElement[1].item, seo.canonical(lang, hub));
      } else if (path !== hub) {
        assert.equal(meta.openGraph.type, 'article');
        assert.equal(graph.find(n => n['@type'] === 'Article').inLanguage, lang);
      }
    }
    for (const slug of journal) {
      const copy = journeyIdea(journeys.find(j => j.slug === slug), lang);
      const body = copy.sections.flatMap(s => s.paragraphs).join(' ');
      assert.match(body, slug === journal[0] ? /Jyrgalan/ : vehicle);
      assert.match(body, slug === journal[0] ? /dameuse|gatto delle nevi/ : /Karkyra/);
      for (const photo of copy.photoAlbum.images) assert.notEqual(photo.alt[lang], photo.alt.en);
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
