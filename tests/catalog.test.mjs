import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import vm from 'node:vm';
import ts from 'typescript';

const url = new URL('../lib/route-catalog.ts', import.meta.url);
const code = ts.transpileModule(readFileSync(url, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
const exports = {};
vm.runInNewContext(code, { exports, require: createRequire(url) });
const { routeCatalog, validateCatalog, generationReadiness, getQuotableTariffs } = exports;

function readSource(source) {
  return readFileSync(new URL('../' + source.file, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
}

test('imported catalogue has consistent IDs, bilingual days and intact source snapshots', () => {
  assert.equal(validateCatalog().length, 0);
  assert.deepEqual(Array.from(routeCatalog.routes, (route) => route.durationDays), [6, 8, 8]);
  for (const source of routeCatalog.sources) {
    assert.equal(createHash('sha256').update(readSource(source)).digest('hex'), source.sha256, `Source changed: ${source.id}; review its imported records.`);
  }
});

test('draft itineraries match the bilingual map and PDF, including the winter return and airport transfer', () => {
  const tours = JSON.parse(readSource(routeCatalog.sources.find(source => source.id === 'tour-map')));
  for (const [id, tourId] of [['private-6', 'individual'], ['group-8', 'group'], ['winter-8', 'winter-freeride']]) {
    const route = routeCatalog.routes.find(item => item.id === id);
    const tour = tours.find(item => item.id === tourId);
    assert.equal(route.days.length, tour.days.length);
    route.days.forEach((day, i) => {
      const source = tour.days[i];
      for (const lang of ['en', 'ru']) {
        assert.equal(day.title[lang], source.title[lang].replace(/^Day \d+ — |^День \d+\. /, ''));
        assert.equal(day.description[lang], source.description[lang]);
      }
      if (id === 'winter-8') {
        assert.deepEqual(day.stopIds, source.ids.map(stop => stop === 'karakol-ski-base' ? 'karakol-resort' : stop));
        assert.deepEqual(day.overnightLabel, source.overnight);
      }
    });
  }
  const days = routeCatalog.routes.find(route => route.id === 'winter-8').days;
  assert.equal(days[4].overnightPlaceId, null);
  assert.match(days[6].title.en, /Horseback Riding.*Eagle Hunting.*Bishkek/);
  assert.equal(days[7].stopIds.at(-1), 'manas');
});

test('draft prices use the KGS amounts on the offer pages and preserve each billing unit', () => {
  const amounts = (id, className) => {
    const source = readSource(routeCatalog.sources.find(item => item.id === id));
    const section = source.split(`className="${className}"`)[1]?.split('</section>')[0];
    assert.ok(section, `Missing ${className} in ${id}`);
    return Array.from(section.matchAll(/(\d+ \d{3}) KGS/g), match => Number(match[1].replace(' ', '')));
  };
  const amountsByRoute = id => routeCatalog.tariffs.filter(tariff => tariff.routeId === id).map(tariff => tariff.amount);
  assert.ok(routeCatalog.tariffs.every(tariff => tariff.currency === 'KGS'));
  assert.deepEqual(amountsByRoute('private-6'), amounts('private-page', 'route-price'));
  const group = routeCatalog.tariffs.filter(tariff => tariff.routeId === 'group-8');
  const sections = readSource(routeCatalog.sources.find(item => item.id === 'group-page')).split('className="price-tier"').slice(1);
  assert.equal(sections.length, 2);
  for (const [index, mode] of ['passenger', 'selfdrive'].entries()) {
    const table = sections[index].split('</section>')[0];
    const prices = Array.from(table.matchAll(/"(\d+) PLACES?".*?"(\d+ \d{3}) KGS/gs), match => [Number(match[1]), Number(match[2].replace(' ', ''))]);
    assert.deepEqual(group.filter(tariff => tariff.travelMode === mode).map(tariff => [tariff.seats, tariff.amount]), prices);
  }
  assert.ok(group.every(tariff => tariff.unit === 'person'));
  assert.deepEqual(amountsByRoute('winter-8'), amounts('winter-page', 'winter-pricing'));
  assert.equal(routeCatalog.tariffs.find(tariff => tariff.routeId === 'winter-8').unit, 'group');
  assert.deepEqual(routeCatalog.promotions, []);
});

test('all imported records remain drafts; advertised season never implies readiness', () => {
  for (const entry of [...routeCatalog.routes, ...routeCatalog.routes.flatMap(route => route.days),
    ...routeCatalog.places, ...routeCatalog.segments, ...routeCatalog.tariffs]) {
    assert.equal(entry.review.status, 'draft');
  }
  for (const route of routeCatalog.routes) {
    assert.equal(generationReadiness(route.id, '2026-12-17').ready, false);
    assert.equal(getQuotableTariffs(route.id, '2026-12-17').length, 0);
  }
  assert.equal(routeCatalog.tariffs.find((tariff) => tariff.routeId === 'private-6').unit, 'unknown');
  assert.ok(routeCatalog.places.every((place) => place.coordinates === null));
});

// Deliberately synthetic values: this fixture must never become travel data.
function verifiedFixture() {
  const review = { status: 'verified', verifiedAt: '2026-11-01', validUntil: '2026-12-01', verifiedBy: 'synthetic test' };
  const name = { en: 'Test', ru: 'Тест' };
  return {
    schemaVersion: 1, sources: [{ id: 'test', file: 'test', locator: 'test', capturedAt: '2026-11-01', sha256: '' }],
    places: [{ id: 'p', name, coordinates: { latitude: 0, longitude: 0 }, visitMinutes: 60, openMonths: [6, 7], permit: { requirement: 'not-required', leadDays: null }, sourceIds: ['test'], review }],
    segments: [],
    routes: [{ id: 'r', name, durationDays: 1, sourceIds: ['test'], advertisedMonths: [6, 7], confirmedMonths: [6, 7], days: [{ day: 1, title: name, description: name, stopIds: ['p'], overnightPlaceId: null, overnightLabel: null, activityMinutes: 60, bufferMinutes: 30, review }], included: [], excluded: [], requirements: [], notes: [], review }],
    tariffs: [{ id: 't', routeId: 'r', amount: 100, currency: 'USD', unit: 'person', kind: 'published', travelMode: 'private', seats: null, sourceIds: ['test'], review }],
  };
}

test('verified fixture becomes ineligible after expiry, with unknown permits or missing timing', () => {
  const data = verifiedFixture();
  assert.equal(generationReadiness('r', '2026-11-19', data).ready, true);
  assert.equal(getQuotableTariffs('r', '2026-11-19', data).length, 1);
  assert.equal(generationReadiness('r', '2026-12-02', data).ready, false);
  assert.equal(generationReadiness('r', 'not-a-date', data).ready, false);
  data.places[0].permit.requirement = 'unknown';
  assert.equal(generationReadiness('r', '2026-11-19', data).ready, false);
  data.places[0].permit.requirement = 'not-required';
  data.routes[0].days[0].bufferMinutes = null;
  assert.equal(generationReadiness('r', '2026-11-19', data).ready, false);
});

test('a tariff without a unit or with expired verification cannot be quoted', () => {
  const data = verifiedFixture();
  data.tariffs[0].currency = 'KGS';
  assert.equal(getQuotableTariffs('r', '2026-11-19', data)[0].currency, 'KGS');
  data.tariffs[0].currency = 'unsupported';
  assert.equal(getQuotableTariffs('r', '2026-11-19', data).length, 0);
  data.tariffs[0].currency = 'KGS';
  data.tariffs[0].unit = 'unknown';
  assert.equal(getQuotableTariffs('r', '2026-11-19', data).length, 0);
  data.tariffs[0].unit = 'person';
  data.tariffs[0].review = { ...data.tariffs[0].review, validUntil: '2026-11-18' };
  assert.equal(getQuotableTariffs('r', '2026-11-19', data).length, 0);
});

test('duplicate IDs and unrecorded directional transfers are structural errors', () => {
  const data = verifiedFixture();
  data.places.push({ ...data.places[0], id: 'q' });
  data.routes[0].days[0].stopIds.push('q');
  assert.ok(validateCatalog(data).some((error) => error.includes('missing directed segment')));
  data.places.push({ ...data.places[0] });
  assert.ok(validateCatalog(data).some((error) => error.includes('duplicate')));
});
