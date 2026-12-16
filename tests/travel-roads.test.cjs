const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../lib/trip-pdf/catalog.json");
const stored = require("../lib/travel/roads.json").legs;
const {createRequire} = require("node:module");
const path = require("node:path");
const fs = require("node:fs");
const ts = require("typescript");

function load(file, fetch, stubs = {}) {
  const local = createRequire(path.resolve(file));
  const code = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.CommonJS, esModuleInterop:true}
  }).outputText;
  const output = {};
  new Function("exports","require","fetch",code)(output, name => stubs[name] ?? local(name), fetch);
  return output;
}
const tours = load("lib/trip-pdf/tour-routes.ts");
const router = fetch => load("lib/travel/roads.ts",fetch,{"../trip-pdf/tour-routes":tours}).travelRoads;

test("All guide itineraries and saved reverse legs use local roads",async()=>{
  let requests=0;
  const roads=router(()=>{requests++;throw Error()});
  for(const guide of [...catalog.guides,...require("../lib/travel/emil.json")]){
    const ids=guide.days.flatMap(d=>d.ids).filter((s,i,a)=>a[i-1]!==s);
    const result=await roads(ids);
    assert.equal(result.length,ids.length-1);
    result.forEach(({from,to,road,gaps},i)=>{
      assert.deepEqual([from,to],[ids[i],ids[i+1]]);
      assert.ok(road.length>=2);
      assert.deepEqual(gaps,[]);
      if(i)assert.ok(Math.hypot(...road[0].map((x,j)=>x-result[i-1].road.at(-1)[j]))<0.00002);
    });
  }
  assert.deepEqual((await roads(["burana","bishkek"]))[0].road,stored["bishkek/burana"].slice().reverse());
  assert.equal(requests,0);
});

test("Lake parking is routed in order, reuses results and preserves return visits",async()=>{
  let requests=0;
  const roads=router(async url=>{
    requests++;
    const stops=url.split("driving/")[1].split("?")[0].split(";").map(s=>s.split(",").map(Number));
    const legs=stops.slice(1).map((p,i)=>({steps:[{geometry:{type:"LineString",coordinates:[stops[i],p]}}]}));
    return Response.json({code:"Ok",routes:[{legs}]});
  });
  const ids=["bishkek","burana","issyk","karakol","issyk"];
  const trip=await roads(ids);
  assert.deepEqual(trip.map(s=>s.to),ids.slice(1));
  assert.deepEqual(trip[1].road.at(-1),tours.pointCoordinates("issyk"));
  assert.deepEqual(trip[1].road[0],trip[0].road.at(-1));
  assert.deepEqual(await roads(ids),trip);
  assert.equal(requests,1);
});

test("Offline initial route follows the north shore. Unknown legs never get a straight line",async()=>{
  const roads=router(async()=>{throw Error("Offline")});
  const trip=await roads(["bishkek","burana","issyk","karakol","osh"]);
  assert.ok(trip.slice(0,3).every(s=>s.road.length>100));
  assert.deepEqual(trip[1].road.at(-1),trip[2].road[0]);
  assert.equal(trip[3].road,undefined);
  assert.deepEqual(trip[3].gaps,[]);
  assert.deepEqual(await roads([]),[]);
  assert.deepEqual(await roads(["bishkek"]),[]);
});

test("Guest itinerary metrics accompany the same road geometry",async()=>{
  const roads=router(async()=>{throw Error("Offline")});
  const [first,missing]=await roads(["bishkek","burana","osh"]);
  const [distance,time]=require("../lib/travel/road-metrics.json")["bishkek/burana"];
  assert.equal(first.meters,distance);
  assert.equal(first.seconds,time);
  assert.equal(missing.seconds,undefined);
});

const {nextStops}=load("lib/travel/next-stops.ts");
test("Start, continue from the latest stop and reset without suggesting repeats",()=>{
  assert.deepEqual(nextStops([]),[]);
  assert.deepEqual(nextStops(["almaty"]),["korday-border","charyn-canyon","lower-kolsai"]);
  assert.deepEqual(nextStops(["almaty","charyn-canyon"]),["lower-kolsai","kaindy","kegen-border"]);
  assert.equal(nextStops(["almaty","korday-border"])[0],"bishkek");
  assert.equal(nextStops(["almaty","charyn-canyon","lower-kolsai","kaindy","kegen-border"])[0],"karakol");
  assert.deepEqual(nextStops(Array(24).fill("almaty")),[]);
  for(const last of Object.keys(catalog.points)){
    const trip=["bishkek","chong-kemin","burana","charyn-canyon",last];
    const options=nextStops(trip);
    assert.equal(options.length,3,last);
    assert.equal(new Set(options).size,3);
    assert.ok(options.every(id=>Object.hasOwn(catalog.points,id)&&!trip.includes(id)));
  }
});
