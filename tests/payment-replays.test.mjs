import assert from "node:assert/strict";
import * as crypto from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import * as freedom from "../lib/payments/freedompay.mjs";
import * as guide from "../lib/payments/guide.mjs";
import { canExplore } from "../lib/travel/access.mjs";

// Execute the real profile, checkout and callback code with private in-memory I/O.
function fixture() {
  let now=Date.now(), payment=100, sent=0;
  const env={VERCEL_ENV:"preview", VERCEL_BRANCH_URL:"shop.example", FREEDOM_TEST_ENABLED:"1",
    FREEDOM_TEST_EMAIL:"buyer@example.com", FREEDOM_TEST_MERCHANT_ID:"123", FREEDOM_TEST_SECRET:"fixture",
    FREEDOM_TEST_SEND_RECEIPT:"1", RESEND_FROM_EMAIL:"fixture", TRAVEL_RESEND_KEY:"fixture", TRAVEL_STORE_ID:"fixture"};
  const db=new Map();
  class Conflict extends Error {}
  class Resend {emails={send:async()=>{sent++;return {error:null}}}}
  const blobs={
    BlobPreconditionFailedError:Conflict,
    get:async path=>{
      const row=db.get(path);
      return row?{statusCode:200,stream:JSON.stringify(row.value),blob:{etag:row.etag}}:null;
    },
    put:async(path,body,{ifMatch})=>{
      if(db.get(path)?.etag!==ifMatch)throw new Conflict();
      db.set(path,{value:JSON.parse(body),etag:String(Number(ifMatch??0)+1)});
    },
  };
  function load(file,deps){
    const {outputText}=ts.transpileModule(readFileSync(file,"utf8"),{compilerOptions:{
      module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}});
    const exports={};
    const modules={"node:crypto":crypto,resend:{Resend},...deps};
    new Function("exports","require","process","Date",outputText)(exports,key=>{
      assert.ok(Object.hasOwn(modules,key),key);
      return modules[key];
    },{env},{now:()=>now});
    return exports;
  }
  const cloud=load("lib/travel/cloud.ts",{"@vercel/blob":blobs,"./demo.mjs":{previewEnabled:()=>true},
    "./map-intent":{},"./emil.json":[],"@/lib/trip-pdf/catalog.json":{}});
  const api=load("lib/payments/sandbox.ts",{"../travel/cloud":cloud,"./freedompay.mjs":freedom,"./guide.mjs":guide,
    "./init-test.mjs":{initTestPayment:async()=>({paymentId:String(++payment),redirect:"https://pay.example"})}});
  const token="a".repeat(64),uid=cloud.testUID(),path=cloud.profilePath(uid);
  db.set("sessions/"+cloud.digest(token)+".json",{value:{uid,expires:now+86400000},etag:"1"});
  db.set(path,{value:{id:"owner",mode:"demo",saved:[],stars:[],route:{ids:[]}},etag:"1"});
  const profile=()=>db.get(path).value;
  const account=async()=>(await cloud.identify(token)).account;
  const start=async()=>{
    await api.checkout(await cloud.identify(token),"en");
    return profile().testOrder;
  };
  return {api,profile,account,start,env,sent:()=>sent,advance:ms=>{now+=ms}};
}

function result(order,pg_result,extra={}){
  const fields={pg_order_id:order.id,pg_payment_id:order.paymentId,pg_merchant_id:"123",pg_currency:"KGS",
    pg_amount:"1300.00",pg_testing_mode:"1",pg_result,pg_salt:"salt",...(pg_result==="1"?{pg_captured:"1"}:{}),...extra};
  const body=Object.keys(fields).sort().map(key=>fields[key]).join(";");
  const pg_sig=crypto.createHash("md5").update("result;"+body+";fixture").digest("hex");
  return Object.entries({...fields,pg_sig});
}

const ok=/<pg_status>ok<\/pg_status><pg_description>Recorded<\/pg_description>/;
test("signed decline replays stay private after a new checkout, contradictory results never grant access",async()=>{
  const {api,start,profile,account,sent,env}=fixture(),first=await start();
  const decline=result(first,"0",{pg_user_contact_email:"private@example.com"});
  for(const status of ["0","2"])await assert.rejects(api.acceptResult(result(first,status,{pg_captured:"1"})));
  assert.equal(profile().testOrder.status,"pending");
  assert.match(await api.acceptResult(decline),ok);
  assert.match(await api.acceptResult(decline),ok);
  for(const status of ["1","2"])await assert.rejects(api.acceptResult(result(first,status)));
  const second=await start();
  assert.notEqual(second.id,first.id);
  const snapshot=structuredClone(profile());
  assert.match(await api.acceptResult(decline),ok);
  for(const event of [decline.slice(0,-1),result(first,"1"),result(first,"2"),
    result(first,"0",{pg_payment_id:second.paymentId}),result(first,"0",{pg_amount:"13"})]){
    await assert.rejects(api.acceptResult(event));
  }
  assert.deepEqual(profile(),snapshot);
  assert.ok(!JSON.stringify(snapshot).includes("private@example.com"));
  for(const enabled of ["1","0"]){
    env.FREEDOM_TEST_ENABLED=enabled;
    const visible=await account();
    assert.equal(canExplore(visible),false);
    assert.ok(!("testReplays" in visible)&&!("testOrder" in visible));
    assert.ok(!JSON.stringify(visible).includes(first.id));
  }
  env.FREEDOM_TEST_ENABLED="1";
  env.VERCEL_ENV="production";
  await assert.rejects(api.acceptResult(decline),{status:503});
  assert.equal(sent(),0);
});

test("retired captures remain refunded and cannot send receipts for a different order",async()=>{
  const {api,start,profile,account,sent,env}=fixture(),first=await start();
  assert.match(await api.acceptResult(result(first,"1")),ok);
  await assert.rejects(api.acceptResult(result(first,"0")));
  assert.equal(sent(),1);
  profile().testOrder.status="refunded";
  const second=await start();
  env.FREEDOM_TEST_SEND_RECEIPT="0";
  await api.acceptResult(result(second,"1"));
  env.FREEDOM_TEST_SEND_RECEIPT="1";
  const snapshot=structuredClone(profile());
  assert.match(await api.acceptResult(result(first,"1")),ok);
  await assert.rejects(api.acceptResult(result(first,"0")));
  assert.equal(sent(),1);
  assert.deepEqual(profile(),snapshot);
  assert.equal((await account()).sale.id,second.id);
});

test("the first committed terminal result wins even across concurrent callbacks",async()=>{
  const {api,start,profile,sent}=fixture(),order=await start();
  const replies=await Promise.allSettled(["0","1"].map(status=>api.acceptResult(result(order,status))));
  assert.equal(replies.filter(r=>r.status==="fulfilled").length,1);
  const captured=replies[1].status==="fulfilled";
  assert.equal(profile().testOrder.status,captured?"captured":"failed");
  assert.equal(sent(),captured?1:0);
});

test("declines remain replayable through two hours and expire without touching the new order",async()=>{
  const {api,start,profile,advance,sent}=fixture(),first=await start();
  const decline=result(first,"0");
  await api.acceptResult(decline);
  const next=await start();
  advance(2*3600000);
  assert.match(await api.acceptResult(decline),ok);
  advance(1);
  await assert.rejects(api.acceptResult(decline));
  assert.deepEqual(profile().testOrder,next);
  await api.acceptResult(result(next,"0"));
  await start();
  assert.deepEqual(profile().testReplays.map(row=>row.id),[next.id]);
  assert.equal(sent(),0);
});
