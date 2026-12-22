import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
import {readFileSync} from "node:fs";
import test from "node:test";
import ts from "typescript";
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";
import {guestOverview} from "../lib/travel/place-categories.mjs";
import * as routeStops from "../lib/travel/route-stops.mjs";
import nightFixture from "./fixtures/night-plan.cjs";

// Use the real allowlists, published programmes and calculation engine. Only
// the storage, clock-dependent link lifetime, road provider and rates are local.
const source = path => readFileSync(new URL("../lib/" + path, import.meta.url), "utf8");
function moduleFor(file) {
  const {outputText} = ts.transpileModule(source(file + ".ts"), {
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},
  });
  const setup = new Function("exports", "require", outputText);
  return (imports={}) => {
    const mod = {};
    setup(mod, name => {
      assert.ok(Object.hasOwn(imports,name), "Unexpected dependency " + name);
      return imports[name];
    });
    return mod;
  };
}
const catalog = JSON.parse(source("trip-pdf/catalog.json"));
const tours = JSON.parse(source("trip-pdf/tour-routes.json"));
const common = {
  "../trip-pdf/catalog.json": {default:catalog},
  "../trip-pdf/tour-program.mjs": {tourStopIds},
};
const intent = moduleFor("travel/map-intent")({
  "./route-stops.mjs":routeStops,
  ...common, "../trip-pdf/tour-routes.json": {default:tours}, "./place-categories.mjs": {guestOverview},
  "./guest-routes.json": {default:JSON.parse(source("travel/guest-routes.json"))},
  "./emil.json": {default:JSON.parse(source("travel/emil.json"))},
});
const engine = moduleFor("trip-budget/engine")();
const nightPlan = nightFixture.loadNightPlan(moduleFor);
const {defaultRates} = moduleFor("trip-budget/default-rates")();
const loadService = moduleFor("trip-budget/service");
const guest = {ids:["bishkek","sonkol"]};
const paid = {ids:["bishkek","enilchek"]};
const alice = "owner-a", bob = "owner-b";
const leg = (meters=10_000) => ({meters,road:[[0,0],[0,1]]});
class Reject extends Error {
  constructor(status) {super(String(status)); this.status=status;}
}
function fixture() {
  const db = new Map();
  const state = {
    rates:structuredClone(defaultRates), legs:null, calls:0, limits:[], ttl:new Map(),
  };
  const cloud = {
    Reject,
    read: async path => db.has(path) ? {value:structuredClone(db.get(path))} : null,
    change: async (path, fn, days) => {
      const value = fn(structuredClone(db.get(path)));
      db.set(path, structuredClone(value));
      state.ttl.set(path,days);
      return value;
    },
    limit:async (...args) => {state.limits.push(args);},
  };
  const service = loadService({
    ...common, "server-only":{}, "node:crypto":{randomUUID}, "../travel/cloud":cloud,
    "../travel/map-intent":intent, "./engine":engine, "./night-plan":nightPlan, "./rates":{loadRates:async()=>state.rates},
    "../travel/roads":{travelRoads:async ids => {
      state.calls++;
      return state.legs ?? ids.slice(1).map(()=>leg());
    }},
  });
  const call = (action,body={},owner=alice,active=false) => service.budgetAction(owner,active,{action,...body});
  const quote = async (route=guest,input={},active=false) => {
    const estimate = await call("budget",{route,input},alice,active);
    const amount = input.mode==="guided" ? estimate.guided : estimate.budget;
    return {route,input,version:estimate.rates.version,amount};
  };
  return {...service,db,state,call,quote};
}

test("Only exact public tour sequences grant guests their non-public stops. Guides require active access",async()=>{
  const {call,state} = fixture();
  for(const tour of tours){
    const ids = tourStopIds(tour);
    const route = {ids,tour:tour.id};
    assert.ok((await call("budget",{route,input:{}})).budget>0);
    await assert.rejects(call("budget",{route:{...route,ids:ids.slice(1)},input:{}}), {status:400});
  }
  for(const guide of intent.guides){
    const route = {ids:tourStopIds(guide),guide:guide.id};
    await assert.rejects(call("budget",{route,input:{}}), {status:400});
    assert.ok((await call("budget",{route,input:{}},alice,true)).budget>0);
    await assert.rejects(call("budget",{route:{...route,ids:guest.ids},input:{}},alice,true),{status:400});
  }
  const calls = state.calls;
  const invalid = [paid, {ids:["bishkek","bishkek"]}, {ids:["bishkek"]}, {ids:["bishkek","unknown"]},
    {ids:Array(30).fill(guest.ids).flat().concat(guest.ids[0])}, {...guest,owner:bob}, {...guest,guide:"x",tour:"x"}];
  for(const route of invalid) await assert.rejects(call("budget",{route,input:{}}), {status:400});
  await assert.rejects(call("budget",{route:guest,input:{amount:0}}),{status:400});
  assert.equal(state.calls,calls);
  assert.equal(state.limits.length,0);
});

