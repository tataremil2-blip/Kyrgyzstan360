import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {createPlaceSearch} from "../lib/travel/place-search.mjs";

const {points} = JSON.parse(readFileSync(new URL("../lib/trip-pdf/catalog.json", import.meta.url), "utf8"));
const search = createPlaceSearch(points);

test("every map point is discoverable by any display name regardless of UI language", () => {
  for (const [id, {ru, en, it, fr}] of Object.entries(points)) {
    for (const name of [ru, en, it, fr]) {
      assert.ok(search(name).includes(id), name);
      assert.ok(search(name.toUpperCase().replace(/[-–—]/g, " ")).includes(id), name);
    }
  }
});

test("common aliases, partial names, accents, extra spaces and hyphens work", () => {
  const examples = {
    issyk: ["Иссык Куль", "ИССЫК-КУЛЬ", "Issyk", "  Issyk  Kul ", "Issyk‑Kul", "Ысык-Көл"],
    sonkol: ["Song Kul", "Son Kul", "Song-Köl", "Сон-Куль", "Соң-Көл"],
    "kel-suu": ["Kel Suu", "Kol Suu", "Кель-Суу", "Көл Суу"],
    alaarcha: ["Ала Арча", "Ала-Арча", "Ala Archa", "AlaArcha"],
    "konorchek-access": ["КоНорчек"],
    "kegen-border": ["Кеген Каркыра"],
  };
  for (const [id, names] of Object.entries(examples)) {
    for (const name of names) assert.equal(search(name)[0], id, name);
  }
});

test("exact matches are first and each matching point appears once", () => {
  assert.equal(search("Osh")[0], "osh");
  assert.deepEqual(search("Коль Тор"), ["kol-tor-naryn", "kol-tor-kegeti"]);
  assert.deepEqual(search("song"), ["sonkol"]);
});

test("blank query restores catalogue order and unknown input shows no results", () => {
  assert.deepEqual(search("  "), Object.keys(points));
  assert.deepEqual(search("zzz123"), []);
  assert.deepEqual(search(".*"), []);
});
