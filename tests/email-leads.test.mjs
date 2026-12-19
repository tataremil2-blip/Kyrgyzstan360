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
const validation = {};
vm.runInNewContext(compile(source("lib/email-leads/validation.ts")), { exports: validation });
const compiledReview = compile(source("lib/email-leads/budget-review.ts"));
const stayLabels = {};
vm.runInNewContext(compile(source("lib/trip-budget/stay-labels.ts")), {exports:stayLabels});
const compiledCrm = compile(source("lib/email-leads/budget-crm.ts"));
const records = {};
vm.runInNewContext(compile(source("lib/email-leads/budget-record.ts")), {exports:records});
function load(options = {}) {
  const calls = { rate: [], fetch: [], after: [], crm: [], warnings: [] };
  const exports = {};
  const reviews = {};
  const crm = {};
  vm.runInNewContext(compiledReview, {
    exports: reviews,
    require(name) {
      if (name === "server-only") return {};
      if (name === "node:crypto") return require(name);
      if (name === "./budget-crm") return crm;
      if (name === "@/lib/trip-pdf/catalog.json") return { default: require("../lib/trip-pdf/catalog.json") };
      if (name === "@/lib/travel/session") return { travelSession: options.session };
      if (name === "@/lib/trip-budget/service") return { reviewBudget: options.reviewBudget };
      if (name === "@/lib/trip-budget/stay-labels") return stayLabels;
      throw Error("Unexpected review dependency " + name);
    },
  });
  const env = { NODE_ENV:"production", VERCEL:"1", VERCEL_ENV:"preview", APP_BASE_URL:"https://test.vercel.app", RESEND_API_KEY:"re_test", TURNSTILE_SECRET_KEY:"test", TRIP_REQUEST_RATE_LIMIT_SECRET:"test-secret-only-01234567890123456789", RESEND_FROM_EMAIL:"Kyrgyzstan360 <travel@kyrgyzstan360.com>", TRIP_REQUEST_OPERATOR_EMAIL:"tataremil2@gmail.com", ...options.env };
  vm.runInNewContext(compiledCrm, {
    exports:crm, process:{env}, AbortSignal,
    require(name) {
      if(name==="server-only") return {};
      if(name==="./budget-record") return records;
      throw Error("Unexpected CRM dependency " + name);
    },
    fetch: async (url,init) => {
      calls.crm.push({url,init});
      if(options.crmThrow) throw Error("private provider error");
      return new Response(null,{status:options.crmStatus ?? 201});
    },
  });
  vm.runInNewContext(compile(source("app/api/email-leads/route.ts")), {
    exports, process:{env}, URL, URLSearchParams, Headers, Response, Request, AbortSignal, TextDecoder, Uint8Array,
    require(name) {
      if(name.startsWith("node:")) return require(name);
      if(name === "@/lib/email-leads/validation") return validation;
      if(name === "@/lib/email-leads/budget-review") return reviews;
      if(name === "@/lib/email-leads/budget-crm") return crm;
      if(name === "next/server") return {after:fn=>{
        if(options.afterThrow) throw Error("private scheduling error");
        calls.after.push(fn);
      }};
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
    console: new Proxy({}, {get(_,key){return (...args)=>{
      if(key!=="warn" || args.length!==1 || !/^preview_budget_crm_(failed|not_scheduled)$/.test(args[0]))
        throw Error("Must not log personal information");
      calls.warnings.push(args[0]);
    };}})
  });
  return {post:exports.POST,calls,reviews,env};
}
const input = extra => ({name:"TEST Traveler",email:"guest@example.com",token:"test-token",...extra});
const req = (body, overrides={}) => new Request("https://test.vercel.app/api/email-leads", {method:"POST",headers:{"content-type":"application/json",origin:"https://test.vercel.app","x-vercel-forwarded-for":"192.0.2.1",...overrides},body:typeof body==="string"?body:JSON.stringify(body)});

test("email-only accepts minimal data and sends only one operator email with Reply-To",async()=>{
  const{post,calls}=load();
  const res=await post(req(input()));
  assert.equal(res.status,201);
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
test("approved story sources are retained and unknown sources are discarded",()=>{
  for (const source of ["journey-12-days-kyrgyzstan", "journey-25-days-central-asia", "journey-colors-and-traditions", "winter-freeride-8-days", "ski-weekend-bishkek", "ski-weekend-almaty", "kel-suu-winter-expedition", "enilchek-winter-expedition"]) {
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
const estimateId = "a".repeat(32);
function savedEstimate(mode = "self") {
  return {
    route: { ids: ["bishkek", "burana", "bishkek"] },
    input: { mode, car: "crossover", start: "2027-07-01", end: "2027-07-02", stopNights: [0,1,0],
      stayCount: 2, foodCount: 2, currency: mode === "guided" ? "KGS" : "USD" },
    estimate: { travelers: 4, guidedCars: 1, guidedTransport: 370, days: 2, nights: 1, driveKm: 160, guidedKm: 180, rent: 200, fuel: 40, self: 430, deposit: 700,
      lodging: 60, meals: 100, budget: 1130, guided: 600, rates: { fx: 87.5, version: "rate-test" },
      items: [{ id: "visit", unit: "person", count: 2, label: { en: "Museum", ru: "Музей" }, place: "burana",
        enabled: true, amount: 30 }, {id:"unused", enabled:false}] },
  };
}
const active = {enabled: true, active: false, account:{id:"owner-test"}};
const livePreview = {K360_PREVIEW_LIVE_FORM: "1"};

test("offline field mapping preserves the reviewed group price separately from the per-person field", async () => {
  const draft = {};
  // This helper must work with no storage, credentials, imports or transport in its VM.
  vm.runInNewContext(compile(source("lib/email-leads/budget-record.ts")), {exports:draft});
  const {reviews,calls} = load({session:async()=>active,reviewBudget:async()=>savedEstimate()});
  const review = await reviews.budgetReview(estimateId,"assist","en");
  const {data} = validation.validateLead(input({adults:2,phone:"@fake_user",preferences:"Stop for lunch"}));
  const row = draft.draftBudgetRecord(data, review);
  assert.equal(row.customer_email, data.email);
  assert.equal(row.customer_name, data.name);
  assert.equal(row.budget,null);
  assert.equal(row.details.accountId,"owner-test");
  assert.equal(row.details.telegram,"@fake_user");
  assert.equal(row.details.itinerary,review.itinerary);
  assert.equal(row.details.travelDates,review.dates);
  assert.equal(row.details.estimate,"1,130 USD");
  assert.equal(row.adults,2);
  assert.equal(row.details.estimatedTravelers,4);
  assert.equal(row.details.vehicles,1);
  assert.equal(Object.fromEntries(row.details.breakdown).Accommodation,"2 travellers · 60 USD");
  assert.equal(Object.fromEntries(row.details.breakdown).Meals,"2 travellers · 100 USD");
  assert.equal(row.details.currency,"USD");
  assert.deepEqual(row.details.breakdown,review.rows);
  assert.doesNotMatch(JSON.stringify(row), /fingerprint|test-token|secret/);
  assert.equal(calls.fetch.length,0);
  assert.doesNotMatch(source("app/api/email-leads/route.ts"), /draftBudgetRecord|budget-record/);
});

test("each estimate intent emails the reviewed private route and current prices only to the operator", async () => {
  for (const intent of ["rent", "assist", "private", "book"]) {
    const guided = intent === "private" || intent === "book";
    const locale = guided ? "ru" : "en";
    const lookups = [];
    const {post, calls, reviews} = load({env:livePreview, session: async () => active, reviewBudget: async (...args) => {
      lookups.push(args);
      return savedEstimate(guided ? "guided" : "self");
    }});
    const review = await reviews.budgetReview(estimateId, intent, locale);
    assert.equal(review.state, "ready");
    const request = input({locale, budgetRef:review.ref, travelDates:review.dates, durationDays:review.days, adults:2,
      phone:"@traveler", owner:"forged", total:"forged", route:["forged"]});
    const response = await post(req(request));
    assert.equal(response.status, 201);
    assert.doesNotMatch(await response.text(), /owner-test|rate-test|2027|Museum|Музей|guest@/);
    assert.deepEqual(lookups, Array(2).fill(["owner-test",estimateId,false]));
    const email = JSON.parse(calls.fetch[1].init.body);
    for (const detail of [review.title, "Account ID: owner-test", "Saved estimate: "+estimateId, "Rate version: rate-test",
      review.itinerary, "2027-07-01 – 2027-07-02", "guest@example.com", "@traveler", "TEST Traveler",
      ...review.rows.map(([key, value]) => key + ": " + value), review.total]) assert.ok(email.text.includes(detail), detail);
    assert.doesNotMatch(email.text, /forged|unused|undefined|NaN|commission|guideStay|profit/);
    if (guided) {
      assert.match(email.text, /52\s500 KGS/);
      assert.match(email.text, /Музей/);
      assert.match(email.text, /180 км/);
      assert.doesNotMatch(email.text, /депозит/i);
    } else {
      assert.match(email.text, /1,130 USD/);
      assert.match(email.text, /refundable deposit of 700 USD.*430 USD/);
      assert.match(email.text, /Bishkek → Burana Tower .* → Bishkek/);
      assert.match(email.text, /Museum/);
      assert.match(email.text, /Crossover/);
      assert.match(email.text, /160 km/);
      assert.match(email.text, /Accommodation/);
      assert.match(email.text, /Meals/);
    }
    await post(req({...request, token:"fresh"}));
    assert.equal(calls.fetch[1].init.headers["Idempotency-Key"], calls.fetch[3].init.headers["Idempotency-Key"]);
    assert.equal(calls.after.length,0);
  }
});

const crmPreview = {
  ...livePreview, VERCEL_GIT_COMMIT_REF:"codex/travel-space-preview",
  K360_PREVIEW_CRM_PROJECT:"t".repeat(20), K360_PREVIEW_CRM_SECRET:"sb_secret_synthetic",
};

test("The review, email and CRM use the same ordered overnight stops without planner keys", async () => {
  for (const locale of ["en","ru"]) {
    const ru = locale === "ru";
    const saved = savedEstimate();
    saved.route.ids = ["bishkek", "osh", "bishkek"];
    saved.input = {autoNights:true, days:8};
    Object.assign(saved.estimate, {days:8, nights:7, items:[], driveKm:1100, stays:{
      stopNights:[0,1,1], via:[
        {after:0, key:"private-key-1", km:219.8, label:{en:"Village A",ru:"Село А"}, count:2},
        {after:0, key:"private-key-2", km:450, label:null, count:1},
        {after:1, key:"private-key-3", km:750, label:{en:"Village B",ru:"Село Б"}, count:1},
        {after:1, key:"private-key-4", km:900, label:{en:"Removed",ru:"Убрано"}, count:0},
      ],
    }});
    const {post,calls,reviews} = load({env:crmPreview,session:async()=>active,reviewBudget:async()=>saved});
    const review = await reviews.budgetReview(estimateId,"rent",locale);
    const route = ru
      ? "Бишкек → По пути · Село А · 220 км (2 ноч.) → По пути · Место уточняется · 450 км (1 ноч.) → Ош (1 ноч.) → По пути · Село Б · 750 км (1 ноч.) → Бишкек (1 ноч.)"
      : "Bishkek → On the way · Village A · 220 km (2 nights) → On the way · To be confirmed · 450 km (1 night) → Osh (1 night) → On the way · Village B · 750 km (1 night) → Bishkek (1 night)";
    assert.equal(review.itinerary,route);
    const unassigned = ru ? "Ночёвки без выбранного места" : "Nights without a chosen stop";
    assert.equal(Object.fromEntries(review.rows)[unassigned],"1");
    const request = input({locale, budgetRef:review.ref, durationDays:8, adults:2});
    assert.equal((await post(req(request))).status,201);
    const email = JSON.parse(calls.fetch.at(-1).init.body).text;
    assert.ok(email.includes(route));
    assert.ok(email.includes(unassigned + ": 1"));
    await calls.after[0]();
    const record = JSON.parse(calls.crm[0].init.body).details;
    assert.equal(record.itinerary,route);
    assert.equal(record.unassignedNights,1);
    assert.deepEqual(record.stopNights,[0,1,1]);
    assert.deepEqual(record.via,[
      {after:0,label:ru?"Село А":"Village A",count:2,km:219.8},
      {after:0,label:null,count:1,km:450},
      {after:1,label:ru?"Село Б":"Village B",count:1,km:750},
    ]);
    assert.doesNotMatch(JSON.stringify(review)+email+calls.crm[0].init.body,/private-key|Removed|Убрано|undefined|NaN/);
  }
});

test("confirmed estimates carry the reviewed party and vehicles into email and test CRM", async () => {
  for (const [mode, travelers, vehicles, locale] of [
    ["guided",5,1,"en"], ["guided",6,2,"ru"], ["guided",10,2,"en"],
    ["guided",11,null,"ru"], ["guided",100,null,"en"], ["self",6,1,"en"], ["self",11,1,"ru"],
  ]) {
    const guided = mode === "guided";
    const saved = savedEstimate(mode);
    Object.assign(saved.input, {travelers, stayCount:undefined, foodCount:undefined, ticket:3, entry:1, currency:"USD"});
    Object.assign(saved.estimate, {travelers, guidedCars:travelers > 10 ? null : travelers > 5 ? 2 : 1,
      guided:travelers > 10 ? null : 600});
    const {post,calls,reviews} = load({env:crmPreview, session:async()=>active, reviewBudget:async()=>saved});
    const review = await reviews.budgetReview(estimateId, guided ? "private" : "rent", locale);
    assert.equal(review.travelers,travelers);
    const payload = input({locale, budgetRef:review.ref, durationDays:review.days, travelDates:review.dates});
    for (const adults of [null,travelers-1]) {
      assert.equal((await post(req({...payload,adults}))).status,409);
    }
    assert.equal(calls.after.length,0);
    assert.equal(calls.fetch.some(({url})=>url.includes("resend")),false);
    assert.equal((await post(req({...payload,adults:travelers,vehicles:99}))).status,201);
    const email = JSON.parse(calls.fetch.at(-1).init.body).text;
    const ru = locale === "ru";
    const rows = Object.fromEntries(review.rows);
    const group = travelers + (ru ? " чел." : " travellers");
    assert.equal(rows[ru ? "Размер группы" : "Group size"],group);
    assert.ok(email.includes("Travelers: "+travelers));
    assert.ok(email.includes(review.itinerary));
    assert.ok(email.includes(group));
    assert.ok(email.includes(guided ? "180 " : "160 "));
    assert.doesNotMatch(email,/guideStay|secondDriver|profit|undefined|NaN|null/);
    if (guided && vehicles) assert.match(rows[ru ? "Транспорт в туре" : "Jeep tour transport"],/370/);
    if (vehicles === null) {
      assert.ok(email.includes(ru ? "Стоимость по запросу" : "Price on request"));
      assert.doesNotMatch(email,/Estimated total|USD|KGS/);
    } else {
      const vehicleLine = guided ? (ru ? "Внедорожники с водителями" : "Jeeps with drivers") : (ru ? "Аренда автомобиля" : "Rental car");
      assert.ok(rows[vehicleLine].startsWith(vehicles+" "));
      assert.ok(rows[ru ? "Проживание" : "Accommodation"].startsWith(group));
      assert.ok(rows[ru ? "Питание" : "Meals"].startsWith(group));
      assert.equal(rows[ru ? "Дополнительные билеты и сборы" : "Extra tickets and fees"], (3*travelers+1)+" USD");
    }
    await calls.after[0]();
    const row = JSON.parse(calls.crm[0].init.body);
    assert.equal(row.adults,travelers);
    assert.equal(row.details.estimatedTravelers,travelers);
    assert.equal(row.details.vehicles,vehicles);
    assert.equal(row.details.drivingKm,guided ? 180 : 160);
    assert.equal(row.details.estimate,review.total);
  }
});

async function crmFixture(opts={}, env={}) {
  const fixture = load({env:{...crmPreview,...env}, session:async()=>active,
    reviewBudget:async()=>savedEstimate(), ...opts});
  const review = await fixture.reviews.budgetReview(estimateId,"rent","en");
  const request = input({budgetRef:review.ref, travelDates:review.dates, durationDays:review.days,
    phone:"@traveler", adults:2, owner:"forged", route:["forged"], total:"forged"});
  return {...fixture,review,request};
}

test("isolated Preview CRM receives only the reviewed trip after confirmed delivery",async()=>{
  const {post,calls,request,review}=await crmFixture();
  const res=await post(req(request));
  assert.equal(res.status,201);
  assert.equal(calls.fetch.length,2);
  assert.equal(calls.after.length,1);
  assert.equal(calls.crm.length,0);
  await calls.after[0]();
  assert.equal(calls.crm.length,1);
  const {url,init}=calls.crm[0];
  assert.equal(url,"https://"+crmPreview.K360_PREVIEW_CRM_PROJECT+".supabase.co/rest/v1/travel_requests?on_conflict=request_key");
  assert.equal(init.headers.Prefer,"resolution=ignore-duplicates,return=minimal");
  assert.equal(init.redirect,"error");
  const row=JSON.parse(init.body);
  assert.equal(row.request_key,"00000000-0000-4000-8000-000000000001");
  assert.equal(row.details.reference,(await res.json()).reference);
  assert.equal(row.details.accountId,"owner-test");
  assert.deepEqual(row.details.stops,["bishkek","burana","bishkek"]);
  assert.equal(row.details.vehicle,"crossover");
  assert.equal(row.details.drivingKm,160);
  assert.equal(row.details.mode,"self");
  assert.equal(row.start_date,"2027-07-01");
  assert.equal(row.end_date,"2027-07-02");
  assert.equal(row.flexible_dates,false);
  assert.equal(row.details.estimate,review.total);
  assert.deepEqual(row.details.activities,[{id:"visit",place:"burana",count:2}]);
  assert.doesNotMatch(init.body,/forged|test-token|secret|commission|guideStay|profit|unused/);
  assert.deepEqual(calls.warnings,[]);
});

test("CRM never accepts an ordinary, failed, replayed or stale request",async()=>{
  for(const [opts,expected] of [[{sendStatus:503},503],[{receipt:{}},503],[{replayed:true},201],
    [{challenge:{success:false}},400],[{rate:{rateLimited:true}},429]]){
    const {post,calls,request}=await crmFixture(opts);
    assert.equal((await post(req(request))).status,expected);
    assert.equal(calls.after.length,0);
  }
  const {post,calls,request,env}=await crmFixture();
  assert.equal((await post(req(input()))).status,201);
  env.K360_PREVIEW_CRM_PROJECT="z".repeat(20);
  assert.equal((await post(req(request))).status,409);
  assert.equal(calls.after.length,0);
});

test("storage stays off outside the configured Preview branch and rejects shared credentials",async()=>{
  for(const env of [{VERCEL_ENV:"production"},{VERCEL_GIT_COMMIT_REF:"main"},{K360_PREVIEW_CRM_SECRET:""},
    {K360_PREVIEW_CRM_PROJECT:"not-a-project.example"},{K360_PREVIEW_LIVE_FORM:"0"},
    {SUPABASE_SECRET_KEY:crmPreview.K360_PREVIEW_CRM_SECRET},
    {NEXT_PUBLIC_SUPABASE_URL:"https://"+crmPreview.K360_PREVIEW_CRM_PROJECT+".supabase.co"}]){
    const {review}=await crmFixture({},env);
    assert.equal(review.crmProject,null);
  }
});

test("CRM transport and scheduling failures never turn accepted mail into a failed lead",async()=>{
  for(const opts of [{crmStatus:500},{crmThrow:true},{afterThrow:true}]){
    const {post,calls,request}=await crmFixture(opts);
    assert.equal((await post(req(request))).status,201);
    for(const job of calls.after)await job();
    assert.deepEqual(calls.warnings,[opts.afterThrow?"preview_budget_crm_not_scheduled":"preview_budget_crm_failed"]);
    assert.equal(calls.fetch.length,2);
  }
});

test("stale, signed-out, malformed, forged and changed estimates never fall back to a plain enquiry", async () => {
  let session = active;
  let saved = savedEstimate();
  const {reviews,post,calls} = load({env:livePreview, session: async () => session, reviewBudget: async () => saved});
  const review = await reviews.budgetReview(estimateId, "rent", "en");
  const payload = input({budgetRef:review.ref, travelDates:review.dates, durationDays:review.days});
  const reject = async (extra={}) => {
    const response = await post(req({...payload, ...extra}));
    assert.equal(response.status, 409);
    assert.deepEqual(await response.json(), {code:"estimate"});
  };
  for (const budgetRef of [null, "invalid", {...review.ref, total:1}, {...review.ref, id:"bad"},
    {...review.ref,intent:"toString"}, {...review.ref,intent:"assist"}, {...review.ref,intent:"book"},
    {...review.ref,fingerprint:"b".repeat(64)}]) await reject({budgetRef});
  for(const patch of [{durationDays:5}, {travelDates:"changed"}, {adults:5}, {budget:5}, {locale:"ru"}]) await reject(patch);
  saved.input.stopNights = [1,0,0];
  await reject();
  saved = null;
  await reject();
  const refresh = await reviews.budgetReview(estimateId, "rent", "en");
  assert.equal(refresh.href, "/en/map?estimate=" + estimateId);
  saved = savedEstimate();
  session = {...active,account:{id:"other"}};
  await reject();
  session = {...active,account:null};
  await reject();
  assert.equal((await reviews.budgetReview(estimateId, "rent", "ru")).state, "signin");
  assert.equal(calls.fetch.some(({url}) => url.includes("resend")), false);
});

test("preview safeguards, limits and Turnstile gate all estimate reads on POST", async()=>{
  for (const [options,expected] of [[{},503], [{env:livePreview,rate:{rateLimited:true}},429],
    [{env:livePreview,challenge:{success:false}},400]]) {
    let reads = 0;
    const {post,calls} = load({...options,session:async()=>{reads++; return active;}});
    const response = await post(req(input({budgetRef:{id:estimateId,intent:"rent",fingerprint:"b".repeat(64)}})));
    assert.equal(response.status,expected);
    assert.equal(reads,0);
    assert.equal(calls.fetch.some(({url}) => url.includes("resend")),false);
  }
});

test("release proxy blocks APIs, all legacy server actions, account and CRM without importing auth",()=>{
 const exports={};const next={NextResponse:class extends Response{static next(){return new Response(null,{status:200});}static redirect(url,status){return new Response(null,{status,headers:{Location:String(url)}});}}};
 const env={VERCEL_ENV:"production",FREEDOM_TEST_ENABLED:"1"};
 vm.runInNewContext(compile(source("proxy.ts")),{exports,process:{env},require(name){if(name==="next/server")return next;if(name==="./lib/i18n")return {isLocale:s=>["en","ru"].includes(s)};throw Error("Unexpected import");}});
 const request=(path,method="GET")=>({method,nextUrl:{pathname:path,clone:()=>new URL("https://test.vercel.app"+path)},cookies:{get:()=>undefined}});
 for(const path of ["/api/trip-requests","/api/inquiries","/api/internal/trip-request-notifications","/account","/admin","/en/account/login","/ru/admin"]){assert.equal(exports.proxy(request(path)).status,404);}
 for(const path of ["/en","/en/plan-your-trip","/en/about-emil","/en/tours/arbitrary.jpg"]){assert.equal(exports.proxy(request(path,"POST")).status,405);assert.equal(exports.proxy(request(path)).status,200);}
 assert.equal(exports.proxy(request("/api/email-leads","POST")).status,200);
 for(const path of ["/api/freedompay/init","/api/freedompay/receipt","/api/freedompay/result"]){
   const post={...request(path,"POST"),headers:new Headers()};
   env.VERCEL_ENV="production";
   assert.equal(exports.proxy(post).status,404);
   env.VERCEL_ENV="preview";
   assert.equal(exports.proxy(post).status,200);
   assert.equal(exports.proxy(request(path)).status,404);
   post.headers.set("next-action","x");
   assert.equal(exports.proxy(post).status,404);
 }
 assert.equal(exports.proxy(request("/api/freedompay/refund","POST")).status,404);
});
