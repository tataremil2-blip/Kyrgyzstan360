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
const tourGeometry=load('lib/trip-pdf/tour-routes.ts');
const render=load('lib/trip-pdf/render.ts',{'./tour-routes':tourGeometry});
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
 const api=load('app/api/route-pdf/route.ts',{'@/lib/trip-pdf/render':render,'@/lib/trip-pdf/access':{hasPaidPdfAccess:()=>true},'@vercel/firewall':{checkRateLimit:async()=>({rateLimited:false})}},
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

test('All seven commercial tours have verified catalogue stops and full bilingual programs',async()=>{
 const tours=require('../lib/trip-pdf/tour-routes.json');
 assert.deepEqual(tours.map(r=>r.days.length),[3,3,3,3,8,6,8]);
 for(const tour of tours){
  for(const lang of ['ru','en']){
   const plan=render.resolveTrip({lang,tour:tour.id});
   assert.equal(plan.guide.days.length,tour.days.length);
   assert.deepEqual(plan.ids,tour.days.flatMap(day=>day.ids).filter((id,i,ids)=>id!==ids[i-1]));
   assert.ok(plan.guide.days.every(d=>d[lang].includes(lang==='ru'?'Ночёвка:':'Overnight:')));
   for (const d of tour.days) assert.ok(d.title[lang]&&d.description[lang]&&d.overnight[lang]);
  }
  const pdf=await PDFDocument.load(await render.renderTrip(render.resolveTrip({lang:'ru',tour:tour.id})));
  assert.ok(pdf.getPageCount()>=3);
 }
 assert.equal(render.resolveTrip({lang:'ru',tour:'unknown'}),null);
 assert.equal(render.resolveTrip({lang:'ru',tour:tours[0].id,stops:['bishkek']}),null);
});

test('Commercial maps and PDFs reuse the complete KyrgyzMap road network with real approach gaps',()=>{
 const {tourRoutes,tourStopIds,tourRoadSegments,tourRoad}=tourGeometry;
 for(const tour of tourRoutes){
  for(const ids of [tourStopIds(tour),...tour.days.map(d=>d.ids)]){
   const segments=tourRoadSegments(ids);
   assert.equal(segments.length,Math.max(0,ids.length-1));
   for(const segment of segments){
    assert.ok(segment.road?.length>=2,tour.id+' '+segment.from+'/'+segment.to);
    assert.ok(segment.road.every(p=>p.length===2&&p.every(Number.isFinite)));
   }
  }
 }
 assert.ok(tourRoadSegments(['naryn','kel-suu'])[0].gaps.length>0);
 assert.ok(tourRoadSegments(['bishkek','ak-sai-canyons'])[0].gaps.length>0);
 assert.deepEqual(tourRoad('bishkek','karakol'),tourRoad('karakol','bishkek').slice().reverse());
 assert.equal(tourRoadSegments(['bishkek','burana'])[0].road,undefined);
});

test('Paid PDF exports fail closed for both download and email until purchase verification exists',async()=>{
 const access=load('lib/trip-pdf/access.ts');
 const api=load('app/api/route-pdf/route.ts',{'@/lib/trip-pdf/access':access,'@/lib/trip-pdf/render':{resolveTrip:()=>assert.fail('must not resolve unpaid PDF')},'@vercel/firewall':{}});
 for(const action of ['download','send']){
  const body=JSON.stringify({action,lang:'en',tour:'ski-weekend-almaty',paid:true});
  const result=await api.POST(new Request('https://example.org/api/route-pdf',{method:'POST',body,headers:{origin:'https://example.org','content-type':'application/json','content-length':String(Buffer.byteLength(body)),cookie:'paid=true'}}));
  assert.equal(result.status,403);assert.equal((await result.json()).code,'FULL_ACCESS_REQUIRED');assert.equal(result.headers.get('cache-control'),'no-store');
 }
});
