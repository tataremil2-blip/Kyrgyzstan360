const {test}=require("node:test"),assert=require("node:assert/strict");
const ts=require("typescript"),fs=require("node:fs");
const db=new Map(),mail=[];
class Conflict extends Error {}
class Resend {emails={send:async ({text})=>{mail.push(text.split("#login=")[1]);return {}}}}
const blobs={
 BlobPreconditionFailedError:Conflict,
 get:async path=>{
  const prev=db.get(path);
  return prev?{statusCode:200,stream:prev.body,blob:{etag:prev.etag}}:null;
 },
 put:async(path,body,opts)=>{
  assert.equal(opts.access,"private");
  if(db.get(path)?.etag!==opts.ifMatch)throw new Conflict();
  db.set(path,{body,etag:String(Number(opts.ifMatch||0)+1)});
 }
};
process.env.VERCEL_ENV="preview";
process.env.TRAVEL_STORE_ID="fixture";process.env.TRAVEL_RESEND_KEY="fixture";process.env.RESEND_FROM_EMAIL="fixture";
const load=async()=>{
 const fake={"./emil.json":require("../lib/travel/emil.json"),"./demo.mjs":await import("../lib/travel/demo.mjs"),resend:{Resend},"@vercel/blob":blobs,"@/lib/trip-pdf/catalog.json":require("../lib/trip-pdf/catalog.json")};
 const source=fs.readFileSync("lib/travel/cloud.ts","utf8");
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
 const out={};new Function("exports","require",code)(out,name=>fake[name]||require(name));return out;
};
test("email proof, two devices, isolated accounts, concurrent writes, logout and blocked self-refund",async()=>{
 const {requestLink,confirmLink,identify,logout,update}=await load();
 const send=email=>requestLink(email,"local","https://test.example",true);
 await send("alex@example.com");
 await assert.rejects(()=>send("alex@example.com"),{status:429});
 const results=await Promise.allSettled([confirmLink(mail[0]),confirmLink(mail[0])]);
 assert.equal(results.filter(x=>x.status==="fulfilled").length,1);
 const a=results.find(x=>x.status==="fulfilled").value;
 await assert.rejects(()=>confirmLink(mail[0]),{status:410});
 const first=await identify(a);
 await assert.rejects(()=>update(first,{action:"save",route:{ids:["bishkek"]}}),{status:403});
 await update(first,{action:"pay"});
 const route={ids:["bishkek","burana"]};
 await Promise.all([update(first,{action:"draft",route}),update(first,{action:"star",id:"burana",selected:true}),update(first,{action:"save",route})]);
 for(const k of db.keys())if(k.startsWith("limits/"))db.delete(k);
 await send("Alex@example.com");
 const b=await confirmLink(mail[1]);
 const other=await identify(b);
 assert.equal(other.account.sale.status,"captured");
 assert.deepEqual(other.account.saved,[route]);assert.deepEqual(other.account.route,route);
 assert.deepEqual(other.account.stars,["burana"]);
 await update(other,{action:"draft",route:{ids:[]}});
 const cleared=(await identify(a)).account;
 assert.deepEqual(cleared.route,{ids:[]});
 assert.deepEqual(cleared.saved,[route]);
 assert.deepEqual(cleared.stars,["burana"]);
 await send("someone@example.com");
 const c=await confirmLink(mail[2]);
 assert.deepEqual((await identify(c)).account.saved,[]);
 assert.equal((await identify(c)).account.sale,undefined);
 await assert.rejects(()=>update(other,{action:"refund"}),{status:400});
 await update(first,{action:"save",route});
 await logout(a);assert.equal(await identify(a),null);
 assert.equal((await identify(b)).account.sale.status,"captured");
 await update(other,{action:"pay"});
 assert.deepEqual((await identify(b)).account.saved,[route]);
 await assert.rejects(()=>update(other,{action:"draft",route:{ids:["fake"]}}),{status:400});
});