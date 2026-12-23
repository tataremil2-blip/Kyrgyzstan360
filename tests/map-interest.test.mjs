import assert from "node:assert/strict";
import {createHmac} from "node:crypto";
import {readFileSync} from "node:fs";
import {isIP} from "node:net";
import test from "node:test";
import ts from "typescript";

function compile(file) {
  const source=readFileSync(new URL("../"+file,import.meta.url),"utf8");
  const {outputText}=ts.transpileModule(source,{compilerOptions:{
    target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS
  }});
  return new Function("exports","require","process","Date",outputText);
}
const production=compile("lib/travel/production.ts"),locales=compile("lib/i18n.ts");
const registry=compile("lib/contacts/registry.ts"),route=compile("app/api/map-interest/route.ts");
const proxy=compile("proxy.ts");

function fixture(){
  const ref="a".repeat(20);
  const env={
    VERCEL:"1",VERCEL_ENV:"preview",VERCEL_URL:"crm-unit.vercel.app",VERCEL_BRANCH_URL:"crm-branch.vercel.app",
    TRIP_REQUEST_RATE_LIMIT_SECRET:"unit-".repeat(10),K360_CONTACTS_ENABLED:"1",
    K360_CONTACTS_PROJECT_REF:ref,NEXT_PUBLIC_SUPABASE_URL:"https://"+ref+".supabase.co",
    SUPABASE_SECRET_KEY:"unit",TRIP_REQUEST_OPERATOR_EMAIL:"operator@example.org"
  };
  const state={events:[],buckets:new Map(),available:true,limitDown:false};
  const request={email:"  Test.Smoke+it@Example.Invalid ",locale:"it"};
  const origin="https://"+env.VERCEL_URL;
  const defs={},i18n={},contacts={},handlers={},middleware={};
  class Clock extends Date {static now(){return Date.UTC(2026,11,23,15,0);}}
  production(defs,()=>({}),{env},Clock);
  locales(i18n,()=>({}),{env},Clock);
  registry(contacts,()=>({}),{env},Clock);
  const mocks={
    "node:crypto":{createHmac},"node:net":{isIP},
    "@/lib/contacts/registry":contacts,"@/lib/travel/production":defs,"@/lib/i18n":i18n,
    "@/lib/travel-requests/database":{database:()=>({
      rpc(name,{p_bucket}){
        assert.equal(name,"consume_trip_request_limit");
        assert.match(p_bucket,/^[a-f0-9]{64}$/);
        const count=(state.buckets.get(p_bucket)??0)+1;
        state.buckets.set(p_bucket,count);
        return {abortSignal:async()=>({data:count<=8,error:state.limitDown})};
      }
    })},
    "@/lib/travel/contact-outbox":{queueContact:async event=>{
      state.events.push(event);
      return state.available?{created:state.events.length===1,verified_now:false}:null;
    }},
  };
  route(handlers,id=>{assert.ok(id in mocks,"Unmocked integration: "+id);return mocks[id];},{env},Clock);
  proxy(middleware,id=>id==="next/server"?{NextResponse:class extends Response {
    static next(){return new Response(null,{status:200});}
  }}:i18n,{env},Clock);
  function post(data=request,extra={},host=origin,query=""){
    const headers={origin:host,"content-type":"application/json; charset=utf-8",
      "x-vercel-forwarded-for":"192.0.2.44",...extra};
    return handlers.POST(new Request(host+"/api/map-interest"+query,{
      method:"POST",headers,body:typeof data==="string"?data:JSON.stringify(data)
    }));
  }
  const checkProxy=(method="POST",headers={})=>middleware.proxy({
    method,headers:new Headers(headers),nextUrl:new URL(origin+"/api/map-interest")
  }).status;
  return {env,state,request,post,checkProxy};
}

