import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";

const origin="https://www.kyrgyzstan360.com";
const customer="guest@example.com", operator="reviewer@example.com";
const denied=status=>error=>error.status===status;
const travel=new URL("../lib/travel/",import.meta.url);
const real=createRequire(new URL("cloud.ts",travel));
const compiled=Object.fromEntries(["production","map-intent","access.mjs","cloud","session"].map(name=>{
  const file=name.endsWith(".mjs")?name:name+".ts";
  const result=ts.transpileModule(readFileSync(new URL(file,travel),"utf8"),{
    fileName:name+".ts",compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}
  });
  return [name,new Function("exports","require","process","Date",result.outputText)];
}));

function fixture(){
  const env={VERCEL_ENV:"production",APP_BASE_URL:origin+"/",K360_ACCOUNT_STORE_ID:"unit-only",
    K360_OPEN_PLANNER:"1",TRIP_REQUEST_RATE_LIMIT_SECRET:"A".repeat(48),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY:"unit-public",TURNSTILE_SECRET_KEY:"unit-private",
    RESEND_API_KEY:"mock-key",RESEND_FROM_EMAIL:"sender@example.com",TRIP_REQUEST_OPERATOR_EMAIL:operator};
  const blobs=new Map(),messages=[];
  const clock={now:Date.UTC(2026,11,19),cookie:undefined,oidc:"mock-oidc",failMail:false};
  class Time extends Date {static now(){return clock.now}}
  class Conflict extends Error{}
  function check(path,opts){
    assert.ok(path.startsWith("accounts/v1/"));
    assert.equal(opts.access,"private");
    assert.equal(opts.storeId,"unit-only");
    assert.equal(opts.oidcToken,"mock-oidc");
    assert.equal(opts.token,undefined);
  }
  const mocks={
    "server-only":{},
    "next/headers":{cookies:async()=>({get:name=>name==="__Host-k360_account"?{value:clock.cookie}:undefined})},
    "@vercel/oidc":{getVercelOidcToken:async()=>clock.oidc},
    "@vercel/blob":{
      BlobPreconditionFailedError:Conflict,
      async get(path,opts){
        check(path,opts);assert.equal(opts.useCache,false);
        const prev=blobs.get(path);
        return prev?{statusCode:200,stream:prev.data,blob:{etag:prev.etag}}:null;
      },
      async put(path,data,opts){
        check(path,opts);
        const prev=blobs.get(path);
        if(prev?.etag!==opts.ifMatch)throw new Conflict();
        if(path.includes("/sessions/"))assert.ok([1,30].includes(opts.ttlDays));
        if(path.includes("/links/"))assert.equal(opts.ttlDays,1);
        blobs.set(path,{data,etag:String(Number(prev?.etag||0)+1)});
      }
    },
    resend:{Resend:class {
      constructor(key){assert.equal(key,"mock-key")}
      emails={send:async(message,opts)=>{
        if(clock.failMail)return {error:{name:"unavailable"}};
        messages.push({message,opts});return {data:{id:"mock-sent"}};
      }}
    }}
  };
  function resolve(id){
    if(Object.hasOwn(mocks,id))return mocks[id];
    if(id.startsWith("@/"))return real("../../"+id.slice(2));
    if(id.startsWith("node:")||id.startsWith("../")||id.startsWith("./"))return real(id);
    throw new Error("Unexpected module "+id);
  }
  for(const [name,load] of Object.entries(compiled)){
    const out={};load(out,resolve,{env},Time);mocks["./"+name]=out;
  }
  const api=Object.assign({},...Object.keys(compiled).map(name=>mocks["./"+name]));
  async function ticket(email=customer,next="tour=group"){
    await api.requestLink(email,"127.0.0.1",origin,true,next);
    return messages.at(-1).message.text.split("#login=")[1];
  }
  async function login(email){
    const session=await api.confirmLink(await ticket(email));
    return {session,user:await api.identify(session)};
  }
  return {api,login,ticket,blobs,clock,messages,env};
}

