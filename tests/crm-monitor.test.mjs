import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {timingSafeEqual} from "node:crypto";
import vm from "node:vm";
import ts from "typescript";
const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const code=ts.transpileModule(read("app/api/internal/trip-request-notifications/route.ts"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function setup(failures=0,workerError=false){
 const exports={}, ops=[],mail=[];
 const env={VERCEL_ENV:"production",CRON_SECRET:"mock-token",TRIP_REQUEST_OPERATOR_EMAIL:"tataremil2@gmail.com",RESEND_FROM_EMAIL:"Kyrgyzstan360 <travel@kyrgyzstan360.com>",RESEND_API_KEY:"mock"};
 const db={from(table){ops.push(table);return {
   select(){return this;},limit(n){assert.equal(n,0);return this;},upsert(row){assert.equal(row.singleton,true);return this;},
   abortSignal(){return {error:failures-->0};}
 }}};
 vm.runInNewContext(code,{exports,Buffer,Response,AbortSignal,console:{info(){},error(){}},process:{env},
   require(name){if(name==="node:crypto")return {timingSafeEqual};
     if(name.endsWith("/database"))return {database:()=>db};
     if(name.endsWith("/crm"))return {recoverTripQueue:async()=>{ops.push("repair");return 0;}};
     return {deliverScheduledMail:async()=>{ops.push("mail");return 0;},deliverTripNotifications:(ref,scheduled)=>{assert.equal(ref,undefined);assert.equal(scheduled,true);ops.push("worker");if(workerError)return Promise.reject(Error());return 0;}};},
   setTimeout:cb=>cb(),fetch:async(url,opts)=>{mail.push(opts);return {ok:true};}});
 return {ops,mail,env,run:(key="mock-token")=>exports.GET(new Request("https://example.com",{headers:{authorization:"Bearer "+key}}))};
}
test("unknown callers and preview cannot read CRM or trigger delivery",async()=>{
 const x=setup();
 for(const token of ["","mock-false","wrong"])assert.equal((await x.run(token)).status,401);
 x.env.VERCEL_ENV="preview";assert.equal((await x.run()).status,401);
 assert.deepEqual(x.ops,[]);assert.equal(x.mail.length,0);
});
test("a transient DB failure is rechecked before dispatch",async()=>{
 const x=setup(1);assert.equal((await x.run()).status,200);
 assert.deepEqual(x.ops,["travel_requests","travel_requests","crm_monitor","worker","mail","repair"]);assert.equal(x.mail.length,0);
});
test("persistent outage triggers a stable email alert independent of Supabase",async()=>{
 const x=setup(10);assert.equal((await x.run()).status,503);
 assert.equal(x.ops.includes("worker"),false);
 assert.match(x.mail[0].headers["Idempotency-Key"],/^crm-monitor-database-/);
 assert.equal(JSON.parse(x.mail[0].body).to.length,1);
});
test("queue failure is reported separately",async()=>{
 const x=setup(0,true);assert.equal((await x.run()).status,503);
 assert.match(x.mail[0].headers["Idempotency-Key"],/^crm-monitor-worker-/);
});
test("database status constraint matches options and cron excludes legacy and delivered jobs",()=>{
 const sql=read("supabase/migrations/20261218000100_crm_pipeline.sql");
 const stages=JSON.parse(read("lib/travel-requests/validation.ts").match(/export const statuses = (.*) as const/)[1]);
 assert.equal(stages.length,17);
 for(const key of stages)assert.ok(sql.includes("'"+key+"'"));
 for(const part of ["auto_retry boolean not null default false","auto_retry and kind='telegram'","provider_id is null","attempts<5","for update skip locked"])assert.ok(sql.includes(part));
});