test("Reopened self-drive estimates keep the original seven Booking searches without granting guest access",async()=>{
  const selfDrive = JSON.parse(source("travel/self-drive-loop.json"));
  const schedule = moduleFor("trip-budget/schedule")();
  const {overnightStops} = moduleFor("trip-budget/overnights")({
    ...common, "../travel/self-drive-loop.json": {default:selfDrive},
    "./schedule":schedule, "./booking":moduleFor("trip-budget/booking")(),
  });
  const {call} = fixture();
  const ids = tourStopIds(selfDrive);
  const input = schedule.scheduleFor(ids, selfDrive.days);
  const request = {route:{ids}, input};
  await assert.rejects(call("budget",request,alice,false),{status:400});
  const q = await call("budget",request,alice,true);
  assert.deepEqual([q.days,q.nights],[8,7]);
  for (const lang of ["ru","en"]) {
    const stops = overnightStops(ids,input,q.nights,lang);
    assert.deepEqual(stops,selfDrive.days.slice(0,-1).map(day=>({label:day.overnight[lang],booking:day.booking})));
  }
});

test("1,500 measured km gives seven nights, counting towns and unconfirmed stays but skipping the monument",async()=>{
  const {call,state} = fixture();
  state.legs = nightFixture.legs;
  const route = {ids:nightFixture.ids};
  const q = await call("budget",{route,input:{autoNights:true}});
  assert.equal(q.roadKm,1500);
  assert.equal(q.nights,7);
  assert.equal(q.days,8);
  assert.deepEqual(q.stays.stopNights,[0,1,0,0]);
  assert.equal(q.stays.via.length,6);
  assert.equal(q.stays.via.reduce((n,v)=>n+v.count,0),6);
  assert.equal(q.stays.via.filter(v=>!v.label).length,5);
  assert.deepEqual(q.stays.via.find(v=>v.label),{
    after:2,key:nightFixture.naryn.id,count:1,km:600,label:{en:"Naryn",ru:"Нарын",it:"Naryn",fr:"Naryn"},
  });
  assert.equal(q.lodging,7*4*30);
  assert.equal(q.meals,8*4*25);
  assert.equal(q.rent,8*140);
  assert.equal(q.budget,3802.86);
  assert.equal(q.guided,4142.86);
});

test("Custom trips use a 250 km hint, then only count the selected nights for both map and PDF",async()=>{
  const {call,state,pdfEstimate} = fixture();
  const route = {ids:nightFixture.ids};
  state.legs = nightFixture.legs.map((item,i)=>({...item,meters:[250000,250000,762000][i]}));
  const proposed = await call("budget",{route,input:{autoNights:true,daysByNights:true}});
  assert.deepEqual([proposed.roadKm,proposed.days,proposed.nights],[1262,5,5]);
  for(const stopNights of [[1,1,1,1],[0,2,0,2],[0,0,0,1],[0,0,0,0]]){
    const input = {daysByNights:true,stopNights};
    const nights=stopNights.reduce((sum,n)=>sum+n,0);
    const days=Math.max(1,nights);
    const q = await call("budget",{route,input});
    assert.deepEqual([q.days,q.nights,q.lodging,q.meals,q.rent],[days,nights,nights*120,days*100,days*140]);
    const snapshot={input,version:q.rates.version,amount:q.budget};
    assert.deepEqual((await pdfEstimate(route.ids,state.legs,snapshot)).estimate,q);
  }
});

