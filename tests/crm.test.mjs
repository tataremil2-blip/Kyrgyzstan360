import * as crypto from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import ts from "typescript";
function load(path, deps, globals={}) {
  const exports={};
  const src=readFileSync(new URL("../lib/"+path+".ts",import.meta.url),"utf8");
  vm.runInNewContext(ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,
    {exports,require:name=>deps[name],URL,AbortSignal,console,...globals});
  return exports;
}

const lead={kind:"trip", name:"TEST ITALIA", email:"qa@example.invalid",phone:"@example",locale:"it",
  adults:2,durationDays:6,budget:null,travelDates:"a".repeat(180),trip:"Altopiani",source:"individual",
  preferences:"TEST ITALIA",campaign:["utm_source=map"],page:"/it/plan-your-trip"};
const reference="WEB-1234567890ABCDEF";
const fingerprint="1234567890abcdef".repeat(4);
const number="K360-123";
const signal=AbortSignal.timeout(60000);
// Use the real PostgREST client against a local HTTP double. No network or credentials.
function fixture(){
 const records=[], jobs=new Map(), state={};
 const db=createClient("https://db.invalid","test-key",{auth:{persistSession:false,autoRefreshToken:false},global:{
  fetch:async(input,init={})=>{
   const url=new URL(input), q=url.searchParams;
   assert.equal(url.host,"db.invalid");
   const body=init.body?JSON.parse(init.body):null;
   if(url.pathname.endsWith("/travel_requests")){
    if(body){
     const id="trip-"+records.length;
     if(records.some(r=>r.request_key===body.request_key))return Response.json({code:"23505"},{status:409});
     const row={...body,id,reference_number:number};
     records.push(row);
     return Response.json(row,{status:201});
    }
    if(q.has("notification_jobs")){
     assert.equal(q.get("notification_jobs"),"is.null");
     assert.equal(q.get("notification_jobs.kind"),"eq.operator_email");
     assert.equal(q.get("details->>delivery"),"eq.operator-v2");
     return Response.json(records.filter(r=>r.details.delivery==="operator-v2"&&
      !Array.from(jobs.values()).some(j=>j.request_id===r.id&&j.kind==="operator_email")).map(r=>({id:r.id})));
    }
    const hits=records.filter(r=>"eq."+r.fingerprint===q.get("fingerprint"));
    if(q.has("request_key"))return Response.json(hits.find(r=>"eq."+r.request_key===q.get("request_key")));
    assert.match(q.get("created_at"),/^gte\./);
    return Response.json(state.forceCollision?[]:hits);
   }
   assert.match(url.pathname,/\/notification_jobs$/);
   assert.equal(init.method,"POST");
   assert.equal(q.get("on_conflict"),"id");
   assert.match(new Headers(init.headers).get("prefer"),/resolution=ignore-duplicates/);
   assert.ok(Array.isArray(body));
   if(state.failQueue)return Response.json({code:"42501"},{status:403});
   for(const job of body)if(!jobs.has(job.id))jobs.set(job.id,job);
   return new Response(null,{status:201});
  }
 }});
 const crm=load("email-leads/crm",{"node:crypto":crypto,"../travel-requests/database":{database:()=>db}},
   {process:{env:{VERCEL_ENV:"preview"}}});
 return {state,records,jobs,recover:crm.recoverTripQueue,save:()=>crm.recordTrip(lead,fingerprint,reference,signal),
   rehearse:()=>crm.recordTrip({...lead,phone:""},fingerprint,reference,signal,undefined,"test-only")};
}
test("the CRM rehearsal does not enqueue operator messages on insert or replay",async()=>{
 const {rehearse,jobs,records}=fixture();
 assert.equal((await rehearse()).replayed,false);
 assert.equal((await rehearse()).replayed,true);
 assert.equal(records.length,1);
 assert.equal(records[0].details.delivery,"preview-no-mail");
 assert.equal(jobs.size,0);
});
test("duplicate and racing submissions cannot overwrite staff edits or requeue a sent job",async()=>{
 const {save,jobs,records,state}=fixture();
 assert.equal((await save()).replayed,false);
 const row=records[0];
 assert.equal(row.locale,"it");
 assert.equal(row.details.reference,reference);
 assert.equal(row.details.telegram,"@example");
 assert.equal(row.preferred_period.length,80);
 assert.equal(row.details.travelDates.length,180);
 assert.equal(row.details.utm.utm_source,"map");
 assert.equal(row.details.preferences,lead.preferences);
 assert.deepEqual([...jobs.values()].map(j=>j.kind).sort(),["operator_email","telegram"]);
 for(const job of jobs.values()){
  assert.equal(job.auto_retry,true);
  assert.equal(job.request_id,row.id);
  job.state="sent";
 }
 row.customer_name="Updated";
 assert.equal((await save()).replayed,true);
 state.forceCollision=true;
 assert.equal((await save()).replayed,true);
 assert.equal(records.length,1);
 assert.equal(row.customer_name,"Updated");
 assert.equal(jobs.size,2);
 assert.ok([...jobs.values()].every(j=>j.state==="sent"));
});
test("the repair worker restores interrupted batches, never legacy jobs",async()=>{
 const {save,jobs,records,recover,state}=fixture();
 state.failQueue=true;
 await assert.rejects(save,/queue/);
 assert.equal(records.length,1);
 assert.equal(jobs.size,0);
 records.push({id:"historical",details:{}});
 state.failQueue=false;
 assert.equal(await recover(),1);
 assert.equal(await recover(),0);
 assert.equal(jobs.size,2);
 assert.ok([...jobs.values()].every(j=>j.request_id===records[0].id));
 assert.equal((await save()).replayed,true);
 assert.equal(jobs.size,2);
});
test("a matching historical receipt within 24 hours does not send two more notifications",async()=>{
 const {save,jobs,records}=fixture();
 records.push({id:"older",reference_number:number,fingerprint,details:{reference}});
 assert.equal((await save()).replayed,true);
 assert.equal(jobs.size,0);
});
test("Italian notification retains the WEB number, contact and trip in mail and sends only a link and numbers to Telegram",async()=>{
 const {save,records,jobs}=fixture();await save();
 const messages=[],updates=[];
 const db={
   rpc(name,args){assert.equal(name,"claim_trip_notifications");assert.equal(args.p_reference,number);return {data:[...jobs.values()].map(j=>({...j,attempts:1}))};},
   from(){return {select(){return this},eq(){return this},single(){return {data:records[0]}},update(values){updates.push(values);return this}};}
 };
 const env={APP_BASE_URL:"https://www.kyrgyzstan360.com",TELEGRAM_CHAT_ID:"test",TELEGRAM_BOT_TOKEN:"test",RESEND_FROM_EMAIL:"operator@example.invalid",TRIP_REQUEST_OPERATOR_EMAIL:"operator@example.invalid",RESEND_API_KEY:"test"};
 let fail=false;
 const {deliverTripNotifications,deliverScheduledMail}=load("travel-requests/notifications",{
   "./database":{database:()=>db},"./validation":{formatCountries:()=>"KG"},
   "./claim-operator-mail":{claimOperatorMail:async()=>[...jobs.values()].filter(j=>j.kind==="operator_email").map(j=>({...j,attempts:2}))},
   "../email-leads/message":load("email-leads/message",{})
 },{
   process:{env},console:{info(){},error(){}},
   fetch:async(url,init)=>{
    const telegram=url.includes("telegram.org");
    messages.push({telegram,body:JSON.parse(init.body),key:init.headers["Idempotency-Key"]});
    return Response.json(telegram?{ok:true,result:{message_id:123}}:fail?{}:{id:"00000000-0000-4000-8000-000000000001"});
   }
 });
 await deliverTripNotifications(number);
 assert.equal(messages.length,2);
 const mail=messages.find(m=>!m.telegram),tg=messages.find(m=>m.telegram);
 assert.deepEqual(mail.body.to,[env.TRIP_REQUEST_OPERATOR_EMAIL]);
 assert.equal(mail.body.reply_to,lead.email);
 assert.equal(mail.body.subject,"Kyrgyzstan360 travel request "+reference);
 for(const value of [reference,lead.name,lead.phone,lead.trip,lead.page,"utm_source=map","Language: it","/admin/requests/"])assert.ok(mail.body.text.includes(value),value);
 assert.equal(tg.body.text,"Заявка K360-123\n"+reference+"\nhttps://www.kyrgyzstan360.com/admin/requests/trip-0");
 assert.ok(updates.every(u=>u.state==="sent"));
 fail=true;
 await deliverScheduledMail();
 assert.equal(messages[2].key,mail.key);
 assert.equal(updates.at(-1).state,"pending");
 assert.equal(updates.at(-1).error_code,"provider_rejected");
});

test("scheduled jobs use only the dedicated Telegram claim and stop at five attempts",async()=>{
 const updates=[];
 let attempts=0;
 const db={
   rpc(name){assert.equal(name,"claim_crm_telegram");return {data:[{id:"test",kind:"telegram",attempts:++attempts,request_id:"id"}]};},
   from(){return {select(){return this},eq(){return this},single(){return {data:{id:"id",reference_number:"K360-123"}}},update(values){updates.push(values);return this}};}
 };
 const env={APP_BASE_URL:"https://www.kyrgyzstan360.com",TELEGRAM_CHAT_ID:"test",TELEGRAM_BOT_TOKEN:"test"};
 const {deliverTripNotifications}=load("travel-requests/notifications",{"./database":{database:()=>db},"./validation":{}},{
   process:{env},fetch:async()=>new Response(null,{status:503}),console:{error(){}}
 });
 for (let n=0;n<5;n++){
   const start=Date.now();
   assert.equal(await deliverTripNotifications(undefined,true),1);
   assert.equal(updates[n].state,n===4?"failed":"pending");
   assert.equal(updates[n].error_code,"provider_http_503");
   assert.ok(Math.abs(Date.parse(updates[n].available_at)-start-300000*2**n)<2000);
 }
});
