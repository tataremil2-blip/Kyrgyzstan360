import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {sharedPath,sharedRoute,sharedSummary} from "../app/[lang]/shared-trip/links.mjs";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";
import {stopLimit,routeParamLimit} from "../lib/travel/route-stops.mjs";

const json=path=>JSON.parse(readFileSync(new URL("../lib/"+path+".json",import.meta.url),"utf8"));
const catalog=json("trip-pdf/catalog");
const places=Object.keys({...catalog.points,...catalog.tourOnly});
const tours=json("trip-pdf/tour-routes");
const guides=[...catalog.guides,...json("travel/emil")];
const hash=(ids,more={})=>new URL(sharedPath("ru",ids,more),"https://example.org").hash;
const resolve=fragment=>sharedRoute(fragment,places,guides,tours);
const decode=fragment=>JSON.parse(Buffer.from(fragment.slice(6),"base64url").toString());

test("all available stops and programmes resolve unambiguously, including tour-only waypoints",()=>{
  for(const id of places)assert.deepEqual(resolve(hash([id])).ids,[id]);
  for(const [key,group] of [["guide",guides],["tour",tours]]){
    for(const programme of group){
      const ids=tourStopIds(programme);
      const fragment=hash(ids,{[key]:programme.id,days:programme.days.length});
      assert.ok(fragment.length>0 && fragment.length<=routeParamLimit,programme.id);
      assert.equal(resolve(fragment)[key],programme.id);
      assert.deepEqual(resolve(fragment).ids,ids);
      assert.equal(sharedSummary(fragment).days,programme.days.length);
    }
  }
});

test("share is a snapshot of the ordered route with overnight stops, never account data or prices",()=>{
  const ids=["bishkek","burana","bishkek"];
  const fragment=hash(ids,{days:4,km:408.92,nights:[0,2,0],via:[[1,"1222576",1]],
    name:"secret",email:"sample@example.org",key:"secret",start:"2030-05-01",travelers:99,amount:1234});
  const payload=JSON.stringify(decode(fragment));
  assert.doesNotMatch(payload,/secret|example|2030-05-01|1234|bishkek|burana/);
  assert.deepEqual(sharedSummary(fragment),{days:4,count:3,km:409});
  assert.deepEqual(resolve(fragment),{ids,days:4,nights:[0,2,0],via:[[1,"1222576",1]]});
  assert.equal(sharedSummary(hash(ids,{nights:[0,1,0]})).days,2);
  assert.deepEqual(resolve("#stops="+ids.join(",")).ids,ids);
  assert.equal(sharedRoute(fragment,[],[],[]),null);
});

test("custom snapshots may have one night per day, including stays between stops",()=>{
  const ids=["bishkek","burana","bishkek"];
  const stays={nights:[0,2,0],via:[[1,"1222576",2]]};
  const fragment=hash(ids,{days:4,...stays});
  assert.deepEqual(resolve(fragment),{ids,days:4,...stays});
  assert.equal(sharedSummary(fragment).days,4);
  assert.equal(sharedSummary(hash(ids,stays)).days,5);
  for(const extra of [{days:3},{days:4,guide:"guide"},{days:4,tour:"tour"}])
    assert.equal(sharedPath("en",ids,{...stays,...extra}),"");
  assert.equal(sharedPath("en",ids,{days:365,nights:[1,364,0]}),"");
});

test("a 60-stop plan fits, malformed or unknown plans fail as a whole",()=>{
  const ids=places.slice(0,stopLimit);
  const fragment=hash(ids,{nights:ids.map(()=>1),days:61});
  assert.ok(fragment.length<=routeParamLimit);
  assert.deepEqual(resolve(fragment).ids,ids);
  assert.equal(sharedPath("en",[...ids,"bishkek"]),"");
  for(const invalid of ["#stops=unknown-stop","#stops=bishkek,bishkek","#stops=bishkek,,burana",
    "#stops=constructor","#plan=x","#plan="+"X".repeat(routeParamLimit),fragment.slice(0,-3)]){
    assert.equal(resolve(invalid),null);
  }
  const stops=ids.slice(0,2);
  for(const bad of [{days:0.1},{days:366},{nights:[0]},{days:2,nights:[2,1]},
    {via:[[1,"programme",1]]},{via:[[0,"secret",1]]},{via:[[0,"123",1],[0,"123",1]]},
    {guide:"one",tour:"two"}])assert.equal(sharedPath("ru",stops,bad),"");
});
