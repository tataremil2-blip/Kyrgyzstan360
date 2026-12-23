import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHmac, randomUUID, timingSafeEqual} from "node:crypto";
import ts from "typescript";

function compile(path) {
  const text=readFileSync(new URL("../"+path,import.meta.url),"utf8");
  const {outputText}=ts.transpileModule(text,{compilerOptions:{
    target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS
  }});
  return new Function("exports","require","process",outputText);
}
const route=compile("app/api/internal/map-contact/route.ts");
const production={};
compile("lib/travel/production.ts")(production,()=>({}),{env:{}});
const key="synthetic-key-".repeat(4);
function fixture(){
  const handlers={},calls=[],limits=new Map(),events=new Map();
  const env={K360_PREMIUM_CONTACT_SECRET:key};
  const state={enabled:true,down:false};
  class Reject extends Error {constructor(status){super("Limit");this.status=status;}}
  const mocks={
    "node:crypto":{createHmac,timingSafeEqual},
    "@/lib/contacts/registry":{contactsEnabled:()=>state.enabled},
    "@/lib/travel/production":production,
    "@/lib/travel/cloud":{Reject,limit:async(id,window,max)=>{
      assert.equal(window,60_000);
      const n=limits.get(id)??0;
      if(n>=max)throw new Reject(429);
      limits.set(id,n+1);
    }},
    "@/lib/travel/contact-outbox":{queueContact:async event=>{
      calls.push(event);
      if(state.down)return null;
      const created=!events.has(event.event_key);
      events.set(event.event_key,event);
      return {created,verified_now:false};
    }},
  };
  route(handlers,id=>mocks[id],{env});
  const input={event_id:randomUUID(),email:"  First.Last+tag@EXAMPLE.COM ",locale:"it",occurred_at:new Date().toISOString()};
  const post=(data=input,options={})=>{
    const raw=typeof data==="string"?data:JSON.stringify(data);
    const timestamp=String(Math.floor(Date.now()/1000)+(options.offset??0));
    const signature=createHmac("sha256",options.secret??key).update(timestamp+"."+raw).digest("hex");
    const headers={"content-type":"application/json; charset=utf-8","x-k360-timestamp":timestamp,
      "x-k360-signature":signature,...options.headers};
    return handlers.POST(new Request("https://example.com/api/internal/map-contact",{
      method:"POST",headers,body:options.body??raw
    }));
  };
  return {env,state,input,post,calls,events,limits};
}

test("the external Premium bridge accepts only fresh signatures over the exact body and independent server credentials",async()=>{
  const {post,state,env,calls,limits,input}=fixture();
  for(const options of [{offset:-301},{offset:320},{secret:"wrong"},{headers:{"x-k360-signature":"no"}},
    {headers:{"x-k360-timestamp":"not a date"}},{body:JSON.stringify(input)+" "}]){
    const response=await post(input,options);
    assert.equal(response.status,401);
    assert.equal(await response.text(),"");
  }
  state.enabled=false;
  assert.equal((await post()).status,503);
  state.enabled=true;
  env.CRON_SECRET=key;
  assert.equal((await post()).status,503);
  delete env.K360_PREMIUM_CONTACT_SECRET;
  assert.equal((await post()).status,503);
  assert.equal(calls.length,0);
  assert.equal(limits.size,0);
});

test("signed Premium input rejects unknown fields, identity changes, upgrades, opt-ins and oversized streams",async()=>{
  const {post,input,calls,limits}=fixture();
  for(const patch of [{locale:"de"},{locale:["ru"]},{email:"x@"},{email:null},{event_id:123},
    {event_id:"invalid"},{occurred_at:"invalid"},{occurred_at:new Date(Date.now()+500_000).toISOString()},
    {kind:"signup_verified"},{user_id:"client"},{source:"other"},{marketing:true},{analytics:true},{premium_status:"active"},{has_paid_map:true}]){
    assert.equal((await post({...input,...patch})).status,400);
  }
  assert.equal((await post("[bad json")).status,400);
  assert.equal((await post({...input,email:"a".repeat(2200)})).status,413);
  assert.equal((await post(input,{headers:{"content-length":"99999"}})).status,413);
  assert.equal((await post(input,{headers:{"content-type":"text/plain"}})).status,415);
  assert.equal(calls.length,0);
  assert.equal(limits.size,0);
});

test("Premium records an enquiry only, with an event key stable across retries in all four locales",async()=>{
  for(const locale of ["it","fr","ru","en"]){
    const {post,input,calls,events,state}=fixture();
    const body={...input,locale};
    state.down=true;
    assert.equal((await post(body)).status,503);
    state.down=false;
    for(const offset of [0,90]){
      const response=await post(body,{offset});
      assert.equal(response.status,204);
      assert.equal(await response.text(),"");
      assert.match(response.headers.get("cache-control"),/no-store/);
    }
    assert.equal(events.size,1);
    assert.deepEqual(calls[0],calls[2]);
    assert.deepEqual(calls[0],{
      kind:"premium_request",source:"premium_request",referrer:"map.kyrgyzstan360.com",
      event_key:"premium:"+input.event_id,email:"first.last+tag@example.com",locale,occurred_at:input.occurred_at
    });
  }
});

test("a signed sender is rate limited even with distinct event IDs for the same address",async()=>{
  const {post,input,calls}=fixture();
  for(let n=0;n<5;n++)assert.equal((await post({...input,event_id:randomUUID()})).status,204);
  const blocked=await post({...input,email:input.email.trim().toLowerCase()});
  assert.equal(blocked.status,429);
  assert.equal(blocked.headers.get("retry-after"),"60");
  assert.equal(calls.length,5);
});