test("map-interest is a Preview-only POST, closed to production, other origins and the live database",async()=>{
  const {env,post,checkProxy,state}=fixture();
  assert.equal(checkProxy(),200);
  assert.equal(checkProxy("GET"),404);
  assert.equal(checkProxy("POST",{"next-action":"fake"}),404);
  for(const mode of ["production","development",undefined]){
    env.VERCEL_ENV=mode;
    assert.equal((await post()).status,404);
    assert.equal(checkProxy(),404);
  }
  env.VERCEL_ENV="preview";
  env.VERCEL="0";
  assert.equal((await post()).status,404);
  env.VERCEL="1";
  for(const headers of [{origin:"https://example.org"},{origin:"null"},{"next-action":"fake"}]){
    assert.equal((await post(undefined,headers)).status,403);
  }
  assert.equal((await post(undefined,{},"https://other.vercel.app")).status,403);
  env.K360_CONTACTS_ENABLED="0";
  assert.equal((await post()).status,404);
  env.K360_CONTACTS_ENABLED="1";
  env.K360_CONTACTS_PROJECT_REF="hrbibxosracivpvgzkyo";
  env.NEXT_PUBLIC_SUPABASE_URL="https://"+env.K360_CONTACTS_PROJECT_REF+".supabase.co";
  assert.equal((await post()).status,404);
  assert.equal(state.events.length+state.buckets.size,0);
});

test("the Preview form accepts only valid synthetic or explicitly approved addresses, never opt-ins or upgrades",async()=>{
  const {request,post,env,state}=fixture();
  for(const patch of [{email:"@example.invalid"},{email:"bad..address@example.invalid"},{email:"name@sub.example.invalid"},
    {email:"hello@example.invalid.org"},{email:env.TRIP_REQUEST_OPERATOR_EMAIL},{email:"user@example.org"},
    {locale:"de"},{locale:["fr"]},{consent:true},{is_test:false},{premium_status:"active"},{user_id:"123"}]){
    assert.equal((await post({...request,...patch})).status,400);
  }
  assert.equal((await post("bad json")).status,400);
  assert.equal((await post("a".repeat(1025))).status,400);
  assert.equal((await post(request,{"content-length":"1025"})).status,413);
  assert.equal((await post(request,{"content-type":"text/plain"})).status,415);
  assert.equal((await post(request,{},undefined,"?extra=1")).status,400);
  assert.equal(state.events.length+state.buckets.size,0);
  env.K360_PREVIEW_LOGIN_EMAILS="one@example.org, Approved@Example.org";
  assert.equal((await post({...request,email:"approved@example.org"})).status,204);
  assert.equal(state.events[0].is_test,true);
});

test("the four locales record only explicit test Premium interest with a stable opaque key and private empty replies",async()=>{
  for(const locale of ["it","en","fr","ru"]){
    const {post,request,state,env}=fixture();
    const response=await post({...request,locale});
    assert.equal(response.status,204);
    assert.equal(await response.text(),"");
    assert.match(response.headers.get("cache-control"),/no-store/);
    const [event]=state.events;
    assert.match(event.event_key,/^map-interest:[0-9a-f]{64}$/);
    assert.deepEqual(event,{
      email:"test.smoke+it@example.invalid",locale,kind:"premium_request",source:"premium_request",
      page:"/"+locale+"/kyrgyzmap",is_test:true,event_key:event.event_key,occurred_at:"2026-12-23T15:00:00.000Z"
    });
    assert.equal((await post({email:event.email,locale},{},"https://"+env.VERCEL_BRANCH_URL)).status,204);
    assert.deepEqual(state.events[1],event);
    assert.equal(state.buckets.size,2);
  }
});

test("map-interest fails closed on missing client metadata, throttling and an unavailable CRM",async()=>{
  const {request,post,env,state}=fixture();
  assert.equal((await post(request,{"x-vercel-forwarded-for":"invalid"})).status,503);
  state.limitDown=true;
  assert.equal((await post()).status,503);
  assert.equal(state.events.length,0);
  state.limitDown=false;
  state.available=false;
  assert.equal((await post()).status,503);
  state.available=true;
  for(let i=0;i<6;i++)assert.equal((await post()).status,204);
  const throttled=await post();
  assert.equal(throttled.status,429);
  assert.equal(throttled.headers.get("retry-after"),"900");
  assert.equal(state.events.length,7);
  delete env.TRIP_REQUEST_RATE_LIMIT_SECRET;
  assert.equal((await post()).status,503);
});
