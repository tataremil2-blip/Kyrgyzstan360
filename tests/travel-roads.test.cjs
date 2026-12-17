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
const router = (fetch,uncached=[]) => {
  // Simulate new catalogue points before their local access roads are published.
  const metrics=Object.entries(require("../lib/travel/road-metrics.json"))
    .filter(([key])=>!key.split("/").some(id=>uncached.includes(id)));
  return load("lib/travel/roads.ts",fetch,{
    "../trip-pdf/tour-routes":tours,"./road-metrics.json":Object.fromEntries(metrics),
  }).travelRoads;
};

test("All guide itineraries and saved reverse legs use local roads",async()=>{
  let requests=0;
  const roads=router(()=>{requests++;throw Error()});
  for(const guide of [...catalog.guides,...require("../lib/travel/emil.json")]){
    const ids=guide.days.flatMap(d=>d.ids).filter((s,i,a)=>a[i-1]!==s);
    const result=await roads(ids);
    assert.equal(result.length,ids.length-1);
    result.forEach(({from,to,road,gaps,meters,seconds},i)=>{
      assert.deepEqual([from,to],[ids[i],ids[i+1]]);
      assert.ok(road.length>=2);
      assert.ok(meters>0 && seconds>0);
      const a=tours.pointCoordinates(from), b=tours.pointCoordinates(to);
      for(const gap of gaps){
        if(gap[0][0]===a[0])assert.deepEqual(gap,[a,road[0]]);
        else assert.deepEqual(gap,[road.at(-1),b]);
      }
      if(i)assert.ok(Math.hypot(...road[0].map((x,j)=>x-result[i-1].road.at(-1)[j]))<0.00002);
    });
  }
  assert.deepEqual((await roads(["burana","bishkek"]))[0].road,stored["bishkek/burana"].slice().reverse());
  assert.equal(requests,0);
});

test("Bishkek to Issyk-Kul reaches the actual beach parking with matching road metrics offline",async()=>{
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
  const [lake]=await roads(["bishkek","issyk"]);
  const metrics=require("../lib/travel/road-metrics.json");
  assert.deepEqual(lake.road,[...stored["bishkek/cholpon-ata"],...stored["cholpon-ata/issyk"]]);
  assert.equal(lake.meters,metrics["bishkek/cholpon-ata"][0]+metrics["cholpon-ata/issyk"][0]);
  assert.equal(lake.seconds,metrics["bishkek/cholpon-ata"][1]+metrics["cholpon-ata/issyk"][1]);
  assert.deepEqual(lake.gaps,[]);
  const trip=await roads(["bishkek","burana","issyk","karakol","issyk"]);
  assert.deepEqual(trip[1].road.at(-1),lake.road.at(-1));
  assert.deepEqual(trip[2].road[0],lake.road.at(-1));
  assert.deepEqual(trip[3].road.at(-1),lake.road.at(-1));
  assert.equal(requests,0);
});

test("Only the approach to a remote pin is dashed, in both directions and outside driving totals",async()=>{
  const roads=router(async()=>{throw Error("Offline")});
  const [out,back]=await roads(["naryn","kel-suu","naryn"]);
  const at=tours.pointCoordinates("kel-suu");
  assert.deepEqual(out.gaps,[[out.road.at(-1),at]]);
  assert.deepEqual(back.gaps,[[at,back.road[0]]]);
  assert.deepEqual([out.meters,out.seconds],require("../lib/travel/road-metrics.json")["naryn/kel-suu"]);
});

test("All ordered guest pairs have local roads and matching driving measurements",async()=>{
  const {guestOverview}=await import("../lib/travel/place-categories.mjs");
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
  for(const [a] of guestOverview)for(const [b] of guestOverview){
    if(a===b)continue;
    const [leg]=await roads([a,b]);
    assert.ok(leg.road?.length>2 && leg.meters>0 && leg.seconds>0,a+" → "+b);
    const first=leg.road[0],last=leg.road.at(-1);
    const near=(p,id)=>Math.hypot(...tours.pointCoordinates(id).map((x,i)=>x-p[i]))<0.001;
    assert.ok(near(first,a)||leg.gaps[0]?.[1]===first,a);
    assert.ok(near(last,b)||leg.gaps.at(-1)?.[0]===last,b);
  }
  assert.equal(requests,0);
  // A shorter international route over two borders is unsuitable here.
  const [south]=await roads(["tashrabat","sary-tash"]);
  assert.ok(south.road.some(([lng,lat])=>Math.abs(lng-72.805)<0.01&&Math.abs(lat-40.517)<0.01));
});

