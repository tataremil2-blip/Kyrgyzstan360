import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";
import {sharedPath} from "../lib/travel/shared-plan.mjs";

const origin="https://www.kyrgyzstan360.com";
const customer="guest@example.com", operator="reviewer@example.com";
const denied=status=>error=>error.status===status;
const travel=new URL("../lib/travel/",import.meta.url);
const real=createRequire(new URL("cloud.ts",travel));
const compiled=Object.fromEntries(["access.mjs","production","map-intent","trial","cloud","session","map-reminder","deliver-reminders","contact-outbox"].map(name=>{
  const file=name.endsWith(".mjs")?name:name+".ts";
  const result=ts.transpileModule(readFileSync(new URL(file,travel),"utf8"),{
    fileName:name+".ts",compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}
  });
  return [name,new Function("exports","require","process","Date",result.outputText)];
}));

function fixture(preview=false,legacyWriter=false){
  const env={VERCEL_ENV:"production",APP_BASE_URL:origin+"/",K360_ACCOUNT_STORE_ID:"unit-only",
    K360_OPEN_PLANNER:"1",TRIP_REQUEST_RATE_LIMIT_SECRET:"A".repeat(48),
    NEXT_PUBLIC_TURNSTILE_SITE_KEY:"unit-public",TURNSTILE_SECRET_KEY:"unit-private",
    RESEND_API_KEY:"mock-key",RESEND_FROM_EMAIL:"sender@example.com",TRIP_REQUEST_OPERATOR_EMAIL:operator};
  if(preview)Object.assign(env,{VERCEL:"1",VERCEL_ENV:"preview",VERCEL_GIT_COMMIT_REF:"codex/kyrgyzmap-year",
    VERCEL_URL:"map-preview.vercel.app",VERCEL_BRANCH_URL:"map-branch.vercel.app",
    TRAVEL_STORE_ID:"unit-preview",TRAVEL_RESEND_KEY:"mock-preview"});
  const site=preview?"https://"+env.VERCEL_URL:origin;
  const blobs=new Map(),messages=[];
  const clock={now:Date.UTC(2026,11,19),cookie:undefined,oidc:"mock-oidc",failMail:false};
  const contacts={events:[],pending:[],committed:new Set()};
  const registry={
    contactsEnabled:()=>env.K360_CONTACTS_ENABLED==="1",
    contactAttribution:(_req,page,campaign)=>page?{page,utm_source:campaign?.utm_source}:{},
    recordContact:async event=>{
      if(contacts.offline)throw Error("CRM unavailable");
      if(contacts.committed.has(event.event_key))return {created:false,verified_now:false};
      contacts.committed.add(event.event_key);
      contacts.events.push(event);
      if(contacts.timeoutAfterCommit)throw Error("Timeout");
      return {created:true,verified_now:event.kind==="signup_verified"};
    }
  };
  class Time extends Date {static now(){return clock.now}}
  class Conflict extends Error{}
  function check(path,opts){
    assert.ok(path.startsWith(preview?"preview-accounts/v1/":"accounts/v1/"));
    assert.equal(opts.access,"private");
    assert.equal(opts.storeId,preview?"unit-preview":"unit-only");
    assert.equal(opts.oidcToken,"mock-oidc");
    assert.equal(opts.token,undefined);
  }
  const mocks={
    "server-only":{},
    "../contacts/registry":registry,
    "next/server":{after:worker=>contacts.pending.push(worker)},
    "next/headers":{cookies:async()=>({get:name=>name===(preview?"__Host-k360_preview_account":"__Host-k360_account")?{value:clock.cookie}:undefined})},
    "@vercel/oidc":{getVercelOidcToken:async()=>clock.oidc},
    "@vercel/blob":{
      BlobPreconditionFailedError:Conflict,
      async list(opts){
        check(opts.prefix,opts);
        assert.match(opts.prefix,/^(?:preview-)?accounts\/v1\/(?:trial-mail|crm-outbox|map-years)\//);
        const blobsForDate=[...blobs.keys()].filter(path=>path.startsWith(opts.prefix));
        const offset=Number(opts.cursor||0);
        const end=offset+opts.limit;
        return {blobs:blobsForDate.slice(offset,end).map(pathname=>({pathname})),hasMore:blobsForDate.length>end,cursor:String(end)};
      },
      async del(path,opts){
        check(path,opts);
        assert.match(path,/\/crm-outbox\/[a-f0-9]{64}\.json$/);
        blobs.delete(path);
      },
      async get(path,opts){
        check(path,opts);assert.equal(opts.useCache,false);
        if(contacts.grantOffline&&path.includes("/map-premium/"))throw Error("Grant unavailable");
        const prev=blobs.get(path);
        return prev?{statusCode:200,stream:prev.data,blob:{etag:prev.etag}}:null;
      },
      async put(path,data,opts){
        check(path,opts);
        if(path.includes("/crm-outbox/")){
          assert.ok(opts.abortSignal instanceof AbortSignal);
          if(contacts.queueOffline)throw Error("Private queue unavailable");
        }
        const prev=blobs.get(path);
        if(prev?.etag!==opts.ifMatch)throw new Conflict();
        if(path.includes("/sessions/"))assert.ok([1,30].includes(opts.ttlDays));
        if(path.includes("/links/"))assert.equal(opts.ttlDays,1);
        if(path.includes("/map-years/"))assert.equal(opts.ttlDays,undefined);
        if(path.includes("/trial-mail/"))assert.ok(opts.ttlDays>=1&&opts.ttlDays<=32);
        blobs.set(path,{data,etag:String(Number(prev?.etag||0)+1)});
      }
    },
    resend:{Resend:class {
      constructor(key){assert.equal(key,preview?"mock-preview":"mock-key")}
      emails={send:async(message,opts)=>{
        if(clock.failMail)return {error:{name:"unavailable"}};
        messages.push({message,opts});return {data:{id:"mock-sent"}};
      }}
    }}
  };
  function resolve(id){
    if(legacyWriter&&id==="./compact-plan.mjs")return {...real(id),compactPlan:()=>""};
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
    await api.requestLink(email,"127.0.0.1",site,true,next);
    return messages.at(-1).message.text.split("#login=")[1];
  }
  async function login(email){
    const session=await api.confirmLink(await ticket(email));
    return {session,user:await api.identify(session)};
  }
  const flush=()=>Promise.all(contacts.pending.splice(0).map(run=>run()));
  return {api,login,ticket,blobs,clock,messages,env,site,registry,contacts,flush};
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
  for(const path of blobs.keys())assert.match(path,/^accounts\/v1\/(sessions|links|limits|map-years)\//);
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
  assert.ok(!Array.from(blobs.keys()).some(path=>path.includes("/map-years/")));
});

test("one calendar month starts on confirmation, is shared between devices and never restarts",async()=>{
  const {api,clock,blobs,ticket,login}=fixture();
  const first=await ticket();
  clock.now+=60000;
  const second=await ticket("Guest@Example.com");
  assert.ok(![...blobs.keys()].some(path=>path.includes("/map-years/")));
  clock.now+=60000;
  const confirmedAt=clock.now;
  const end=Date.UTC(2027,0,19,0,2);
  const sessions=await Promise.all([api.confirmLink(first),api.confirmLink(second)]);
  assert.notEqual(sessions[0],sessions[1]);
  for(const session of sessions){
    const {account}=await api.identify(session);
    assert.equal(account.mapAccessUntil,end);
    assert.equal(account.premiumUntil,end);
    assert.equal(account.expires,confirmedAt+30*86400000);
    assert.equal(api.canExplore(account),true);
  }
  const grants=[...blobs].filter(([path])=>path.includes("/map-years/"));
  assert.equal(grants.length,1);
  assert.deepEqual(JSON.parse(grants[0][1].data),{firstVerifiedAt:confirmedAt,term:"month"});
  clock.now=end-60000;
  assert.equal(await api.identify(sessions[0]),null);
  const active=await login(customer);
  clock.cookie=active.session;
  assert.equal(active.user.account.mapAccessUntil,end);
  assert.equal(active.user.account.premiumUntil,end);
  assert.equal(active.user.account.expires,end);
  assert.equal((await api.travelSession()).active,true);
  clock.now=end;
  assert.equal((await api.travelSession()).active,false);
  assert.equal(api.canExplore(active.user.account),false);
  const expired=(await login(customer)).user.account;
  assert.equal(expired.freeAccess,false);
  assert.equal(expired.mapAccessUntil,end);
  assert.equal(expired.premiumUntil,0);
  assert.equal(api.canExplore(expired),false);
  assert.equal(api.canExplore((await login("another@example.com")).user.account),true);
});

test("a month ends on the last valid day at the same time in Bishkek",async()=>{
  const {api,clock}=fixture();
  for(const [start,end] of [
    [Date.UTC(2027,0,31,5),Date.UTC(2027,1,28,5)],
    [Date.UTC(2028,0,31,5),Date.UTC(2028,1,29,5)],
    [Date.UTC(2028,1,29,12,30),Date.UTC(2028,2,29,12,30)],
    [Date.UTC(2027,0,31,20),Date.UTC(2027,1,28,20)],
    [Date.UTC(2028,1,29,20),Date.UTC(2028,2,31,20)],
    [Date.UTC(2027,11,31,4),Date.UTC(2028,0,31,4)]
  ]){
    clock.now=start;
    assert.equal(api.grantEnd({firstVerifiedAt:start,term:"month"}),end);
  }
});

test("previous annual grants keep their UTC anniversary and cannot be enrolled into a new trial",async()=>{
  const {api,clock,blobs,login,ticket}=fixture();
  clock.now=Date.UTC(2028,1,29,12,30);
  const {user}=await login(customer);
  const grant=[...blobs.values()].find(entry=>JSON.parse(entry.data).firstVerifiedAt);
  grant.data=JSON.stringify({firstVerifiedAt:clock.now});
  clock.now+=60000;
  const session=await api.confirmLink(await ticket(),"ru");
  assert.equal((await api.identify(session)).account.mapAccessUntil,Date.UTC(2029,1,28,12,30));
  assert.equal((await api.identify(session)).account.premiumUntil,Date.UTC(2029,1,28,12,30));
  assert.equal((await api.identify(session)).account.id,user.uid);
  assert.ok(![...blobs.keys()].some(p=>p.includes("/trial-mail/")));
});

test("a corrupt grant cannot give extra access",async()=>{
  const {clock,blobs,login}=fixture();
  clock.now=Date.UTC(2028,1,29,12,30);
  const first=(await login(customer)).user.account;
  assert.equal(first.mapAccessUntil,Date.UTC(2028,2,29,12,30));
  const grant=[...blobs.values()].find(entry=>JSON.parse(entry.data).firstVerifiedAt);
  grant.data=JSON.stringify({firstVerifiedAt:clock.now+86400000});
  clock.now+=60000;
  await assert.rejects(login(customer),denied(503));
});

test("an existing verified session migrates once using its trusted start time",async()=>{
  const {api,clock,blobs,login}=fixture();
  const {session}=await login(customer);
  for(const [path,item] of blobs){
    if(path.includes("/map-years/"))blobs.delete(path);
    if(path.includes("/sessions/")){
      const data=JSON.parse(item.data);
      delete data.mapAccessUntil;
      item.data=JSON.stringify(data);
    }
  }
  clock.now+=86400000;
  const legacy=await api.identify(session);
  assert.equal(legacy.account.mapAccessUntil,Date.UTC(2027,11,19));
  assert.equal((await login(customer)).user.account.mapAccessUntil,legacy.account.mapAccessUntil);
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

function routeFixture(preview=false){
  const ctx=fixture(preview);
  const {api,env,messages,clock,site}=ctx;
  const effects={budget:0,render:0,estimate:0,challenge:0};
  const services={
    "next/server":real("next/server"),
    "@/lib/contacts/registry":ctx.registry,
    "@/lib/travel/contact-outbox":api,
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
    assert.equal(options.body.get("secret"),env.VERCEL_ENV==="preview" && ["codex/travel-space-preview","feature/crm-contact-registry"].includes(env.VERCEL_GIT_COMMIT_REF)
      ?"1x0000000000000000000000000000000AA":env.TURNSTILE_SECRET_KEY);
    assert.equal(options.body.get("remoteip"),"192.0.2.1");
    const token=options.body.get("response");
    if(token==="dummy")return Response.json({success:true,hostname:"example.com"});
    return Response.json({success:token!=="failed",
      hostname:token==="mismatch"?"preview.example.org":new URL(site).hostname,
      action:token==="wrong-action"?"trip_request":"travel_login"});
  }
  new Function("exports","require","process","fetch",outputText)(handler,id=>{
    assert.ok(Object.hasOwn(services,id),"API dependency must be mocked: "+id);
    return services[id];
  },{env},verify);
  async function post(body,extra={}){
    const json=JSON.stringify(body);
    const headers={origin:site,"content-type":"application/json","content-length":String(Buffer.byteLength(json)),
      "x-vercel-forwarded-for":"192.0.2.1",...extra};
    if(clock.cookie)headers.cookie=api.sessionName+"="+clock.cookie;
    return handler.POST(new services["next/server"].NextRequest(site+"/api/travel",{method:"POST",headers,body:json}));
  }
  async function signIn(){
    const requested=await post({action:"request",lang:"en",email:customer,token:"ok",next:"tour=group"});
    assert.equal(requested.status,200);
    assert.deepEqual(await requested.json(),{ok:true});
    assert.equal(messages.length,1);
    const key=messages[0].message.text.split("#login=")[1];
    const confirmed=await post({action:"confirm",key});
    assert.equal(confirmed.status,200);
    assert.deepEqual(await confirmed.json(),{ok:true});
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
  for(const token of [undefined,"failed","mismatch","wrong-action","dummy"]){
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

test("KyrgyzMap contact capture follows accepted mail and verified tickets only, with no marketing consent",async()=>{
  const {post,env,contacts,flush,messages,blobs,clock,api}=routeFixture();
  env.K360_CONTACTS_ENABLED="1";
  const request={action:"request",lang:"it",email:"  First.Last+tag@Example.com ",page:"/it/kyrgyzmap",
    campaign:{utm_source:"whatsapp"},token:"ok",marketing:true,premium_status:"active",analytics:true};
  assert.equal((await post({...request,token:"failed"})).status,400);
  assert.equal((await post({...request,email:"a@"})).status,400);
  clock.failMail=true;
  assert.equal((await post({...request,email:customer})).status,502);
  clock.failMail=false;
  assert.equal(contacts.pending.length,0);
  const accepted=await post(request),throttled=await post(request);
  assert.deepEqual(await accepted.json(),{ok:true});
  assert.deepEqual(await throttled.json(),{ok:true});
  assert.equal(messages.length,1);
  assert.equal(contacts.pending.length,1);
  await flush();
  const [pending]=contacts.events;
  assert.equal(pending.email,"first.last+tag@example.com");
  assert.equal(pending.kind,"signup_requested");
  assert.equal(pending.locale,"it");
  assert.equal(pending.page,"/it/kyrgyzmap");
  assert.equal(pending.utm_source,"whatsapp");
  assert.equal(pending.analytics,true);
  assert.equal(pending.premium_status,undefined);
  assert.equal(pending.user_id,undefined);
  assert.equal(pending.verified_at,undefined);
  assert.equal(pending.marketing,undefined);
  const key=messages[0].message.text.split("#login=")[1];
  clock.now+=3000;
  const confirm={action:"confirm",key,email:operator,lang:"fr",reminder:true,premium_status:"active",analytics:"true"};
  const results=await Promise.all([post(confirm),post(confirm)]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,410]);
  const success=results.find(r=>r.status===200);
  assert.deepEqual(await success.json(),{ok:true});
  assert.equal(contacts.pending.length,1);
  const session=success.cookies.get(api.sessionName).value;
  const stored=JSON.stringify([...blobs]);
  for(const value of [key,pending.email,operator,session])assert.ok(!stored.includes(value));
  await flush();
  const confirmed=contacts.events[1];
  assert.equal(confirmed.kind,"signup_verified");
  assert.equal(confirmed.analytics,false);
  assert.equal(confirmed.user_id,(await api.identify(session)).uid);
  assert.equal(confirmed.email,pending.email);
  assert.equal(confirmed.locale,pending.locale);
  assert.equal(confirmed.premium_status,"trial");
  assert.equal(confirmed.has_paid_map,false);
  assert.equal(confirmed.verified_at,new Date(clock.now).toISOString());
  assert.equal(confirmed.consent_version,undefined);
  assert.equal(await api.historicalMapCount(),1);
  clock.now+=60000;
  await post({...request,lang:"fr"});
  await post({...confirm,key:messages.at(-1).message.text.split("#login=")[1],analytics:true});
  await flush();
  assert.deepEqual(contacts.events.map(e=>e.kind),["signup_requested","signup_verified","signup_requested","login"]);
  assert.equal(contacts.events.at(-1).verified_at,confirmed.verified_at);
  assert.equal(contacts.events.at(-1).locale,"fr");
  assert.equal(contacts.events.at(-1).user_id,confirmed.user_id);
  assert.equal(contacts.events.at(-1).premium_until,confirmed.premium_until);
});

test("CRM failures never break login, encrypt the retry jobs and preserve idempotency after a lost response",async()=>{
  const {api,env,signIn,flush,contacts,blobs,messages,clock}=routeFixture();
  env.K360_CONTACTS_ENABLED="1";
  contacts.offline=true;
  const user=await signIn();
  await flush();
  const queued=()=>[...blobs].filter(([path])=>path.includes("/crm-outbox/"));
  assert.equal(queued().length,2);
  for(const [path,job] of queued()){
    assert.match(path,/^accounts\/v1\/crm-outbox\/[a-f0-9]{64}\.json$/);
    assert.deepEqual(Object.keys(JSON.parse(job.data)),["sealed"]);
    for(const needle of [customer,user,clock.cookie,"login","signup"])assert.ok(!job.data.includes(needle));
  }
  await assert.rejects(api.removePendingContact("../map-years/"+user),denied(400));
  contacts.offline=false;
  contacts.timeoutAfterCommit=true;
  assert.deepEqual(await api.drainContactOutbox(),{delivered:0,failed:2});
  assert.equal(contacts.events.length,2);
  assert.equal(queued().length,2);
  contacts.timeoutAfterCommit=false;
  await Promise.all([api.drainContactOutbox(),api.drainContactOutbox()]);
  assert.equal(contacts.events.length,2);
  assert.equal(queued().length,0);
  assert.equal(messages.length,1);
  contacts.queueOffline=true;
  const direct=await api.queueContact({email:customer,kind:"guide_waitlist",source:"guidebook",
    event_key:"test:waitlist:1",occurred_at:new Date(clock.now).toISOString()});
  assert.equal(direct.created,true);
  assert.equal(contacts.events.length,3);
  await api.deferContact({email:customer,kind:"signup_requested",source:"kyrgyzmap",
    event_key:"test:request:1",occurred_at:new Date(clock.now).toISOString()});
  assert.equal(contacts.events.length,3);
  await flush();
  assert.equal(contacts.events.length,4);
});

test("a returning account syncs genuine paid and expired access, retrying a transient grant read failure",async()=>{
  const {api,env,signIn,flush,contacts,blobs,clock,post,ticket}=routeFixture();
  env.K360_CONTACTS_ENABLED="1";
  const owner=await signIn();
  await flush();
  const start=clock.now,until=api.grantEnd({firstVerifiedAt:start});
  const grant={owner,start,until,status:"paid",product:"kyrgyzmap-annual"};
  const login=async()=>{
    clock.now+=60000;
    assert.equal((await post({action:"confirm",key:await ticket(),premium_status:"active"})).status,200);
    await flush();
  };
  const path="accounts/v1/map-premium/"+owner+".json";
  blobs.set(path,{data:JSON.stringify({...grant,owner:"a".repeat(64)})});
  await login();
  assert.equal(contacts.events.at(-1).premium_status,"trial");
  assert.equal(contacts.events.at(-1).has_paid_map,false);
  blobs.set(path,{data:JSON.stringify(grant)});
  contacts.grantOffline=true;
  await login();
  assert.equal(contacts.events.length,3);
  contacts.grantOffline=false;
  assert.deepEqual(await api.drainContactOutbox(),{delivered:1,failed:0});
  assert.equal(contacts.events.at(-1).premium_status,"active");
  assert.equal(contacts.events.at(-1).has_paid_map,true);
  assert.equal(contacts.events.at(-1).premium_until,new Date(until).toISOString());
  clock.now=until;
  await login();
  assert.equal(contacts.events.at(-1).premium_status,"expired");
  assert.equal(contacts.events.at(-1).has_paid_map,true);
  assert.equal(contacts.events.at(-1).kind,"login");
});

test("CRM preview permits only designated testers, keeps the private queue isolated and skips preview grants",async()=>{
  const {api,env,post,contacts,messages,flush,blobs}=routeFixture(true);
  env.K360_CONTACTS_ENABLED="1";
  env.VERCEL_GIT_COMMIT_REF="feature/crm-contact-registry";
  const form={action:"request",lang:"fr",token:"dummy",email:operator};
  assert.equal((await post({...form,email:customer})).status,403);
  assert.equal((await post(form)).status,200);
  assert.equal((await post({action:"confirm",key:messages.at(-1).message.text.split("#login=")[1]})).status,200);
  assert.ok([...blobs.keys()].every(path=>path.startsWith("preview-accounts/v1/")));
  env.VERCEL_GIT_COMMIT_REF="codex/travel-space-preview";
  env.K360_PREVIEW_PREMIUM_EMAIL=operator;
  env.K360_PREVIEW_PREMIUM_UNTIL="2030-01-01T00:00:00.000Z";
  await flush();
  assert.equal(contacts.events.at(-1).premium_status,"trial");
  assert.equal(await api.historicalMapCount(),1);
  assert.equal(messages.length,1);
});

test("historical map inventory counts only valid grant names, including additional pages",async()=>{
  const {api,blobs}=fixture();
  for(let n=0;n<303;n++)blobs.set("accounts/v1/map-years/"+String(n).padStart(64,"0")+".json",{});
  for(const extra of ["map-years/readme","links/a.json","trial-mail/a.json","map-years/other/a.json"]){
    blobs.set("accounts/v1/"+extra,{});
  }
  assert.equal(await api.historicalMapCount(),303);
});

test("expired monthly access denies every private API including PDF, even with a current session",async()=>{
  const {api,login,post,signIn,clock,effects}=routeFixture();
  const owner=await signIn();
  clock.now=Date.UTC(2027,0,18);
  // A renewed session established just before expiry is still bounded by the grant.
  const recent=await login(customer);
  clock.cookie=recent.session;
  assert.equal(owner,recent.user.uid);
  assert.equal(api.canExplore(recent.user.account),true);
  assert.equal((await post({action:"session",owner})).status,200);
  clock.now=Date.UTC(2027,0,19);
  for(const action of ["budget","roads","session","download"]){
    const result=await post({action,owner,stops:["bishkek","burana"],freeAccess:true});
    assert.equal(result.status,403);
  }
  assert.equal(effects.budget+effects.render,0);
});

test("an optional reminder needs verified consent and never accepts a replacement address",async()=>{
  const {api,post,ticket,clock,blobs,messages}=routeFixture();
  const key=await ticket(customer);
  assert.equal((await post({action:"confirm",key,reminder:"true",lang:"ru"})).status,200);
  assert.equal((await post({action:"confirm",key,reminder:true,lang:"ru"})).status,410);
  assert.ok(![...blobs.keys()].some(p=>p.includes("/trial-mail/")));
  clock.now+=60000;
  const signed=await post({action:"confirm",key:await ticket(customer),reminder:true,lang:"ru",email:operator});
  assert.equal(signed.status,200);
  clock.cookie=signed.cookies.get(api.sessionName).value;
  const {account}=await api.travelSession();
  assert.equal(await api.reminderPending(account.id,account.mapAccessUntil),true);
  assert.ok(!JSON.stringify([...blobs]).includes(customer));
  assert.equal([...blobs].filter(([p])=>p.includes("/trial-mail/")).length,1);
  assert.ok([...blobs].filter(([p])=>p.includes("/links/")).every(([,item])=>!JSON.parse(item.data).sealed));
  clock.now=account.mapAccessUntil-1;
  assert.deepEqual(await api.deliverReminders(),{sent:0,failed:0});
  clock.now++;
  const results=await Promise.all([api.deliverReminders(),api.deliverReminders()]);
  assert.equal(results.reduce((n,r)=>n+r.sent,0),1);
  const reminders=messages.filter(m=>m.opts?.idempotencyKey);
  assert.equal(reminders.length,1);
  assert.equal(reminders[0].message.to,customer);
  assert.match(reminders[0].message.text,/ru\/kyrgyzmap#updates/);
  assert.equal(await api.reminderPending(account.id,account.mapAccessUntil),false);
  assert.ok(!JSON.stringify([...blobs]).includes("sealed"));
  clock.now+=7200000;
  assert.deepEqual(await api.deliverReminders(),{sent:0,failed:0});
  await api.confirmLink(await ticket(customer),"en");
  assert.equal(await api.reminderPending(account.id,account.mapAccessUntil),false);
});

test("a reminder can be cancelled by the signed-in owner and sends nothing",async()=>{
  const {api,clock,blobs,ticket,post}=routeFixture();
  clock.cookie=await api.confirmLink(await ticket(),"en");
  const {account}=await api.travelSession();
  assert.equal((await post({action:"cancel-reminder",owner:"bad"})).status,403);
  assert.equal(await api.reminderPending(account.id,account.mapAccessUntil),true);
  assert.equal((await post({action:"cancel-reminder",owner:account.id,lang:"en"})).status,303);
  assert.ok(!JSON.stringify([...blobs]).includes("sealed"));
  clock.now=account.mapAccessUntil+1;
  assert.deepEqual(await api.deliverReminders(),{sent:0,failed:0});
});

test("reminder retries after a temporary failure, stops on stale jobs and never runs in Preview",async()=>{
  const {api,clock,ticket,messages}=fixture();
  clock.cookie=await api.confirmLink(await ticket(),"en");
  clock.now=(await api.travelSession()).account.mapAccessUntil;
  clock.failMail=true;
  assert.deepEqual(await api.deliverReminders(),{sent:0,failed:1});
  clock.failMail=false;
  clock.now+=3600000;
  assert.deepEqual(await api.deliverReminders(),{sent:1,failed:0});
  assert.match(messages.at(-1).message.text,/en\/kyrgyzmap#updates/);
  const second=fixture();
  second.clock.cookie=await second.api.confirmLink(await second.ticket(),"ru");
  second.clock.now=(await second.api.travelSession()).account.mapAccessUntil+86400000;
  assert.deepEqual(await second.api.deliverReminders(),{sent:0,failed:0});
  const preview=fixture(true);
  preview.clock.cookie=await preview.api.confirmLink(await preview.ticket(),"ru");
  preview.clock.now=(await preview.api.travelSession()).account.mapAccessUntil;
  await assert.rejects(preview.api.deliverReminders(),denied(503));
  assert.equal(preview.messages.length,1);
});

test("allowlisted Preview has isolated storage, origin, user IDs, mail key and session",async()=>{
  const {api,env,site,post,signIn,messages,blobs,clock}=routeFixture(true);
  assert.equal(api.accountsEnabled(),true);
  assert.equal(api.trustedOrigin(site),true);
  assert.equal(api.trustedOrigin("https://"+env.VERCEL_BRANCH_URL),true);
  for(const host of [origin,"https://someone-else.vercel.app",site+".example.org"]){
    assert.equal(api.trustedOrigin(host),false);
    assert.equal((await post({action:"request"},{origin:host})).status,403);
  }
  env.VERCEL_GIT_COMMIT_REF="codex/untrusted";
  assert.equal(api.accountsEnabled(),false);
  env.VERCEL_GIT_COMMIT_REF="codex/travel-space-preview";
  assert.equal(api.accountsEnabled(),true);
  env.VERCEL_GIT_COMMIT_REF="codex/kyrgyzmap-year";
  for(const name of ["TRAVEL_STORE_ID","TRAVEL_RESEND_KEY","VERCEL_URL"]){
    const saved=env[name];delete env[name];
    assert.equal(api.accountsEnabled(),false);
    env[name]=saved;
  }
  env.TRAVEL_STORE_ID=env.K360_ACCOUNT_STORE_ID;
  assert.equal(api.accountsEnabled(),false);
  env.TRAVEL_STORE_ID="unit-preview";
  const owner=await signIn();
  assert.ok(messages[0].message.text.includes(site+"/en/my-travel"));
  assert.ok([...blobs.keys()].every(key=>key.startsWith("preview-accounts/v1/")));
  assert.equal(api.sessionName,"__Host-k360_preview_account");
  assert.equal((await api.travelSession()).active,true);
  assert.equal((await post({owner,action:"budget"})).status,200);
  const live=fixture();
  const previewUser=await api.identify(clock.cookie);
  assert.equal(live.api.canExplore(previewUser.account),false);
  assert.notEqual((await live.login(customer)).user.uid,owner);
});

test("protected travel Preview uses only the approved mailbox and still requires email confirmation",async()=>{
  const {api,env,post,messages}=routeFixture(true);
  env.VERCEL_GIT_COMMIT_REF="codex/travel-space-preview";
  assert.equal(api.previewChallenge(),true);
  assert.equal(api.accountsEnabled(),true);
  const form={action:"request",lang:"ru",token:"dummy",email:operator};
  assert.equal((await post({...form,token:"wrong-action"})).status,400);
  assert.equal((await post({...form,email:customer})).status,403);
  assert.equal(messages.length,0);
  assert.equal((await post(form)).status,200);
  assert.equal((await api.travelSession()).active,false);
  delete env.TRIP_REQUEST_OPERATOR_EMAIL;
  assert.equal(api.accountsEnabled(),false);
  env.VERCEL_ENV="production";
  assert.equal(api.previewChallenge(),false);
});

test("Cloudflare test keys only work together for designated Preview mailboxes and cannot confer rate admin",async()=>{
  const {api,env,post,messages,clock}=routeFixture(true);
  env.NEXT_PUBLIC_TURNSTILE_SITE_KEY="1x00000000000000000000AA";
  assert.equal(api.accountsEnabled(),false);
  env.TURNSTILE_SECRET_KEY="1x0000000000000000000000000000000AA";
  assert.equal(api.accountsEnabled(),true);
  const request={action:"request",lang:"ru",email:operator,token:"dummy"};
  assert.equal((await post({...request,token:"failed"})).status,400);
  assert.equal((await post({...request,email:customer})).status,403);
  assert.equal(messages.length,0);
  assert.equal((await post(request)).status,200);
  assert.equal((await api.travelSession()).active,false);
  const key=messages[0].message.text.split("#login=")[1];
  const confirmed=await post({action:"confirm",key});
  assert.equal(confirmed.status,200);
  clock.cookie=confirmed.cookies.get(api.sessionName).value;
  const account=await api.travelSession();
  assert.equal(account.active,true);
  assert.equal(account.rateOperator,false);
  env.VERCEL_ENV="production";
  assert.equal(api.accountsEnabled(),false);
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

const sharedPlan=new URL(sharedPath("ru",["bishkek","burana","chong-kemin","bishkek"],
  {days:3,km:359,nights:[0,0,2,0]}),origin).hash;

async function invitationMail({post,messages},invitation,flow,email=customer){
  const result=await post({action:"request",email,lang:"ru",token:"ok",invitation,flow});
  assert.equal(result.status,200);
  assert.deepEqual(await result.json(),{ok:true});
  const {message}=messages.at(-1);
  const url=new URL(message.text.trim().split("\n").at(-1));
  assert.equal(url.origin+url.pathname+url.search,origin+"/ru/my-travel");
  assert.match(url.hash,/^#login=[a-f0-9]{64}(?:&flow=[a-f0-9]{32})?&invite=[A-Za-z0-9_-]+$/);
  assert.ok(message.html.includes(url.href.replaceAll("&","&amp;")));
  assert.ok(!JSON.stringify(message).includes(invitation));
  assert.doesNotMatch(JSON.stringify(message),/bishkek|burana|chong-kemin/);
  const fields=new URLSearchParams(url.hash.slice(1));
  assert.equal(fields.get("flow"),flow??null);
  return {action:"confirm",key:fields.get("login"),invite:fields.get("invite")};
}

test("email confirmation restores the invitation once with or without a browser flow and never stores trips",async()=>{
  for(const [invitation,flow] of [[sharedPlan,undefined],[sharedPlan,"7".repeat(32)],["#stops=burana,bishkek",undefined]]){
    const ctx=routeFixture();
    const {post,blobs,api}=ctx;
    const confirm=await invitationMail(ctx,invitation,flow);
    function checkStorage(){
      const stored=JSON.stringify([...blobs]);
      assert.doesNotMatch(stored,/invite|invitation|bishkek|burana|chong-kemin|#plan=|#stops=/);
      for(const value of [confirm.invite,invitation,flow])if(value)assert.ok(!stored.includes(value));
    }
    checkStorage();
    const response=await post(confirm);
    assert.equal(response.status,200);
    assert.match(response.headers.get("cache-control"),/private, no-store/);
    assert.deepEqual(await response.json(),{ok:true,invitation});
    const {account}=await api.identify(response.cookies.get(api.sessionName).value);
    assert.equal(api.canExplore(account),true);
    assert.equal(account.premiumUntil,account.mapAccessUntil);
    checkStorage();
    const replay=await post(confirm);
    assert.equal(replay.status,410);
    assert.ok(!(await replay.text()).includes(invitation));
  }
});

test("a missing, malformed or unrelated invite is ignored on valid sign-in",async()=>{
  const ctx=routeFixture();
  const {api,post}=ctx;
  const first=await invitationMail(ctx,sharedPlan);
  const other=await invitationMail(ctx,"#stops=burana,bishkek",undefined,"other@example.com");
  for(const invite of [undefined,null,{},sharedPlan,"not a token",first.invite.slice(1),other.invite]){
    assert.equal(api.openInvitation(first.key,invite),undefined);
  }
  for(const body of [{...first,invite:other.invite},{...other,invite:"invalid"}]){
    const response=await post(body);
    assert.equal(response.status,200);
    assert.deepEqual(await response.json(),{ok:true});
    assert.ok(response.cookies.has(api.sessionName));
  }
});

test("an expired email link returns neither an invitation nor a session",async()=>{
  const ctx=routeFixture();
  const confirm=await invitationMail(ctx,sharedPlan);
  ctx.clock.now+=15*60000;
  const expired=await ctx.post(confirm);
  assert.equal(expired.status,410);
  assert.equal(expired.headers.get("set-cookie"),null);
  assert.ok(!(await expired.text()).includes(sharedPlan));
  assert.ok(![...ctx.blobs.keys()].some(path=>path.includes("/map-years/")));
});

test("invalid invitation requests return 400 before issuing a login link",async()=>{
  const {api,post,messages,blobs}=routeFixture();
  for(const invitation of ["#plan=bad","https://example.com/redirect","#stops=burana,","#stops=burana&next=other",{}]){
    await assert.rejects(api.requestLink(customer,"ip",origin,false,undefined,undefined,invitation),denied(400));
  }
  const response=await post({action:"request",lang:"en",email:customer,token:"ok",invitation:"#plan=broken"});
  assert.equal(response.status,400);
  assert.equal(messages.length,0);
  assert.ok(![...blobs.keys()].some(path=>path.includes("/links/")));
});

test("single verified Preview tester can use Premium until a fixed cutoff without a purchase or admin privileges",async()=>{
  const {api,login,env,clock,blobs}=fixture(true);
  env.VERCEL_GIT_COMMIT_REF="codex/travel-space-preview";
  env.K360_PREVIEW_LOGIN_EMAILS=operator+","+customer;
  const cutoff=clock.now+40*86400000;
  const testEnv={K360_PREVIEW_PREMIUM_EMAIL:operator,K360_PREVIEW_PREMIUM_UNTIL:new Date(cutoff).toISOString()};
  Object.assign(env,testEnv);
  assert.equal((await api.travelSession()).account,null);
  const {user,session}=await login(operator);
  assert.equal(user.account.previewPremium,true);
  assert.equal(user.account.premiumUntil,cutoff);
  assert.equal(user.account.operator,false);
  const trial=user.account.mapAccessUntil;
  assert.equal((await login(customer)).user.account.premiumUntil,trial);
  clock.cookie=session;
  assert.equal((await api.travelSession()).active,true);
  env.VERCEL_GIT_COMMIT_REF="codex/kyrgyzmap-year";
  assert.equal((await api.identify(session)).account.premiumUntil,trial);
  env.VERCEL_GIT_COMMIT_REF="codex/travel-space-preview";
  env.K360_PREVIEW_LOGIN_EMAILS=customer;
  assert.equal((await api.identify(session)).account.premiumUntil,trial);
  env.K360_PREVIEW_LOGIN_EMAILS=operator;
  env.K360_PREVIEW_PREMIUM_UNTIL="invalid";
  assert.equal((await api.identify(session)).account.premiumUntil,trial);
  env.K360_PREVIEW_PREMIUM_UNTIL=new Date(clock.now+86400000).toISOString();
  assert.equal((await api.identify(session)).account.premiumUntil,trial);
  Object.assign(env,testEnv);
  clock.now=trial;
  const renewed=await login(operator);
  assert.equal(renewed.user.account.premiumUntil,cutoff);
  assert.equal(renewed.user.account.expires,cutoff);
  assert.equal(api.canExplore(renewed.user.account),true);
  clock.now=cutoff;
  const expired=(await api.identify(renewed.session)).account;
  assert.equal(expired.premiumUntil,0);
  assert.equal(expired.mapAccessUntil,user.account.mapAccessUntil);
  assert.equal(api.canExplore(expired),false);
  assert.ok(![...blobs.keys()].some(key=>key.includes("map-premium/")));
  const production=fixture();
  Object.assign(production.env,testEnv,{VERCEL_GIT_COMMIT_REF:"codex/travel-space-preview"});
  assert.equal((await production.login(operator)).user.account.premiumUntil,trial);
});

test("only a matching paid annual map record extends Premium beyond the trial",async()=>{
  const {api,login,blobs,clock}=fixture();
  const {session,user}=await login(customer);
  const owner=user.uid;
  assert.equal(user.account.premiumUntil,user.account.mapAccessUntil);
  const path="accounts/v1/map-premium/"+owner+".json";
  const start=clock.now,until=api.grantEnd({firstVerifiedAt:start});
  const grant={owner,product:"kyrgyzmap-annual",start,until,status:"paid"};
  for(const invalid of [{owner:"f".repeat(64)},{product:"guide-2027"},{until:until+1},{status:"cancelled"}]){
    blobs.set(path,{data:JSON.stringify({...grant,...invalid}),etag:"1"});
    assert.equal((await api.identify(session)).account.premiumUntil,user.account.mapAccessUntil);
  }
  blobs.set(path,{data:JSON.stringify(grant),etag:"2"});
  assert.equal((await api.identify(session)).account.premiumUntil,until);
  blobs.set(path,{data:JSON.stringify({...grant,status:"revoked"}),etag:"3"});
  assert.equal((await api.identify(session)).account.premiumUntil,user.account.mapAccessUntil);
  blobs.set(path,{data:JSON.stringify(grant),etag:"4"});
  clock.now+=40*86400000;
  const paid=(await login(customer)).user.account;
  assert.equal(paid.freeAccess,false);
  assert.equal(api.canExplore(paid),true);
  clock.now=until;
  assert.equal(api.canExplore((await login(customer)).user.account),false);
});

for(const [lang,subject,cta] of [
  ["it","Accedi a Kyrgyzstan360",/Apri itinerario/],
  ["fr","Connexion à Kyrgyzstan360",/Ouvrir l’itinéraire/],
])test("login email preserves the invitation and the requested language in "+lang,async()=>{
  const {post,messages}=routeFixture();
  const result=await post({action:"request",email:customer,lang,token:"ok",invitation:sharedPlan});
  assert.equal(result.status,200);
  const {message}=messages.at(-1);
  assert.equal(message.subject,subject);
  assert.match(message.html,cta);
  const url=new URL(message.text.trim().split("\n").at(-1));
  assert.equal(url.origin+url.pathname+url.search,origin+"/"+lang+"/my-travel");
  const params=new URLSearchParams(url.hash.slice(1));
  const confirmed=await post({action:"confirm",lang,key:params.get("login"),invite:params.get("invite"),reminder:true});
  assert.deepEqual(await confirmed.json(),{ok:true,invitation:sharedPlan});
  const logout=await post({action:"logout",lang});
  assert.equal(logout.status,303);
  assert.equal(logout.headers.get("location"),origin+"/"+lang+"/my-travel");
});

test("shared sign-in email is compact and still accepts invitations issued by the previous writer", async()=>{
  const invitation=new URL(sharedPath("ru",["bishkek","burana","karakol","chong-kemin","bishkek"],
    {days:4,km:1000,nights:[0,0,2,1,0],via:[[1,"1527121",0]]}),origin).hash;
  const reader=fixture();
  const lengths=[];
  for(const ctx of [fixture(false,true),reader]){
    await ctx.api.requestLink(customer,"127.0.0.1",origin,"ru","",undefined,invitation);
    const {message}=ctx.messages[0];
    const link=new URL(message.text.trim().split("\n").at(-1));
    const fields=new URLSearchParams(link.hash.slice(1));
    assert.equal(reader.api.openInvitation(fields.get("login"),fields.get("invite")),invitation);
    lengths.push(link.href.length);
    assert.equal(link.search,"");
    assert.equal(message.html.match(/href=/g).length,1);
    for(const body of [message.text,message.html]){
      assert.match(body,/Подтвердить вход/);
      assert.match(body,/исходную ссылку на маршрут/);
      assert.match(body,/Не пересылайте/);
      assert.doesNotMatch(body,/#plan=|1527121|bishkek/);
    }
  }
  assert.ok(lengths[1]<lengths[0]);
});
