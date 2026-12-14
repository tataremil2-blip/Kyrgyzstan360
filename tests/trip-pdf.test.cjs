const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),path=require('node:path');
const {createRequire}=require('node:module');
const {PDFDocument}=require('pdf-lib');
function load(file,stub={},globals={}){
 const filename=path.resolve(file),local=createRequire(filename);
 const code=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
 const exports={};
 new Function('exports','require',...Object.keys(globals),code)(exports,name=>stub[name]??local(name),...Object.values(globals));
 return exports;
}
const render=load('lib/trip-pdf/render.ts');
const catalog=require('../lib/trip-pdf/catalog.json');
test('All guidebook stops and days export in order',async()=>{
 for(const guide of catalog.guides){
  const plan=render.resolveTrip({lang:'ru',guide:guide.id});
  assert.deepEqual(plan.ids,guide.days.flatMap(day=>day.ids).filter((id,i,ids)=>id!==ids[i-1]));
  const pdf=await PDFDocument.load(await render.renderTrip(plan));
  assert.ok(pdf.getPageCount()>=2+Math.ceil(plan.ids.length/6));
 }
});
test('Unknown or empty selections are rejected and return visits are retained',()=>{
 const trip=['bishkek','issyk-kul-hot-springs','bishkek']; assert.deepEqual(render.resolveTrip({lang:'en',stops:trip}).ids,trip);for(const stops of [[],['bad'],['constructor']])assert.equal(render.resolveTrip({lang:'en',stops}),null);
});
test('Only verified recipients receive a server-generated PDF payload',async()=>{
 const origin='https://example.org',email='traveler@example.org';
 let attachment,allow=false;
 const api=load('app/api/route-pdf/route.ts',{'@/lib/trip-pdf/render':render,'@vercel/firewall':{checkRateLimit:async()=>({rateLimited:false})}},
 {process:{env:{TURNSTILE_SECRET_KEY:'test',RESEND_API_KEY:'test',RESEND_FROM_EMAIL:'test@example.org',APP_BASE_URL:origin,VERCEL_ENV:'production'}},
 fetch:async(url,opt)=>{
  if(url.includes('siteverify'))return Response.json({success:allow,action:'trip_pdf',hostname:'example.org'});
  assert.equal(url,'https://api.resend.com/emails');
  const data=JSON.parse(opt.body);assert.deepEqual(data.to,[email]);
  attachment=Buffer.from(data.attachments[0].content,'base64');return Response.json({id:'mock'});
 }});
 const body=JSON.stringify({action:'send',lang:'en',stops:['burana','bishkek'],email,token:'mock'});
 const send=()=>api.POST(new Request(origin+'/api/route-pdf',{method:'POST',body,headers:{origin,'content-type':'application/json','content-length':String(Buffer.byteLength(body)),'x-vercel-forwarded-for':'192.0.2.1'}}));
 assert.equal((await send()).status,403);assert.equal(attachment,undefined);
 allow=true;assert.equal((await send()).status,200);
 assert.equal((await PDFDocument.load(attachment)).getPageCount(),2);
});
