import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { testMerchant as merchant } from "../lib/payments/freedompay.mjs";

const config = { merchantId:"123", secret:"fixture", origin:"https://shop.example", checkoutOrigins:["https://pay.example"] };
const api = merchant(config);
const order = { id:"k360-"+"a".repeat(32), minor:130000, currency:"KGS", product:"guide-2027", lang:"en",
  paymentId:"111", merchantId:"123", mode:"test" };
const signed = (values, name="result") => {
  const fields = { pg_salt:"abc", ...values };
  const body = Object.keys(fields).sort().map(k=>fields[k]).join(";");
  const pg_sig = createHash("md5").update(name+";"+body+";fixture").digest("hex");
  return Object.entries({...fields, pg_sig});
};
const event = {pg_order_id:order.id, pg_payment_id:"111", pg_currency:"KGS", pg_amount:"1300.00",
  pg_result:"1", pg_captured:"1", pg_testing_mode:"1"};
function fixture() {
  const jobs = new Set();
  return {jobs, lookup:async()=>order, recordCapturedOnce:async row=>jobs.add(row.id)};
}
test("fixed test checkout, fresh salt and stable retry key",()=>{
  const first = api.prepare(order).fields;
  const second = api.prepare(order).fields;
  assert.equal(first.pg_testing_mode,"1");
  assert.equal(first.pg_amount,"1300.00");
  assert.equal(first.pg_idempotency_key,second.pg_idempotency_key);
  assert.notEqual(first.pg_salt,second.pg_salt);
  const {pg_sig,...values}=first;
  assert.equal(pg_sig,signed(values,"init_payment.php").at(-1)[1]);
  assert.throws(()=>api.prepare({...order,minor:0}));
  assert.throws(()=>merchant({...config,secret:""}));
});
test("accept only signed checkout redirects to the configured origin",()=>{
  const init=url=>api.readInit(signed({pg_status:"ok",pg_payment_id:"111",pg_redirect_url:url},"init_payment.php"));
  assert.equal(init("https://pay.example/checkout").paymentId,"111");
  assert.throws(()=>init("https://pay.example.invalid/"));
  assert.throws(()=>init("http://pay.example/"));
});
test("unsigned, duplicate and invalid fields cannot change an order",async()=>{
  const store=fixture();
  await assert.rejects(api.result(Object.entries(event),store));
  await assert.rejects(api.result([...signed(event),["pg_result","1"]],store));
  for(const change of [{pg_amount:"15"},{pg_amount:"1e2"},{pg_currency:"EUR"},{pg_payment_id:"222"},
    {pg_order_id:"k360-"+"b".repeat(32)},{pg_merchant_id:"999"},{pg_testing_mode:"0"},
    {pg_captured:"0"},{pg_captured:""},{pg_result:"3"},{pg_sig:"0".repeat(32)}]){
    await assert.rejects(api.result(signed({...event,...change}),store));
  }
  assert.equal(store.jobs.size,0);
});
test("pending and failed callbacks never queue delivery",async()=>{
  const store=fixture();
  for(const pg_result of ["0","2"]) await api.result(signed({...event,pg_result}),store);
  assert.equal(store.jobs.size,0);
});
test("retries use the same order key with an idempotent mock store",async()=>{
  const store=fixture();
  const replies=await Promise.all([1,2].map(()=>api.result(signed(event),store)));
  assert.match(replies[0],/<pg_status>ok<\/pg_status>/);
  assert.equal(store.jobs.size,1);
  await assert.rejects(api.result(signed(event),{...store,recordCapturedOnce:async()=>{throw Error("offline")}}));
});

test("guide checkout accepts only the listed KGS price, including on callback", async () => {
  for (const change of [{minor:129999}, {currency:"USD"}]) {
    const quote = {...order,...change};
    assert.throws(() => api.prepare(quote));
    const store = {...fixture(), lookup:async()=>quote};
    const fields = {...event, pg_currency:quote.currency, pg_amount:(quote.minor/100).toFixed(2)};
    await assert.rejects(api.result(signed(fields),store));
    assert.equal(store.jobs.size,0);
  }
});

import {initFields} from "../lib/payments/xml.mjs";
import {merchant as gateway} from "../lib/payments/freedompay.mjs";
test("parse signed Freedom Pay XML with redirect escaping and reject ambiguous XML",()=>{
  const url="https://pay.example/pay?a=1&b=2";
  const reply=signed({pg_payment_id:"90",pg_status:"ok",pg_redirect_url:url},"init_payment.php");
  const xml='<?xml version="1.0" encoding="utf-8"?><response>'+reply.map(([k,v])=>"<"+k+">"+v.replaceAll("&","&amp;")+"</"+k+">").join("\n")+"</response>";
  assert.equal(api.readInit(initFields(xml)).redirect,url);
  for(const invalid of [xml.replace("90","99"), xml.replace("</response>","<pg_amount>2</pg_amount></response>"),"<!DOCTYPE x>"+xml,xml+"trailing",xml.replace("ok","<x>ok</x>"),xml.replace("</response>","<pg_salt>a</pg_salt></response>")]){
    assert.throws(()=>api.readInit(initFields(invalid)));
  }
});
test("test callbacks never settle live orders, failed and pending are separate",async()=>{
  const live=gateway(config,"live");
  const store={...fixture(),lookup:async()=>({...order,mode:"live"}),recordFailure:()=>{store.failed=true;}};
  assert.equal(live.prepare(order).fields.pg_testing_mode,"0");
  await assert.rejects(live.result(signed(event),store));
  await assert.rejects(api.result(signed(event),store));
  await live.result(signed({...event,pg_testing_mode:"0",pg_result:"2"}),store);
  assert.equal(store.failed,undefined);
  await live.result(signed({...event,pg_testing_mode:"0",pg_result:"0"}),store);
  assert.equal(store.failed,true);
  assert.equal(store.jobs.size,0);
  await live.result(signed({...event,pg_testing_mode:"0"}),store);
  assert.equal(store.jobs.size,1);
});

test("guide displays the fixed USD reference without changing settlement", async () => {
  const { guideOffer, guidePrice } = await import("../lib/payments/guide.mjs");
  assert.equal(guidePrice().replaceAll("\u00a0"," "), "1 300 KGS (14.99 USD)");
  assert.equal(guidePrice(true).replaceAll("\u00a0"," "), "1 300 сом (14.99 USD)");
  assert.equal(guideOffer.currency, "KGS");
  assert.equal(guideOffer.minor, 130000);
});
