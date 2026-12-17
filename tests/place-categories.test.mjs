import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";
import * as filters from "../lib/travel/place-categories.mjs";
import {createPlaceSearch} from "../lib/travel/place-search.mjs";

function load(file, mocks = {}) {
  const url = new URL("../" + file, import.meta.url);
  const local = createRequire(url), exports = {};
  const code = ts.transpileModule(readFileSync(url, "utf8"), {
    fileName: file, compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
      esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX},
  }).outputText;
  new Function("exports", "require", code)(exports, key => mocks[key] ?? local(key));
  return exports;
}
const require = createRequire(import.meta.url);
const {points} = require("../lib/trip-pdf/catalog.json");
const details = require("../lib/travel/place-details.json");
const {guestPoints} = load("lib/travel/map-intent.ts");
const {filterPlaces, categoryOptions} = filters;
const all = Object.keys(points), guest = Object.keys(guestPoints);

test("every catalogue point belongs to one bilingual group, including cards without an explicit kind", () => {
  const options = categoryOptions(all, "all", details);
  const groups = options.flatMap(option => {
    assert.ok(option.en && option.ru && option.count > 0);
    const members = filterPlaces(all, option.id, details);
    assert.equal(members.length, option.count);
    return members;
  });
  assert.deepEqual(groups.sort(), [...all].sort());
  assert.deepEqual(filterPlaces(["taldyk-pass", "issyk", "dolon-pass"], "passes", details), ["taldyk-pass", "dolon-pass"]);
  assert.deepEqual(filterPlaces(all, "bars", details).sort(), [...require("../lib/travel/bishkek.json").bars].sort());
});

test("guest counts and membership use only the open locations and agree with the full catalogue", () => {
  const summaries = require("../lib/travel/place-summaries.json");
  for (const id of guest) {
    assert.deepEqual(guestPoints[id], points[id]);
    assert.ok(Number.isFinite(points[id].lat) && Number.isFinite(points[id].lng), id);
    for (const lang of ["en", "ru"]) {
      assert.ok(points[id][lang] && summaries[id][lang], id);
    }
  }
  assert.deepEqual(filterPlaces(guest, "ski").sort(), ["ala-too-resort", "chunkurchak-ski-base", "kashka-suu-ski-base"]);
  const options = categoryOptions(guest, "all");
  assert.deepEqual(options, categoryOptions(guest, "all", details));
  assert.equal(options.reduce((n, option) => n + option.count, 0), guest.length);
  for (const {id} of options) {
    assert.deepEqual(filterPlaces(guest, id), filterPlaces(guest, id, details));
  }
  assert.deepEqual(filterPlaces(guest, "bars"), []);
  assert.deepEqual(categoryOptions([], "all"), []);
});

test("search, favourites and zero matches keep their order, counts and clear action", () => {
  const search = createPlaceSearch(points);
  assert.deepEqual(filterPlaces(search("Коль Тор"), "lakes", details), ["kol-tor-naryn", "kol-tor-kegeti"]);
  assert.deepEqual(filterPlaces(search("Jeti Oguz"), "mountains", details), ["seven-bulls"]);
  const favourites = ["osh", "sonkol", "issyk"];
  assert.deepEqual(filterPlaces(favourites, "lakes", details), ["sonkol", "issyk"]);
  assert.deepEqual(filterPlaces(favourites, "all", details), favourites);
  const options = categoryOptions(search("Jeti Oguz"), "lakes", details);
  assert.deepEqual(options.map(item => [item.id, item.count]), [["lakes", 0], ["mountains", 1]]);
});

test("the filter row labels the active group and the reset button in both languages", () => {
  const {default: PlaceFilters} = load("app/[lang]/map/PlaceFilters.tsx", {
    "@/lib/travel/place-categories.mjs": filters, "./place-filters.css": {},
  });
  for (const lang of ["ru", "en"]) {
    const html = renderToStaticMarkup(PlaceFiltersElement(lang));
    assert.ok(html.includes(lang === "ru" ? "Категории мест" : "Place categories"));
    assert.ok(html.includes(lang === "ru" ? "Все " : "All "));
    assert.equal(html.match(/aria-pressed="true"/g)?.length, 1);
    assert.match(html, /aria-pressed="true">(?:Озёра|Lakes) <span>4<\/span>/);
    assert.doesNotMatch(html, /Bars|Бары/);
  }
  function PlaceFiltersElement(lang) {
    return require("react").createElement(PlaceFilters, {ids: guest, lang, category:"lakes", onChange() {}});
  }
});
