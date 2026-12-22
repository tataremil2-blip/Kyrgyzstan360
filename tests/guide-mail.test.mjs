import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import vm from "node:vm";
import ts from "typescript";
const require=createRequire(import.meta.url);
const src=p=>readFileSync(new URL("../"+p,import.meta.url),"utf8");
const run=(p,ctx)=>{
  const out={};
  vm.runInNewContext(ts.transpileModule(src(p),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:out,Request,Response,URL,AbortSignal,console,process:{cwd:process.cwd,env:{VERCEL_ENV:"production",RESEND_API_KEY:"mock",RESEND_FROM_EMAIL:"Kyrgyzstan360 <travel@kyrgyzstan360.com>"}},...ctx});
  return out;
};
const reader={status:"active",email:"reader@example.invalid",stop_key:"unsubscribe-id"};
const job={id:"mock",locale:"en",step:1};
const mod=run("lib/email-leads/guide.ts",{require:n=>n.startsWith("node:")?require(n):{}});
test("series requires confirmation, expiry and revocation prevent sending",()=>{
  for(const step of [1,2,3,4]){
    for(const status of ["guide_only","unsubscribed","pending","active"])
      assert.equal(mod.canSend({...job,step},{...reader,status}),status==="active");
  }
  const pending={status:"pending",confirmation:job.id,requested_at:new Date().toISOString()};
  assert.equal(mod.canSend({...job,step:0},pending),true);
  assert.equal(mod.canSend({...job,step:0},{...pending,requested_at:"2020-01-01"}),false);
  assert.equal(mod.canSend({...job,step:0},{...pending,confirmation:"other"}),false);
});
test("all languages have one-click unsubscribe, only confirmation contains activation, no offers in standalone PDF",()=>{
 for(const locale of ["ru","en","it","fr"]) for(const step of [-1,0,1,2,3,4]){
   const m=mod.message({...job,step,locale},reader);
   if (step === -1 || step === 1) {
     assert.match(m.subject,/2–3/);
     assert.match(m.text,{ru:/пять маршрутов/,it:/cinque itinerari/,fr:/cinq itinéraires/,en:/five itineraries/}[locale]);
     assert.doesNotMatch(m.text,/USD|KGS|сомов|Oak Park|Дубовый парк/);
   }
   assert.ok(m.headers["List-Unsubscribe"].includes("lang="+locale+"&stop=unsubscribe-id"));
   if(locale==="fr"){
     for(const body of [m.text,m.html]){
       assert.match(body,/Me désabonner/);
       if(step>=2)assert.ok(body.includes("kyrgyzstan360.com/fr/"));
     }
     if(step===0)assert.match(m.text,/lang=fr&confirm=mock/);
   }
   if(locale==="it"){
     assert.match(m.text,/Annulla l’iscrizione/);
     assert.match(m.html,/Annulla l’iscrizione/);
     if(step===0)assert.match(m.text,/lang=it&confirm=mock/);
     if(step>=2)assert.ok(m.text.includes("kyrgyzstan360.com/it/"));
   }
   assert.match(m.text,/stop=unsubscribe-id/);
   assert.match(m.html,/stop=unsubscribe-id/);
   assert.equal(m.text.includes("confirm=mock"),step===0);
   assert.equal(m.text.includes("/journeys/"),step===2);
   assert.equal(m.text.includes("/guide-book"),step===3);
   assert.equal(m.text.includes("/plan-your-trip"),step===4);
   assert.equal(m.text.includes("utm_campaign=mini_guide"),step>=2);
   assert.doesNotMatch(m.text,/confirm=[^ ]*utm_|stop=[^ ]*utm_/);
 }
});
test("French readers get the French PDF, including in preview", async()=>{
  const pdf=await mod.guideAttachment("fr");
  assert.equal(pdf.filename,"Kyrgyzstan360-Mini-Guide-FR.pdf");
  const bytes=Buffer.from(pdf.content,"base64");
  assert.equal(bytes.subarray(0,5).toString(),"%PDF-");
  assert.deepEqual(bytes,readFileSync(new URL("../lib/email-leads/Kyrgyzstan360-Mini-Guide-FR.pdf",import.meta.url)));
  assert.notEqual(pdf.content,(await mod.guideAttachment("en")).content);
});
test("the Italian attachment uses the real PDF and unsupported languages fall back to English", async()=>{
  const pdf=await mod.guideAttachment("it");
  assert.equal(pdf.filename,"Kyrgyzstan360-Mini-Guide-IT.pdf");
  const bytes=Buffer.from(pdf.content,"base64");
  assert.equal(bytes.subarray(0,5).toString(),"%PDF-");
  assert.ok(bytes.includes("Kirghizistan"));
  assert.equal((await mod.guideAttachment("../bad")).filename,"Kyrgyzstan360-Mini-Guide-EN.pdf");
});
test("mail worker packages real PDF only for guide jobs and records accepted receipt",async()=>{
 const messages=[],records=[];
 const db={rpc(name,params){if(name==="claim_guide")return {data:[{...job,step:params.job,locale:params.job===1?"ru":"en"}]};records.push([name,params]);return {};},
 from(table){this.table=table;return this;},limit(){return this;},select(){return this;},eq(){return this;},is(){return this;},maybeSingle(){return this.table==="book_orders"?{data:null}:{data:{guide_subscribers:reader}};}};
 const worker=run("lib/email-leads/guide.ts",{require:n=>n.startsWith("node:")?require(n):{database:()=>db},
 fetch:async(url,opts)=>{assert.equal(url,"https://api.resend.com/emails");messages.push(JSON.parse(opts.body));return Response.json({id:"mock-receipt"});}});
 for(const n of [-1,1,2,3,4])await worker.deliverGuide(n);
 for(const [i,m] of messages.entries()){
   if(i<2)assert.equal(Buffer.from(m.attachments[0].content,"base64").subarray(0,5).toString(),"%PDF-");
   else assert.equal(m.attachments,undefined);
 }
 assert.match(messages[0].attachments[0].filename,/EN.pdf$/);
 assert.match(messages[1].attachments[0].filename,/RU.pdf$/);
 assert.equal(records.length,5);
});
test("mail scanners cannot confirm via GET, cross-origin confirmation rejected, unsubscribe accepts one-click POST",async()=>{
 const calls=[];
 const api=run("app/api/guide/route.ts",{require:()=>({database:()=>({rpc:(name,args)=>{calls.push(args);return {data:"ok"};}}),after:()=>{}})});
 const base="https://www.kyrgyzstan360.com", url=base+"/api/guide?confirm=12345678-1234-1234-1234-123456789abc";
 assert.equal((await api.GET(new Request(url))).status,200);
 assert.equal((await api.POST(new Request(url,{method:"POST"}))).status,400);
 assert.equal(calls.length,0);
 assert.equal((await api.POST(new Request(url,{method:"POST",headers:{origin:base}}))).status,200);
 assert.equal((await api.POST(new Request(url.replace("confirm","stop"),{method:"POST"}))).status,200);
 assert.deepEqual(calls.map(c=>c.stop_mail),[false,true]);
});

