import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = path => JSON.parse(readFileSync(new URL("../lib/" + path + ".json", import.meta.url), "utf8"));
const digits = text => text.replace(/\D/g, "");

test("Italian map cards, route PDFs and guide itineraries preserve the source numbers", () => {
  function check(value, path) {
    if (typeof value !== "object" || !value) return;
    if (typeof value.en === "string" && typeof value.ru === "string") {
      assert.equal(typeof value.it, "string", path);
      assert.equal(Boolean(value.it.trim()), Boolean(value.en.trim()), path);
      assert.equal(digits(value.it), digits(value.en), path);
    }
    for (const [key, child] of Object.entries(value)) check(child, path + "." + key);
  }
  for (const path of [
    "travel/map-intros", "travel/place-summaries", "travel/place-details", "travel/place-facts",
    "travel/emil", "travel/self-drive-loop", "travel/guest-routes", "trip-budget/towns",
    "trip-pdf/catalog", "trip-pdf/tour-routes",
  ]) check(load(path), path);
});

test("Italian offers preserve the request destination and each quoted amount", () => {
  for (const [id, offer] of Object.entries(load("travel/tour-offers"))) {
    assert.equal(offer.it.source, offer.en.source, id);
    assert.equal(digits(offer.it.amount), digits(offer.en.amount), id);
  }
});

test("Italian dictionary covers the bilingual message keys and keeps dynamic values", () => {
  const it = load("translations/it");
  for (const key of Object.keys(load("translations/ru"))) {
    assert.equal(typeof it[key], "string", key);
    for (const token of key.match(/\{\w+\}/g) || []) assert.ok(it[key].includes(token), key);
  }
});