test("Full catalogue suggestions follow measured roads, including shared parking and genuine crossings",async()=>{
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
  for(const from of Object.keys(catalog.points)){
    for(const to of nextStops([from])){
      const [leg]=await roads([from,to]);
      assert.ok(leg.road?.length>=2 && leg.meters>=0 && leg.seconds>=0,from+" → "+to);
    }
  }
  const [same]=await roads(["altyn-arashan","altyn-arashan-hot-springs"]);
  assert.deepEqual(same.road[0],same.road.at(-1));
  assert.deepEqual([same.meters,same.seconds,same.gaps.length],[0,0,2]);
  const [glacier]=await roads(["suek-pass","kyzyl-asker-glacier"]);
  assert.ok(glacier.road.some(([x,y])=>Math.abs(x-76.424)<0.01&&Math.abs(y-41.496)<0.01));
  for(const to of ["lower-kolsai","kaindy"]){
    const [road]=await roads(["karakol",to]);
    assert.ok(road.road.some(([x,y])=>Math.abs(x-79.18176)<0.001&&Math.abs(y-42.80144)<0.001));
  }
  assert.equal(requests,0);
});

test("A long 24-stop itinerary stays below four megabytes",async()=>{
  const roads=router(async()=>{throw Error("Offline")});
  const ids=Array.from({length:24},(_,i)=>i%2?"lower-kolsai":"lenin-peak-panorama");
  const segments=await roads(ids);
  assert.ok(segments.every(leg=>leg.road?.length>100));
  assert.ok(Buffer.byteLength(JSON.stringify({segments}))<4000000);
});

test("Live custom legs preserve order, cache results and do not absorb the offset to a distant pin",async()=>{
  let requests=0;
  const roads=router(async url=>{
    requests++;
    const stops=url.split("driving/")[1].split("?")[0].split(";").map(s=>s.split(",").map(Number));
    stops[1][1]+=0.002;
    const legs=stops.slice(1).map((p,i)=>({distance:37000,duration:4500,steps:[{geometry:{type:"LineString",coordinates:[stops[i],p]}}]}));
    return Response.json({code:"Ok",routes:[{legs}]});
  },["kegeti-gorge"]);
  const ids=["bishkek","burana","kegeti-gorge","burana"];
  const trip=await roads(ids);
  assert.deepEqual(trip.map(s=>s.to),ids.slice(1));
  assert.deepEqual(trip[1].gaps.at(-1),[trip[1].road.at(-1),tours.pointCoordinates("kegeti-gorge")]);
  assert.deepEqual(trip[2].gaps[0],trip[1].gaps.at(-1).slice().reverse());
  assert.equal(trip[1].meters,37000);
  assert.equal(trip[1].seconds,4500);
  assert.deepEqual(trip[1].road[0],trip[0].road.at(-1));
  assert.deepEqual(await roads(ids),trip);
  assert.equal(requests,1);
});

test("Offline initial route follows the north shore. Unknown legs never get a straight line",async()=>{
  const roads=router(async()=>{throw Error("Offline")},["daroot-korgon"]);
  const trip=await roads(["bishkek","burana","issyk","karakol","daroot-korgon"]);
  assert.ok(trip.slice(0,3).every(s=>s.road.length>100));
  assert.deepEqual(trip[1].road.at(-1),trip[2].road[0]);
  assert.equal(trip[3].road,undefined);
  assert.deepEqual(trip[3].gaps,[]);
  assert.deepEqual(await roads([]),[]);
  assert.deepEqual(await roads(["bishkek"]),[]);
});

