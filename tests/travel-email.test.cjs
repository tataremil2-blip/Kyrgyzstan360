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
process.env.FREEDOM_TEST_ENABLED="0";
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
function transpile(file,fake){
 const source=fs.readFileSync(file,"utf8");
 const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022}}).outputText;
 const out={};
 new Function("exports","require",code)(out,name=>{
  if(Object.hasOwn(fake,name))return fake[name];
  assert.ok(name.startsWith("node:"),"Unexpected dependency in isolated test: "+name);
  return require(name);
 });
 return out;
}
const load=async()=>{
 const fake={"./emil.json":require("../lib/travel/emil.json"),"./demo.mjs":await import("../lib/travel/demo.mjs"),resend:{Resend},"@vercel/blob":blobs,"@/lib/trip-pdf/catalog.json":require("../lib/trip-pdf/catalog.json")};
 fake["./map-intent"]=intent;
 return transpile("lib/travel/cloud.ts",fake);
};
async function grantFixture(user){
 const cloud=await load();
 const {simulate}=await import("../lib/travel/demo.mjs");
 const {sale}=simulate(user.account,"pay");
 await cloud.change(cloud.profilePath(user.uid),old=>({...old,sale}));
}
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
 await assert.rejects(()=>update(first,{action:"pay"}),{status:403});
 await grantFixture(first);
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
 await assert.rejects(()=>update(other,{action:"pay"}),{status:403});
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
 await grantFixture(await identify(c));
 const awaitableC=await identify(c);
 await assert.rejects(()=>update(awaitableC,{action:"remove",route:named}),{status:409});
 await assert.rejects(()=>update({...other,account:{...other.account,expires:0}},{action:"save",route}),{status:401});
 await assert.rejects(()=>update(other,{action:"draft",route:{ids:["fake"]}}),{status:400});
});
test("12-day itinerary links keep their exact return action through the sign-in email",async()=>{
 const {requestLink}=await load();
 for(const lang of ["en","ru"])for(const action of ["pdf","guide"]){
   const next="kg12="+action;
   await requestLink("kg12-"+lang+"-"+action+"@example.com","local-kg12","https://test.example",lang==="ru",next);
   const link=links.at(-1);
   assert.equal(link.pathname,"/"+lang+"/my-travel");
   assert.deepEqual([...link.searchParams],[["next",next]]);
   assert.match(link.hash,/^#login=.+/);
 }
});
test("guest route tools survive email sign-in with every stop, including the return leg",async()=>{
 const {requestLink}=await load();
 const stops="stops=bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
 for(const lang of ["en","ru"])for(const tool of ["pdf","budget"]){
   for(const route of [stops,"preset=issyk-north",...(tool==="budget"?["tour=highland-loop"]:[])]){
     const next=route+"&tool="+tool;
     await requestLink("tools-"+lang+"-"+tool+"-"+route.slice(0,3)+"@example.com","local-tools-"+lang,"https://test.example",lang==="ru",next);
     const link=links.at(-1);
     assert.equal(link.pathname,"/"+lang+"/my-travel");
     assert.deepEqual([...link.searchParams],[["next",next]]);
     const query=Object.fromEntries(new URLSearchParams(intent.accountIntent(link.searchParams.get("next"))));
     assert.equal(query.tool,tool);
     assert.equal(intent.selection(query),route);
   }
 }
 for(const invalid of ["stops=osh","stops=osh,osh","stops=osh,enilchek","preset=unknown","view=trip","saved=1","expedition=pdf",stops+"&tool=budget"]){
   assert.equal(intent.accountIntent(invalid+"&tool=pdf"),"");
 }
 for(const suffix of ["pdf&other=bad","pdf#login=bad","payment","//other","budget&tool=pdf"]){
   assert.equal(intent.accountIntent(stops+"&tool="+suffix),"");
 }
});
test("Long sign-in links, drafts and saved trips keep 60 stops across sessions",async()=>{
 const {requestLink,confirmLink,identify,update}=await load();
 const longest=points=>Array(30).fill(Object.keys(points).sort((a,b)=>b.length-a.length).slice(0,2)).flat();
 const stops=longest(intent.guestPoints);
 const next="stops="+stops.join(",")+"&tool=budget";
 assert.ok(next.length>1024);
 await requestLink("long-route@example.com","local-long","https://test.example",true,next);
 assert.equal(links.at(-1).searchParams.get("next"),next);
 const session=await confirmLink(mail.at(-1));
 await grantFixture(await identify(session));
 const user=await identify(session);
 const ids=longest(require("../lib/trip-pdf/catalog.json").points);
 const itinerary="itinerary="+ids.join(",");
 assert.equal(intent.mapIntent(itinerary),itinerary);
 await update(user,{action:"draft",route:{ids},revision:0});
 await update(user,{action:"save",route:{ids}});
 const reopened=await identify(session);
 assert.deepEqual(reopened.account.route.ids,ids);
 assert.deepEqual(reopened.account.saved[0].ids,ids);
 for(const action of ["draft","save"]){
   await assert.rejects(()=>update(reopened,{action,route:{ids:[...ids,ids[0]]},revision:1}),{status:400});
 }
});
test("estimate sign-in accepts only one exact route reference or a public tour",()=>{
 const id="a".repeat(32);
 for(const key of ["estimate","shared"]){
   const next=key+"="+id;
   assert.equal(intent.accountIntent(next),next);
   for(const suffix of ["&next=place=osh","a","#login=example","/bad"])assert.equal(intent.accountIntent(next+suffix),"");
 }
 assert.equal(intent.accountIntent("tour=unknown&tool=budget"),"");
 assert.equal(intent.accountIntent("tour=highland-loop&tool=pdf"),"");
});
test("the 50 km overview stays free and route requests accept only 2–60 open stops",()=>{
 const {guestPoints,guestStops,mapIntent}=intent;
 const open=Object.keys(guestPoints);
 assert.equal(open.length,39);
 for(const id of ["bishkek","issyk","alaarcha","sonkol","karakol","kel-suu","osh","sarychelek","burana","sary-mogol",
   "ala-too-resort","jyrgalan","kegen-border","almaty","charyn-canyon","kaindy","korday-border","tosor-pass"]){
  assert.ok(Object.hasOwn(guestPoints,id),id);
 }
 for(const id of open){
  assert.equal(mapIntent("stops="+id),"stops="+id);
  assert.equal(guestStops([id]),false);
  const next=id==="bishkek"?"issyk":"bishkek";
  assert.equal(guestStops([id,next,id]),true);
 }
 const full=Array.from({length:60},(_,i)=>open[i%open.length]);
 const tooMany=[...full,open[0]];
 assert.equal(guestStops(full),true);
 assert.equal(mapIntent("stops="+full.join(",")),"stops="+full.join(","));
 for(const invalid of [null,"osh,issyk",[],{},["osh","osh"],["osh","issyk","issyk"],["osh",["issyk"]],
   ["osh","issyk,bishkek"],["osh","constructor"],["osh",null],["osh",42],Array(3),tooMany]){
  assert.equal(guestStops(invalid),false);
 }
 assert.equal(mapIntent("stops="+tooMany.join(",")),"");
 assert.equal(mapIntent("stops=osh,enilchek"),"");
 assert.equal(guestStops(["osh","enilchek"]),false);
});

test("Public tours can only render their published stops and days without changing guest permissions",()=>{
 const {publicTourStops,tourPins,guestPoints,guestStops}=intent;
 const ids=new Set();
 for(const tour of require("../lib/trip-pdf/tour-routes.json")){
   const whole=tour.days.flatMap(d=>d.ids).filter((id,i,list)=>list[i-1]!==id);
   whole.forEach(id=>ids.add(id));
   assert.deepEqual(publicTourStops(tour.id,-1),whole);
   tour.days.forEach((day,i)=>assert.deepEqual(publicTourStops(tour.id,i),day.ids));
   for(const day of [undefined,null,"0",NaN,0.2,-2,tour.days.length]) assert.equal(publicTourStops(tour.id,day),undefined);
 }
 assert.deepEqual(new Set(Object.keys(tourPins)),ids);
 for(const id of ids)if(!Object.hasOwn(guestPoints,id))assert.equal(guestStops(["bishkek",id]),false);
 for(const code of ["constructor","__proto__","",null,["group"],"alay"])assert.equal(publicTourStops(code,-1),undefined);
});

test("return paths keep a known selection only, in either language",()=>{
 const {selection,mapIntent,accountPath,selectionTitle,guides}=intent;
 for(const lang of ["en","ru"])for(const next of ["expedition=pdf","expedition=guide","kg12=pdf","kg12=guide"]){
   assert.equal(accountPath(lang,next),"/"+lang+"/my-travel?next="+encodeURIComponent(next));
   assert.equal(mapIntent(next),"");
   assert.equal(accountPath(lang,next+"&url=elsewhere"),"/"+lang+"/my-travel");
 }
  const presets=require("../lib/travel/guest-routes.json");
  assert.equal(new Set(presets.map(r=>r.id)).size,4);
  for(const route of presets){
   assert.ok(intent.guestStops(route.ids));
   assert.equal(selection({preset:route.id,stops:"osh,issyk"}),"preset="+route.id);
   assert.equal(selection({stops:route.ids.join(",")}),"stops="+route.ids.join(","));
  }
 assert.equal(guides.length,19);
 for(const lang of ["en","ru"]){
  for(const item of [...guides.map(g=>"guide="+g.id), ...require("../lib/trip-pdf/tour-routes.json").map(t=>"tour="+t.id),
    ...presets.map(r=>"preset="+r.id),"place=sonkol","view=trip","view=tours","saved=1","saved="+"a".repeat(32),"stops=osh,issyk,osh","itinerary="+Array(12).fill("osh,enilchek").join(",")]){
   const next=selection(Object.fromEntries(new URLSearchParams(item)));
   assert.equal(next,item);
   assert.ok(selectionTitle(next,lang));
   assert.equal(accountPath(lang,next),"/"+lang+"/my-travel?next="+encodeURIComponent(item));
  }
 }
 for(const invalid of [null,[],["view=trip"],["kg12=pdf"],"kg12=other","kg12=guide#login=secret","kg12=pdf/../","//other","guide=fake","guide=emil-ala-archa&pay=yes","place=constructor","itinerary=constructor","itinerary="+Array(30).fill("osh,enilchek").join(",")+",osh",
   "view=trip#login=secret","tour=foo","preset=unknown","preset=alay&stops=osh","saved=-1","stops=osh,osh","stops=invalid","stops=osh,burana,".repeat(8)+"osh"]){
  assert.equal(mapIntent(invalid),"");
  assert.equal(accountPath("ru",invalid),"/ru/my-travel");
 }
});

const buyer="buyer@example.com",hosted="https://api.freedompay.kg/ok";
async function sandboxFixture(t,{interruptInit=false,interruptMail=false}={}){
 const env={VERCEL_ENV:"preview",VERCEL_BRANCH_URL:"shop.example",FREEDOM_TEST_ENABLED:"1",
  FREEDOM_TEST_EMAIL:buyer,FREEDOM_TEST_MERCHANT_ID:"123",FREEDOM_TEST_SECRET:"fixture",
  FREEDOM_TEST_SEND_RECEIPT:"1"};
 const before=Object.fromEntries(Object.keys(env).map(key=>[key,process.env[key]]));
 t.after(()=>{
  for(const key of Object.keys(env)){
   if(before[key]===undefined)delete process.env[key];else process.env[key]=before[key];
  }
  db.clear();links.length=mail.length=0;
 });
 Object.assign(process.env,env);
 db.clear();links.length=mail.length=0;
 const cloud=await load(),receipts=[],attempts=[],quotes=[];
 const initTestPayment=async(merchant,order)=>{
  quotes.push({order,fields:merchant.prepare(order).fields});
  if(interruptInit&&quotes.length===1)throw new Error("Init timed out");
  return {paymentId:"111",redirect:hosted};
 };
 class ReceiptSender {
  emails={send:async(message,options)=>{
   // A retry after a lost response may reach the provider twice. Model its
   // idempotency contract separately from the count of outbound requests.
   const key=options?.idempotencyKey;
   assert.ok(key);
   attempts.push(key);
   const previous=receipts.find(r=>r.key===key);
   if(previous)assert.deepEqual(previous.message,message);
   else receipts.push({message,key});
   if(interruptMail&&attempts.length===1)return {error:{name:"timeout"}};
   return {data:{id:"mock-receipt"},error:null};
  }};
 }
 const api=transpile("lib/payments/sandbox.ts",{
  "../travel/cloud":cloud,"./freedompay.mjs":await import("../lib/payments/freedompay.mjs"),
  "./guide.mjs":await import("../lib/payments/guide.mjs"),"./init-test.mjs":{initTestPayment},
  resend:{Resend:ReceiptSender},
 });
 async function login(email){
  await cloud.requestLink(email,"local","https://shop.example",false);
  const token=await cloud.confirmLink(mail.at(-1));
  return ()=>cloud.identify(token);
 }
 const current=await login(buyer);
 const user=await current(),path="profiles/"+user.uid+".json";
 const profile=()=>JSON.parse(db.get(path).body);
 return {api,cloud,current,user,login,receipts,attempts,quotes,profile,path};
}

function signedResult(order,change={}){
 const fields={pg_order_id:order.id,pg_payment_id:"111",pg_merchant_id:"123",pg_currency:"KGS",
  pg_amount:"1300.00",pg_result:"1",pg_captured:"1",pg_testing_mode:"1",pg_salt:"abc",...change};
 const body=Object.keys(fields).sort().map(k=>fields[k]).join(";");
 const pg_sig=require("node:crypto").createHash("md5").update("result;"+body+";fixture").digest("hex");
 return Object.entries({...fields,pg_sig});
}

test("sandbox requires an enabled Preview, the designated signed-in owner and a current session",async t=>{
 const {api,cloud,login,user,quotes,receipts,profile}=await sandboxFixture(t);
 const other=await (await login("another@example.com"))();
 for(const invalid of [other,{...user,account:{...user.account,expires:0}},{...user,account:other.account}]){
  await assert.rejects(()=>api.checkout(invalid,"en"));
  await assert.rejects(()=>api.claimReceipt(invalid));
 }
 await assert.rejects(()=>cloud.update(user,{action:"pay"}));
 for(const [key,value] of [["FREEDOM_TEST_ENABLED","0"],["VERCEL_ENV","production"],["FREEDOM_TEST_SECRET",""]]){
  const original=process.env[key];
  process.env[key]=value;
  await assert.rejects(()=>api.checkout(user,"ru"));
  process.env[key]=original;
 }
 assert.equal(quotes.length,0);
 assert.equal(receipts.length,0);
 assert.equal(profile().testOrder,undefined);
});

test("sandbox pending, invalid and declined results never open access or trigger a receipt",async t=>{
 const {api,cloud,user,current,profile,quotes,receipts}=await sandboxFixture(t);
 const {canExplore}=await import("../lib/travel/access.mjs");
 assert.equal(await api.checkout(user,"ru"),hosted);
 assert.equal(quotes.length,1);
 const {fields}=quotes[0],order=profile().testOrder;
 assert.equal(order.mode,"test");
 assert.equal(order.merchantId,"123");
 assert.equal(order.owner,user.account.id);
 assert.equal(order.paymentId,"111");
 assert.equal(fields.pg_testing_mode,"1");
 assert.equal(fields.pg_result_url,"https://shop.example/api/freedompay/result");
 assert.equal(fields.pg_language,"ru");
 assert.equal(fields.pg_amount,"1300.00");
 assert.equal(fields.pg_order_id,order.id);
 const locked=async status=>{
  const owner=await current();
  assert.equal(owner.account.sale.status,status);
  assert.ok(!("testOrder" in owner.account));
  assert.ok(!("paymentId" in owner.account.sale)&&!("merchantId" in owner.account.sale));
  assert.equal(canExplore(owner.account),false);
  await assert.rejects(()=>api.claimReceipt(owner));
  await assert.rejects(()=>cloud.update(owner,{action:"save",route:{ids:["burana"]}}));
  assert.equal(receipts.length,0);
 };
 await locked("pending");
 for(const change of [{pg_testing_mode:"0"},{pg_payment_id:"222"},{pg_captured:"0"},{pg_amount:"1.00"}]){
  await assert.rejects(()=>api.acceptResult(signedResult(order,change)));
 }
 await assert.rejects(()=>api.acceptResult(signedResult(order).slice(0,-1)));
 const confirm=async pg_result=>{
  const xml=await api.acceptResult(signedResult(order,{pg_result,pg_captured:"0"}));
  assert.match(xml,/<pg_status>ok<\/pg_status>/);
 };
 await confirm("2");await locked("pending");
 await confirm("0");await locked("failed");
});

test("sandbox captures once across parallel callbacks, consent claims and refund replay",async t=>{
 const {api,cloud,user,current,profile,path,login,receipts,attempts}=await sandboxFixture(t);
 const {canExplore}=await import("../lib/travel/access.mjs");
 assert.equal(await api.checkout(user,"en"),hosted);
 const order=profile().testOrder;
 const callback=()=>api.acceptResult(signedResult(order));
 const replies=await Promise.all([callback(),callback()]);
 for(const xml of replies)assert.match(xml,/<pg_status>ok<\/pg_status>/);
 const calls=attempts.length;
 assert.deepEqual([...new Set(attempts)],["travel-preview-"+order.id]);
 assert.equal(profile().testOrder.receiptSent,true);
 assert.ok(!profile().testOrder.metricClaimed);
 const owner=await current(),at=owner.account.sale.capturedAt;
 assert.equal(owner.account.sale.status,"captured");
 assert.ok(Number.isSafeInteger(at));
 assert.equal(canExplore(owner.account),true);
 await cloud.update(owner,{action:"save",route:{ids:["burana"]}});
 const other=await (await login("another@example.com"))();
 assert.equal(canExplore(other.account),false);
 await assert.rejects(()=>api.claimReceipt(other));
 const claims=await Promise.all([api.claimReceipt(owner),api.claimReceipt(owner)]);
 assert.ok(claims.every(c=>c.ok===true));
 assert.deepEqual(claims.map(c=>c.replayed).sort(),[false,true]);
 for(const claim of claims)assert.deepEqual(Object.keys(claim).sort(),["mode","ok","replayed","status"]);
 await callback();
 await assert.rejects(()=>api.checkout(owner,"en"));
 assert.equal((await current()).account.sale.capturedAt,at);
 assert.equal((await api.claimReceipt(await current())).replayed,true);
 assert.equal(receipts.length,1);
 assert.equal(receipts[0].message.to,buyer);
 assert.match(receipts[0].message.text,/https:\/\/shop\.example\/en\/my-travel#order/);
 assert.equal(attempts.length,calls);
 await assert.rejects(()=>cloud.update(owner,{action:"refund"}));
 // Simulate a trusted back-office refund by changing the private test row.
 const data=profile();
 data.testOrder.status="refunded";
 await blobs.put(path,JSON.stringify(data),{access:"private",ifMatch:db.get(path).etag});
 await callback();
 const refunded=await current();
 assert.equal(refunded.account.sale.status,"refunded");
 assert.equal(canExplore(refunded.account),false);
 await assert.rejects(()=>api.claimReceipt(owner));
 await assert.rejects(()=>cloud.update(owner,{action:"save",route:{ids:["osh"]}}));
 assert.equal(refunded.account.saved.length,1);
 assert.equal(receipts.length,1);
 assert.equal(attempts.length,calls);
});

test("sandbox retries an interrupted checkout and lost receipt acknowledgment with stable keys",async t=>{
 const {api,user,profile,quotes,attempts,receipts}=await sandboxFixture(t,{interruptInit:true,interruptMail:true});
 await assert.rejects(()=>api.checkout(user,"ru"),/Init timed out/);
 const pending=profile().testOrder;
 assert.equal(pending.paymentId,undefined);
 await assert.rejects(()=>api.acceptResult(signedResult(pending)));
 assert.equal(profile().testOrder.status,"pending");
 assert.equal(await api.checkout(user,"ru"),hosted);
 assert.deepEqual(quotes.map(q=>q.fields.pg_idempotency_key),[pending.id,pending.id]);
 await assert.rejects(()=>api.acceptResult(signedResult(pending)),{status:503});
 const captured=profile().testOrder;
 assert.equal(captured.status,"captured");
 assert.ok(!captured.receiptSent);
 await api.acceptResult(signedResult(pending));
 assert.equal(profile().testOrder.capturedAt,captured.capturedAt);
 assert.equal(profile().testOrder.receiptSent,true);
 assert.deepEqual(attempts,Array(2).fill("travel-preview-"+pending.id));
 assert.equal(receipts.length,1);
 assert.match(receipts[0].message.text,/https:\/\/shop\.example\/ru\/my-travel#order/);
});

test("switching Preview between demo and checkout keeps their grants separate",async t=>{
 const {api,current,profile,receipts}=await sandboxFixture(t);
 const {canExplore}=await import("../lib/travel/access.mjs");
 process.env.FREEDOM_TEST_ENABLED="0";
 await grantFixture(await current());
 const demo=(await current()).account;
 assert.equal(canExplore(demo),true);
 process.env.FREEDOM_TEST_ENABLED="1";
 const buyer=await current();
 assert.equal(buyer.account.mode,"test");
 assert.equal(canExplore(buyer.account),false);
 await api.checkout(buyer,"en");
 const order=profile().testOrder;
 process.env.FREEDOM_TEST_ENABLED="0";
 await assert.rejects(()=>api.acceptResult(signedResult(order)));
 const restored=(await current()).account;
 assert.deepEqual(restored.sale,demo.sale);
 assert.ok(!("testOrder" in restored));
 assert.equal(profile().testOrder.status,"pending");
 assert.equal(receipts.length,0);
});

async function transferFixture(t){
 const previous={...process.env};
 t.after(()=>{process.env=previous});
 process.env.VERCEL_ENV="preview";
 process.env.FREEDOM_TEST_ENABLED="0";
 process.env.K360_BANK_ENABLED="1";
 process.env.K360_TRANSFER_OPERATOR_EMAIL="reviewer@example.org";
 process.env.K360_BANK_DETAILS_RU="Fixture RU";
 process.env.K360_BANK_DETAILS_EN="Fixture EN";
 const cloud=await load();
 const calls=[];
 class MockMail {emails={send:async (body,options)=>{calls.push({body,options});return {data:{id:"mock"}}}}}
 const access=await import("../lib/travel/access.mjs");
 const fake={"server-only":{},resend:{Resend:MockMail},"./cloud":cloud,"./access.mjs":access,
  "./demo.mjs":await import("../lib/travel/demo.mjs"),"../payments/guide.mjs":await import("../lib/payments/guide.mjs")};
 const login=async email=>{
  await cloud.requestLink(email,"transfer-test","https://test.example",true);
  const session=await cloud.confirmLink(mail.at(-1));
  return ()=>cloud.identify(session);
 };
 return {calls,access,login,api:transpile("lib/travel/transfers.ts",fake),fake};
}

test("Transfer requests bind to a verified address, never send preview mail and need one separate manual approval",async t=>{
 const {calls,access,login,api}=await transferFixture(t);
 const email="mapbuyer@example.org";
 const current=await login(email),user=await current();
 const reviewer=await (await login("reviewer@example.org"))();
 assert.equal(api.isTransferOperator(user.uid),false);
 assert.equal(api.isTransferOperator(reviewer.uid),true);
 await assert.rejects(()=>api.requestTransfer(user,"other@example.org","en"),{status:400});
 const [first,retry]=await Promise.all([api.requestTransfer(user,email,"ru"),api.requestTransfer(user,email.toUpperCase(),"en")]);
 assert.deepEqual(first,retry);
 assert.equal(first.preview,true);
 assert.equal(calls.length,0);
 assert.match(first.reference,/^KM-[A-F0-9]{16}$/);
 assert.equal((await current()).account.bankReference,first.reference);
 assert.equal(access.canExplore((await current()).account),false);
 await assert.rejects(()=>api.confirmTransfer(user,email,first.reference),{status:403});
 await assert.rejects(()=>api.confirmTransfer(reviewer,email,"KM-0000000000000000"),{status:409});
 await assert.rejects(()=>api.confirmTransfer(reviewer,"other@example.org",first.reference),{status:409});
 await assert.rejects(()=>api.confirmTransfer(reviewer,"reviewer@example.org",first.reference),{status:403});
 await api.confirmTransfer(reviewer,email,first.reference);
 const activated=(await current()).account;
 assert.equal(activated.bankReference,undefined);
 assert.equal(access.canExplore(activated),true);
 await api.confirmTransfer(reviewer,email,first.reference);
 assert.deepEqual((await current()).account.sale,activated.sale);
 await assert.rejects(()=>api.requestTransfer(user,email,"ru"),{status:409});
});

test("Bank email adapter requires approved details, sends only to the customer and operator and deduplicates retries",async t=>{
 const {calls,login,fake}=await transferFixture(t);
 const email="customer@example.org";
 const user=await (await login(email))();
 let record={id:user.account.id,mode:"demo"};
 fake["./cloud"]={...fake["./cloud"],limit:async()=>{},change:async(path,mutate)=>record=mutate(record)};
 const api=transpile("lib/travel/transfers.ts",fake);
 process.env.VERCEL_ENV="production";
 delete process.env.K360_BANK_DETAILS_RU;
 await assert.rejects(()=>api.requestTransfer(user,email,"ru"),{status:503});
 assert.equal(calls.length,0);
 process.env.K360_BANK_DETAILS_RU="Fixture RU";
 const request=await api.requestTransfer(user,email,"ru");
 assert.deepEqual(await api.requestTransfer(user,email,"ru"),request);
 assert.equal(calls.length,2);
 assert.equal(calls[0].body.to,email);
 assert.match(calls[0].body.text,/1300 KGS/);
 assert.match(calls[0].body.text,/Fixture RU/);
 assert.equal(calls[1].body.to,"reviewer@example.org");
 assert.ok(calls.every(c=>c.options.idempotencyKey.endsWith(request.reference)&&c.body.text.includes(request.reference)));
 assert.equal(record.sale,undefined);
});
