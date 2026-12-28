import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import vm from "node:vm";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const root = new URL("../", import.meta.url);
const source = p => readFileSync(new URL(p, root), "utf8");
function compile(s) { return ts.transpileModule(s, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText; }
const validation = {}, message = {};
vm.runInNewContext(compile(source("lib/email-leads/message.ts")), { exports: message });
vm.runInNewContext(compile(source("lib/email-leads/validation.ts")), { exports: validation });
function load(options = {}) {
  const calls = { rate: [], fetch: [] };
  const exports = {};
  const env = { NODE_ENV:"production", VERCEL:"1", VERCEL_ENV:"preview", APP_BASE_URL:"https://test.vercel.app", RESEND_API_KEY:"re_test", TURNSTILE_SECRET_KEY:"test", TRIP_REQUEST_RATE_LIMIT_SECRET:"test-secret-only-01234567890123456789", RESEND_FROM_EMAIL:"Kyrgyzstan360 <travel@kyrgyzstan360.com>", TRIP_REQUEST_OPERATOR_EMAIL:"tataremil2@gmail.com", ...options.env };
  vm.runInNewContext(compile(source("app/api/email-leads/route.ts")), {
    exports, process:{env}, URL, URLSearchParams, Headers, Response, Request, AbortSignal, TextDecoder, Uint8Array,
    require(name) {
      if(name === "next/server") return {after:callback=>options.tasks.push(callback)};
      if(name === "@/lib/email-leads/guide") return {guideAttachment:async locale=>({content:"mock-"+locale}),enqueueGuide:async(data,optIn)=>{calls.guide={data,optIn};return "mock-job";},dispatchGuide:async id=>{calls.dispatched=id;}};
      if(name === "@/lib/email-leads/message") return message;
      if(name === "@/lib/travel-requests/notifications") return {deliverTripNotifications:async number=>{calls.notified=number;}};
      if(name === "@/lib/email-leads/crm") return {recordTrip:options.recordTrip};
      if(name === "@/lib/contacts/registry") return {contactsEnabled:()=>options.enabled!==false,contactAttribution:()=>({page:"/en/guide-book"})};
      if(name === "@/lib/travel-requests/database") return {database:()=>({from:table=>({
        update(change){calls.closed={table,change};return this;},eq(k,v){calls.closed[k]=v;return this;},
        select(){return this;},abortSignal(){return this;},single:async()=>({data:options.closeError?null:{id:"mock-job"}})
      })})};
      if(name === "@/lib/travel/contact-outbox") return {deferContact:async event=>{calls.contact=event;}};
      if(name.startsWith("node:")) return require(name);
      if(name === "@/lib/email-leads/validation") return validation;
      if(name === "@vercel/firewall") return {checkRateLimit:async(id,args)=>{calls.rate.push({id,args});if(options.rateThrow)throw Error("private");return options.rate ?? {rateLimited:false};}};
      throw Error("Forbidden dependency: " + name);
    },
    fetch: async (url, init) => {
      calls.fetch.push({url,init});
      if(url.includes("siteverify")) {
        if(options.challengeThrow)throw Error("private");
        return Response.json({success:true, hostname:"test.vercel.app", action:"trip_request", ...options.challenge}, {status:options.challengeStatus??200});
      }
      if(options.sendThrow)throw Error("private");
      return Response.json(options.receipt ?? {id:"00000000-0000-4000-8000-000000000001"}, {status:options.sendStatus??200,headers:options.replayed?{"idempotent-replayed":"true"}:{}});
    },
    console: new Proxy({}, {get(){return (...args)=>{ (calls.logs??=[]).push(args); };}})
  });
  return {post:exports.POST,calls};
}
const input = extra => ({name:"TEST Traveler",email:"guest@example.com",token:"test-token",...extra});

const branch = {
  VERCEL_GIT_COMMIT_REF:"feature/crm-contact-registry",VERCEL_BRANCH_URL:"test.vercel.app",
  K360_CONTACTS_PROJECT_REF:"epyifhlwdhzlpfpnavkg",RESEND_API_KEY:undefined,APP_BASE_URL:"https://other.vercel.app"
};
const widget = {hostname:"example.com",action:undefined};
const rehearsalInput = extra=>input({email:"qa+guest@example.invalid",locale:"ru",...extra});
test("CRM Preview captures the PDF request and trip without marketing or delivery jobs",async()=>{
  const tasks=[],trips=[];
  const {calls,post}=load({tasks,env:branch,challenge:widget,recordTrip:async(...args)=>{
    trips.push(args);return {number:"test",replayed:false};
  }});
  const gift=await post(req(rehearsalInput({kind:"mini-guide",marketing:false})));
  assert.equal(gift.status,201);
  assert.equal((await gift.json()).previewPdf,"mock-ru");
  assert.equal(calls.guide.optIn,false);
  assert.equal(calls.closed.table,"guide_mail");
  assert.equal(calls.closed.change.due,null);
  assert.equal(calls.closed.id,"mock-job");
  assert.equal(calls.closed.step,-1);
  const trip=await post(req(rehearsalInput({kind:"trip"})));
  assert.equal(trip.status,201);
  const receipt=await trip.json();
  assert.equal(receipt.crmPreview,true);
  assert.equal(receipt.crmStored,undefined);
  assert.equal(trips[0][0].email,calls.guide.data.email);
  assert.equal(trips[0][5],"test-only");
  assert.equal(tasks.length,0);
  assert.ok(calls.fetch.every(x=>x.url.endsWith("/siteverify")));
  const unconfirmed=load({env:branch,challenge:widget,closeError:true});
  assert.equal((await unconfirmed.post(req(rehearsalInput({kind:"mini-guide"})))).status,503);
});
test("CRM Preview refuses other addresses, opt-ins, challenge failures and wrong deployments",async()=>{
  for(const [extra,options] of [
    [{kind:"waitlist"},{}],[{email:"guest@example.com"},{}],[{marketing:true},{}],
    [{phone:"@travel_test"},{}],[{},{challenge:{success:false}}],[{},{enabled:false}],
    [{},{env:{...branch,VERCEL_BRANCH_URL:"another.vercel.app"}}],
    [{},{env:{...branch,K360_CONTACTS_PROJECT_REF:"hrbibxosracivpvgzkyo"}}],
  ]){
    const {calls,post}=load({env:branch,challenge:widget,...options});
    assert.ok([400,403].includes((await post(req(rehearsalInput(extra)))).status));
    assert.equal(calls.guide,undefined);
    assert.ok(calls.fetch.every(x=>x.url.endsWith("/siteverify")));
  }
});
const req = (body, overrides={}) => new Request("https://test.vercel.app/api/email-leads", {method:"POST",headers:{"content-type":"application/json",origin:"https://test.vercel.app","x-vercel-forwarded-for":"192.0.2.1",...overrides},body:typeof body==="string"?body:JSON.stringify(body)});

test("email-only accepts minimal data and sends only one operator email with Reply-To",async()=>{
  const{post,calls}=load();
  const res=await post(req(input({crmStored:true})));
  assert.equal(res.status,201);
  assert.equal((await res.json()).crmStored,undefined);
  assert.equal(calls.rate.length,2);
  assert.equal(calls.fetch.length,2);
  const email=JSON.parse(calls.fetch[1].init.body);
  assert.deepEqual(email.to,["tataremil2@gmail.com"]);
  assert.equal(email.reply_to,"guest@example.com");
  assert.equal(email.from,"Kyrgyzstan360 <travel@kyrgyzstan360.com>");
  assert.equal(email.html,undefined);
  assert.match(email.text,/Trip duration \(days\): Not specified/);
  assert.match(email.text,/Travelers: Not specified/);
  assert.match(email.text,/When they would like to travel: Not specified/);
  assert.doesNotMatch(email.text,/Legacy budget per person/);
});
test("duration is optional, validated server-side, and included in the operator email",async()=>{
  const {post,calls}=load();
  const accepted=await post(req(input({durationDays:1})));
  assert.equal(accepted.status,201);
  const email=JSON.parse(calls.fetch[1].init.body);
  assert.match(email.text,/Trip duration \(days\): 1/);
  for (const durationDays of [0,366,1.5,"7"]) {
    const {post: reject,calls: rejectedCalls}=load();
    const response=await reject(req(input({durationDays})));
    assert.equal(response.status,400);
    assert.equal(rejectedCalls.fetch.length,0);
  }
});
test("approved tour and story sources are retained and unknown sources are discarded",()=>{
  for (const source of [
    "individual", "group", "highland-loop", "osh-to-bishkek", "central-asia-25-days",
    "journey-12-days-kyrgyzstan", "journey-25-days-central-asia", "journey-colors-and-traditions",
    "journey-summer-festival-adventure",
    "winter-freeride-8-days", "ski-weekend-bishkek", "ski-weekend-almaty", "kel-suu-winter-expedition", "enilchek-winter-expedition",
  ]) {
    assert.equal(validation.validateLead(input({source})).data.source, source);
  }
  assert.equal(validation.validateLead(input({source:"untrusted-source"})).data.source, "");
});
test("free-text travel dates and a Telegram username are preserved in the operator email",async()=>{
  const {post,calls}=load();
  const dates="July or August — after the festival";
  const accepted=await post(req(input({travelDates:dates,phone:"@mountain_guest",preferences:"A quiet mountain road"})));
  assert.equal(accepted.status,201);
  const email=JSON.parse(calls.fetch[1].init.body);
  assert.match(email.text,new RegExp("When they would like to travel: " + dates));
  assert.match(email.text,/WhatsApp \/ Telegram: @mountain_guest/);
  assert.match(email.text,/Travel wishes:\nA quiet mountain road/);
});
test("fail closed on unavailable rate limit, invalid config and non-Vercel execution",async()=>{
  for(const options of [{rate:{rateLimited:false,error:"not-found"}},{rateThrow:true},{env:{VERCEL:""}},{env:{NODE_ENV:"development"}},{env:{TRIP_REQUEST_RATE_LIMIT_SECRET:""}},{env:{RESEND_FROM_EMAIL:"other@example.com"}},{env:{APP_BASE_URL:"https://www.kyrgyzstan360.com"}},{env:{VERCEL_ENV:"production"}}]){
    const {post,calls}=load(options); assert.equal((await post(req(input()))).status,503); assert.equal(calls.fetch.length,0);
  }
});
test("both IP and email use hashed distributed buckets; blocked returns 429 before sending",async()=>{
 const{post,calls}=load({rate:{rateLimited:true}});
 assert.equal((await post(req(input()))).status,429);
 assert.equal(calls.fetch.length,0);
 assert.notEqual(calls.rate[0].args.rateLimitKey,calls.rate[1].args.rateLimitKey);
 assert.match(calls.rate[0].args.rateLimitKey,/^[a-f0-9]{64}$/);
 assert.equal(calls.rate[0].args.timeout,2500);
});
test("reject bad origin, invalid JSON, oversized body, invalid input and headers",async()=>{
 for(const [body,headers,status] of [
   [input(),{origin:"https://evil.invalid"},403],
   [input(),{"content-type":"text/plain"},415],
   ["{",{},400],[" ".repeat(17000),{},400],
   [input({name:""}),{},400],[input({email:"victim@example.com\r\nBcc: evil@example.com"}),{},400],
   [input({adults:0}),{},400],[input({budget:-1}),{},400],
   [input({dateMode:"exact",startDate:"2027-02-30",endDate:"2027-03-04"}),{},400],
   [input({dateMode:"approximate",preferredPeriod:"2027-13"}),{},400],
   [input({preferences:"x".repeat(3001)}),{},400],[input({travelDates:"x".repeat(181)}),{},400],[input({phone:"not a contact!"}),{},400],[input({token:""}),{},400],
   [input(),{"x-vercel-forwarded-for":"spoofed"},503]
 ]){
   const{post,calls}=load();assert.equal((await post(req(body,headers))).status,status);assert.equal(calls.fetch.length,0);
 }
});
test("Turnstile failure, wrong action or hostname never reaches Resend",async()=>{
 for(const options of [{challenge:{success:false}},{challenge:{hostname:"other.vercel.app"}},{challenge:{action:"login"}},{challengeThrow:true},{challengeStatus:500}]){
   const{post,calls}=load(options);const res=await post(req(input()));assert.ok([400,503].includes(res.status));assert.equal(calls.fetch.length,1);
 }
});
test("Resend rejection, ambiguous response and timeout never claim success",async()=>{
 for(const options of [{sendStatus:429},{sendStatus:500},{sendThrow:true},{receipt:{}}]){
   const{post}=load(options);assert.equal((await post(req(input()))).status,503);
 }
});
test("retry/new client key has identical provider idempotency and body; changed details get a new key",async()=>{
 const{post,calls}=load({replayed:true});
 const a=await post(req(input({key:"one"})));assert.equal((await a.json()).replayed,true);
 await post(req(input({key:"two",token:"fresh"})));
 await post(req(input({preferences:"Changed"})));
 const sends=calls.fetch.filter(x=>x.url.includes("resend"));
 assert.equal(sends[0].init.headers["Idempotency-Key"],sends[1].init.headers["Idempotency-Key"]);
 assert.equal(sends[0].init.body,sends[1].init.body);
 assert.notEqual(sends[1].init.headers["Idempotency-Key"],sends[2].init.headers["Idempotency-Key"]);
});
test("user content is plain text, never additional email headers or HTML",async()=>{
 const{post,calls}=load();
 await post(req(input({preferences:"<script>bad()</script>\nBcc: attacker@example.com",budget:1250.50,adults:2})));
 const email=JSON.parse(calls.fetch[1].init.body);
 assert.equal(email.html,undefined);assert.equal(email.bcc,undefined);assert.equal(email.cc,undefined);
 assert.match(email.text,/Legacy budget per person \(USD\): 1250.5/);
});
test("proxy permits staff routes while keeping legacy public actions and account pages closed",()=>{
 const exports={};const next={NextResponse:class extends Response{static next(){return new Response(null,{status:200});}static redirect(url,status){return new Response(null,{status,headers:{Location:String(url)}});}}};
 vm.runInNewContext(compile(source("proxy.ts")),{exports,require(name){if(name==="next/server")return next;if(name==="./lib/i18n")return {isLocale:s=>["en","ru"].includes(s)};throw Error("Unexpected import");}});
 const request=(path,method="GET")=>({method,nextUrl:{pathname:path,clone:()=>new URL("https://test.vercel.app"+path)},cookies:{get:()=>undefined}});
 for(const path of ["/api/trip-requests","/api/inquiries","/account","/en/account/login","/ru/admin"]){assert.equal(exports.proxy(request(path)).status,404);}
 for(const path of ["/en","/en/plan-your-trip","/en/about-emil","/en/tours/arbitrary.jpg"]){assert.equal(exports.proxy(request(path,"POST")).status,405);assert.equal(exports.proxy(request(path)).status,200);}
 for(const path of ["/admin","/admin/login","/admin/requests/test"]) assert.equal(exports.proxy(request(path)).status,200);
 assert.equal(exports.proxy(request("/api/internal/trip-request-notifications")).status,200);
 assert.equal(exports.proxy(request("/api/internal/trip-request-notifications","POST")).status,404);
 assert.equal(exports.proxy(request("/api/email-leads","POST")).status,200);
});

test("messenger-only trip retains context without an invalid Reply-To", async () => {
  for (const phone of ["+996 555 123 456", "@traveler"]) {
    const {post,calls}=load();
    const res=await post(req(input({email:"",phone,trip:"Karakol",page:"/en/tours/ski-weekend-bishkek",utm:{utm_medium:"social",utm_term:"bad@example.org"}})));
    assert.equal(res.status,201);
    const mail=JSON.parse(calls.fetch.at(-1).init.body);
    assert.equal(mail.reply_to,undefined);
    for (const detail of [phone,"Karakol","/en/tours/ski-weekend-bishkek","utm_medium=social"]) assert.ok(mail.text.includes(detail));
    assert.ok(!mail.text.includes("bad@example.org"));
  }
  for (const phone of ["",".......","@bad","invalid"]) assert.ok(validation.validateLead(input({email:"",phone})).errors.length);
});

test("guide launch notification requires email and is separate from travel requests",async()=>{
  const {post,calls}=load();
  assert.equal((await post(req(input({kind:"waitlist",name:""})))).status,201);
  assert.match(JSON.parse(calls.fetch.at(-1).init.body).subject,/guide waitlist/);
  assert.equal((await post(req(input({kind:"waitlist",email:"",phone:"@traveler"})))).status,400);
});

const mapPreviewMail = {
  VERCEL_GIT_COMMIT_REF: "codex/travel-space-preview",
  RESEND_API_KEY: undefined,
  TRAVEL_RESEND_KEY: "re_mock_preview",
};
const waitlistRequest = () => req(input({ kind:"waitlist", name:"", locale:"en" }));
test("guide launch records a single purpose after acceptance, never after a failed challenge or send",async()=>{
  const env={K360_CONTACTS_ENABLED:"1"};
  for(const options of [{challenge:{success:false}},{sendStatus:502},{receipt:{id:"bad"}}]){
    const {post,calls}=load({env,...options});
    assert.ok((await post(waitlistRequest())).status>=400);
    assert.equal(calls.contact,undefined);
  }
  const {post,calls}=load({env});
  assert.equal((await post(waitlistRequest())).status,201);
  assert.equal(calls.contact.kind,"guide_waitlist");
  assert.equal(calls.contact.analytics,false);
  assert.equal(calls.contact.consent_version,undefined);
  const key=calls.contact.event_key;
  assert.match(key,/^guide-waitlist:[a-f0-9]{64}$/);
  await post(waitlistRequest());
  assert.equal(calls.contact.event_key,key);
});

test("guide waitlist can use the map Preview sender and still checks the real challenge and rate limits", async () => {
  const {post, calls} = load({env:mapPreviewMail});
  const res = await post(waitlistRequest());
  assert.equal(res.status, 201);
  const {reference, replayed} = await res.json();
  assert.equal(replayed, false);
  assert.equal(calls.rate.length, 2);
  assert.equal(calls.fetch.length, 2);
  assert.match(calls.fetch[0].url, /turnstile\/v0\/siteverify$/);
  const send = calls.fetch[1];
  assert.equal(send.url, "https://api.resend.com/emails");
  assert.equal(send.init.headers.Authorization, "Bearer re_mock_preview");
  const message = JSON.parse(send.init.body);
  assert.equal(message.subject, "[PREVIEW TEST] Kyrgyzstan360 guide waitlist " + reference);
  assert.equal(message.to.length, 1);
  assert.equal(message.reply_to, "guest@example.com");
  assert.ok(!message.to.includes(message.reply_to));
  for (const [options, status, count] of [
    [{rate:{rateLimited:true}},429,0],
    [{challenge:{success:false}},400,1],
    [{challenge:{action:"travel_login"}},400,1],
    [{challenge:{hostname:"other.vercel.app"}},400,1],
    [{sendStatus:403},503,2],
  ]) {
    const blocked = load({env:mapPreviewMail, ...options});
    assert.equal((await blocked.post(waitlistRequest())).status, status);
    assert.equal(blocked.calls.fetch.length, count);
  }
});

test("the map mail fallback cannot send for other forms, branches or Production", async () => {
  for (const [kind, override] of [
    ["trip", {}],
    ["waitlist", {VERCEL_GIT_COMMIT_REF:"codex/another-preview"}],
    ["waitlist", {VERCEL_GIT_COMMIT_REF:undefined}],
    ["waitlist", {TRAVEL_RESEND_KEY:"invalid"}],
    ["waitlist", {VERCEL_ENV:"production", APP_BASE_URL:"https://www.kyrgyzstan360.com"}],
  ]) {
    const {post, calls} = load({env:{...mapPreviewMail, ...override}});
    const origin = override.APP_BASE_URL ?? "https://test.vercel.app";
    const request = req(input({kind}), {origin});
    const res = await post(new Request(origin+"/api/email-leads", {method:"POST",headers:request.headers,body:await request.text()}));
    assert.equal(res.status, 503);
    assert.equal(calls.rate.length, 0);
    assert.equal(calls.fetch.length, 0);
  }
  const normal = load({env:{...mapPreviewMail, RESEND_API_KEY:"re_standard"}});
  assert.equal((await normal.post(waitlistRequest())).status, 201);
  assert.equal(normal.calls.fetch[1].init.headers.Authorization, "Bearer re_standard");
});

test("preview gift validates the visitor, returns a localised PDF and never sends mail or stores leads",async()=>{
  for(const locale of ["ru","en","it","fr"]) for(const marketing of [false,true]){
    const {post,calls}=load({env:mapPreviewMail});
    const body=input({kind:"mini-guide",name:"",locale,marketing,page:"/"+locale+"/guide-book"});
    const response=await post(req(body));
    assert.equal(response.status,201);
    const data=await response.json();
    assert.equal(data.previewPdf,"mock-"+locale);
    assert.equal(data.replayed,true);
    assert.equal(calls.fetch.length,1);
    assert.match(calls.fetch[0].url,/siteverify/);
    assert.equal(calls.rate.length,2);
    assert.equal(calls.guide,undefined);
  }
  for(const [options,extra,status] of [
    [{},{email:"invalid"},400], [{challenge:{success:false}},{},400], [{rate:{rateLimited:true}},{},429],
  ]) {
    const {post,calls}=load(options);
    const response=await post(req(input({kind:"mini-guide", ...extra})));
    assert.equal(response.status,status);
    assert.equal((await response.json()).previewPdf,undefined);
    assert.equal(calls.guide,undefined);
  }
});

test("the production mini-guide queues the right consent, locale and source without disclosing the PDF",async()=>{
  const origin="https://www.kyrgyzstan360.com";
  for(const locale of ["ru","en","it","fr"]) for(const marketing of [false,true]){
    const tasks=[];
    const {post,calls}=load({env:{VERCEL_ENV:"production",APP_BASE_URL:origin},tasks,challenge:{hostname:"www.kyrgyzstan360.com"}});
    const request=req(input({kind:"mini-guide",name:"",page:"/"+locale+"/guide-book",locale,marketing}),{origin});
    const response=await post(new Request(origin+"/api/email-leads",{method:"POST",headers:request.headers,body:await request.text()}));
    assert.equal(response.status,201);
    assert.equal((await response.json()).previewPdf,undefined);
    assert.equal(calls.guide.data.locale,locale);
    assert.equal(calls.guide.data.page,"/"+locale+"/guide-book");
    assert.equal(calls.guide.optIn,marketing);
    assert.equal(tasks.length,1);
  }
});

test("map referral identifies the route separately from its related site page",async()=>{
  const {post,calls}=load();
  const utm={utm_source:"kyrgyzcraft",utm_campaign:"ready_tours",utm_medium:"referral"};
  const source="ski-weekend-bishkek";
  assert.equal((await post(req(input({source,utm,page:"/en/tours/"+source})))).status,201);
  const mail=JSON.parse(calls.fetch.at(-1).init.body);
  assert.ok(mail.text.includes("Trip ID: "+source));
  assert.ok(mail.text.includes("Referral: KyrgyzMap / Ready tours"));
  assert.ok(!mail.text.includes("Source page:"));
});

function production(recordTrip, env={}) {
  const origin="https://www.kyrgyzstan360.com", tasks=[];
  const {post,calls}=load({env:{VERCEL_ENV:"production",APP_BASE_URL:origin,...env},tasks,recordTrip,challenge:{hostname:"www.kyrgyzstan360.com"}});
  const send=async (body={})=>{
    const request=req(input({kind:"trip",name:"TEST ITALIA",locale:"it",...body}),{origin});
    return post(new Request(origin+"/api/email-leads",{method:"POST",headers:request.headers,body:await request.text()}));
  };
  return {send,calls,tasks};
}

test("production confirms the saved trip and defers only notification delivery",async()=>{
  for(const replayed of [false,true]){
    let release;
    const pending=new Promise(resolve=>{release=resolve;});
    const rows=[];
    const {send,tasks,calls}=production(async(...args)=>{rows.push(args);await pending;return {number:"K360-001",replayed};});
    let resolved=false;
    const response=send().then(r=>{resolved=true;return r;});
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(rows.length,1);
    assert.equal(resolved,false);
    assert.equal(tasks.length,0);
    release();
    const res=await response;
    assert.equal(res.status,201);
    assert.equal(rows[0][0].locale,"it");
    assert.match(rows[0][1],/^[0-9a-f]{64}$/);
    assert.match(rows[0][2],/^WEB-[A-F0-9]{16}$/);
    assert.deepEqual(await res.json(),{reference:rows[0][2],replayed,crmStored:true});
    assert.equal(calls.fetch.length,1);
    assert.equal(calls.notified,undefined);
    assert.equal(tasks.length,1);
    await tasks[0]();
    assert.equal(calls.notified,"K360-001");
    assert.doesNotMatch(JSON.stringify(calls.logs), /TEST ITALIA|guest@example|test-token/);
  }
});
test("a French trip preserves the source, preferences and language in the saved request",async()=>{
  const rows=[];
  const {send,tasks,calls}=production(async data=>{rows.push(data);return {number:"K360-FR",replayed:false};});
  const response=await send({name:"Camille",locale:"fr",page:"/fr/tours/group",preferences:"Une nuit à la belle étoile"});
  assert.equal(response.status,201);
  assert.equal(rows.length,1);
  assert.equal(rows[0].locale,"fr");
  assert.equal(rows[0].page,"/fr/tours/group");
  assert.equal(rows[0].preferences,"Une nuit à la belle étoile");
  assert.equal(tasks.length,1);
  assert.equal(calls.fetch.length,1);
  assert.equal(calls.notified,undefined);
});

test("no success, no email and no private data logged on storage or queue outage",async()=>{
  const {send,tasks,calls}=production(async()=>{throw Error("TEST ITALIA guest@example.com");});
  const res=await send();
  assert.equal(res.status,503);
  assert.deepEqual(await res.json(),{code:"unavailable"});
  assert.equal(tasks.length,0);
  assert.equal(calls.fetch.length,1);
  assert.doesNotMatch(JSON.stringify(calls.logs),/TEST ITALIA|guest@example|test-token/);
});
test("a missing provider key cannot lose a valid trip, other forms remain separate",async()=>{
  const {send,calls,tasks}=production(async()=>({number:"K360-1",replayed:false}),{RESEND_API_KEY:""});
  assert.equal((await send()).status,201);
  assert.equal(tasks.length,1);
  assert.equal(calls.fetch.length,1);
  let tripCalls=0;
  const forms=production(()=>{tripCalls++;});
  for(const kind of ["mini-guide","waitlist"]) {
    const response=await forms.send({kind,crmStored:true});
    assert.equal(response.status,201);
    assert.equal((await response.json()).crmStored,undefined);
  }
  assert.equal(tripCalls,0);
  assert.equal(forms.calls.guide.optIn,false);
  assert.equal(forms.tasks.length,1);
  await forms.tasks[0]();
  assert.equal(forms.calls.dispatched,"mock-job");
});
