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

// Car access points are deliberately different from attraction coordinates.
// Only the road should be in the response, even for a public attraction.
const access = {
  bishkek:[74.571,42.871],burana:[75.254,42.748],lookout:[75.43,42.651],
  ledge:[75.42,42.656],spring:[76.917,41.875],checkpoint:[75.674,42.502],
};
const bend = [74.919,42.813];
const requests = [];
async function travelRoads(ids,requestMissing) {
  assert.equal(requestMissing,false,"The guest view cannot send a trip to the external router");
  requests.push([...ids]);
  return ids.slice(1).map((to,i)=>{
    const from = ids[i];
    if (from==="burana" && to==="ledge") return {from,to,gaps:[]};
    return {
      from,to,meters:8740,seconds:550,drivingVia:[[75.649,42.531]],
      gaps:[[xy(routePoints[from]),access[from]],[access[to],xy(routePoints[to])]],
      road:[access[from],bend,access[to]],
    };
  });
}
const {sharedOverview} = load("shared-overview", {
  "./map-intent":{guides},"./shared-plan.mjs":{sharedRoute},"./roads":{travelRoads},
  "../trip-pdf/tour-routes":{routePoints,tourPoints,tourRoutes,tourStopIds},
});

test("legacy and compact public loops show one continuous road with the return trip",async()=>{
  const ids = ["bishkek","burana","bishkek"];
  const view = await sharedOverview(hash(ids));
  assert.deepEqual(view,await sharedOverview("#stops="+ids.join(",")));
  assert.deepEqual(view,{
    roads:[[access.bishkek,bend,access.burana,bend,access.bishkek]],incomplete:false,
  });
});

test("one ordered road request includes private stops and discloses no stops or overnight data",async()=>{
  const ids = ["bishkek","burana","lookout","spring","lookout","bishkek"];
  const start = requests.length;
  const view = await sharedOverview(hash(ids,{days:4,nights:[0,0,1,0,0,0],via:[[1,"1527121",2]]}));
  assert.deepEqual(requests.slice(start),[ids]);
  assert.deepEqual(view,await sharedOverview(hash(ids)));
  assert.deepEqual(view,{
    roads:[[access.bishkek,bend,access.burana,bend,access.lookout,bend,access.spring,bend,access.lookout,bend,access.bishkek]],
    incomplete:false,
  });
});

test("even a private-only route uses its actual road without POIs or walking approaches",async()=>{
  assert.deepEqual(await sharedOverview("#stops=lookout,spring"),{
    roads:[[access.lookout,bend,access.spring]],incomplete:false,
  });
});

test("an unmeasured leg splits the line instead of drawing a shortcut between attractions",async()=>{
  assert.deepEqual(await sharedOverview("#stops=bishkek,burana,ledge,spring"),{
    roads:[[access.bishkek,bend,access.burana],[access.ledge,bend,access.spring]],incomplete:true,
  });
  assert.deepEqual(await sharedOverview("#stops=burana,ledge"),{roads:[],incomplete:true});
});

test("a single stop never exposes a marker or a point disguised as a road",async()=>{
  const view = await sharedOverview(hash(["lookout"]));
  assert.deepEqual(view.roads,[]);
  assert.deepEqual(Object.keys(view).sort(),["incomplete","roads"]);
});

test("programme-only stops stay anonymous and require the complete matching tour",async()=>{
  const ids = tourStopIds(tourRoutes[0]);
  const tour = await sharedOverview(hash(ids,{tour:"loop"}));
  assert.deepEqual(tour,{
    roads:[[access.bishkek,bend,access.checkpoint,bend,access.bishkek]],incomplete:false,
  });
  assert.equal(await sharedOverview(hash(ids)),null);
  const guideIds = tourStopIds(guides[0]);
  assert.deepEqual(await sharedOverview(hash(guideIds,{guide:"weekend"})),await sharedOverview(hash(guideIds)));
});

test("malformed, unknown and mismatched invitations fail as a whole",async()=>{
  const start = requests.length;
  for(const value of ["","#plan=bad","#stops=constructor","#stops=bishkek,invalid",
    hash(["bishkek","invalid"]),hash(["burana","bishkek"],{guide:"weekend"}),
    hash(["bishkek","burana"],{tour:"loop"}),hash(["bishkek"],{tour:"missing"})]){
    assert.equal(await sharedOverview(value),null,value);
  }
  assert.equal(requests.length,start,"Invalid plans must be rejected before road lookup");
});
