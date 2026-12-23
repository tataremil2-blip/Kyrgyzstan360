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

test("camping pins retain off-road gaps and Kara-Koo connects directly to the panorama",async()=>{
  let requests=0;
  const roads=router(()=>{requests++;throw Error()});
  const south="issyk-kul-south-camp",north="issyk-kul-north-camp";
  const [shore]=await roads([south,north]);
  assert.deepEqual(shore.gaps,[
    [tours.pointCoordinates(south),[76.649786,42.261356]],
    [[76.883373,42.59976],tours.pointCoordinates(north)],
  ]);
  assert.equal(shore.meters,122881.4);
  const [there,back]=await roads(["kara-koo-pass","naryn-region-panorama","kara-koo-pass"]);
  assert.equal(there.meters,2682.3);
  assert.deepEqual(there.gaps,[]);
  assert.deepEqual(back.road,[...there.road].reverse());
  assert.equal(requests,0);
});

test("Rukh Ordo parking is used only when selected, in either direction",async()=>{
  const roads=router(()=>assert.fail("local roads only"));
  const parking=[77.096299,42.64835],centre="ruh-ordo";
  const usesParking=leg=>leg.road.some(([x,y])=>x===parking[0] && y===parking[1]);
  for (const [from,to] of [["issyk","kyrchyn-gorge"],["issyk","grigorievskoe-gorge"],
    ["cholpon-ata-petroglyphs","kyrchyn-gorge"],["karakol","cholpon-ata"],["issyk","chon-ak-suu-gorge"]]) {
    const direct=await roads([from,to,from],false);
    assert.equal(direct.length,2);
    assert.ok(direct.every(leg=>!usesParking(leg)));
    const [arrive,leave]=await roads([from,centre,to],false);
    assert.deepEqual(arrive.road.at(-1),parking);
    assert.deepEqual(leave.road[0],parking);
  }
});

test("Kyrchyn crosses Semyonovka and Chon-Ak-Suu without adding stops, in both directions",async()=>{
  const roads=router(()=>assert.fail("local roads only"));
  const k="kyrchyn-gorge",a="chon-ak-suu-gorge";
  const east=[77.526003,42.764167],upper=[77.443873,42.832022],west=[77.478252,42.756668];
  assert.deepEqual(tours.pointCoordinates("semenovka-gorge"),[77.52598808864256,42.76416153428268]);
  const {drivingPlan}=await import("../lib/travel/directions.mjs");
  for(const town of ["bishkek","cholpon-ata","issyk","cholpon-ata-petroglyphs"]){
    const ids=["karakol",k,town,k,"karakol"];
    const legs=await roads(ids,false);
    assert.deepEqual(legs.map(l=>l.to),ids.slice(1));
    assert.deepEqual(legs.map(l=>l.drivingVia),[[east],[upper,west],[west,upper],[east]]);
    const plan=drivingPlan(ids,legs);
    for(const [i,leg] of legs.entries()){
      const coords=leg.road.map(p=>p.join());
      assert.deepEqual(coords.filter((p,j)=>!j||p!==coords[j-1]).filter(p=>[east,upper,west].some(q=>q.join()===p)),
        leg.drivingVia.map(p=>p.join()));
      assert.equal(new URL(plan.legs[i].href).searchParams.get("waypoints"),
        leg.drivingVia.map(([x,y])=>y+","+x).join("|"));
    }
    const add=planAddition(ids.slice(0,3),a,roadOptions(catalog.points),catalog.points[a],legs.slice(0,2));
    assert.deepEqual(add.ids,["karakol",k,a,town]);
  }
  const [fromPass,toShore]=await roads([k,a,"cholpon-ata"],false);
  assert.deepEqual(fromPass.road.at(-1),west);
  assert.deepEqual(toShore.road[0],west);
  assert.deepEqual(fromPass.gaps.at(-1),[west,tours.pointCoordinates(a)]);
  assert.deepEqual(toShore.gaps,[[tours.pointCoordinates(a),west]]);
  assert.deepEqual(fromPass.drivingVia,[upper]);
});

