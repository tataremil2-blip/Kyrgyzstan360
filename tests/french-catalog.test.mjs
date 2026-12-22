import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = path => JSON.parse(readFileSync(new URL("../lib/" + path + ".json", import.meta.url), "utf8"));
const digits = text => text.replace(/\D/g, "");

test("French map cards, route PDFs and guide itineraries preserve the source numbers", () => {
  function check(value, path) {
    if (typeof value !== "object" || !value) return;
    if (typeof value.en === "string" && typeof value.ru === "string") {
      assert.equal(typeof value.fr, "string", path);
      assert.equal(Boolean(value.fr.trim()), Boolean(value.en.trim()), path);
      assert.equal(digits(value.fr), digits(value.en), path);
    }
    for (const [key, child] of Object.entries(value)) check(child, path + "." + key);
  }
  for (const path of [
    "travel/map-intros", "travel/place-summaries", "travel/place-details", "travel/place-facts",
    "travel/emil", "travel/self-drive-loop", "travel/guest-routes", "trip-budget/towns",
    "trip-pdf/catalog", "trip-pdf/tour-routes",
  ]) check(load(path), path);
});

test("French offers preserve the request destination and each quoted amount", () => {
  for (const [id, offer] of Object.entries(load("travel/tour-offers"))) {
    assert.equal(offer.fr.source, offer.en.source, id);
    assert.equal(digits(offer.fr.amount), digits(offer.en.amount), id);
  }
});

test("French dictionary covers the bilingual message keys and keeps dynamic values", () => {
  const fr = load("translations/fr");
  for (const key of Object.keys(load("translations/ru"))) {
    assert.equal(typeof fr[key], "string", key);
    for (const token of key.match(/\{\w+\}/g) || []) assert.ok(fr[key].includes(token), key);
  }
});

test("French URLs keep deep links and the locale switch never doubles a prefix", async () => {
  const { isLocale, stripLocale, localizedHref } = await import("../lib/i18n.ts");
  assert.ok(isLocale("fr"));
  assert.equal(stripLocale("/fr/guide-book#purchase"), "/guide-book#purchase");
  assert.equal(localizedHref("/it/map?view=trip#route", "fr"), "/fr/map?view=trip#route");
  assert.equal(localizedHref("/fr/map?view=trip#route", "ru"), "/ru/map?view=trip#route");
  assert.equal(localizedHref("/api/travel", "fr"), "/api/travel");
});
