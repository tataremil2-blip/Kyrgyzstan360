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
    after:2,key:nightFixture.naryn.id,count:1,km:600,label:{en:"Naryn",ru:"Нарын"},
  });
  assert.equal(q.lodging,7*4*30);
  assert.equal(q.meals,8*4*25);
  assert.equal(q.rent,8*140);
  assert.equal(q.budget,3802.86);
  assert.equal(q.guided,4142.86);
});

test("Automatic and manually reassigned nights cost the same at quote, save, share, review and PDF time",async()=>{
  const {call,state,reviewBudget,getBudget,pdfEstimate} = fixture();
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
    const request = {route,input,version:q.rates.version,amount};
    const saved = await call("budget-save",request);
    assert.deepEqual(saved.snapshot.input,input);
    assert.deepEqual((await reviewBudget(alice,saved.id,false)).estimate,q);
    const {token} = await call("budget-share",request);
    const view = await getBudget(bob,token,false,true);
    assert.equal(view.snapshot.amount,amount);
    assert.deepEqual(await call("budget",{route:view.route,input:view.snapshot.input},bob),q);
    assert.deepEqual((await pdfEstimate(view.route.ids,state.legs,view.snapshot)).estimate,q);
    await assert.rejects(call("budget-save",{...request,amount:amount-1}),{status:412});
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

test("Missing roads preserve manual counts, but a rerouted road invalidates a saved town",async()=>{
  const {call,state,quote,reviewBudget} = fixture();
  const route = {ids:nightFixture.ids};
  const input = {stopNights:[0,1,0,0],viaNights:[[2,nightFixture.naryn.id,2]]};
  state.legs = nightFixture.legs;
  const {id} = await call("budget-save",await quote(route,input));
  state.legs = nightFixture.legs.slice(0,2);
  const missing = await call("budget",{route,input});
  assert.equal(missing.budget,null);
  assert.equal(missing.nights,3);
  assert.equal(missing.stays.missing,true);
  assert.equal(missing.stays.via[0].label,null);
  const fake = {...input,viaNights:[[2,"9999999",2]]};
  await assert.rejects(call("budget",{route,input:fake}),{status:400});
  // Total km and cost are unchanged, but this road no longer passes Naryn.
  state.legs = [...state.legs,leg(1_100_000)];
  assert.equal(await reviewBudget(alice,id,false),null);
});

test("Older saved estimates keep their original duration and total on long routes",async()=>{
  const {call,state,reviewBudget} = fixture();
  state.legs = nightFixture.legs;
  const route = {ids:nightFixture.ids};
  for(const input of [{},{days:3,stopNights:[0,1,1,0]}]){
    const legacy = engine.calculateBudget(route.ids,1_500_000,input,state.rates);
    const {id} = await call("budget-save",{route,input,amount:legacy.budget,version:legacy.rates.version});
    assert.deepEqual((await reviewBudget(alice,id,false)).estimate,legacy);
  }
});

test("A 60-stop saved estimate retains its complete route and all overnight stays",async()=>{
  const {call,quote,reviewBudget} = fixture();
  const ids=Object.keys(catalog.points).slice(0,60);
  const stopNights=ids.map((_,i)=>i===59?0:1);
  const request=await quote({ids},{days:60,stopNights},true);
  const {id}=await call("budget-save",request,alice,true);
  const restored=await reviewBudget(alice,id,true);
  assert.deepEqual(restored.route.ids,ids);
  assert.deepEqual(restored.input.stopNights,stopNights);
  assert.equal(restored.estimate.nights,59);
  assert.equal(restored.estimate.budget,request.amount);
});

test("Party size and request-only totals survive saving, sharing, library and review",async()=>{
  const {call,quote,reviewBudget,getBudget}=fixture();
  for (const travelers of [5,6,10,11]) {
    const request=await quote(guest,{days:2,mode:"guided",travelers});
    assert.equal(request.amount===null,travelers>10);
    const {id}=await call("budget-save",request);
    const reviewed=await reviewBudget(alice,id,false);
    assert.equal(reviewed.estimate.travelers,travelers);
    assert.equal(reviewed.estimate.guided,request.amount);
    assert.equal((await call("budget-list"))[0].travelers,travelers);
    const {token}=await call("budget-share",request);
    const copy=await getBudget(bob,token,false,true);
    assert.equal(copy.snapshot.input.travelers,travelers);
    assert.equal(copy.snapshot.amount,request.amount);
    await assert.rejects(call("budget-save",{...request,input:{...request.input,travelers:1}}),{status:412});
  }
});

test("Owner scope, revisions, copy, delete and the private library cap are enforced on the server",async()=>{
  const {call,quote,getBudget,reviewBudget} = fixture();
  const request = await quote(guest,{days:3,start:"2027-06-10"});
  const original = await call("budget-save",request);
  const {id,revision} = original;
  assert.match(id,/^[0-9a-f]{32}$/);
  assert.equal(revision,1);
  assert.deepEqual(await getBudget(alice,id,false),original);
  assert.equal(await getBudget(bob,id,true),null);
  assert.equal(await reviewBudget(bob,id,true),null);
  assert.equal(await getBudget(alice,"../bad",true),null);
  assert.deepEqual(await call("budget-list",{owner:alice},bob,true),[]);
  await assert.rejects(call("budget-save",{...request,id,revision},bob,true),{status:409});
  await assert.rejects(call("budget-delete",{id,revision},bob,true),{status:409});
  const copy = await call("budget-save",request);
  assert.notEqual(copy.id,id);
  assert.deepEqual(copy.snapshot,original.snapshot);
  const updated = await call("budget-save",{...await quote(),id,revision});
  assert.equal(updated.revision,2);
  await assert.rejects(call("budget-save",{...request,id,revision}),{status:409});
  await assert.rejects(call("budget-delete",{id,revision}),{status:409});
  assert.deepEqual(await call("budget-delete",{id,revision:2}),{ok:true});
  assert.equal(await getBudget(alice,id,false),null);
  assert.deepEqual(await getBudget(alice,copy.id,false),copy);
  for(let i=1;i<30;i++) await call("budget-save",request);
  await assert.rejects(call("budget-save",request),{status:422});
  assert.equal((await call("budget-list")).length,30);
  assert.equal((await call("budget-save",{...request,id:copy.id,revision})).revision,2);
});

test("The server requotes both modes for save, share and lead review. Rate changes keep previous snapshots marked stale",async()=>{
  for(const mode of ["self","guided"]){
    const {call,quote,reviewBudget,getBudget,state} = fixture();
    const input = {mode,days:3};
    const q = await call("budget",{route:guest,input});
    for(const key of ["guide","secondDriver","guideStay","commission","profit","reserve"]) assert.ok(!(key in q.rates));
    const request = await quote(guest,input);
    assert.equal(request.amount,mode==="guided"?q.guided:q.budget);
    const {id} = await call("budget-save",request);
    assert.deepEqual((await reviewBudget(alice,id,false)).estimate,q);
    for(const action of ["budget-save","budget-share"]){
      await assert.rejects(call(action,{...request,amount:0}),{status:412});
      await assert.rejects(call(action,{...request,version:"other"}),{status:412});
    }
    state.legs = [leg(200_000)];
    assert.equal(await reviewBudget(alice,id,false),null);
    state.legs = null;
    state.rates.version = "revised";
    state.rates.meal += 5;
    const [summary] = await call("budget-list");
    assert.equal(summary.stale,true);
    assert.equal(summary.guided,mode==="guided");
    assert.equal(summary.amount,request.amount);
    assert.match(summary.title.ru,/Бишкек/);
    assert.match(summary.title.en,/Bishkek/);
    assert.equal((await getBudget(alice,id,false)).snapshot.version,request.version);
    assert.equal(await reviewBudget(alice,id,false),null);
    await assert.rejects(call("budget-save",request),{status:412});
    const fresh = await quote(guest,input);
    assert.notEqual(fresh.amount,request.amount);
    await call("budget-save",{...fresh,id,revision:1});
    assert.equal((await call("budget-list"))[0].stale,false);
  }
});

test("Read-only share tokens expire and omit owner data and activities unrelated to the route",async()=>{
  const {call,quote,getBudget,db,state} = fixture();
  const input = {activities:{horse:{count:2},eagle:{enabled:true,place:"bokonbaevo"}}};
  const request = await quote(guest,input);
  const saved = await call("budget-save",request);
  const {token} = await call("budget-share",{...request,id:saved.id,owner:alice});
  const path = "trip-shares/"+token+".json";
  assert.match(token,/^[0-9a-f]{32}$/);
  assert.deepEqual(state.limits,[["budget-share:"+alice,3600000,30]]);
  assert.equal(state.ttl.get(path),30);
  const record = db.get(path);
  assert.equal(record.until-record.updated,30*86400000);
  assert.doesNotMatch(JSON.stringify(record),new RegExp(alice+"|"+saved.id+"|bokonbaevo|eagle"));
  assert.equal(await getBudget(bob,token,false),null);
  assert.equal(await getBudget(bob,saved.id,true,true),null);
  const view = await getBudget(bob,token,false,true);
  assert.equal(view.id,"");
  assert.equal(view.revision,0);
  assert.equal(view.snapshot.input.activities.horse.count,2);
  const copy = await call("budget-save",{route:view.route,...view.snapshot},bob);
  assert.notEqual(copy.id,saved.id);
  assert.equal(await getBudget(alice,copy.id,true),null);
  await call("budget-delete",{id:saved.id,revision:saved.revision});
  assert.deepEqual(await getBudget(bob,token,false,true),view);
  record.until = Date.now()-1;
  assert.equal(await getBudget(bob,token,true,true),null);
});

test("Lapsed access hides saved and shared premium routes, including lead review",async()=>{
  const {call,quote,getBudget,reviewBudget} = fixture();
  const request = await quote(paid,{},true);
  const {id} = await call("budget-save",request,alice,true);
  const {token} = await call("budget-share",request,alice,true);
  assert.equal((await call("budget-list",{},alice,true)).length,1);
  assert.deepEqual(await call("budget-list"),[]);
  assert.equal(await getBudget(alice,id,false),null);
  assert.equal(await reviewBudget(alice,id,false),null);
  assert.equal(await getBudget(bob,token,false,true),null);
  assert.deepEqual((await getBudget(bob,token,true,true)).route,paid);
});

test("Missing, malformed and incomplete road legs never become zero-price journeys",async()=>{
  const {call,quote,state,reviewBudget} = fixture();
  const route = {ids:["bishkek","burana","sonkol"]};
  for(const legs of [[],[leg()],[leg(),leg(-1)],[leg(),leg(Infinity)],[leg(),{meters:1,road:[]}],[leg(),{}]]){
    state.legs = legs;
    const q = await call("budget",{route,input:{}});
    for(const field of ["budget","guided","roadKm","fuel","delta"]) assert.equal(q[field],null);
    await assert.rejects(call("budget-save",{route,input:{},version:q.rates.version,amount:0}),{status:412});
    const auto = await call("budget",{route,input:{autoNights:true}});
    assert.equal(auto.stays.missing,true);
    assert.deepEqual(auto.stays.via,[]);
    assert.equal(auto.budget,null);
    assert.equal(auto.guided,null);
  }
  const request = await quote(route);
  assert.equal(request.amount,null);
  const {id} = await call("budget-save",request);
  state.legs = [leg(0),leg(12450)];
  assert.equal((await call("budget",{route,input:{}})).roadKm,12.45);
  assert.equal(await reviewBudget(alice,id,false),null);
});
