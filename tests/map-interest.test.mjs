import assert from "node:assert/strict";
import {createHmac} from "node:crypto";
import {readFileSync} from "node:fs";
import {isIP} from "node:net";
import test from "node:test";
import ts from "typescript";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {createRequire} from "node:module";

function compile(file) {
  const source=readFileSync(new URL("../"+file,import.meta.url),"utf8");
  const {outputText}=ts.transpileModule(source,{compilerOptions:{
    target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX
  }});
  return new Function("exports","require","process","Date","fetch",outputText);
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
  const state={events:[],buckets:new Map(),available:true,limitDown:false,checks:[],
    challenge:{success:true,action:"map_interest",hostname:"www.kyrgyzstan360.com"}};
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
  route(handlers,id=>{assert.ok(id in mocks,"Unmocked integration: "+id);return mocks[id];},{env},Clock,
    async (url,options)=>{
      state.checks.push({url,body:Object.fromEntries(options.body)});
      return Response.json(state.challenge,{status:state.unavailable?503:200});
    });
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
  const checkProxy=(method="POST",headers={},host=origin)=>middleware.proxy({
    method,headers:new Headers(headers),nextUrl:new URL(host+"/api/map-interest")
  }).status;
  return {env,state,request,post,checkProxy};
}

test("map-interest Preview is POST-only, closed to production, other origins and the live database",async()=>{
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

const site="https://www.kyrgyzstan360.com";
function live(){
  const {env,state,post,checkProxy}=fixture();
  const ref="hrbibxosracivpvgzkyo";
  Object.assign(env,{VERCEL_ENV:"production",APP_BASE_URL:site,TURNSTILE_SECRET_KEY:"unit-private",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY:"unit-public",K360_CONTACTS_PROJECT_REF:ref,
    NEXT_PUBLIC_SUPABASE_URL:"https://"+ref+".supabase.co"});
  const send=(patch={},headers={},host=site)=>post({locale:"fr",email:" Reader+tour@Example.Org ",token:"unit-response",...patch},headers,host);
  return {env,state,send,checkProxy};
}

test("production accepts verified Premium interest only and never stores a Turnstile token or grants access",async()=>{
  const {state,send,checkProxy}=live();
  assert.equal(checkProxy("POST",{},site),200);
  for(const locale of ["it","fr","ru","en"]){
    assert.equal((await send({locale})).status,204);
    const event=state.events.at(-1);
    assert.deepEqual(event,{email:"reader+tour@example.org",locale,is_test:false,source:"premium_request",
      kind:"premium_request",page:"/"+locale+"/kyrgyzmap",occurred_at:"2026-12-23T15:00:00.000Z",event_key:event.event_key});
    assert.match(event.event_key,/^map-interest:[0-9a-f]{64}$/);
    assert.equal((await send({locale,token:"fresh"})).status,204);
    assert.deepEqual(state.events.at(-1),event);
  }
  assert.deepEqual(state.checks[0],{url:"https://challenges.cloudflare.com/turnstile/v0/siteverify",
    body:{secret:"unit-private",response:"unit-response",remoteip:"192.0.2.44"}});
  assert.equal((await send()).status,429);
  assert.equal(state.checks.length,8);
  assert.equal(state.events.length,8);
});

test("production rejects mismatched hosts, test keys, extra fields, missing proof and wrong widget before CRM writes",async()=>{
  const {env,state,send,checkProxy}=live();
  assert.equal(checkProxy("GET",{},site),404);
  assert.equal(checkProxy("POST",{"next-action":"bad"},site),404);
  assert.equal(checkProxy("POST",{},"https://crm-unit.vercel.app"),404);
  assert.equal((await send({},{},"https://crm-unit.vercel.app")).status,403);
  assert.equal((await send({},{origin:"https://other.example.org"})).status,403);
  for(const patch of [{email:"reader@example.invalid"},{token:null},{token:""},{token:"a".repeat(2049)},
    {is_test:true},{marketing:true},{premium_status:"active"}]) assert.equal((await send(patch)).status,400);
  for(const name of ["TURNSTILE_SECRET_KEY","NEXT_PUBLIC_TURNSTILE_SITE_KEY"]){
    const saved=env[name];
    env[name]="1x00000000000000000000AA";
    assert.equal((await send()).status,503);
    env[name]=saved;
  }
  assert.equal(state.checks.length,0);
  const good=state.challenge;
  for(const bad of [{action:"travel_login"},{hostname:"example.com"},{success:false}]){
    state.challenge={...good,...bad};
    assert.equal((await send()).status,422);
  }
  state.unavailable=true;
  assert.equal((await send()).status,503);
  assert.equal(state.events.length,0);
});

test("all four Premium forms separate the live challenge and notice from the synthetic preview",()=>{
  const require=createRequire(import.meta.url);
  const notice={},form={};
  compile("app/[lang]/ContactNotice.tsx")(notice,require);
  compile("app/[lang]/kyrgyzmap/PremiumRequest.tsx")(form,id=>{
    if(id==="../ContactNotice")return notice;
    if(id==="../plan-your-trip/Turnstile")return {default:({action})=>createElement("div",{"data-check":action})};
    return require(id);
  });
  for(const lang of ["en","it","fr","ru"]){
    const render=preview=>renderToStaticMarkup(createElement(form.default,{lang,preview,contactUrl:"https://map.kyrgyzstan360.com/premium"}));
    const html=render(false);
    assert.match(html,/map_interest/);
    assert.match(html,/12 /);
    assert.match(html,/map\.kyrgyzstan360\.com\/premium/);
    assert.doesNotMatch(html,/example\.invalid/);
    assert.match(render(true),/example\.invalid/);
    assert.doesNotMatch(render(true),/map_interest/);
  }
});
