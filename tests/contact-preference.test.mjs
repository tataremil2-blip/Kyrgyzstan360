import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import ts from "typescript";

function load(path,env,mocks={}){
  const src=readFileSync(new URL("../"+path,import.meta.url),"utf8");
  const {outputText}=ts.transpileModule(src,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
  }});
  const out={};
  new Function("exports","require","process",outputText)(out,id=>{
    if(Object.hasOwn(mocks,id))return mocks[id];
    throw Error("Unexpected import "+id);
  },{env});
  return out;
}

const domain="https://demo.vercel.app";
function fixture(){
  const config={enabled:true,account:{id:"verified-session"},status:"unknown",calls:[],limits:[]};
  class Reject extends Error {}
  const api=load("app/api/contact-preference/route.ts",{},{
    "@/lib/contacts/registry":{contactsEnabled:()=>config.enabled},
    "@/lib/travel/session":{travelSession:async()=>({account:config.account})},
    "@/lib/travel/production":{trustedOrigin:origin=>origin===domain},
    "@/lib/travel/cloud":{Reject,limit:async id=>config.limits.push(id)},
    "@/lib/travel-requests/database":{database:()=>({rpc:(name,args)=>{
      config.calls.push({name,args});
      return {abortSignal:async()=>({data:{status:config.status,email:"secret@example.invalid"}})};
    }})},
  });
  config.post=(obj,origin=domain)=>{
    const body=JSON.stringify(obj);
    return api.POST(new Request(domain+"/api/contact-preference",{
      method:"POST",headers:{origin,"content-type":"application/json","content-length":String(Buffer.byteLength(body))},body,
    }));
  };
  return config;
}

test("newsletter writes reject forged origin, arbitrary addresses, missing session and inactive registry",async()=>{
  const f=fixture();
  const op={action:"subscribe"};
  assert.equal((await f.post(op,"https://other.invalid")).status,403);
  assert.equal((await f.post({...op,email:"other@example.invalid"})).status,400);
  assert.equal((await f.post({...op,user_id:"other"})).status,400);
  f.account=null;
  assert.equal((await f.post(op)).status,401);
  f.enabled=false;
  assert.equal((await f.post(op)).status,404);
  assert.equal(f.calls.length,0);
});

test("only the signed-in map account can opt in or out and only a known state leaves the endpoint",async()=>{
  const f=fixture();
  for(const [action,status] of [["read","unknown"],["subscribe","subscribed"],["unsubscribe","unsubscribed"],["subscribe","blocked"]]){
    f.status=status;
    const response=await f.post({action});
    assert.equal(response.status,200);
    assert.match(response.headers.get("cache-control"),/no-store/);
    assert.deepEqual(await response.json(),{status});
    assert.deepEqual(f.calls.at(-1),{name:"crm_contact_preference",args:{p_user_id:"verified-session",p_action:action}});
  }
  assert.equal(f.limits.length,3);
  f.status="secret@example.invalid";
  assert.equal((await f.post({action:"read"})).status,503);
});

test("registry isolates preview and uses consented, allowlisted labels without fragments, query or identifiers",async()=>{
  const env={VERCEL_ENV:"preview",K360_CONTACTS_ENABLED:"1",K360_CONTACTS_PROJECT_REF:"hrbibxosracivpvgzkyo",
    NEXT_PUBLIC_SUPABASE_URL:"https://hrbibxosracivpvgzkyo.supabase.co",SUPABASE_SECRET_KEY:"fixture"};
  let event;
  const attr=load("app/[lang]/analytics-attribution.ts",env,{"@/lib/place-slugs":load("lib/place-slugs.ts",env)});
  const prod=load("lib/travel/production.ts",env,{"server-only":{},"./access.mjs":{}});
  const api=load("lib/contacts/registry.ts",env,{"server-only":{},"../travel/production":prod,
    "../../app/[lang]/analytics-attribution":attr,
    "../travel-requests/database":{database:()=>({rpc:(_,args)=>{
      event=args.p_event;
      return {abortSignal:async()=>({data:{created:true,verified_now:false}})};
    }})},
  });
  assert.equal(api.contactsEnabled(),false);
  env.K360_CONTACTS_PROJECT_REF="a".repeat(20);
  assert.equal(api.contactsEnabled(),false);
  env.NEXT_PUBLIC_SUPABASE_URL="https://"+env.K360_CONTACTS_PROJECT_REF+".supabase.co";
  assert.equal(api.contactsEnabled(),true);
  const page="/it/my-travel?next=private#login=secret";
  const facts=api.contactAttribution(new Request(domain),page,{
    utm_source:"telegram",utm_campaign:"private",first_source:"google",utm_medium:"social",gclid:"ad-id",
  },"https://www.google.com/search?query=private");
  assert.deepEqual(facts,{page:"/it/my-travel",utm_source:"telegram",first_source:"google",utm_medium:"social",referrer:"https://www.google.com/"});
  assert.deepEqual(api.contactAttribution(new Request(domain),"/fr/places/ala-kul?trip=private#details"),{page:"/fr/places/ala-kul"});
  assert.deepEqual(api.contactAttribution(new Request(domain),"/it/places/private-name"),{});
  await api.recordContact({...facts,email:" Demo.Name+Ski@Example.invalid ",event_key:"once",occurred_at:new Date().toISOString(),kind:"signup_requested"});
  assert.equal(event.email,"demo.name+ski@example.invalid");
  assert.equal(event.is_test,true);
  env.K360_CONTACTS_ENABLED="0";
  await assert.rejects(api.recordContact(event));
});
