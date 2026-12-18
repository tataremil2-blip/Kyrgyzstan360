import {test} from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import * as crypto from "node:crypto";
import * as net from "node:net";
import * as fp from "../lib/payments/freedompay.mjs";
import * as xml from "../lib/payments/xml.mjs";
import * as offer from "../lib/payments/guide.mjs";

const origin="https://www.kyrgyzstan360.com";
function fixture(mode) {
  const env={VERCEL_ENV:"production",APP_BASE_URL:origin,FREEDOMPAY_MODE:mode,FREEDOMPAY_MERCHANT_ID:"123",FREEDOMPAY_SECRET:"mock",
    TRIP_REQUEST_OPERATOR_EMAIL:"qa@example.invalid"};
  const row={},calls=[];
  const db={
    from(){return this;},select(){return this;},eq(){return this;},gt(){return this;},
    async insert(data){Object.assign(row,data);return {};},update(data){Object.assign(row,data);return this;},
    single(){return {data:row};},maybeSingle(){return {data:{book_orders:row}};},
    rpc(name,args){calls.push([name,args]);return {data:[]};}
  };
  function sign(script,fields){
    return crypto.createHash("md5").update([script,...Object.keys(fields).sort().map(k=>fields[k]),"mock"].join(";")).digest("hex");
  }
  const deps={"node:crypto":crypto,"node:net":net,"./freedompay.mjs":fp,"@/lib/payments/guide.mjs":offer,"@/lib/payments/xml.mjs":xml,
    "@/lib/travel-requests/database":{database:()=>db},"@/lib/admin/auth":{requireStaff:()=>calls.push("staff")},
    "next/server":{after:()=>calls.push("after"),NextResponse:{json:(data,opts)=>Object.assign(Response.json(data,opts),{cookies:{set:()=>{}}})}}};
  function load(file){
    const code=ts.transpileModule(readFileSync(new URL("../"+file,import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
    const out={};
    vm.runInNewContext(code,{exports:out,URL,Request,Response,FormData,AbortSignal,Buffer,process:{env},require:id=>deps[id],
      fetch:async(url,{body})=>{
        assert.equal(url,"https://api.freedompay.kg/init_payment.php");
        assert.equal(body.get("pg_amount"),"1300.00");assert.equal(body.get("pg_testing_mode"),"1");
        const f={pg_status:"ok",pg_payment_id:"12345",pg_redirect_url:"https://api.freedompay.kg/pay.html",pg_salt:"abc"};
        f.pg_sig=sign("init_payment.php",f);
        return new Response("<response>"+Object.entries(f).map(([k,v])=>"<"+k+">"+v+"</"+k+">").join("")+"</response>");
      }});
    return out;
  }
  deps["@/lib/email-leads/validation"]=load("lib/email-leads/validation.ts");
  deps["@/lib/payments/book"]=load("lib/payments/book.ts");
  const handler=name=>load("app/api/freedompay/"+name+"/route.ts");
  const checkout=handler("checkout"),result=handler("result"),download=handler("download");
  const request=(path,body,type)=>new Request(origin+"/api/freedompay/"+path,{method:"POST",body,headers:{origin,"content-type":type,"content-length":String(body.length),"x-vercel-forwarded-for":"192.0.2.4"}});
  const start=(email=env.TRIP_REQUEST_OPERATOR_EMAIL)=>checkout.POST(request("checkout",JSON.stringify({email,key:crypto.randomUUID(),lang:"ru",accept:true,minor:1}),"application/json"));
  const notify=(tamper=false)=>{
    const f={pg_order_id:row.id,pg_payment_id:"12345",pg_currency:"KGS",pg_amount:"1300.00",pg_testing_mode:"1",pg_result:"1",pg_captured:"1",pg_salt:"abc"};
    f.pg_sig=sign("result",f);
    if(tamper)f.pg_amount="1";
    return result.POST(request("result",new URLSearchParams(f).toString(),"application/x-www-form-urlencoded"));
  };
  return {env,row,start,notify,calls,download:()=>download.GET(new Request(origin+"/api/freedompay/download?token="+crypto.randomUUID()))};
}
test("no keys or explicit live approval means no checkout",async()=>{
  for(const mode of ["off","live",undefined]){
    const f=fixture(mode);
    assert.equal((await f.start()).status,404);
    assert.deepEqual(f.row,{});
  }
  const f=fixture("test");delete f.env.FREEDOMPAY_SECRET;
  assert.equal((await f.start()).status,404);
});
test("mock hosted checkout binds signed payment before redirect, rejects tampering and isolates test files",async()=>{
 const f=fixture("test");
 assert.equal((await f.start("other@example.invalid")).status,400);
 const res=await f.start();
 assert.equal(res.status,200);assert.equal(f.calls[0],"staff");
 assert.equal(f.row.minor,130000);assert.equal(f.row.payment,"12345");assert.equal(f.row.state,"pending");
 assert.equal((await f.download()).status,404);
 assert.equal((await f.notify(true)).status,503);
 assert.equal(f.calls.includes("after"),false);
 const ack=await f.notify();
 assert.equal(ack.status,200);
 assert.match(await ack.text(),/<pg_status>ok/);
 assert.ok(f.calls.some(c=>c[0]==="book_result"&&c[1].captured));
 f.row.state="paid";assert.match(await (await f.download()).text(),/TEST/);
 f.row.state="refunded";assert.equal((await f.download()).status,404);
});
