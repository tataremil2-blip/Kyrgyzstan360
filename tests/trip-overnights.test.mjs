import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import ts from "typescript";
import { tourStopIds } from "../lib/trip-pdf/tour-program.mjs";

function load(file, modules = {}) {
  const url = new URL("../lib/trip-budget/" + file + ".ts", import.meta.url);
  const local = createRequire(url);
  const { outputText } = ts.transpileModule(readFileSync(url, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
  });
  const out = {};
  new Function("exports", "require", outputText)(out, name => modules[name] ?? local(name));
  return out;
}
const schedule = load("schedule");
const { scheduleFor } = schedule;
const booking = load("booking");
const { overnightStops } = load("overnights", { "./schedule": schedule, "./booking": booking });
const overnightNames = (...args) => overnightStops(...args).map(stop => stop?.label ?? null);
const tours = createRequire(import.meta.url)("../lib/trip-pdf/tour-routes.json");
const loop = ["bishkek", "burana", "chong-kemin", "kochkor", "kalmak-ashuu-pass", "sonkol",
  "mels-pass", "tashrabat", "kel-suu", "tosor-pass", "altyn-arashan", "bishkek"];

test("Emil's original twelve pins use the published seven overnight stays in both languages", () => {
  const input = scheduleFor(loop);
  assert.deepEqual(input, { days: 8, stopNights: [0,0,1,0,0,1,0,1,1,0,0,0] });
  assert.deepEqual(overnightNames(loop, input, 7, "ru"),
    ["Чон-Кемин", "Сон-Куль", "Таш-Рабат", "Кок-Кия у Кёль-Суу", "Нарын", "Каджи-Сай", "Каракол"]);
  assert.deepEqual(overnightNames(loop, { ...input, days: undefined, start: "2027-06-01", end: "2027-06-08" }, 7, "en"),
    ["Chon-Kemin", "Song-Kul", "Tash Rabat", "Kok-Kiya near Kel-Suu", "Naryn", "Kaji-Sai", "Karakol"]);
});

test("The PDF uses the actual overnight of every published tour and excludes the final arrival", () => {
  for (const { days } of tours) {
    const ids = tourStopIds({ days });
    const input = scheduleFor(ids, days);
    assert.equal(input.stopNights.reduce((a, b) => a + b), days.length - 1);
    for (const lang of ["ru", "en"]) assert.deepEqual(overnightNames(ids, input, days.length - 1, lang, days),
      days.slice(0, -1).map(day => day.overnight[lang]));
    assert.deepEqual(overnightStops(ids, input, days.length - 1, "ru", days).map(stop => stop.booking),
      days.slice(0, -1).map(day => day.booking));
  }
});

test("Booking searches distinguish the two countries, landmarks and towns without sharing the trip", () => {
  const towns = createRequire(import.meta.url)("../lib/trip-budget/towns.json");
  function query(key, name) {
    const url = new URL(booking.bookingSearch(key, name));
    assert.equal(url.origin + url.pathname, "https://www.booking.com/searchresults.html");
    assert.deepEqual([...url.searchParams.keys()], ["ss"]);
    return url.searchParams.get("ss");
  }
  assert.equal(towns.filter(t => query(t.id, t.en).endsWith(", Kazakhstan")).length, 18);
  assert.equal(query("1528238", "Kaindy"), "Kaindy, Kyrgyzstan");
  assert.equal(query("kaindy", "Lake Kaindy"), "Lake Kaindy, Kazakhstan");
  assert.equal(query("1526384", "Almaty"), "Almaty, Kazakhstan");
  assert.equal(query("1527715", "Kyzyl-Oi"), "Kyzyloy, Kyrgyzstan");
  assert.equal(query("kyzyl-oi", "Kyzyl-Oi"), "Kyzyloy, Kyrgyzstan");
  assert.equal(query("kel-suu", "Кёль-Суу"), "Kok-Kiya, Kel-Suu, Kyrgyzstan");
  assert.equal(query("osh-bazaar", "Osh Bazaar"), "Bishkek, Kyrgyzstan");
  assert.equal(query("test", "A & B #2"), "A & B #2, Kyrgyzstan");
});

test("Edits override the programme and extra nights remain unnamed", () => {
  const input = scheduleFor(loop);
  input.stopNights[2] = 2;
  assert.deepEqual(overnightNames(loop, input, 7, "ru"),
    ["Чон-Кемин", "Чон-Кемин", "Сон-Куль", "Таш-Рабат", "Кель-Суу", null, null]);
  const { days } = tours.find(tour => tour.id === "individual");
  const ids = tourStopIds({ days });
  const changed = { days: days.length, stopNights: ids.map((_, i) => i === 0 ? 2 : 0) };
  assert.deepEqual(overnightNames(ids, changed, 5, "en", days), ["Bishkek", "Bishkek", null, null, null]);
  assert.deepEqual(overnightNames(loop, {}, 0, "ru"), []);
  assert.deepEqual(overnightNames(loop, { days: 3 }, 2, "ru"), [null, null]);
});

test("Separate visits to the same town and guide rest days retain the traveller's order", () => {
  const days = [{ ids: ["bishkek"] }, { ids: ["bishkek", "karakol"] }, { ids: [] },
    { ids: ["karakol", "bishkek"] }, { ids: ["bishkek", "burana"] }];
  const ids = tourStopIds({ days });
  const input = scheduleFor(ids, days);
  assert.deepEqual(input.stopNights, [1, 2, 1, 0]);
  assert.deepEqual(overnightNames(ids, input, 4, "en", days), ["Bishkek", "Karakol", "Karakol", "Bishkek"]);
  assert.deepEqual(scheduleFor(ids), {});
});