test("Automatic and manual nights agree between the live quote and PDF, with stale amounts rejected",async()=>{
  const {call,state,pdfEstimate} = fixture();
  state.legs = nightFixture.legs;
  const route = {ids:nightFixture.ids};
  const manual = {stopNights:[0,0,2,0],viaNights:[[2,nightFixture.naryn.id,3]]};
  for(const input of [{autoNights:true},{...manual,mode:"guided"}]){
    const q = await call("budget",{route,input});
    const amount = input.autoNights ? 3802.86 : 3162.86;
    if(!input.autoNights){
      assert.deepEqual(q.stays.stopNights,manual.stopNights);
      assert.deepEqual(q.stays.via.map(v=>[v.after,v.key,v.count]),manual.viaNights);
      assert.equal(q.nights,5);
      assert.equal(q.days,6);
      assert.equal(q.lodging,600);
      assert.equal(q.guided,amount);
    }
    const request = {input,version:q.rates.version,amount};
    assert.deepEqual((await pdfEstimate(route.ids,state.legs,request)).estimate,q);
    await assert.rejects(pdfEstimate(route.ids,state.legs,{...request,amount:amount-1}),{status:412});
    await assert.rejects(pdfEstimate(route.ids,state.legs,{...request,version:"stale"}),{status:412});
  }
});
test("A supplied overnight must belong to the specified driving leg",async()=>{
  const {call,state} = fixture();
  state.legs = nightFixture.legs;
  const route = {ids:nightFixture.ids};
  for(const row of [[0,nightFixture.naryn.id,1],[2,"9999999",1],[2,"programme",1],[2,"gap-1100001",1]]){
    const input = {stopNights:[0,0,0,0],viaNights:[row]};
    await assert.rejects(call("budget",{route,input}),{status:400});
  }
});

test("Quotes are stateless even for 60 stops. Server storage actions are rejected",async()=>{
  const {call,db,state} = fixture();
  const route={ids:Array(30).fill(guest.ids).flat()};
  for (const n of [1,5,6,10,11]) {
    const input={travelers:n,mode:"guided"};
    const result=await call("budget",{route,input},alice,true);
    assert.equal(result.guidedCars,n>10?null:n>5?2:1);
  }
  for(const action of ["budget-list","budget-delete","budget-share","budget-save"])
    await assert.rejects(call(action,{route,input:{}},alice,true),{status:400});
  await assert.rejects(call("budget",{route,input:{},owner:bob},alice,true),{status:403});
  assert.equal(db.size,0);
  assert.equal(state.ttl.size,0);
});
test("Missing, malformed and incomplete road legs never become zero-price journeys",async()=>{
  const {call,quote,state} = fixture();
  const route = {ids:["bishkek","burana","sonkol"]};
  for(const legs of [[],[leg()],[leg(),leg(-1)],[leg(),leg(Infinity)],[leg(),{meters:1,road:[]}],[leg(),{}]]){
    state.legs = legs;
    const q = await call("budget",{route,input:{}});
    for(const field of ["budget","guided","roadKm","fuel","delta"]) assert.equal(q[field],null);
    const auto = await call("budget",{route,input:{autoNights:true}});
    assert.equal(auto.stays.missing,true);
    assert.deepEqual(auto.stays.via,[]);
    assert.equal(auto.budget,null);
    assert.equal(auto.guided,null);
  }
  const request = await quote(route);
  assert.equal(request.amount,null);
  state.legs = [leg(0),leg(12450)];
  assert.equal((await call("budget",{route,input:{}})).roadKm,12.45);
});

test("Legacy rate sheets get built-in Italian labels, and custom Italian labels survive round trips",()=>{
  const {parseRates}=moduleFor("trip-budget/rates")({
    "server-only":{}, "node:crypto":{randomUUID}, "@/lib/travel/cloud":{Reject},
    "@/lib/trip-pdf/catalog.json":{default:catalog}, "./default-rates":{defaultRates}
  });
  const old=structuredClone(defaultRates);
  for(const a of old.activities){delete a.label.it;delete a.label.fr;}
  const italian=structuredClone(defaultRates);
  for(const a of italian.activities)delete a.label.fr;
  assert.deepEqual(parseRates(italian),defaultRates);
  const current=parseRates(old);
  assert.deepEqual(current,defaultRates);
  current.activities[0].label.it="Permesso di frontiera";
  current.activities[0].label.fr="Permis de zone frontalière";
  assert.deepEqual(parseRates(current),current);
  current.activities[0].label.it=null;
  assert.throws(()=>parseRates(current),{status:400});
});
