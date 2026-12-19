import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import ts from "typescript";

const read = file => readFileSync(new URL("../lib/" + file, import.meta.url), "utf8");
const {days, points, roads} = JSON.parse(read("central-asia-route.json"));
const {outputText} = ts.transpileModule(read("central-asia-days.ts"), {
  compilerOptions: {module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022},
});
const {expeditionDays: itinerary} = await import("data:text/javascript," + encodeURIComponent(outputText));

test("The 25 travel and overnight windows run from 8 October to 2 November in both languages", () => {
  assert.deepEqual(itinerary.map(d => d.km), [
    null, 400, 250, 250, 270, null, 300, 400, 700, 570, 414, 202, 500,
    450, 300, 260, 150, 150, 60, 60, 300, 280, 320, null, null,
  ]);
  for (const lang of ["en", "ru"]) {
    const [oct, nov] = lang === "en" ? ["Oct", "Nov"] : ["октября", "ноября"];
    itinerary.forEach(({day, [lang]: copy}, index) => {
      assert.equal(day, index + 1);
      const start = day + 7;
      const date = start < 31 ? `${start}–${start + 1} ${oct}`
        : start === 31 ? `31 ${oct}–1 ${nov}` : `1–2 ${nov}`;
      assert.equal(copy.date.replace(/\s*–\s*/, "–"), date);
      for (const key of ["route", "overnight", "description"]) assert.ok(copy[key].trim());
      assert.equal(Boolean(copy.note?.trim()), [14, 15, 21, 24].includes(day));
    });
    assert.match(itinerary[0][lang].overnight, /City Line Boutique Hotel/);
    assert.match(itinerary[1][lang].overnight, /Dilovar Homestay/);
    assert.match(itinerary[14][lang].description, /5\s*(km|км).*10\s*(km|км)/);
    assert.match(itinerary[23][lang].note, /Jyrgalan|Джыргалан/);
  }
});

test("Each day starts at the previous overnight stop, including the reserve day in Almaty", () => {
  const stops = [
    "tas", "city-line", "fann", "lakes", "samarkand", "bukhara", "khiva", "nukus",
    "nukus", "navoi", "tashkent", "osh", "jalal-abad", "kyzyl-oi", "naryn", "naryn",
    "kadji-sai", "karakol", "karakol", "altyn-arashan", "karakol", "karakol", "saty",
    "almaty", "almaty", "ala",
  ];
  const via = {
    2: ["aibek", "khujand"], 7: ["toprak", "ayaz"], 8: ["muynak"], 12: ["arslanbob"],
    13: ["chychkan", "suusamyr"], 14: ["kalmak-ashuu-pass", "sonkol", "moldo-ashuu-pass"],
    15: ["camp", "kel-suu", "camp"], 16: ["ak-sai-canyons"],
    17: ["skazka-canyon", "barskoon-waterfall"], 18: ["seven-bulls", "karakol-gorge"],
    21: ["sary-jaz", "enilchek", "enilchek-hot-springs", "enilchek", "sary-jaz"],
    22: ["kegen-border", "lower-kolsai"], 23: ["charyn-canyon"],
  };
  assert.equal(days.length, itinerary.length);
  for (const {day} of itinerary) {
    const expected = day === 24 ? ["almaty"] : [stops[day - 1], ...(via[day] ?? []), stops[day]];
    assert.deepEqual(days[day - 1], expected, "Day " + day);
  }
  assert.deepEqual(new Set(Object.keys(points)), new Set(days.flat()));
  for (const point of Object.values(points)) assert.ok(point.ru.trim() && point.en.trim());
});

test("Roads cover only the driving legs, ending near the stops or at known mountain access points", () => {
  const used = new Set();
  for (const route of days) {
    for (let i = 1; i < route.length; i++) {
      const a = route[i - 1], b = route[i];
      if (a === "kel-suu" || b === "kel-suu") continue;
      used.add(roads[a + "/" + b] ? a + "/" + b : b + "/" + a);
    }
  }
  assert.deepEqual(new Set(Object.keys(roads)), used);
  const maxGapKm = {
    "ak-sai-canyons": 6.5, "skazka-canyon": 1.1, "barskoon-waterfall": 1.4,
    "altyn-arashan": 10.2, "lower-kolsai": 0.85,
  };
  function checkAnchor(id, [x, y]) {
    const {lng, lat} = points[id];
    const km = 111.2 * Math.hypot((lng - x) * Math.cos(lat * Math.PI / 180), lat - y);
    assert.ok(km <= (maxGapKm[id] ?? 0.5), id + " road gap in km " + km);
  }
  for (const [key, line] of Object.entries(roads)) {
    const [a, b] = key.split("/");
    assert.ok(line.length > 2, key);
    checkAnchor(a, line[0]);
    checkAnchor(b, line.at(-1));
  }
});
