import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";
import * as xml from "../lib/travel/export.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";
import {stopLimit} from "../lib/travel/route-stops.mjs";

const require=createRequire(import.meta.url);
const source=readFileSync(new URL("../app/api/map-premium/route.ts",import.meta.url),"utf8");
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText;
const origin="https://map-test.example";
const catalog=require("../lib/trip-pdf/catalog.json");
const tours=require("../lib/trip-pdf/tour-routes.json");
const a="a".repeat(64),b="b".repeat(64);
function fixture(){
  let account,active;
  const storage=new Map();
  const mocks={
    "travel/session":{travelSession:async()=>({active,account})},
    "travel/production":{trustedOrigin:url=>url===origin},
    "travel/cloud":{Reject:class extends Error{},limit:async()=>{},read:async key=>({value:storage.get(key)}),
      change:async(key,fn)=>{const value=fn(storage.get(key));storage.set(key,value);return value}},
    "travel/roads":{travelRoads:async ids=>ids.slice(1).map((to,i)=>({from:ids[i],to,gaps:[]}))},
    "trip-pdf/tour-routes":{tourPoints:catalog.points,routePoints:{...catalog.points,...catalog.tourOnly},
      getTourRoute:id=>tours.find(t=>t.id===id),tourStopIds},
    "travel/export.mjs":xml,"travel/route-stops.mjs":{stopLimit}
  };
  const exports={};
  new Function("exports","require",compiled)(exports,id=>mocks[id.slice(6)]??require("../"+id.slice(2)));
  return {as:(id,premiumUntil=Date.now()+100000,props={},enabled=true)=>{account=id?{id,premiumUntil,expires:Date.now()+90000,...props}:null;active=enabled},
    call:(action,fields={})=>{
      const body=JSON.stringify({action,lang:"en",owner:account?.id,...fields});
      return exports.POST(Object.assign(new Request(origin+"/api/map-premium",{method:"POST",body,
        headers:{origin,"content-type":"application/json","content-length":String(Buffer.byteLength(body))}}),{nextUrl:{origin}}));
    }};
}
test("every premium action rejects guests, inactive, expired and switched accounts",async()=>{
  const {as,call}=fixture();
  for(const action of ["check","sync","kml","gpx","size","pack"]){
    as(null);assert.equal((await call(action)).status,401);
    as(a,0);assert.equal((await call(action)).status,403);
    as(a,Date.now()-1);assert.equal((await call(action)).status,403);
    as(a,undefined,{expires:Date.now()-1});assert.equal((await call(action)).status,403);
    as(a,undefined,{},false);assert.equal((await call(action)).status,403);
    as(b);assert.equal((await call(action,{owner:a})).status,403);
  }
});
test("trial members can use all Premium tools only through the earlier of the session and access ends",async()=>{
  const {as,call}=fixture();
  const end=Date.now()+60000;
  as(a,end,{freeAccess:true,mapAccessUntil:end});
  const routes=[["bishkek","burana"]];
  for(const action of ["check","sync","size","pack","kml","gpx"]){
    const response=await call(action,{routes,scope:"all",edits:{}});
    assert.equal(response.status,200,action);
    if(["check","sync","pack"].includes(action))assert.equal((await response.json()).until,end);
  }
  as(a,end,{freeAccess:true,mapAccessUntil:end,expires:end-10000});
  assert.equal((await (await call("check")).json()).until,end-10000);
});
test("favorite updates merge without cross-account reads",async()=>{
  const {as,call}=fixture();
  as(a);
  for(const edits of [{bishkek:true},{burana:true},{burana:true},{bishkek:false}])assert.equal((await call("sync",{edits})).status,200);
  assert.deepEqual((await (await call("sync",{edits:{}})).json()).stars,["burana"]);
  as(b);
  assert.deepEqual((await (await call("sync",{edits:{}})).json()).stars,[]);
  assert.equal((await call("sync",{edits:{invalid:true}})).status,400);
});
test("package size, private responses, route validation and real catalogue exports",async()=>{
  const {as,call}=fixture();as(a);
  const routes=[["bishkek","burana"]];
  const {bytes}=await (await call("size",{routes})).json();
  const res=await call("pack",{routes});
  assert.equal(res.headers.get("cache-control"),"private, no-store");
  const text=await res.text();
  assert.equal(Buffer.byteLength(text),bytes);
  assert.equal(JSON.parse(text).places.length,Object.keys(catalog.points).length);
  assert.equal((await call("pack",{routes:[["__proto__"]]})).status,400);
  assert.equal((await call("gpx",{scope:"trip",ids:["invalid"]})).status,400);
  assert.equal((await call("gpx",{scope:"trip",tour:tours[0].id,day:0})).status,200);
  const kml=await (await call("kml",{scope:"all"})).text();
  assert.equal(kml.match(/<Placemark>/g).length,Object.keys(catalog.points).length);
  console.log("EN pack bytes (one route without geometry)",bytes);
});

for(const [lang,gap] of [["it",/Tratto non verificato/],["fr",/Tronçon non vérifié/]])
test("offline packs and GPS exports use the local catalogue and links in "+lang,async()=>{
  const {as,call}=fixture();
  as(a);
  const pack=await (await call("pack",{lang,routes:[]})).json();
  assert.equal(pack.lang,lang);
  for(const place of pack.places){
    assert.ok(place.name);
    assert.equal(place.name,catalog.points[place.id][lang]);
    assert.equal(place.url,origin+"/"+lang+"/map?place="+encodeURIComponent(place.id));
  }
  const gpx=await (await call("gpx",{lang,scope:"trip",ids:["bishkek","burana"]})).text();
  assert.match(gpx,gap);
  assert.equal((await call("check",{lang:"unknown"})).status,400);
});
