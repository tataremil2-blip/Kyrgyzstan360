import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const code=ts.transpileModule(readFileSync(new URL("../app/[lang]/map/measurement.ts",import.meta.url),"utf8"),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;

function harness(lang="en",verifiedAt){
  const window=new EventTarget(),document=new EventTarget(),navigator={onLine:true};
  const location={pathname:"/"+lang+"/map"};
  const events=[],exports={},listeners={};
  let choice,now=0,tick;
  window.setInterval=f=>{tick=f};
  vm.runInNewContext(code,{exports,window,document,navigator,location,AbortController,
    sessionStorage:{getItem:()=>verifiedAt,removeItem:()=>{verifiedAt=undefined}},
    localStorage:{getItem:()=>choice},performance:{now:()=>now},clearInterval(){},
    require:()=>({cookieConsentEvent:"consent",mapTransport:()=> (name,p)=>!!events.push({name,...p})})});
  const root={addEventListener(name,f){listeners[name]=f}};
  return {...exports,window,document,navigator,events,location,
    start:()=>exports.mapReady(root,"premium"),consent(v){choice=v;window.dispatchEvent(new Event("consent"))},
    interact:()=>listeners.pointerdown({isTrusted:true}),time(ms){now+=ms;tick()},
    hide(v){document.hidden=v;document.dispatchEvent(new Event("visibilitychange"))},
    names:()=>events.map(e=>e.name)};
}

for(const lang of ["en","ru","fr","it"])test(lang+" visibility, consent, idle, remount, exit and re-entry",()=>{
  const h=harness(lang);
  let cleanup=h.start();
  h.interact();h.time(5000);h.consent("rejected");h.mapAction("map_export");
  assert.deepEqual(h.events,[]);
  h.hide(true);h.consent("accepted");assert.deepEqual(h.events,[]);
  h.hide(false);cleanup();cleanup=h.start();h.time(50000);
  assert.deepEqual(h.names(),["map_open"]);
  h.interact();h.time(15000);h.time(40000);h.interact();h.time(2500);
  h.hide(true);h.time(50000);h.hide(false);h.time(50000);
  assert.deepEqual(h.events.slice(1).map(e=>e.map_seconds),[15,15,2]);
  h.location.pathname="/"+lang+"/kyrgyzmap";cleanup();h.leaveMap();
  assert.equal(h.start(),undefined);
  h.location.pathname="/"+lang+"/map";h.start()();
  assert.equal(h.names().filter(n=>n==="map_open").length,2);
});

test("private keys stay local, retries and duplicate callbacks are ignored",()=>{
  const h=harness();h.consent("accepted-attribution");const cleanup=h.start();
  const detail={category:"private",format:"kml",scope:"all",count:5,meters:160000,kind:"custom",email:"private"};
  for(const name of ["map_route_built","map_route_saved","map_export","map_offline_download","map_favorite_add","map_favorite_remove"]){
    h.mapAction(name,detail,"private");h.mapAction(name,detail,"private");
  }
  h.time(5000);h.mapAction("map_route_built",detail,"private");h.mapAction("map_route_saved",detail,"private");
  h.window.dispatchEvent(new Event("appinstalled"));h.time(5000);h.window.dispatchEvent(new Event("appinstalled"));
  assert.deepEqual(h.names(),["map_open","map_route_built","map_route_saved","map_export","map_offline_download","map_favorite_add","map_favorite_remove","map_install"]);
  assert.equal(h.events[1].stop_band,"4-7");assert.equal(h.events[1].distance_band,"50-199");
  assert.doesNotMatch(JSON.stringify(h.events),/private|160000|email/);cleanup();
});

test("no offline replay, revocation discards pending activity",()=>{
  const h=harness();h.consent("accepted");const cleanup=h.start();
  h.interact();h.navigator.onLine=false;h.window.dispatchEvent(new Event("offline"));
  h.time(40000);h.mapAction("map_favorite_add");h.navigator.onLine=true;h.window.dispatchEvent(new Event("online"));
  h.time(5000);h.interact();h.consent("rejected");h.time(50000);h.mapAction("map_budget_start");
  h.consent("accepted");h.mapAction("map_budget_start");h.mapAction("map_budget_error");
  h.mapAction("map_budget_start");h.mapAction("map_budget_success");
  assert.deepEqual(h.names(),["map_open","map_budget_start","map_budget_error","map_budget_start","map_budget_success"]);
  cleanup();
});

test("immediate verified redirect only, never after late opt-in or stale redirect",()=>{
  for(const [at,accepted,expected] of [[Date.now(),true,1],[Date.now()-70000,true,0],[Date.now(),false,0],[undefined,true,0]]){
    const h=harness("ru",at);
    if(accepted)h.consent("accepted");
    h.start()();h.consent("accepted");h.start()();
    assert.equal(h.names().filter(n=>n==="sign_up").length,expected);
  }
});

test("early Workspace quote is not a fake map opening, planner remount is not a new visit",()=>{
  const h=harness();
  h.mapAction("map_budget_start");assert.deepEqual(h.names(),[]);
  h.consent("accepted");h.mapAction("map_budget_start");
  assert.deepEqual(h.names(),["map_budget_start"]);
  const cleanup=h.start();h.mapPlanner(true);cleanup();
  h.start();h.time(1500);h.mapPlanner(true);h.mapAction("map_budget_success");
  h.mapPlanner(false);h.time(1200);h.mapPlanner(true);
  assert.deepEqual(h.names(),["map_budget_start","map_open","map_planner_open","map_budget_success","map_planner_open"]);
});
