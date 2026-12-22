import test from "node:test";
import assert from "node:assert/strict";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import ts from "typescript";
import {renderToStaticMarkup} from "react-dom/server";
import {drivingPlan,roadBatches} from "../lib/travel/directions.mjs";

const load = createRequire(import.meta.url);
const {points} = load("../lib/trip-pdf/catalog.json");
const roads = load("../lib/travel/roads.json").legs;
const commercial = load("../lib/trip-pdf/commercial-roads.json");
const stored = id => roads[id] ?? commercial.legs[id]?.coords;
const coords = ([lng,lat]) => lat+","+lng;

function legs(ids, road) {
  return ids.slice(1).map((to,i) => {
    const from = ids[i];
    const path = road ? road(from,to) : stored(from+"/"+to) ?? stored(to+"/"+from)?.slice().reverse();
    return {from,to,road:path,meters:1000,seconds:120};
  });
}

function decode(href) {
  const url = new URL(href);
  assert.equal(url.origin+url.pathname,"https://www.google.com/maps/dir/");
  assert.ok(href.length <= 2048);
  const query = url.searchParams;
  assert.equal(query.get("api"),"1");
  assert.equal(query.get("travelmode"),"driving");
  const via = query.get("waypoints")?.split("|") ?? [];
  assert.ok(via.length <= 3);
  return [query.get("origin"),...via,query.get("destination")];
}

test("Road endpoints are handed off as latitude,longitude, including the return visit",()=>{
  const ids = ["bishkek","alaarcha","bishkek"];
  const segments = legs(ids);
  const plan = drivingPlan(ids,segments);
  assert.equal(plan.complete,true);
  assert.equal(plan.parts.length,1);
  assert.equal(plan.minutes,4);
  assert.equal(plan.meters,2000);
  const [start,end] = [segments[0].road[0],segments[0].road.at(-1)].map(coords);
  assert.notEqual(start,points.bishkek.lat+","+points.bishkek.lng);
  assert.deepEqual(decode(plan.parts[0].href),[start,end,start]);
  assert.deepEqual(plan.legs.map(l=>decode(l.href)),[[start,end],[end,start]]);
});

test("Road batches and mobile links retain stop order and share an endpoint for lengths 2–60",()=>{
  const coord = id => [74+Number(id)/1000,42];
  for(let n=2;n<=60;n++) {
    const ids = Array.from({length:n},(_,i)=>String(i%7));
    const batches=roadBatches(ids);
    assert.ok(batches.every((b,i)=>b.length>=2 && (!i || b[0]===batches[i-1].at(-1))));
    assert.deepEqual(batches.flatMap((b,i)=>b.slice(i?1:0)),ids);
    const plan = drivingPlan(ids,legs(ids,(a,b)=>[coord(a),coord(b)]));
    assert.equal(plan.parts.length,Math.ceil((n-1)/4));
    assert.equal(plan.legs.length,n-1);
    const reconstructed = [];
    for(const part of plan.parts) {
      const stops = decode(part.href);
      if(stops.length > 3) assert.match(part.href,/%7C/);
      if(reconstructed.length) assert.equal(stops.shift(),reconstructed.at(-1));
      reconstructed.push(...stops);
      assert.equal(part.end,reconstructed.length-1);
    }
    assert.deepEqual(reconstructed,ids.map(id=>coords(coord(id))));
  }
});

test("Kyrchyn approach coordinates shape Google links without becoming visits or split points",()=>{
  const ids=["bishkek","issyk","kyrchyn-gorge","karakol","jyrgalan","karakol"];
  const point=id=>[points[id].lng,points[id].lat];
  const trip=legs(ids,(a,b)=>[point(a),point(b)]);
  const approach=[77.478252,42.756668], exit=[77.522712,42.769419];
  trip[1].drivingVia=[approach];
  trip[2].drivingVia=[exit,[77.55,42.73]];
  const plan=drivingPlan(ids,trip);
  assert.equal(plan.complete,true);
  assert.equal(plan.meters,5000);
  assert.equal(plan.minutes,10);
  const ranges=items=>items.map(l=>[l.start,l.end]);
  assert.deepEqual(ranges(plan.legs),[[0,1],[1,2],[2,3],[3,4],[4,5]]);
  assert.deepEqual(ranges(plan.parts),[[0,2],[2,4],[4,5]]);
  const [a,b,c,d,e]=ids.map(point);
  assert.deepEqual(plan.parts.map(l=>decode(l.href)),[
    [a,b,approach,c], [c,exit,[77.55,42.73],d,e], [e,d]
  ].map(part=>part.map(coords)));
  assert.deepEqual(decode(plan.legs[1].href),[b,approach,c].map(coords));
  assert.deepEqual(decode(plan.legs[2].href),[c,exit,[77.55,42.73],d].map(coords));
});