test("Italian confirmation, errors and unsubscribe stay in Italian", async()=>{
 const api=run("app/api/guide/route.ts",{require:()=>({database:()=>({rpc:()=>({data:"ok"})}),after:()=>{}})});
 const origin="https://www.kyrgyzstan360.com";
 const url=origin+"/api/guide?lang=it&confirm=12345678-1234-1234-1234-123456789abc";
 const get=await (await api.GET(new Request(url))).text();
 assert.ok(get.includes('<html lang="it">'));
 assert.match(get,/Conferma l’iscrizione/);
 const post=async (address,headers)=> (await api.POST(new Request(address,{method:"POST",headers}))).text();
 assert.match(await post(url),/Il link non è valido/);
 const confirmed=await post(url,{origin});
 assert.match(confirmed,/Iscrizione confermata/);
 assert.ok(confirmed.includes('href="/it/guide-book"'));
 assert.match(await post(url.replace("confirm","stop")),/Iscrizione annullata/);
});

test("French readers can confirm or unsubscribe in French and return to the French guide", async()=>{
 const api=run("app/api/guide/route.ts",{require:()=>({database:()=>({rpc:()=>({data:"ok"})}),after:()=>{}})});
 const origin="https://www.kyrgyzstan360.com";
 const url=origin+"/api/guide?lang=fr&confirm=12345678-1234-1234-1234-123456789abc";
 const get=await (await api.GET(new Request(url))).text();
 assert.ok(get.includes('<html lang="fr">'));
 assert.match(get,/Confirmer mon inscription/);
 const post=async (address,headers)=> (await api.POST(new Request(address,{method:"POST",headers}))).text();
 assert.match(await post(url),/Ce lien est invalide/);
 const confirmed=await post(url,{origin});
 assert.match(confirmed,/Votre inscription est confirmée/);
 assert.ok(confirmed.includes('href="/fr/guide-book"'));
 assert.match(await post(url.replace("confirm","stop")),/Votre désabonnement est confirmé/);
});

