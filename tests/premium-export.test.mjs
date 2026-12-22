import test from "node:test";
import assert from "node:assert/strict";
import {kml,gpx} from "../lib/travel/export.mjs";
const p={name:"<A&B>",lat:42,lng:74,description:"Река",kind:"River",url:"https://example.org/en/map?place=test"};
test("My Maps XML contains card links, categories and longitude first",()=>{
  assert.match(kml([p]),/&lt;A&amp;B&gt;.*River.*place=test.*<coordinates>74,42</s);
});
test("GPX retains revisits and omits invented roads and approaches",()=>{
  const file=gpx([p,{...p,name:"B"},p],[{from:"a",to:"b",road:[[74,42],[75,41]],gaps:[]},{from:"b",to:"a",gaps:[[[75,41],[74,42]]]}]);
  assert.equal(file.match(/<wpt /g).length,3);
  assert.equal(file.match(/<trkpt /g).length,2);
  assert.match(file,/Unverified.*b → a/);
  const french=gpx([p,p],[{from:"a",to:"b",gaps:[[[75,41],[74,42]]]}],false,false,true);
  assert.match(french,/Tronçon non vérifié.*a → b/);
  assert.match(file,/<trkpt lat="41" lon="75"/);
});
