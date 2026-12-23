import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {compactPlan, expandPlan} from "../lib/travel/compact-plan.mjs";
import {sharedPath, sharedRoute} from "../lib/travel/shared-plan.mjs";
import {routeParamLimit, stopLimit} from "../lib/travel/route-stops.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";

const json = name => JSON.parse(readFileSync(new URL("../lib/" + name + ".json", import.meta.url), "utf8"));
const catalog = json("trip-pdf/catalog");
const places = Object.keys({...catalog.points, ...catalog.tourOnly});
const hash = (ids, options) => new URL(sharedPath("en", ids, options), "https://example.org").hash;

function roundTrip(ids, options) {
  const original = hash(ids, options);
  const code = compactPlan(original);
  assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.ok(code.length < original.length);
  assert.equal(expandPlan(code), original);
  return code;
}

test("v1 links keep the original dictionary slots across catalogue edits", () => {
  assert.equal(expandPlan("AQEAADgAAGAL"), hash(["bishkek"]));
  assert.equal(expandPlan("AQMDZDgFOAACAQJA0Q9p7g"),
    hash(["bishkek","burana","bishkek"], {days:3, km:100, nights:[0,2,0], via:[[0,"gap-001",1]]}));
  for (const id of places) roundTrip([id]);
  const tours = json("trip-pdf/tour-routes");
  const guides = [...catalog.guides, ...json("travel/emil")];
  for (const [kind, entries] of [["guide", guides], ["tour", tours]]) {
    for (const programme of entries) {
      roundTrip(tourStopIds(programme), {[kind]:programme.id, days:programme.days.length});
    }
  }
});

test("sparse stays and manually cleared overnight stops stay compact and lossless", () => {
  const ids = [...places.slice(0,15), places[0]];
  const nights = ids.map((_, i) => Number(i % 4 === 1));
  const via = [0,3,6,9,14].map(i => [i, String(1000000 + i), 0]);
  const code = roundTrip(ids, {days:4, km:1000, nights, via});
  assert.ok(code.length <= 90);
  assert.notEqual(roundTrip(ids), roundTrip(ids, {nights:ids.map(() => 0)}));
  const clear = {days:3, nights:[0,0,0], via:[[0,"programme",1], [0,"000000000001",0], [1,"gap-000000001",2]]};
  roundTrip(["a","b","a"], clear);
  roundTrip(["a","b"], {days:365, km:1000000, via:[[0,"999999999999",364], [0,"gap-999999999",0]]});
});

test("all sixty stops are portable, including new points, without granting catalogue access", () => {
  const ids = Array.from({length:stopLimit}, (_, i) => "future-place-" + i);
  const code = roundTrip(ids, {days:365, nights:ids.map((_, i) => i === 59 ? 364 : 0)});
  assert.equal(sharedRoute(expandPlan(code), places, [], []), null);
  assert.deepEqual(sharedRoute(expandPlan(code), ids, [], []).ids, ids);
});

test("damaged codes, unsafe input, noncanonical base64 and oversized payloads fail closed", () => {
  const code = roundTrip(["bishkek","burana","bishkek"], {km:120, days:2, nights:[0,1,0]});
  for (let i = 0; i < code.length; i++) {
    assert.equal(expandPlan(code.slice(0, i)), "");
    assert.equal(expandPlan(code.slice(0, i) + (code[i] === "A" ? "B" : "A") + code.slice(i + 1)), "");
  }
  for (const invalid of [null, {}, "", "!", "a".repeat(routeParamLimit + 1), "#stops=bishkek", "#plan=QQ"]) {
    assert.equal(expandPlan(invalid), "");
    assert.equal(compactPlan(invalid), "");
  }
  for (const invalid of [code + "=", code + ".", code + "A", "AQMDZDgFOAACAQJA0Q9p7h"]) {
    assert.equal(expandPlan(invalid), "");
  }
});
