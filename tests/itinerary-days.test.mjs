import assert from "node:assert/strict";
import {createRequire} from "node:module";
import test from "node:test";
import {itineraryDays} from "../lib/travel/itinerary-days.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";

const require = createRequire(import.meta.url);
const guides = require("../lib/trip-pdf/catalog.json").guides;
const tours = require("../lib/trip-pdf/tour-routes.json");
const emil = require("../lib/travel/emil.json");
const loop = require("../lib/travel/self-drive-loop.json");

test("the guidebook takes precedence over the budget and preserves a return visit", () => {
  const guide = guides.find(g => g.id === "capital-foothills");
  const ids = tourStopIds(guide);
  assert.deepEqual(ids, ["ala-too", "osh-bazaar", "bishkek", "alaarcha", "bishkek"]);
  assert.deepEqual(itineraryDays(ids, guide.days, {days: 1}), [
    {start: 0, end: 2, stops: [0, 1, 2]},
    {start: 2, end: 4, stops: [3, 4]},
  ]);
});

test("every published trip covers each original stop index once, with continuous map legs", () => {
  for (const route of [...guides, ...tours, ...emil, loop]) {
    const ids = tourStopIds(route);
    const result = itineraryDays(ids, route.days);
    assert.equal(result.length, route.days.length, route.id);
    assert.deepEqual(result.flatMap(day => day.stops), ids.map((_, i) => i), route.id);
    for (const [i, day] of result.entries()) {
      assert.equal(day.start, i ? result[i - 1].end : 0, route.id);
      assert.equal(day.end, tourStopIds({days: route.days.slice(0, i + 1)}).length - 1, route.id);
    }
  }
});

test("rest days retain the last pin, even when the next day omits its start", () => {
  const programme = [["a","b"], [], ["b"], ["c"]].map(ids => ({ids}));
  assert.deepEqual(itineraryDays(["a","b","c"], programme), [
    {start: 0, end: 1, stops: [0, 1]},
    {start: 1, end: 1, stops: []},
    {start: 1, end: 1, stops: []},
    {start: 1, end: 2, stops: [2]},
  ]);
  for (const changed of [[], ["a","c","b"], ["a","b"], ["a","b","c","d"]])
    assert.deepEqual(itineraryDays(changed, programme), []);
});

test("custom nights attach to the correct visit, including consecutive stays and the final pin", () => {
  assert.deepEqual(itineraryDays(["a","b","a","c"], [], {nights: [0,0,2,1]}), [
    {start: 0, end: 2, stops: [0, 1, 2]},
    {start: 2, end: 2, stops: []},
    {start: 2, end: 3, stops: [3]},
    {start: 3, end: 3, stops: []},
  ]);
});

test("stays between pins show their whole leg on the map without adding fictitious stops", () => {
  const ids = ["a","b","c","b"];
  const schedule = {days: 5, nights: [0,1,0,0], via: [[2,"programme",1],[1,"45",1],[1,"gap-800",1]]};
  assert.deepEqual(itineraryDays(ids, undefined, schedule), [
    {start: 0, end: 1, stops: [0,1]},
    {start: 1, end: 2, stops: [], endsEnRoute: true},
    {start: 1, end: 2, stops: [], startsEnRoute: true, endsEnRoute: true},
    {start: 1, end: 3, stops: [2], startsEnRoute: true, endsEnRoute: true},
    {start: 2, end: 3, stops: [3], startsEnRoute: true},
  ]);
  assert.deepEqual(itineraryDays(ids, undefined, {via: [[0,"1",1]]}), [
    {start: 0, end: 1, stops: [0], endsEnRoute: true},
    {start: 0, end: 3, stops: [1,2,3], startsEnRoute: true},
  ]);
});

test("manual stays set the trip length without losing stops after the last overnight", () => {
  const ids = ["a","b","c","d","e","f"];
  assert.deepEqual(itineraryDays(ids, undefined, {days: 4, nights: [0,1,1,1,1,0]}), [
    {start: 0, end: 1, stops: [0,1]},
    {start: 1, end: 2, stops: [2]},
    {start: 2, end: 3, stops: [3]},
    {start: 3, end: 5, stops: [4,5]},
  ]);
  assert.deepEqual(itineraryDays(ids, undefined, {days: 2, via: [[1,"45",2]]}), [
    {start: 0, end: 2, stops: [0,1], endsEnRoute: true},
    {start: 1, end: 5, stops: [2,3,4,5], startsEnRoute: true},
  ]);
  for (const last of [0,1])
    assert.deepEqual(itineraryDays(ids, undefined, {days: 1, nights: [0,0,0,0,0,last]}),
      [{start: 0, end: 5, stops: [0,1,2,3,4,5]}]);
});

test("do not guess missing days or use inconsistent schedules", () => {
  const ids = ["a","b","c"];
  for (const schedule of [
    undefined, {}, {days: 3}, {days: 4, nights: [0,1,0]}, {days: 1, nights: [2,0,0]},
    {nights: [0,0,0]}, {nights: [0,1]}, {nights: [0,-1,0]}, {nights: [0,1.5,0]},
    {nights: [100,100,200]}, {via: [[2,"7",1]]}, {via: [[0,"7",1],[0,"7",1]]},
  ]) assert.deepEqual(itineraryDays(ids, undefined, schedule), []);
  assert.deepEqual(itineraryDays(ids, undefined, {days: 1}), [{start: 0, end: 2, stops: [0,1,2]}]);
});
