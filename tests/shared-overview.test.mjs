import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import ts from "typescript";
import {sharedPath, sharedRoute} from "../lib/travel/shared-plan.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";

const point = (name, lat, lng) => ({ru:name, en:name, it:name, fr:name, lat, lng});
const guestPoints = {bishkek:point("Bishkek",42.87,74.57), burana:point("Burana",42.74,75.25)};
const tourPoints = {...guestPoints,
  lookout:point("Private lookout",42.652817,75.435822),
  ledge:point("Private ledge",42.652922,75.435699),
  spring:point("Private spring",41.873199,76.918467),
};
const tourOnly = {checkpoint:point("Tour checkpoint",42.501824,75.677941)};
const routePoints = {...tourPoints,...tourOnly};
const tourRoutes = [{id:"loop",days:[{ids:["bishkek","checkpoint"]},{ids:["checkpoint","bishkek"]}]}];
const guides = [{id:"weekend",days:[{ids:["bishkek","lookout","burana"]}]}];
const hash = (ids, options) => new URL(sharedPath("ru",ids,options),"https://example.org").hash;
const xy = p => [p.lng,p.lat];

function load(name, imports) {
  const source = readFileSync(new URL("../lib/travel/"+name+".ts",import.meta.url),"utf8");
  assert.match(source,/import "server-only"/);
  const {outputText} = ts.transpileModule(source,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true,
  }});
  const loaded = {};
  new Function("exports","require",outputText)(loaded,id=>{
    if (id==="server-only") return {};
    assert.ok(Object.hasOwn(imports,id),"Unexpected dependency: "+id);
    return imports[id];
  });
  return loaded;
}

const catalog = {points:tourPoints,tourOnly};
const intent = {guestPoints,guides};
const locks = load("locked-pins",{"./map-intent":intent,"../trip-pdf/catalog.json":catalog});
const bend = [74.919,42.813];
async function travelRoads(ids,requestMissing) {
  assert.equal(requestMissing,false,"The guest view cannot send a trip to the external router");
  for (const id of ids) assert.ok(Object.hasOwn(guestPoints,id),"Private stop passed to road routing");
  return ids.slice(1).map((to,i)=>({
    from:ids[i],to,gaps:[],road:[xy(guestPoints[ids[i]]),bend,xy(guestPoints[to])],
  }));
}
const {sharedOverview} = load("shared-overview", {
  "./map-intent":intent,"./locked-pins":locks,"./shared-plan.mjs":{sharedRoute},"./roads":{travelRoads},
  "../trip-pdf/tour-routes":{routePoints,tourPoints,tourRoutes,tourStopIds},
});

test("legacy and compact public loops have identical pins, return visits and road bends",async()=>{
  const ids = ["bishkek","burana","bishkek"];
  const view = await sharedOverview(hash(ids));
  assert.deepEqual(view,await sharedOverview("#stops="+ids.join(",")));
  assert.deepEqual(view.ids,ids);
  assert.deepEqual(view.points,guestPoints);
  assert.deepEqual(view.segments.map(s=>[s.from,s.to,s.road[1]]),[
    ["bishkek","burana",bend],["burana","bishkek",bend],
  ]);
});

test("guest projection drops overnight choices and masks both approaches to each private stop",async()=>{
  const ids = ["bishkek","burana","lookout","spring","lookout","bishkek"];
  const view = await sharedOverview(hash(ids,{days:4,nights:[0,0,1,0,0,0],via:[[1,"1527121",2]]}));
  assert.deepEqual(view,await sharedOverview(hash(ids)));
  assert.deepEqual(Object.keys(view).sort(),["ids","points","segments"]);
  const [,,a,b] = view.ids;
  assert.notEqual(a,b);
  assert.deepEqual(view.ids,["bishkek","burana",a,b,a,"bishkek"]);
  assert.doesNotMatch(JSON.stringify(view),/lookout|spring|1527121|nights|booking|overnight|42\.652817|76\.918467/i);
  for(const [key,src] of [[a,tourPoints.lookout],[b,tourPoints.spring]]){
    assert.deepEqual(view.points[key],{...point("",...locks.lockedCell(src)),locked:true});
  }
  assert.equal(view.segments.length,ids.length-1);
  assert.deepEqual(view.segments[0].road[1],bend);
  for (const [i,segment] of view.segments.entries()) {
    if (!i) continue;
    const from = view.ids[i], to = view.ids[i+1];
    assert.equal(segment.approximate,true);
    assert.deepEqual([segment.from,segment.to],[from,to]);
    assert.deepEqual(segment.road,[xy(view.points[from]),xy(view.points[to])]);
    assert.deepEqual(segment.gaps,[]);
  }
});

test("an entirely locked route still has an anonymous outline",async()=>{
  const view = await sharedOverview("#stops=lookout,spring");
  assert.equal(view.ids.length,2);
  assert.ok(view.ids.every(id=>view.points[id].locked));
  assert.equal(view.segments[0].approximate,true);
  assert.doesNotMatch(JSON.stringify(view),/lookout|spring/i);
  assert.deepEqual(view,await sharedOverview("#stops=ledge,spring"),"Nearby private stops share one cell");
});

test("programme-only stops stay anonymous and require the complete matching tour",async()=>{
  const ids = tourStopIds(tourRoutes[0]);
  const tour = await sharedOverview(hash(ids,{tour:"loop"}));
  assert.ok(tour.points[tour.ids[1]].locked);
  assert.doesNotMatch(JSON.stringify(tour),/checkpoint|loop/i);
  assert.equal(await sharedOverview(hash(ids)),null);
  const guideIds = tourStopIds(guides[0]);
  assert.deepEqual(await sharedOverview(hash(guideIds,{guide:"weekend"})),await sharedOverview(hash(guideIds)));
});

test("malformed, unknown and mismatched invitations fail as a whole",async()=>{
  for(const value of ["","#plan=bad","#stops=constructor","#stops=bishkek,invalid",
    hash(["bishkek","invalid"]),hash(["burana","bishkek"],{guide:"weekend"}),
    hash(["bishkek","burana"],{tour:"loop"}),hash(["bishkek"],{tour:"missing"})]){
    assert.equal(await sharedOverview(value),null,value);
  }
});