test("newsletter confirmation never includes the ticket and honours browser consent",async()=>{
 const origin="https://www.kyrgyzstan360.com";
 const secret="12345678-1234-1234-1234-123456789abc";
 const url=origin+"/api/guide?lang=ru&confirm="+secret;
 let used=false;
 const api=run("app/api/guide/route.ts",{crypto:{randomUUID:()=>"nonce-test"},process:{env:{VERCEL_ENV:"production",NEXT_PUBLIC_GA_MEASUREMENT_ID:"G-TEST"}},
   require:()=>({database:()=>({rpc:()=>{if(used)return {data:null};used=true;return {data:"ok"};}}),after:()=>{}})});
 const post=()=>api.POST(new Request(url,{method:"POST",headers:{origin}}));
 assert.doesNotMatch(await (await api.GET(new Request(url))).text(),/newsletter_confirmed/);
 const html=await (await post()).text();
 assert.ok(!html.includes(secret));
 assert.doesNotMatch(await (await post()).text(),/newsletter_confirmed/);
 const script=html.split('<script nonce="nonce-test">')[1].split("</script>")[0];
 for(const choice of ["accepted","rejected",null]){
   const window={}, scripts=[];
   const location={origin};
   vm.runInNewContext(script,{window,location,history:{replaceState:()=>{}},localStorage:{getItem:()=>choice},document:{createElement:()=>({}),head:{append:e=>scripts.push(e)}}});
   assert.equal(scripts.length,choice==="accepted"?1:0);
   assert.equal((window.dataLayer||[]).filter(e=>e[1]==="newsletter_confirmed").length,scripts.length);
 }
});

for(const locale of ["en","fr"])test("paid guide buyers get an offline tip without another purchase link in "+locale,async()=>{
 let message;
 const db={rpc(name){return name==="claim_guide"?{data:[{...job,step:3,locale}]}:{};},from(table){this.table=table;return this;},limit(){return this;},select(){return this;},eq(){return this;},is(){return this;},maybeSingle(){return this.table==="book_orders"?{data:{id:"paid"}}:{data:{guide_subscribers:reader}};}};
 const worker=run("lib/email-leads/guide.ts",{require:n=>n.startsWith("node:")?require(n):{database:()=>db},fetch:async(url,opts)=>{message=JSON.parse(opts.body);return Response.json({id:"mock"});}});
 await worker.deliverGuide("job");
 assert.match(message.text,locale==="fr"?/hors connexion/:/offline/);
 assert.doesNotMatch(message.text+message.html,/guide-book|utm_content=guidebook/);
 assert.match(message.html,/stop=unsubscribe-id/);
});
