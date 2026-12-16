const {test}=require("node:test"),assert=require("node:assert/strict");
const ts=require("typescript"),fs=require("node:fs");
const db=new Map(),mail=[],links=[];
class Conflict extends Error {}
class Resend {emails={send:async ({text})=>{links.push(new URL(text.split("\n").at(-1)));mail.push(text.split("#login=")[1]);return {}}}}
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
function loadIntent(){
 const source=fs.readFileSync("lib/travel/map-intent.ts","utf8");
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
 const out={};
 const local=require("node:module").createRequire(require("node:path").resolve("lib/travel/map-intent.ts"));
 new Function("exports","require",code)(out,local);
 return out;
}
const intent=loadIntent();
const load=async()=>{
 const fake={"./emil.json":require("../lib/travel/emil.json"),"./demo.mjs":await import("../lib/travel/demo.mjs"),resend:{Resend},"@vercel/blob":blobs,"@/lib/trip-pdf/catalog.json":require("../lib/trip-pdf/catalog.json")};
 fake["./map-intent"]=intent;
 const source=fs.readFileSync("lib/travel/cloud.ts","utf8");
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
 const out={};new Function("exports","require",code)(out,name=>fake[name]||require(name));return out;
};
test("email proof, two devices, isolated accounts, concurrent writes, logout and blocked self-refund",async()=>{
 const {requestLink,confirmLink,identify,logout,update}=await load();
 const send=(email,next)=>requestLink(email,"local","https://test.example",true,next);
 await send("alex@example.com","guide=emil-ala-archa");
 assert.equal(links[0].searchParams.get("next"),"guide=emil-ala-archa");
 assert.equal(links[0].pathname,"/ru/my-travel");
 assert.equal(links[0].searchParams.has("login"),false);
 await assert.rejects(()=>send("alex@example.com"),{status:429});
 const results=await Promise.allSettled([confirmLink(mail[0]),confirmLink(mail[0])]);
 assert.equal(results.filter(x=>x.status==="fulfilled").length,1);
 const a=results.find(x=>x.status==="fulfilled").value;
 await assert.rejects(()=>confirmLink(mail[0]),{status:410});
 const first=await identify(a);
 await assert.rejects(()=>update(first,{action:"save",route:{ids:["bishkek"]}}),{status:403});
 await update(first,{action:"pay"});
 const route={ids:["bishkek","burana"]};
 await Promise.all([update(first,{action:"draft",route,revision:0}),update(first,{action:"star",id:"burana",selected:true}),update(first,{action:"save",route})]);
 for(const k of db.keys())if(k.startsWith("limits/"))db.delete(k);
 await send("Alex@example.com","stops=bishkek,issyk,bishkek");
 assert.equal(links[1].searchParams.get("next"),"stops=bishkek,issyk,bishkek");
 const b=await confirmLink(mail[1]);
 const other=await identify(b);
 assert.equal(other.account.sale.status,"captured");
 const [saved]=other.account.saved;
 assert.match(saved.key,/^[a-f0-9]{32}$/);
 assert.deepEqual(saved.ids,route.ids);assert.deepEqual(other.account.route,route);
 assert.deepEqual(other.account.stars,["burana"]);
 await update(other,{action:"draft",route:{ids:[]},revision:1});
 const cleared=(await identify(a)).account;
 assert.deepEqual(cleared.route,{ids:[]});
 assert.deepEqual(cleared.saved,[saved]);
 assert.deepEqual(cleared.stars,["burana"]);
 await send("someone@example.com","https://invalid.example");
 assert.equal(links[2].search,"");
 const c=await confirmLink(mail[2]);
 assert.deepEqual((await identify(c)).account.saved,[]);
 assert.equal((await identify(c)).account.sale,undefined);
 await assert.rejects(()=>update(other,{action:"refund"}),{status:400});
 await update(first,{action:"save",route});
 await logout(a);assert.equal(await identify(a),null);
 assert.equal((await identify(b)).account.sale.status,"captured");
 await update(other,{action:"pay"});
 assert.deepEqual((await identify(b)).account.saved,[saved]);
 await assert.rejects(()=>update(other,{action:"draft",route,revision:1}),{status:409});
 await update(other,{action:"draft",route:{ids:[]},revision:1});
 assert.equal((await identify(b)).account.revision,2);
 const renamed=await update(other,{action:"rename",route:saved,name:"  Иссык-Куль  "});
 const named=renamed.saved[0];
 assert.equal(named.name,"Иссык-Куль");assert.equal(named.key,saved.key);
 await assert.rejects(()=>update(other,{action:"remove",route:saved}),{status:409});
 await assert.rejects(()=>update(other,{action:"rename",route:named,name:"a".repeat(61)}),{status:400});
 const removed=await update(other,{action:"remove",route:named});
 assert.deepEqual(removed.trash,[named]);assert.deepEqual(removed.saved,[]);
 const restored=await update(other,{action:"restore",route:named});
 assert.deepEqual(restored.saved,[named]);assert.deepEqual(restored.trash,[]);
 await update(await identify(c),{action:"pay"});
 const awaitableC=await identify(c);
 await assert.rejects(()=>update(awaitableC,{action:"remove",route:named}),{status:409});
 await assert.rejects(()=>update({...other,account:{...other.account,expires:0}},{action:"save",route}),{status:401});
 await assert.rejects(()=>update(other,{action:"draft",route:{ids:["fake"]}}),{status:400});
});
test("return paths keep a known selection only, in either language",()=>{
 const {selection,mapIntent,accountPath,selectionTitle,guestPoints,guides}=intent;
 assert.equal(Object.keys(guestPoints).length,10);
 assert.equal(guides.length,19);
 for(const lang of ["en","ru"]){
  for(const item of [...guides.map(g=>"guide="+g.id), ...require("../lib/trip-pdf/tour-routes.json").map(t=>"tour="+t.id),
    "place=sonkol","view=trip","saved=1","saved="+"a".repeat(32),"stops=osh,issyk,osh","itinerary="+Array(12).fill("osh,enilchek").join(",")]){
   const next=selection(Object.fromEntries(new URLSearchParams(item)));
   assert.equal(next,item);
   assert.ok(selectionTitle(next,lang));
   assert.equal(accountPath(lang,next),"/"+lang+"/my-travel?next="+encodeURIComponent(item));
  }
 }
 for(const invalid of [null,[],["view=trip"],"//other","guide=fake","guide=emil-ala-archa&pay=yes","place=constructor","itinerary=constructor","itinerary="+Array(13).fill("osh,enilchek").join(","),
   "view=trip#login=secret","tour=foo","saved=-1","stops=osh,osh","stops=invalid","stops=osh,burana,".repeat(8)+"osh"]){
  assert.equal(mapIntent(invalid),"");
  assert.equal(accountPath("ru",invalid),"/ru/my-travel");
 }
});