test("production only, approved origins and one operator email, no fallback credentials",async()=>{
  const {api,env,blobs,clock,messages}=fixture();
  assert.equal(api.accountsEnabled(),true);
  assert.equal(api.freeAccess(),true);
  assert.equal(api.trustedOrigin("https://kyrgyzstan360.com"),true);
  for(const url of ["http://www.kyrgyzstan360.com",origin+".invalid",origin+"@example.org","https://preview.vercel.app"]){
    await assert.rejects(api.requestLink(customer,"ip",url,false),denied(403));
  }
  env.APP_BASE_URL="https://example.org";
  assert.equal(api.accountsEnabled(),false);
  env.APP_BASE_URL=origin;
  env.VERCEL_ENV="preview";
  env.K360_OPEN_PLANNER="1";
  assert.equal(api.accountsEnabled(),false);
  assert.equal(api.freeAccess(),false);
  await assert.rejects(api.requestLink(customer,"ip",origin,false),denied(503));
  env.VERCEL_ENV="production";delete env.K360_OPEN_PLANNER;
  assert.equal(api.accountsEnabled(),false);
  env.K360_OPEN_PLANNER="1";
  env.TRIP_REQUEST_RATE_LIMIT_SECRET="short";
  assert.equal(api.accountsEnabled(),false);
  env.TRIP_REQUEST_RATE_LIMIT_SECRET="B".repeat(48);
  assert.equal(api.accountsEnabled(),true);
  delete env.K360_ACCOUNT_STORE_ID;
  assert.equal(api.accountsEnabled(),false);
  env.K360_ACCOUNT_STORE_ID="unit-only";
  clock.oidc="";
  await assert.rejects(api.requestLink(customer,"ip",origin,false),denied(503));
  assert.equal(blobs.size,0);assert.equal(messages.length,0);
});