test("Missing and disconnected roads keep real visit indices after routing waypoints",()=>{
  const ids=["a","b","c","d","e"];
  const trip=legs(ids,(a,b)=>[[74+ids.indexOf(a),42],[74+ids.indexOf(b),42]]);
  trip[0].drivingVia=[[74.2,42],[74.7,42]];
  trip[2].drivingVia=[[76.5,42]];
  trip[3].road[0]=[77.5,42];
  for(const drivingVia of [[[75,91]],Array(4).fill([75.5,42]),"invalid"]){
    trip[1].drivingVia=drivingVia;
    const plan=drivingPlan(ids,trip);
    assert.deepEqual(plan.missing,[1]);
    assert.deepEqual(plan.transfers,[3]);
    assert.deepEqual(plan.parts.map(p=>[p.start,p.end]),[[0,1],[2,3],[3,4]]);
    assert.deepEqual(decode(plan.parts[1].href),["42,76","42,76.5","42,77"]);
    assert.deepEqual(decode(plan.parts[2].href),["42,77.5","42,78"]);
  }
});

test("A shared car park adds no driving time and does not erase the rest of a trip",()=>{
  const ids=["a","b","c"];
  const trip=legs(ids,a=>a==="a"?[[74,42],[75,42]]:[[75,42],[75,42]]);
  Object.assign(trip[1],{meters:0,seconds:0});
  const plan=drivingPlan(ids,trip);
  assert.equal(plan.complete,true);
  assert.equal(plan.minutes,2);
  assert.equal(plan.meters,1000);
  trip[1].road[1]=[76,42];
  assert.equal(drivingPlan(ids,trip).minutes,0);
});

test("Missing legs never receive links, join two parts, or contribute time and distance",()=>{
  const ids = ["a","b","c","d","e","f","g","h"];
  const coord = id => [74+ids.indexOf(id),42];
  const segments = legs(ids,(a,b)=>[coord(a),coord(b)]);
  for(const index of [0,1,3,4,5,6]) {
    const partial = segments.map((s,i)=>i===index?{...s,road:undefined}:s);
    const plan = drivingPlan(ids,partial);
    assert.equal(plan.complete,false);
    assert.deepEqual(plan.missing,[index]);
    assert.equal(plan.meters,6000);
    assert.equal(plan.minutes,0);
    for(const part of [...plan.parts,...plan.legs]) {
      assert.ok(part.end<=index || part.start>index);
      assert.deepEqual(decode(part.href),ids.slice(part.start,part.end+1).map(id=>coords(coord(id))));
    }
  }
  assert.deepEqual(drivingPlan(ids,[]).parts,[]);
  assert.deepEqual(drivingPlan(["a"],[]).parts,[]);
  assert.deepEqual(drivingPlan([],[]).parts,[]);
});

test("Mismatched segments, malformed roads, missing duration and different access roads are handled separately",()=>{
  const ids = ["a","b","c"];
  const segments = legs(ids,(a)=>a==="a"?[[73,42],[74,42]]:[[74,42],[75,42]]);
  for(const road of [[],null,[[74,42]],[[74,42],[75,NaN],[76,42]],[[74,42],[181,42]]]){
    assert.deepEqual(drivingPlan(ids,[segments[0],{...segments[1],road}]).missing,[1]);
  }
  assert.deepEqual(drivingPlan(ids,segments.slice().reverse()).parts,[]);
  assert.deepEqual(drivingPlan(ids,segments.slice(0,1)).missing,[1]);
  assert.equal(drivingPlan(ids,[segments[0],{...segments[1],seconds:null}]).minutes,0);
  const split = drivingPlan(ids,[segments[0],{...segments[1],road:[[74.5,42],[75,42]]}]);
  assert.deepEqual(split.transfers,[1]);
  assert.equal(split.complete,false);
  assert.equal(split.minutes,0);
  assert.deepEqual(split.parts.map(p=>decode(p.href)),[["42,73","42,74"],["42,74.5","42,75"]]);
});

test("All authored and commercial trips preserve every visit using local road geometry",()=>{
  const routes = [...load("../lib/travel/emil.json"),...load("../lib/trip-pdf/catalog.json").guides,
    ...load("../lib/trip-pdf/tour-routes.json")];
  for(const route of routes) {
    const ids = route.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1]);
    const segments = legs(ids);
    const plan = drivingPlan(ids,segments);
    assert.deepEqual(plan.missing,[],route.id);
    if(route.id==="highland-loop"){
      assert.ok(plan.complete);
      assert.equal(plan.parts.length,9);
      assert.equal(decode(plan.parts[0].href)[0],decode(plan.parts.at(-1).href).at(-1));
    }
    assert.equal(plan.legs.length,ids.length-1);
    for(const part of plan.parts) {
      // Shared boundaries use the exact arrival coordinate of the preceding
      // leg, even when the stored next start differs by a fraction of a metre.
      const origin = !part.start || plan.transfers.includes(part.start)
        ? segments[part.start].road[0] : segments[part.start-1].road.at(-1);
      assert.deepEqual(decode(part.href),[coords(origin),
        ...segments.slice(part.start,part.end).map(leg=>coords(leg.road.at(-1)))],route.id);
    }
  }
});

