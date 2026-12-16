import test from "node:test";
import assert from "node:assert/strict";
import {canExplore,simulate,previewEnabled,encodeDemo,readDemo} from "../lib/travel/demo.mjs";
import {existsSync} from "node:fs";

process.env.VERCEL_ENV="preview";
test("access follows the demo order owner and capture status",()=>{
 const account=simulate(null,"login");
 assert.equal(canExplore(account),false);
 assert.throws(()=>simulate(null,"pay"));
 const failed=simulate(account,"fail");
 assert.equal(canExplore(failed),false);
 const paid=simulate(failed,"pay");
 assert.equal(canExplore(paid),true);
 assert.equal(simulate(paid,"pay").sale.id,paid.sale.id);
 for(const change of [{owner:"other"},{mode:"live"},{minor:1},{currency:"USD"},{status:"pending"},{product:"other"}]){
   assert.equal(canExplore({...paid,sale:{...paid.sale,...change}}),false);
 }
 assert.equal(canExplore({...paid,expires:0}),false);
 assert.equal(canExplore(simulate(paid,"refund")),false);
 assert.equal(simulate(paid,"logout"),null);
});
test("unsigned and modified sessions are denied",{skip:!existsSync(".travel-preview.key")},()=>{
 const account=simulate(simulate(null,"login"),"pay");
 const token=encodeDemo(account);
 assert.equal(canExplore(readDemo(token)),true);
 for(const bad of ["paid=true",token+"x","a"+token,token+".a",undefined])assert.equal(readDemo(bad),null);
});
test("production cannot start the demo even when local demo is set",()=>{
 process.env.VERCEL_ENV="production";
 process.env.K360_LOCAL_DEMO="1";
 assert.equal(previewEnabled(),false);
 assert.throws(()=>simulate(null,"login"));
 assert.equal(readDemo("demo"),null);
});
