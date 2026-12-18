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
test("accepted receipt creates one CRM card and one private Telegram notification across retries",async()=>{
 let row,job;
 const messages=[];
 const db={
   from(table){
     return {
       insert(data){
         if(table==="notification_jobs"){
           assert.equal(data.kind,"telegram");
           if(job)return {error:{code:"23505"}};
           job={...data,state:"pending",attempts:0};return {};
         }
         if(row)this.error={code:"23505"};
         else row={...data,id:"card",reference_number:"K360-123"};
         return this;
       },
       update(values){Object.assign(job,values);return this;},
       select(){return this;},eq(){return this;},
       single(){return {error:this.error,data:row};}
     };
   },
   rpc(name,args){
     assert.equal(name,"claim_trip_notifications");
     assert.equal(args.p_reference,"K360-123");
     return {data:job.state==="pending"?[job]:[]};
   }
 };
 const deps={"../travel-requests/database":{database:()=>db}};
 deps["../travel-requests/notifications"]=load("travel-requests/notifications",{"./database":{database:()=>db},"./validation":{}},{
   process:{env:{APP_BASE_URL:"https://www.kyrgyzstan360.com",TELEGRAM_CHAT_ID:"test",TELEGRAM_BOT_TOKEN:"test"}},
   fetch:async(url,init)=>{messages.push(JSON.parse(init.body));return Response.json({ok:true,result:{message_id:123}});}
 });
 const {recordTrip}=load("email-leads/crm",deps);
 const input={kind:"trip",name:"Guest",email:"",phone:"@guest",travelDates:"a".repeat(180),trip:"Ski",campaign:["utm_source=map"],preferences:"private"};
 await recordTrip(input,"uuid","fingerprint","WEB-test");
 assert.equal(row.details.telegram,"@guest");
 assert.equal(row.preferred_period.length,80);
 assert.equal(row.details.travelDates.length,180);
 assert.equal(row.details.utm.utm_source,"map");
 assert.equal(job.state,"sent");
 row.customer_name="Updated";
 await recordTrip(input,"uuid","fingerprint","WEB-test");
 assert.equal(row.customer_name,"Updated");
 assert.equal(messages.length,1);
 assert.equal(messages[0].text,"Заявка K360-123\nhttps://www.kyrgyzstan360.com/admin/requests/card");
});

test("an unavailable CRM only alerts once by opaque receipt and never includes guest data",async()=>{
 const sent=[], confirmations=[];
 const {recordTrip}=load("email-leads/crm",{"../travel-requests/database":{database:()=>{throw Error("offline");}},"../travel-requests/notifications":{}},{
   process:{env:{TELEGRAM_CHAT_ID:"test",TELEGRAM_BOT_TOKEN:"test"}},
   console:{error(){},info(message){confirmations.push(message);}}, fetch:async(url,init)=>{sent.push(JSON.parse(init.body));return Response.json({ok:true,result:{message_id:456}});}
 });
 for (const replay of [false,true]) await recordTrip({kind:"trip",name:"secret"},"id","hash","WEB-1234567890ABCDEF",replay);
 assert.equal(sent.length,1);
 assert.deepEqual(confirmations,["K360 Telegram fallback accepted"]);
 assert.match(sent[0].text,/WEB-1234567890ABCDEF/);
 assert.doesNotMatch(sent[0].text,/secret/);
});
