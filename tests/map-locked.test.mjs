import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import ts from "typescript";
import {guestOverview} from "../lib/travel/place-categories.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";
import {layoutLockedPins} from "../app/[lang]/map/locked-layout.mjs";

const read = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const catalogue = JSON.parse(read("lib/trip-pdf/catalog.json"));
const guestPoints = Object.fromEntries(guestOverview.map(([id]) => [id, catalogue.points[id]]));
const source = read("lib/travel/locked-pins.ts");
const code = ts.transpileModule(source, {compilerOptions: {
  module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
}}).outputText;
const projected = {};
new Function("exports", "require", code)(projected, id => {
  if (id === "server-only") return {};
  if (id === "../trip-pdf/catalog.json") return catalogue;
  if (id === "./map-intent") return {guestPoints};
  throw new Error(id);
});
const {lockedPins} = projected;

test("guest lock hints contain one coarse cell per private point and no place metadata", () => {
  assert.match(source, /import "server-only"/);
  const all = Object.values(catalogue.points);
  assert.equal(lockedPins.length + guestOverview.length, all.length);
  const expected = Object.entries(catalogue.points).filter(([id]) => !Object.hasOwn(guestPoints,id))
    .map(([,p]) => [(Math.floor(p.lat*8)+0.5)/8, (Math.floor(p.lng*6)+0.5)/6])
    .sort(([x,y],[a,b])=>x-a||y-b);
  assert.deepEqual(lockedPins, expected);
  for (const [lat,lng] of lockedPins) {
    assert.ok(!all.some(place => lat === place.lat && lng === place.lng));
  }
});

test("guest lock hints yield to public hit areas and disappear at close zoom", () => {
  const reserved = [{x:0,y:0,width:44,height:44},{x:80,y:12,width:36,height:38}];
  const cells = [[0,0],[0,0],[80,10],[110,40],[80,11],[100,90]];
  const project = ([x,y]) => ({x,y});
  const pins = layoutLockedPins(cells,project,reserved,8);
  assert.ok(pins.length >= 3);
  assert.equal(pins.reduce((sum,pin)=>sum+pin.count,0),cells.length);
  const phone = layoutLockedPins(lockedPins,([lat,lng])=>({x:lng*29,y:lat*39}),reserved,5.25);
  assert.ok(phone.some(pin=>pin.count>1));
  assert.equal(phone.reduce((sum,pin)=>sum+pin.count,0),lockedPins.length);
  const blocked = layoutLockedPins(cells,project,[{x:0,y:0,width:480,height:480}],5);
  assert.equal(blocked.length,1);
  assert.equal(blocked[0].count,cells.length);
  assert.equal(reserved.length,2);
  const occupied = [...reserved];
  for(const {cell:[x,y],dx,dy} of pins){
    assert.ok(occupied.every(rect=>Math.abs(x+dx-rect.x)>=rect.width/2+12||
      Math.abs(y+dy-rect.y)>=rect.height/2+12));
    occupied.push({x:x+dx,y:y+dy,width:24,height:24});
  }
  assert.deepEqual(layoutLockedPins(cells,project,reserved,10),[]);
  assert.deepEqual(layoutLockedPins(cells,project,reserved,17),[]);
});

test("locked pins are decorative and leave gestures, keyboard and popups to the map", () => {
  const canvas = read("app/[lang]/map/MapCanvas.tsx");
  const css = read("app/[lang]/map/locked-pins.css");
  const lock = canvas.match(/L\.marker\(cell,\s*\{[\s\S]*?\.addTo\(ordinary\);/)?.[0];
  assert.ok(lock?.includes("km-locked-pin"));
  for (const option of ["interactive", "keyboard", "autoPanOnFocus"]) {
    assert.match(lock, new RegExp(option + "\\s*:\\s*false"));
  }
  assert.doesNotMatch(lock, /title:|\.on\(|\.bindTooltip\(|\.bindPopup\(/);
  assert.doesNotMatch(canvas, /LockedTip|km-locked-tip|unlockHref/);
  assert.match(css, /\.km-locked-pin\s*\{[^}]*pointer-events:\s*none/);
  assert.doesNotMatch(css, /:hover|:focus|:active|km-locked-tip/);
});

test("public tour components never import the catalogue on the client and each day has matching legs", () => {
  const client = read("app/[lang]/TourRouteContent.tsx");
  const imports = ts.transpileModule(client, {fileName:"TourRouteContent.tsx",compilerOptions:{
    module:ts.ModuleKind.ESNext, target:ts.ScriptTarget.ES2022, jsx:ts.JsxEmit.ReactJSX,
  }}).outputText;
  assert.doesNotMatch(imports,/trip-pdf\/(catalog|tour-routes)/);
  for (const route of JSON.parse(read("lib/trip-pdf/tour-routes.json"))) {
    const ids=tourStopIds(route);
    for(const day of route.days){
      for(const [index,to] of day.ids.slice(1).entries())
        assert.ok(ids.some((id,i)=>id===day.ids[index]&&ids[i+1]===to),route.id);
    }
  }
});
