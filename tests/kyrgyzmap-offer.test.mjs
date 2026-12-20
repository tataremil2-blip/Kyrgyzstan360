import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { nearRoute } from "../lib/travel/near-route.mjs";

test("nearby suggestions use the driven bends, skip gaps and count each place once", () => {
  const road = [[74, 42], [74, 43], [75, 43]];
  const pins = [[42.95, 74.05], [42.5, 74.5], [43.05, 74.75], [42, 75]];
  assert.equal(nearRoute(pins, [{road}, {road: road.toReversed()}]), 2);
  assert.equal(nearRoute(pins, [{road}, {road: []}]), 0);
  assert.equal(nearRoute(pins, [{road}, {}]), 0);
  assert.equal(nearRoute(pins, []), 0);
});

for (const lang of ["ru", "en"]) {
  test(`KyrgyzMap has localized screenshots for every example in ${lang}`, () => {
    const files = ["guest", "full", "trip", "place", "self", "jeep", "stays", "pdf-costs", "pdf-route"];
    const screens = files.map(name => {
      const data = readFileSync(new URL(`../public/kyrgyzmap-tour/${lang}-${name}.jpg`, import.meta.url));
      assert.equal(data.readUInt16BE(0), 0xffd8);
      assert.equal(data.readUInt16BE(data.length - 2), 0xffd9);
      return data;
    });
    assert.ok(!screens[0].equals(screens[1]));
    assert.ok(!screens[4].equals(screens[5]));
  });
}