test("Toktogul stops use separate approaches, and only the unmapped campsite approach is dashed",async()=>{
  const roads=router(()=>assert.fail("local road data only"));
  const view="toktogul-viewpoint",camp="toktogul-camp",town="kazarman";
  const [fromNorth,along,back,toTown]=await roads(["bishkek",camp,view,camp,town],false);
  const end=[72.974399,41.777268],start=[72.911182,41.742917],pin=tours.pointCoordinates(camp);
  assert.deepEqual(fromNorth.gaps,[[end,pin]]);
  assert.deepEqual(along.gaps,[[pin,end]]);
  assert.deepEqual(back.gaps,[[end,pin]]);
  assert.deepEqual(toTown.gaps,[[pin,end]]);
  assert.deepEqual(along.road.at(-1),start);
  assert.deepEqual(along.road.slice().reverse(),back.road);
  assert.equal(along.meters,6702.9);
  assert.equal(back.meters,along.meters);
  for(const leg of await roads([view,"osh",town,"osh",view],false)){
    assert.ok(leg.road.some(([x,y])=>Math.abs(x-73.285)<.01 && Math.abs(y-40.76)<.01));
  }
  const ids=["bishkek","sarychelek"];
  const options=roadOptions(load("lib/travel/map-intent.ts").guestPoints);
  for(const id of [camp,view]){
    const result=planAddition(ids,id,options,catalog.points[id],await roads(ids,false));
    assert.deepEqual(result.ids,["bishkek",id,"sarychelek"]);
  }
});

test("border posts connect to measured roads and the cliff viewpoint keeps its gap in either direction",async()=>{
  const roads=router(()=>assert.fail("expected local road data"));
  const post="sary-jaz-border-post",kaindy="kaindy-border-post",lookout="kok-kiya-river-viewpoint";
  const [toPost,fromPost]=await roads(["karakol",post,"enilchek"],false);
  assert.deepEqual(toPost.road.at(-1),fromPost.road[0]);
  assert.deepEqual([...toPost.gaps,...fromPost.gaps],[]);
  const [approach,inbound,outbound]=await roads(["naryn",kaindy,lookout,"kel-suu"],false);
  assert.deepEqual(approach.gaps,[]);
  assert.deepEqual(approach.road.at(-1),inbound.road[0]);
  const end=[76.509812,40.883883],pin=tours.pointCoordinates(lookout);
  assert.deepEqual(inbound.gaps,[[end,pin]]);
  assert.deepEqual(outbound.gaps[0],[pin,end]);
  assert.deepEqual([inbound.meters,outbound.meters],[28172.6,49010.6]);
  const [direct]=await roads([kaindy,"kel-suu"],false);
  assert.equal(direct.meters,61406.9);
  assert.ok(!direct.road.some(([x,y])=>x===end[0]&&y===end[1]));
});

test("Kok-Moynok has its own road access from Bishkek and Kochkor in both directions",async()=>{
  const roads=router(()=>assert.fail("expected local road data"));
  const id="kok-moynok-canyons",entrance=[75.82239,42.50866];
  const [inbound,south,north,outbound]=await roads(["bishkek",id,"kochkor",id,"bishkek"],false);
  for(const leg of [inbound,south,north,outbound]){
    assert.deepEqual(leg.to===id?leg.road.at(-1):leg.road[0],entrance);
    assert.deepEqual(leg.gaps,[]);
    assert.ok(!leg.road.some(([x,y])=>(x===75.814501&&y===42.598772)||(x===76.079198&&y===42.734876)));
  }
  assert.deepEqual([inbound.meters,south.meters,north.meters,outbound.meters],[161338.9,45971.3,45967.9,161448]);
});

test("Konorchek and Chong-Kemin have separate approaches from every other map stop",async()=>{
  const roads=router(()=>assert.fail("expected local road data"));
  const canyon="konorchek-access",valley="chong-kemin";
  const trailhead=[75.814501,42.598772],village=[76.079198,42.734876];
  for(const [to,end,other] of [[canyon,trailhead,village],[valley,village,trailhead]]){
    for(const from of Object.keys(catalog.points)){
      if(from===canyon||from===valley)continue;
      const [out,back]=await roads([from,to,from],false);
      assert.deepEqual(out.road.at(-1),end);
      assert.deepEqual(back.road[0],end);
      // The highway passes the canyon. Only the actual drop-off is a stop.
      for(const leg of [out,back]){
        assert.ok(!leg.road.some(([x,y])=>x===other[0]&&y===other[1]),leg.from+" → "+leg.to);
      }
    }
  }
});