// Render the response state in isolation. No emails, accounts, Google requests or live route calls.
function render(ids,segments,lang) {
  const code = ts.transpileModule(readFileSync("app/[lang]/my-travel/TravelMap.tsx","utf8"),{
    fileName:"TravelMap.tsx", compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
  }).outputText;
  const out = {};
  const modules = {
    react:{useEffect:()=>{},useMemo:fn=>fn(),useCallback:fn=>fn,useState:()=>[{ids,segments}],useRef:current=>({current})},
    "@/lib/trip-pdf/tour-routes":{tourPoints:points,pointCoordinates:id=>[points[id].lng,points[id].lat]},
    "@/lib/trip-pdf/commercial-roads.json":commercial,
    "@/lib/travel/directions.mjs":{drivingPlan,roadBatches},
    "./directions.css":{}
  };
  new Function("exports","require",code)(out,k=>modules[k]??load(k));
  const result=out.useTravelRoads(ids,lang,points,"account");
  return {...result,html:renderToStaticMarkup(result.directions)};
}

test("Bilingual map notices label missing visits and access gaps, with separate directions for mapped legs",()=>{
  const ids = ["bishkek","burana","osh"];
  const segments = legs(ids);
  segments[0].gaps=[[segments[0].road.at(-1),[points.burana.lng,points.burana.lat]]];
  segments[1].road=undefined;
  for(const lang of ["ru","en"]){
    const {html,complete,minutes,roadMeters}=render(ids,segments,lang);
    assert.equal(roadMeters,undefined);
    assert.equal(complete,false);
    assert.equal(minutes,0);
    assert.match(html,lang==="ru"?/Не удалось проложить путь/:/No route found/);
    assert.ok(html.includes("2. "+points.burana[lang]+" → 3. "+points.osh[lang]));
    assert.match(html,lang==="ru"?/Пунктир — бездорожье/:/Dashed line — off-road/);
    assert.doesNotMatch(html,/km-gap-list|≈ 180/);
    assert.ok(html.indexOf("km-road-warning")<html.indexOf("km-route-parts"));
    assert.match(html,/rel="noopener noreferrer"/);
    assert.equal((html.match(/maps\/dir\//g)??[]).length,1);
  }
});

test("One closed Google Maps control contains the whole route, all legs and guidance",()=>{
  const roundTrip=["bishkek","burana","chong-kemin","kochkor","kalmak-ashuu-pass","sonkol",
    "mels-pass","tashrabat","kel-suu","tosor-pass","altyn-arashan","bishkek"];
  const point=id=>[points[id].lng,points[id].lat];
  for(const lang of ["ru","en"])for(const ids of [roundTrip.slice(0,2),roundTrip.slice(0,4),roundTrip]){
    const segments=legs(ids,(a,b)=>[point(a),point(b)]);
    const {html}=render(ids,segments,lang);
    const label=lang==="ru"?"Открыть в Google Maps":"Open in Google Maps";
    assert.equal((html.match(/<details/g)??[]).length,1);
    assert.ok(html.includes('<details class="km-route-parts"><summary>'+label+'</summary><nav'));
    assert.ok(html.endsWith('</nav></details></div>'));
    assert.match(html,lang==="ru"?/Google Maps пересчитает/:/Google Maps recalculates/);
    assert.doesNotMatch(html,/km-gap-zoom/);
    const {parts,legs:visits}=drivingPlan(ids,segments);
    const expected=visits.length>parts.length?[...parts,...visits]:parts;
    const links=[...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1].replaceAll("&amp;","&"));
    assert.deepEqual(links,expected.map(link=>link.href));
  }
  const ids=roundTrip.slice(0,2);
  assert.doesNotMatch(render(ids,[],"ru").html,/km-route-parts/);
});

test("A complete driving plan supplies unrounded road metres to the budget, including the return leg",()=>{
  const ids=["bishkek","alaarcha","bishkek"];
  const sections=legs(ids);
  sections[0].meters=27588;
  sections[1].meters=27943;
  assert.equal(render(ids,sections,"ru").roadMeters,55531);
  sections[1].road=[[73,42],[74,42]];
  assert.equal(render(ids,sections,"en").roadMeters,undefined);
});
