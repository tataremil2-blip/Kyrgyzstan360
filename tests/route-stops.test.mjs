import test from "node:test";
import assert from "node:assert/strict";
import {moveStop, numberedStops, arrangeStops} from "../lib/travel/route-stops.mjs";

test("moving a stop cannot silently delete the return to Bishkek", () => {
  const ids = ["bishkek","issyk","bishkek","karakol"];
  assert.equal(moveStop(ids,0,1),null);
  assert.equal(moveStop(ids,2,-1),null);
  assert.equal(moveStop(ids,3,1),null);
  assert.deepEqual(moveStop(ids,2,1),["bishkek","issyk","karakol","bishkek"]);
  assert.equal(ids[2],"bishkek");
});

test("a selected day keeps the whole trip's numbers at the overnight and return", () => {
  const markers = numberedStops(["bishkek","alaarcha","bishkek"], 2);
  assert.deepEqual(markers.map(s => s.label), ["3·5", "4"]);
});

test("one marker for each place reports all its visit numbers", () => {
  const stops = numberedStops(["a","b","a","c","a","b"]);
  assert.deepEqual(stops.map(s=>s.numbers),[[1,3,5],[2,6],[4]]);
  assert.equal(stops[1].label,"2·6");
  assert.equal(stops[0].label,"1 +2");
});

test("nearby city stops get separate badges without changing their pin positions", () => {
  const stops = numberedStops(["bishkek","ala-too","history-museum","frunze-museum","bishkek"]);
  const points = [{x:100,y:100},{x:101,y:100},{x:100,y:80},{x:102,y:67}];
  const project = id=>points[stops.findIndex(s=>s.id===id)];
  const layout = arrangeStops(stops, project);
  for (const [i,s] of layout.entries()) for (const [j,t] of layout.slice(0,i).entries()) {
    assert.ok(Math.abs(points[i].x+s.dx-points[j].x-t.dx)>=(s.width+t.width)/2+8 ||
      Math.abs(points[i].y+s.dy-points[j].y-t.dy)>=38);
  }
  assert.deepEqual(project("ala-too"),{x:101,y:100});
  assert.ok(arrangeStops(stops,id=>({x:100*stops.findIndex(s=>s.id===id),y:0})).every(s=>!s.dx&&!s.dy));
});
