import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { testMerchant as merchant } from "../lib/payments/freedompay.mjs";

const config = { merchantId:"123", secret:"fixture", origin:"https://shop.example", checkoutOrigins:["https://pay.example"] };
const api = merchant(config);
const order = { id:"k360-"+"a".repeat(32), minor:130000, currency:"KGS", product:"guide-2027", lang:"en",
  paymentId:"111", merchantId:"123", mode:"test", status:"pending" };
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
  assert.equal(first.pg_payment_method,"bankcard");
  assert.equal(first.pg_auto_clearing,"1");
  assert.equal(first.pg_amount,"1300.00");
  assert.equal(first.pg_idempotency_key,second.pg_idempotency_key);
  assert.notEqual(first.pg_salt,second.pg_salt);
  const {pg_sig,...values}=first;
  assert.equal(pg_sig,signed(values,"init_payment.php").at(-1)[1]);
  assert.throws(()=>api.prepare({...order,minor:0}));
  assert.throws(()=>merchant({...config,secret:""}));
});
test("tour checkout only accepts staged KGS payments",()=>{
  for(const product of ["tour-deposit","tour-balance"]){
    const quote={...order,product};
    assert.equal(api.prepare(quote).fields.pg_currency,"KGS");
    assert.throws(()=>api.prepare({...quote,currency:"USD"}));
  }
  assert.throws(()=>api.prepare({...order,product:"tour-full"}));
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
    {pg_captured:"0"},{pg_captured:""},{pg_payment_method:"mobile_commerce"},{pg_result:"3"},{pg_sig:"0".repeat(32)}]){
    await assert.rejects(api.result(signed({...event,...change}),store));
  }
  assert.equal(store.jobs.size,0);
});
test("pending and failed callbacks never queue delivery",async()=>{
  const store=fixture();
  for(const pg_result of ["0","2"]) await api.result(signed({...event,pg_result,pg_captured:"0"}),store);
  assert.equal(store.jobs.size,0);
});
test("retries use the same order key with an idempotent mock store",async()=>{
  const store=fixture();
  const card=signed({...event,pg_payment_method:"bankcard"});
  const replies=await Promise.all([1,2].map(()=>api.result(card,store)));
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

test("only verified owner can access a captured guide order and refund survives callback retry",async()=>{
  const {paymentStore,loadMapAccess}=await import("../lib/travel/access.mjs");
  const row={...order,status:"pending",owner:"traveler"};
  const user={id:row.owner,email_confirmed_at:"2026-12-16"};
  let count=0;
  const store={lookup:async()=>({...row}),latestCapture:async()=>({...row}),
    captureIfPending:async(id,paymentId,owner,capturedAt)=>{
      assert.deepEqual([id,paymentId,owner],[order.id,order.paymentId,user.id]);
      if(row.status==="pending"){row.status="captured";row.capturedAt=capturedAt;count++;}
    }};
  const adapter=paymentStore(store);
  const access=()=>loadMapAccess(user,store,"test");
  assert.equal(await access(),false);
  await api.result(signed({...event,pg_result:"0",pg_captured:"0"}),adapter);
  assert.equal(await access(),false);
  await Promise.all([api.result(signed(event),adapter),api.result(signed(event),adapter)]);
  assert.equal(count,1);
  assert.equal(await access(),true);
  assert.equal(await loadMapAccess(user,store,"live"),false);
  assert.equal(await loadMapAccess({id:user.id},store,"test"),false);
  assert.equal(await loadMapAccess({...user,id:"other"},store,"test"),false);
  row.status="refunded";
  await api.result(signed(event),adapter);
  assert.equal(await access(),false);
  assert.equal(count,1);
});
