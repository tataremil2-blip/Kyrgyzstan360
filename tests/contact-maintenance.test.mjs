import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {timingSafeEqual} from "node:crypto";
import ts from "typescript";

const read=path=>readFileSync(new URL("../"+path,import.meta.url),"utf8");
const source=ts.transpileModule(read("app/api/internal/contact-maintenance/route.ts"),{
  compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}
}).outputText;

function fixture(){
  const handlers={}, calls=[];
  const env={VERCEL_ENV:"production",CRON_SECRET:"mock-token",K360_CONTACTS_ENABLED:"1"};
  const state={pending:false,count:20,fail:""};
  const mocks={
    "node:crypto":{timingSafeEqual},
    "@/lib/contacts/registry":{contactsEnabled:()=>env.K360_CONTACTS_ENABLED==="1"},
    "@/lib/travel/cloud":{
      historicalMapCount:async()=>{calls.push("inventory");return state.count;},
      pendingContactIds:async function*(){calls.push("pending");if(state.pending)yield "job";}
    },
    "@/lib/travel-requests/database":{database:()=>({
      rpc:async(name,args)=>{
        calls.push([name,args]);
        if(name===state.fail)return {error:"Unavailable"};
        if(name==="crm_contact_retry")return {data:15};
        if(name==="crm_contact_retention")return {data:{eligible:8,deleted:args.p_apply?8:0,extra:"private"}};
        throw Error("Unexpected call");
      }
    })}
  };
  new Function("exports","require","process",source)(handlers,id=>mocks[id],{env});
  const run=(method="GET",secret="mock-token",body)=>handlers[method](new Request("https://example.com/api/internal/contact-maintenance",{
    method,headers:{authorization:"Bearer "+secret},body,
  }));
  return {run,calls,env,state};
}

test("contact maintenance checks credentials and the environment before accessing either private store",async()=>{
  const {run,env,calls}=fixture();
  for(const method of ["GET","POST"])for(const key of ["","wrong","mock-false"]){
    assert.equal((await run(method,key)).status,401);
  }
  env.VERCEL_ENV="preview";
  assert.equal((await run()).status,401);
  env.VERCEL_ENV="production";
  env.K360_CONTACTS_ENABLED="0";
  assert.equal((await run()).status,204);
  assert.equal((await run("POST")).status,404);
  delete env.CRON_SECRET;
  assert.equal((await run("POST","undefined")).status,401);
  assert.deepEqual(calls,[]);
});

test("daily contact maintenance retries a bounded batch and returns only counts with retention disabled by default",async()=>{
  const {calls,run}=fixture();
  assert.equal(JSON.parse(read("vercel.json")).crons.find(row=>row.path==="/api/internal/contact-maintenance").schedule,"15 18 * * *");
  const response=await run();
  assert.match(response.headers.get("cache-control"),/no-store/);
  assert.deepEqual(await response.json(),{retried:15,eligible:8,deleted:0,dry_run:true});
  assert.deepEqual(calls,[["crm_contact_retry",{p_limit:50}],["crm_contact_retention",{p_apply:false}]]);
});

test("an explicit retention flag and an empty private outbox are both needed for deletion",async()=>{
  const {run,state,env}=fixture();
  env.K360_CONTACT_RETENTION_ENABLED="1";
  state.pending=true;
  assert.equal((await (await run()).json()).dry_run,true);
  state.pending=false;
  assert.deepEqual(await (await run()).json(),{retried:15,eligible:8,deleted:8,dry_run:false});
  state.fail="crm_contact_retry";
  const response=await run();
  assert.equal(response.status,503);
  assert.equal(await response.text(),"");
});

test("POST is a count-only historical map inventory, independent from the retention and import paths",async()=>{
  const {run,env,calls,state}=fixture();
  env.VERCEL_ENV="preview";
  env.K360_CONTACT_RETENTION_ENABLED="1";
  assert.equal((await run("POST",undefined,'{"apply":true}')).status,400);
  assert.deepEqual(await (await run("POST")).json(),{map_grants:20});
  state.count={private:"unexpected"};
  assert.equal((await run("POST")).status,503);
  assert.deepEqual(calls,["inventory","inventory"]);
});