test("Konorchek skips the valley detour unless selected and preserves directional mileage",async()=>{
  const roads=router(()=>assert.fail("expected local road data"));
  const canyon="konorchek-access",valley="chong-kemin";
  const [out,back]=await roads(["burana",canyon,"burana"],false);
  assert.deepEqual([out.meters,back.meters],[83522.1,98161.1]);
  const [first,second,third]=await roads(["burana",valley,canyon,valley],false);
  assert.deepEqual(first.road.at(-1),second.road[0]);
  assert.deepEqual(second.road.at(-1),third.road[0]);
  assert.deepEqual(third.road.at(-1),first.road.at(-1));
  assert.deepEqual([second.meters,third.meters],[33876.4,48853.1]);
  assert.equal(roadOptions(catalog.points).burana[canyon],out.meters);
});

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

test("Kara-Kamysh Waterfall uses the Yaryk-Tash track up to the guide's access point in both directions",async()=>{
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
  const waterfall="kara-kamysh-waterfall";
  const access=[72.05825275834988,41.8318216552772];
  const pin=tours.pointCoordinates(waterfall);
  const lakeParking=stored["sarychelek/kara-kamysh-lake"].at(-1);
  assert.deepEqual(pin,[72.0390981,41.8935061]);
  for(const from of ["sarychelek","kara-kamysh-lake","kuturma-pass","arslanbob","osh"]){
    const [out,back]=await roads([from,waterfall,from]);
    assert.deepEqual(out.road.at(-1),access);
    assert.deepEqual(out.gaps.at(-1),[access,pin]);
    assert.deepEqual(back.road[0],access);
    assert.deepEqual(back.gaps[0],[pin,access]);
    assert.deepEqual(back.road,out.road.slice().reverse());
    assert.ok(out.road.some(([x,y])=>x===72.0600225 && y===41.8233647));
    assert.ok(out.meters>54000 && out.seconds>0);
    assert.equal(out.meters,back.meters);
    if(from==="sarychelek"){
      // OSRM to Yaryk-Tash plus 2.17 km of track. Exclude the final gap.
      assert.ok(Math.abs(out.meters-54748)<1);
      assert.ok(Math.abs(out.seconds-15459)<1);
    }
    if(from==="kara-kamysh-lake") assert.deepEqual(out.road[0],lakeParking);
    if(from==="osh") assert.ok(out.road.some(([x])=>x>73.24));
  }
  assert.equal(requests,0);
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

test("All guest and full-map suggestions match driving metres from the last stop, even after visits",async()=>{
  const {guestPoints}=load("lib/travel/map-intent.ts");
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
  for(const from of Object.keys(catalog.points)){
    // Use the route planner as an independent oracle, including indirect drives
    // and different places using the same parking area. Never count dashed gaps.
    const ranked=[];
    for(const to of Object.keys(catalog.points)){
      if(from===to)continue;
      const [leg]=await roads([from,to]);
      assert.ok(leg.road?.length>=2 && Number.isFinite(leg.meters) && leg.meters>=0 && leg.seconds>=0,from+" → "+to);
      ranked.push({id:to,metres:Math.round(leg.meters*10)/10});
    }
    ranked.sort((a,b)=>a.metres-b.metres || a.id.localeCompare(b.id));
    for(const [mode,places] of [["full",catalog.points],["guest",guestPoints]]){
      if(!Object.hasOwn(places,from))continue;
      const allowed=ranked.map(stop=>stop.id).filter(id=>Object.hasOwn(places,id));
      for(const visited of [0,1,3,22,23,Math.min(58,allowed.length-3)]){
        const route=[...allowed.slice(0,visited),from];
        const expected=allowed.slice(visited,visited+3);
        const row=roadOptions(places)[from];
        assert.ok(Object.keys(row).every(k=>Object.hasOwn(places,k)));
        for(const id of expected)assert.equal(row[id],ranked.find(p=>p.id===id).metres);
        assert.equal(expected.length,3);
        assert.deepEqual(nearest(route,places),expected,mode+" from "+from+" after "+visited+" stops");
      }
      const full=Array.from({length:60},(_,i)=>allowed[i%allowed.length]);
      assert.deepEqual(nearest(full,places),[]);
    }
  }
  assert.equal(requests,0);
});

test("Measured roads support shared parking and genuine crossings",async()=>{
  let requests=0;
  const roads=router(async()=>{requests++;throw Error("Offline")});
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

test("60 stops keep every leg in order and each road response below four megabytes",async()=>{
  const {roadBatches}=await import("../lib/travel/directions.mjs");
  const roads=router(async()=>{throw Error("Offline")});
  const ids=Array.from({length:60},(_,i)=>i%2?"lower-kolsai":"lenin-peak-panorama");
  const parts=await Promise.all(roadBatches(ids).map(roads));
  assert.equal(parts.length,3);
  for(const segments of parts){
    assert.ok(segments.every(leg=>leg.road?.length>100));
    assert.ok(Buffer.byteLength(JSON.stringify({segments}))<4000000);
  }
  const totals=legs=>legs.map(({from,to,meters,seconds})=>[from,to,meters,seconds]);
  assert.deepEqual(totals(parts.flat()),totals(await roads(ids)));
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

const {nextStops:recommend,planAddition,roadOptions:unpack}=load("lib/travel/next-stops.ts");
const optionsCache=new WeakMap();
function roadOptions(places){
  if(!optionsCache.has(places))optionsCache.set(places,unpack(roadTable(places)));
  return optionsCache.get(places);
}
const {roadTable}=load("lib/travel/roads.ts",undefined,{"../trip-pdf/tour-routes":tours});
const nearest=(ids,places)=>recommend(ids,roadOptions(places));
const nextStops=ids=>nearest(ids,catalog.points);

test("only the selected stop splits the shortest detour on a 15-stop loop, preserving Bishkek at both ends",async()=>{
  const ids=Object.freeze(["bishkek","burana","chong-kemin","kochkor","kalmak-ashuu-pass","sonkol","naryn",
    "tashrabat","kel-suu","tosor-pass","skazka-canyon","barskoon-waterfall","karakol","cholpon-ata","bishkek"]);
  const options=roadOptions(catalog.points);
  const roads=router(()=>assert.fail("local distances only"));
  const segments=await roads(ids,false);
  for(const [id,index] of [["kok-moynok-canyons",3],["33-parrots-pass",6],["seven-bulls",12]]){
    const expected=ids.toSpliced(index,0,id);
    for(const geometry of [segments,[]]){
      assert.deepEqual(planAddition(ids,id,options,catalog.points[id],geometry),{ids:expected,between:index});
    }
    const updated=await roads(expected,false);
    assert.equal(updated.length,15);
    const extra=updated.reduce((m,l)=>m+l.meters,0)-segments.reduce((m,l)=>m+l.meters,0);
    assert.ok(extra<options.bishkek[id]);
    assert.deepEqual(updated.map(l=>l.to),expected.slice(1));
  }
  assert.equal(ids.length,15);
});

test("a guest can insert a visible pass, deliberately return to town, or extend an unfinished drive",async()=>{
  const {guestPoints}=load("lib/travel/map-intent.ts");
  const options=roadOptions(guestPoints);
  const roads=router(()=>assert.fail("no external routing"));
  const loop=["bishkek","kochkor","sonkol","naryn","bishkek"];
  const segments=await roads(loop,false);
  const add=(ids,id,legs=[])=>planAddition(ids,id,options,catalog.points[id],legs);
  assert.deepEqual(add(loop,"33-parrots-pass",segments).ids,loop.toSpliced(3,0,"33-parrots-pass"));
  assert.deepEqual(add(loop.slice(0,-1),"bishkek"),{ids:loop});
  assert.deepEqual(add(loop,"osh",segments),{ids:[...loop,"osh"]});
  assert.equal(add(loop,"kok-moynok-canyons",segments),null);
  assert.equal(add(loop,"bishkek"),null);
  assert.deepEqual(add([],"bishkek"),{ids:["bishkek"]});
  assert.deepEqual(add(["bishkek"],"kochkor"),{ids:["bishkek","kochkor"]});
  assert.deepEqual(add(["bishkek","kochkor"],"naryn"),{ids:["bishkek","kochkor","naryn"]});
  const long=Array.from({length:59},(_,i)=>i%2?"karakol":"bishkek");
  const full=add(long,"cholpon-ata");
  assert.equal(full.ids.length,60);
  assert.ok(full.between);
  assert.equal(add(full.ids,"burana"),null);
});

test("insertion respects actual road bends, asymmetric costs, shared parking and missing data",()=>{
  const ids=["a","b","c"], point={lat:42,lng:76};
  const legs=[
    {from:"a",to:"b",road:[[75,42],[75,43],[77,43],[77,42]]},
    {from:"b",to:"c",road:[[77,42],[76,42],[75,41]]}
  ];
  const options={a:{b:150000,x:70000},b:{c:130000,x:75000},c:{x:85000},x:{b:80000,c:56000}};
  const add=(segments=legs)=>planAddition(ids,"x",options,point,segments);
  assert.deepEqual(add(),{ids:["a","b","x","c"],between:2});
  assert.equal(add([]).between,1);
  options.x.c=55000;
  assert.equal(add([]).between,1); // first equal-cost leg
  options.b.x=0;
  options.x.c=130000;
  assert.equal(add().between,2);
  delete options.b.c;
  assert.deepEqual(add(),{ids:["a","b","c","x"]});
  assert.equal(planAddition(ids,"missing",options,point,legs),null);
});

test("Almaty ranks the actual road distances and open stops remain shareable",()=>{
  const {guestPoints,guestStops,mapIntent}=load("lib/travel/map-intent.ts");
  assert.deepEqual(nearest(["almaty"],guestPoints),["charyn-canyon","korday-border","bishkek"]);
  assert.deepEqual(nearest(["almaty"],catalog.points),["charyn-canyon","korday-border","frunze-museum"]);
  assert.deepEqual(nearest(["charyn-canyon"],guestPoints),["kaindy","kegen-border","ala-too-resort"]);
  assert.deepEqual(nearest(["tashrabat"],catalog.points),["mels-pass","koshoy-korgon","at-bashy"]);
  assert.deepEqual(nearest(["cholpon-ata"],guestPoints),["issyk","chon-ak-suu-gorge","kochkor"]);
  assert.deepEqual(nearest(["almaty","charyn-canyon","almaty"],guestPoints),["korday-border","bishkek","kaindy"]);
  for(const id of ["charyn-canyon","korday-border","bishkek","kaindy"]){
    assert.ok(guestStops(["almaty",id]));
    const intent="stops=almaty,"+id;
    assert.equal(mapIntent(intent),intent);
  }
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

test("An unknown connection is never filled by a nearby pin or a hidden point",()=>{
  assert.deepEqual(nextStops([]),[]);
  assert.deepEqual(nextStops(["unknown"]),[]);
  const {almaty,kaindy,bishkek}=catalog.points;
  const subset={almaty,kaindy,bishkek,unknown:{...almaty}};
  assert.deepEqual(nearest(["unknown"],subset),[]);
  assert.deepEqual(nearest(["almaty"],subset),["bishkek","kaindy"]);
  assert.deepEqual(nearest(["bishkek","kaindy","almaty"],subset),[]);
  assert.deepEqual(nearest(["almaty"],{kaindy,bishkek}),[]);
});

test("Eagle hunting has its own approach from either side of Bokonbaevo and never forces a detour",async()=>{
  const town="bokonbaevo",show="eagle-hunting",west="ak-sai-canyons";
  const drive=router(()=>assert.fail("local roads only"));
  const entrance=[76.960481,42.116399],pin=tours.pointCoordinates(show);
  for(const id of [west,"kyzyl-tuu",town,"kochkor","naryn","koshoy-korgon"]){
    const [inbound,outbound]=await drive([id,show,id],false);
    assert.deepEqual(inbound.road.at(-1),entrance);
    assert.deepEqual(outbound.road[0],entrance);
    assert.deepEqual(inbound.gaps.at(-1),[entrance,pin]);
    assert.deepEqual(outbound.gaps[0],[pin,entrance]);
    if(id!==town)assert.ok(!inbound.road.some(([x])=>x>76.99));
  }
  const [direct]=await drive([west,town],false);
  assert.equal(direct.meters,14427.6);
  assert.deepEqual(direct.road,stored[west+"/"+town]);
  const [short]=await drive([town,show],false);
  assert.equal(short.meters,3177.6);
});