test("link is single-use even under concurrent confirmation, logout revokes the session",async()=>{
  const {api,ticket,messages,clock,blobs}=fixture();
  const key=await ticket();
  assert.match(messages[0].message.text,/\/ru\/my-travel\?next=tour%3Dgroup#login=[a-f0-9]{64}$/);
  assert.equal(await api.requestLink(customer,"ip",origin,true),undefined);
  assert.equal(messages.length,1);
  const race=await Promise.allSettled([api.confirmLink(key),api.confirmLink(key)]);
  const successful=race.filter(r=>r.status==="fulfilled");
  assert.equal(successful.length,1);
  assert.equal(race.find(r=>r.status==="rejected").reason.status,410);
  const session=clock.cookie=successful[0].value;
  assert.equal((await api.travelSession()).active,true);
  const stored=JSON.stringify([...blobs]);
  for(const secret of [key,customer,session])assert.ok(!stored.includes(secret));
  await api.logout(session);
  assert.equal(await api.identify(session),null);
  clock.now+=60000;
  const expired=await ticket(customer,"https://example.org/");
  assert.match(messages.at(-1).message.text,/\/ru\/my-travel#login=/);
  clock.now+=900000;
  await assert.rejects(api.confirmLink(expired),denied(410));
});

test("verified email selects a stable, keyed local namespace and session data expires in 30 days",async()=>{
  const {api,clock,env,blobs,login}=fixture();
  assert.equal((await api.travelSession()).active,false);
  const {user,session}=await login("Guest@EXAMPLE.com");
  clock.cookie=session;
  assert.ok((await api.travelSession()).active);
  assert.equal((await api.travelSession()).rateOperator,false);
  const owner=user.account.id;
  assert.match(owner,/^[a-f0-9]{64}$/);
  assert.notEqual(owner,real("node:crypto").createHash("sha256").update(customer).digest("hex"));
  assert.deepEqual(user.account.route.ids,[]);
  assert.deepEqual(user.account.saved,[]);
  clock.now+=60000;
  const second=await login(customer);
  assert.equal(second.user.account.id,owner);
  assert.notEqual(second.session,session);
  const other=await login("other@example.com");
  assert.notEqual(other.user.account.id,owner);
  env.TRIP_REQUEST_RATE_LIMIT_SECRET="B".repeat(48);
  assert.notEqual((await login(customer)).user.account.id,owner);
  for(const path of ["profiles/"+owner+".json","budgets/"+owner+".json","trip-rates/../profiles/example.json"]){
    await assert.rejects(api.change(path,()=>({})),denied(400));
  }
  for(const path of blobs.keys())assert.match(path,/^accounts\/v1\/(sessions|links|limits)\//);
  clock.now+=30*86400000;
  assert.equal(await api.identify(session),null);
});

test("one verified operator can edit shared rates; malformed aliases never confer that role",async()=>{
  const {api,clock,env,login}=fixture();
  const admin=await login(operator);
  clock.cookie=admin.session;
  assert.equal((await api.travelSession()).rateOperator,true);
  assert.equal(api.isAccountOperator(admin.user.uid),true);
  await api.change("trip-rates/active.json",()=>({version:1}));
  assert.deepEqual((await api.read("trip-rates/active.json")).value,{version:1});
  env.K360_ACCOUNT_OPERATOR_EMAIL=operator+","+customer;
  assert.equal((await api.travelSession()).rateOperator,false);
  env.K360_ACCOUNT_OPERATOR_EMAIL=customer;
  assert.equal((await api.travelSession()).rateOperator,false);
  clock.cookie=(await login(customer)).session;
  assert.equal((await api.travelSession()).rateOperator,true);
});

test("mail delivery failures do not create sessions",async()=>{
  const {api,clock,blobs}=fixture();
  clock.failMail=true;
  await assert.rejects(api.requestLink(customer,"ip",origin,true),denied(502));
  assert.ok(!Array.from(blobs.keys()).some(path=>path.includes("/sessions/")));
});

test("testing Turnstile credentials, inactive environments and old purchase data cannot unlock the planner",()=>{
  const {api,env}=fixture();
  for(const name of ["NEXT_PUBLIC_TURNSTILE_SITE_KEY","TURNSTILE_SECRET_KEY"]){
    const original=env[name];
    for(const value of ["", "1x00000000000000000000AA","2x00000000000000000000AB","3x00000000000000000000FF"]){
      env[name]=value;
      assert.equal(api.accountsEnabled(),false);
    }
    env[name]=original;
  }
  for(const mode of ["live","preview","demo","test","production"]){
    assert.equal(api.canExplore({mode,id:"x",expires:Date.UTC(2030,1),
      sale:{owner:"x",status:"captured",mode,capturedAt:Date.UTC(2026,11,19)}}),false);
  }
  env.VERCEL_ENV="preview";
  assert.equal(api.canExplore({mode:"production",id:"x",operator:true,expires:Date.UTC(2030,1)}),false);
});

test("storage unavailable leaves guest pages usable without authorizing a stale cookie",async()=>{
  const {api,login,env,clock}=fixture();
  env.K360_OPEN_PLANNER="1";
  clock.cookie=(await login(operator)).session;
  assert.equal((await api.travelSession()).active,true);
  clock.oidc="";
  assert.deepEqual(await api.travelSession(),{enabled:false,unavailable:true,account:null,active:false,
    freeAccess:false,rateOperator:false});
  await assert.rejects(api.identify(clock.cookie),denied(503));
});

function routeFixture(){
  const ctx=fixture();
  const {api,env,messages,clock}=ctx;
  const effects={budget:0,render:0,estimate:0,challenge:0};
  const services={
    "next/server":real("next/server"),
    "@/lib/travel/cloud":api,
    "@/lib/travel/production":api,
    "@/lib/travel/access.mjs":api,
    "@/lib/travel/map-intent":api,
    "@/lib/travel/roads":{travelRoads:async()=>[]},
    "@/lib/travel/emil.json":[],
    "@/lib/trip-pdf/render":{
      resolveTrip:input=>({ids:input.stops,lang:input.lang}),
      renderTrip:async()=>{effects.render++;return Uint8Array.of(1,2,3)}
    },
    "@/lib/trip-budget/service":{
      budgetAction:async(owner,active)=>{effects.budget++;return {owner,active}},
      pdfEstimate:async()=>{effects.estimate++;return {total:100}}
    }
  };
  const source=readFileSync(new URL("../../app/api/travel/route.ts",travel),"utf8");
  const {outputText}=ts.transpileModule(source,{compilerOptions:{
    target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}});
  const handler={};
  async function verify(url,options){
    assert.equal(url,"https://challenges.cloudflare.com/turnstile/v0/siteverify");
    effects.challenge++;
    assert.equal(options.body.get("secret"),env.TURNSTILE_SECRET_KEY);
    assert.equal(options.body.get("remoteip"),"192.0.2.1");
    const token=options.body.get("response");
    return Response.json({success:token!=="failed",
      hostname:token==="mismatch"?"preview.example.org":"www.kyrgyzstan360.com",
      action:token==="wrong-action"?"trip_request":"travel_login"});
  }
  new Function("exports","require","process","fetch",outputText)(handler,id=>{
    assert.ok(Object.hasOwn(services,id),"API dependency must be mocked: "+id);
    return services[id];
  },{env},verify);
  async function post(body,extra={}){
    const json=JSON.stringify(body);
    const headers={origin,"content-type":"application/json","content-length":String(Buffer.byteLength(json)),
      "x-vercel-forwarded-for":"192.0.2.1",...extra};
    if(clock.cookie)headers.cookie=api.sessionName+"="+clock.cookie;
    return handler.POST(new services["next/server"].NextRequest(origin+"/api/travel",{method:"POST",headers,body:json}));
  }
  async function signIn(){
    const requested=await post({action:"request",lang:"en",email:customer,token:"ok",next:"tour=group"});
    assert.equal(requested.status,200);
    assert.deepEqual(await requested.json(),{ok:true});
    assert.equal(messages.length,1);
    const key=messages[0].message.text.split("#login=")[1];
    const confirmed=await post({action:"confirm",key});
    assert.equal(confirmed.status,200);
    const cookie=confirmed.cookies.get(api.sessionName);
    assert.equal(cookie.httpOnly,true);
    assert.equal(cookie.path,"/");
    assert.equal(cookie.secure,true);
    assert.equal(cookie.sameSite,"lax");
    assert.equal(cookie.maxAge,api.lifetime);
    assert.equal(cookie.domain,undefined);
    assert.match(confirmed.headers.get("cache-control"),/private, no-store/);
    clock.cookie=cookie.value;
    assert.equal((await post({action:"confirm",key})).status,410);
    return (await api.identify(clock.cookie)).account.id;
  }
  return {...ctx,post,signIn,effects};
}

test("POST /api/travel verifies login challenge and sets a revocable host-only session cookie",async()=>{
  const {api,env,messages,post,signIn,effects,clock}=routeFixture();
  const input={action:"request",lang:"en",email:customer};
  env.VERCEL_ENV="preview";
  assert.equal((await post(input)).status,404);
  env.VERCEL_ENV="production";
  assert.equal((await post(input,{origin:"https://other.example.org"})).status,403);
  assert.equal(effects.challenge,0);
  for(const token of [undefined,"failed","mismatch","wrong-action"]){
    assert.equal((await post({...input,token})).status,400);
  }
  assert.equal(messages.length,0);
  const owner=await signIn();
  assert.equal((await post({action:"session",owner})).status,200);
  const logout=await post({action:"logout",lang:"en"});
  assert.equal(logout.status,303);
  assert.equal(logout.cookies.get(api.sessionName).maxAge,0);
  assert.equal(await api.identify(clock.cookie),null);
  assert.equal((await post({owner,action:"budget"})).status,401);
});

test("POST /api/travel requires verified owner for quotes, never saves them, and rejects obsolete write APIs",async()=>{
  const {post,signIn,effects,blobs}=routeFixture();
  const base={lang:"ru",action:"download",stops:["bishkek","burana"]};
  assert.equal((await post(base)).status,401);
  assert.equal((await post({action:"budget"})).status,401);
  const owner=await signIn();
  const before=JSON.stringify([...blobs]);
  const quote={...base,owner,budget:{id:"estimate"}};
  for(const input of [base,quote,{action:"budget"},{action:"session"}]){
    assert.equal((await post({...input,owner:"someone-else"})).status,403);
  }
  for(const action of ["budget-list","budget-delete","budget-save","budget-share","save","star","draft","transfer-request","transfer-approve"]){
    assert.equal((await post({action,owner})).status,400);
  }
  assert.equal((await post({...quote,owner:undefined})).status,403);
  assert.equal(effects.budget,0);assert.equal(effects.estimate,0);assert.equal(effects.render,0);
  const budget=await post({action:"budget",owner});
  assert.deepEqual(await budget.json(),{owner,active:true});
  const receipt=await post(quote);
  assert.equal(receipt.status,200);
  assert.equal(receipt.headers.get("content-type"),"application/pdf");
  assert.equal(effects.budget,1);assert.equal(effects.estimate,1);assert.equal(effects.render,1);
  const nonlimits=entries=>entries.filter(([path])=>!path.includes("/limits/"));
  assert.deepEqual(nonlimits([...blobs]),nonlimits(JSON.parse(before)));
  for(const [path,blob] of blobs)if(path.includes("/limits/")){
    assert.match(path,/^accounts\/v1\/limits\/[a-f0-9]{64}\/\d+\.json$/);
    assert.equal(typeof JSON.parse(blob.data),"number");
  }
});

test("login mail may refer to a local flow but never contains private stops, estimates or saved IDs",async()=>{
  const flow="7".repeat(32);
  for(const next of ["stops=bishkek,burana&tool=budget","itinerary=bishkek,burana","estimate="+"a".repeat(32),"saved=9"]){
    const {api,messages,blobs}=fixture();
    await api.requestLink(customer,"192.0.2.1",origin,true,next,flow);
    const {message}=messages[0];
    assert.match(message.text,/\/ru\/my-travel#login=[a-f0-9]{64}&flow=7{32}$/);
    assert.match(message.html,/&amp;flow=7{32}"/);
    assert.doesNotMatch(JSON.stringify(message),/bishkek|burana|estimate|saved=|next=/);
    assert.doesNotMatch(JSON.stringify([...blobs]),/bishkek|burana|estimate|saved=|7{32}/);
  }
  const {api,messages}=fixture();
  await api.requestLink(customer,"ip",origin,false,"","bogus#fragment");
  assert.match(messages[0].message.text,/\/en\/my-travel#login=[a-f0-9]{64}$/);
});