test("Guest itinerary metrics accompany the same road geometry",async()=>{
  const roads=router(async()=>{throw Error("Offline")},["daroot-korgon"]);
  const [first,missing]=await roads(["bishkek","burana","daroot-korgon"]);
  const [distance,time]=require("../lib/travel/road-metrics.json")["bishkek/burana"];
  assert.equal(first.meters,distance);
  assert.equal(first.seconds,time);
  assert.equal(missing.seconds,undefined);
});

test("A malformed routing response never turns into a straight line or travel time",async()=>{
  const roads=router(async()=>Response.json({code:"Ok",routes:[{legs:[{
    distance:1900,duration:120,steps:[{geometry:{type:"LineString",coordinates:[[0,0],[0,1]]}}],
  }]}]}),["eki-naryn"]);
  const [leg]=await roads(["naryn","eki-naryn"]);
  assert.deepEqual(leg,{from:"naryn",to:"eki-naryn",gaps:[]});
});

const {nextStops:nearest}=load("lib/travel/next-stops.ts");
const nextStops=ids=>nearest(ids,catalog.points);

test("Almaty offers the guide's choices in order on both guest and full maps",()=>{
  const {guestPoints,guestStops,mapIntent}=load("lib/travel/map-intent.ts");
  const expected=["charyn-canyon","kaindy","korday-border"];
  for(const places of [guestPoints,catalog.points]){
    assert.deepEqual(nearest(["almaty"],places),expected);
    assert.deepEqual(nearest(["bishkek","almaty"],places),expected);
    assert.deepEqual(nearest(["kaindy","almaty"],places),["charyn-canyon","korday-border","kegen-border"]);
    assert.deepEqual(nearest(["almaty","charyn-canyon","almaty"],places),["kaindy","korday-border","kegen-border"]);
  }
  for(const id of expected){
    assert.ok(guestStops(["almaty",id]));
    const intent="stops=almaty,"+id;
    assert.equal(mapIntent(intent),intent);
  }
  const {almaty,kaindy,bishkek}=guestPoints;
  assert.deepEqual(nearest(["almaty"],{almaty,bishkek,kaindy}),["kaindy","bishkek"]);
});

test("Almaty to Kaindy uses the direct access road and marks the final gap both ways",async()=>{
  let calls=0;
  const roads=router(()=>{calls++;throw Error("Offline")});
  const [out,back]=await roads(["almaty","kaindy","almaty"]);
  assert.equal(calls,0);
  assert.deepEqual(out.road,stored["almaty/kaindy"]);
  assert.deepEqual(back.road,out.road.slice().reverse());
  assert.deepEqual([out.meters,out.seconds],[271552.1,17301.7]);
  assert.deepEqual(out.road[0],stored["almaty/charyn-canyon"][0]);
  assert.deepEqual(out.road.at(-1),stored["kaindy/kegen-border"][0]);
  assert.deepEqual(out.gaps,[[out.road.at(-1),tours.pointCoordinates("kaindy")]]);
  assert.deepEqual(back.gaps,[[tours.pointCoordinates("kaindy"),back.road[0]]]);
});

test("Start, continue from the latest stop and reset without suggesting repeats",()=>{
  assert.deepEqual(nextStops([]),[]);
  const places={a:{lat:42,lng:74},b:{lat:42.1,lng:74},c:{lat:42,lng:74.1},
    d:{lat:42.3,lng:74},e:{lat:42,lng:74.2},f:{lat:42.4,lng:74}};
  assert.deepEqual(nearest(["a"],places),["c","b","e"]);
  assert.deepEqual(nearest(["a","d"],places),["f","b","c"]);
  assert.deepEqual(nearest(["a","d","a"],places),["c","b","e"]);
  assert.deepEqual(nextStops(Array(24).fill("almaty")),[]);
  for(const last of Object.keys(catalog.points)){
    const trip=["bishkek","chong-kemin","burana","charyn-canyon",last];
    const options=nextStops(trip);
    assert.equal(options.length,3,last);
    assert.equal(new Set(options).size,3);
    assert.ok(options.every(id=>Object.hasOwn(catalog.points,id)&&!trip.includes(id)));
  }
});
