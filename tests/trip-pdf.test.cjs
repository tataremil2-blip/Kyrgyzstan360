const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript'),path=require('node:path');
const {createRequire}=require('node:module');
const {PDFDocument,PDFName,PDFDict,decodePDFRawStream}=require('pdf-lib');
const QR=require('qrcode');
function load(file,stub={},globals={}){
 const filename=path.resolve(file),local=createRequire(filename);
 const code=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
 const exports={};
 new Function('exports','require',...Object.keys(globals),code)(exports,name=>stub[name]??local(name),...Object.values(globals));
 return exports;
}
const tourGeometry=load('lib/trip-pdf/tour-routes.ts');
const schedule=load('lib/trip-budget/schedule.ts');
const booking=load('lib/trip-budget/booking.ts');
const nights=load('lib/trip-budget/overnights.ts',{'./schedule':schedule,'./booking':booking});
const labels=load('lib/trip-budget/stay-labels.ts');
const costs=load('lib/trip-pdf/budget.ts',{'../trip-budget/overnights':nights,'../trip-budget/stay-labels':labels,'../trip-budget/booking':booking});
const render=load('lib/trip-pdf/render.ts',{'./tour-routes':tourGeometry,'./budget':costs});
const catalog=require('../lib/trip-pdf/catalog.json');
const {calculateBudget}=load('lib/trip-budget/engine.ts');
const {defaultRates}=load('lib/trip-budget/default-rates.ts');

test('The traveller PDF itemises the selected trip and reconciles nights, daily costs and deposit',async t=>{
 const {PDFPage}=require('pdf-lib');
 const draw=PDFPage.prototype.drawText,printed=[];
 t.mock.method(PDFPage.prototype,'drawText',function(str,options){
   printed.push(str.replaceAll('\u00a0',' '));
   assert.ok(options.y>=20 && options.y<=810);
   return draw.call(this,str,options);
 });
 const ids='bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek'.split(',');
 const plan=render.resolveTrip({lang:'ru',stops:ids});
 const input=schedule.scheduleFor(ids);
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
   {fetch:async()=>{throw Error('Roads must be local')}});
 const legs=await travelRoads(ids);
 const estimate=calculateBudget(ids,legs.reduce((n,s)=>n+s.meters,0),input,defaultRates);
 const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,undefined,{input,estimate}));
 checkStopLinks(pdf,ids,require('../lib/travel/self-drive-loop.json').days.slice(0,-1).map(d=>d.booking));
 assert.ok(printed.includes('7 ноч. × 4 чел. × 30 USD'));
 assert.ok(printed.includes('8 дн. × 4 чел. × 25 USD'));
 assert.equal(printed.filter(s=>s==='Погранпропуск').length,1);
 const daily=printed.slice(printed.indexOf('Расходы по дням'),printed.indexOf('Ежедневные расходы за всю поездку'));
 assert.deepEqual(daily.filter(s=>['Чон-Кемин','Сон-Куль','Таш-Рабат','Кок-Кия у Кёль-Суу','Нарын','Каджи-Сай','Каракол'].includes(s)),
   ['Чон-Кемин','Сон-Куль','Таш-Рабат','Кок-Кия у Кёль-Суу','Нарын','Каджи-Сай','Каракол']);
 assert.equal(daily.filter(s=>s==='120').length,7);
 assert.equal(daily.filter(s=>s==='360').length,7);
 assert.deepEqual(daily.slice(-6),['08','Конец поездки','—','100','140','240']);
 for(const usd of [estimate.self,estimate.budget,estimate.deposit,2760])
   assert.ok(printed.includes(usd.toLocaleString('ru-RU').replaceAll('\u00a0',' ')+' USD'));
});

function budgetPages(ids,rates){
 const headers=[],pages=[];
 const layout={font:{widthOfTextAtSize:(s,size)=>s.length*size*.59},link:(uri,x,y,w,h)=>{
   assert.equal(new URL(uri).origin,'https://www.booking.com');
   assert.ok(y>=40 && y+h<=670 && x>=34 && x+w<=246);
 },heading:h=>{
   headers.push(h);
   const entries=[];pages.push(entries);
   return {drawRectangle(){},drawText(str,{x,y,size}){
     assert.ok(y>=40 && y<=730 && x>=33.9 && x+str.length*size*.59<=561.01,str);
     entries.push(str.replaceAll('\u00a0',' '));
   }};
 }};
 const run=(input,meters,lang='en',stays)=>{
   headers.length=pages.length=0;
   const estimate=calculateBudget(ids,meters,input,rates);
   if(stays)estimate.stays=stays;
   costs.renderBudget(layout,{input,estimate},lang,ids);
   return pages.flat().join(' ');
 };
 return {run,headers};
}

test('PDF orders measured and unconfirmed stays between visits and keeps fixed-day gaps',()=>{
 const {run}=budgetPages(['bishkek','osh','bishkek'],defaultRates);
 const stays={stopNights:[0,1,1],via:[
   {after:0,key:'private-1',km:221.6,label:{en:'Village A',ru:'Село А'},count:2},
   {after:0,key:'private-2',km:440,label:null,count:1},
   {after:1,key:'private-3',km:800,label:{en:'Village B',ru:'Село Б'},count:1},
   {after:1,key:'private-4',km:990,label:{en:'Removed',ru:'Удалено'},count:0},
 ]};
 for(const lang of ['en','ru']){
   const ru=lang==='ru';
   const text=run({days:8},1100000,lang,stays);
   assert.match(text,/GeoNames .*CC BY 4.0/);
   const title=ru?'Где ночуем · км от старта':'Overnight · km from start';
   assert.ok(text.includes(title));
   const daily=text.slice(text.indexOf(title));
   const a=ru?'Село А · 222 км':'Village A · 222 km';
   const b=ru?'Село Б · 800 км':'Village B · 800 km';
   const unknown=ru?'По пути · Место уточняется · 440 км':'On the way · To be confirmed · 440 km';
   const expected=[a,a,unknown,catalog.points.osh[lang],b,catalog.points.bishkek[lang],
     ru?'Место не выбрано':'To be chosen',ru?'Конец поездки':'End of trip'];
   let pos=0;
   for(const label of expected){
     const found=daily.indexOf(label,pos);
     assert.ok(found>=pos,label+' in '+daily);
     pos=found+label.length;
   }
   assert.doesNotMatch(text,/private-|Removed|Удалено|undefined|NaN/);
 }
});

test('Daily PDF links use actual place names for each assigned night and skip missing and removed stays', async()=>{
 const ids=['bishkek','osh','bishkek'];
 const input={days:7,stopNights:[0,1,0]};
 const estimate=calculateBudget(ids,1100000,input,defaultRates);
 estimate.stays={stopNights:input.stopNights,via:[
   {after:0,key:'1527322',km:210,label:{en:'Suusamyr',ru:'Суусамыр'},count:2},
   {after:0,key:'gap-99',km:420,label:null,count:1},
   {after:1,key:'1528005',km:730,label:{en:'Kazarman',ru:'Казарман'},count:1},
   {after:1,key:'1527592',km:990,label:{en:'Naryn',ru:'Нарын'},count:0},
 ]};
 for(const lang of ['en','ru','it']){
   const plan=render.resolveTrip({lang,stops:ids});
   const pdf=await PDFDocument.load(await render.renderTrip(plan,[],undefined,{input,estimate}));
   const places=['Suusamyr','Suusamyr','Osh','Kazarman'];
   checkStopLinks(pdf,ids,places.map(name=>'https://www.booking.com/searchresults.html?ss='+
     encodeURIComponent(name+', Kyrgyzstan')));
 }
});

test('Trips ending with a stay include the last Booking link, even on a single day',async()=>{
 const ids=['bishkek','osh','bishkek'];
 const {run}=budgetPages(ids,defaultRates);
 for(const count of [1,4]){
   const input={daysByNights:true,stopNights:[0,count,0]};
   const estimate=calculateBudget(ids,1100000,input,defaultRates);
   const text=run(input,1100000);
   assert.match(text,/Overnight stop/);
   assert.doesNotMatch(text,/End of trip|To be chosen/);
   const plan=render.resolveTrip({lang:'en',stops:ids});
   const pdf=await PDFDocument.load(await render.renderTrip(plan,[],undefined,{input,estimate}));
   checkStopLinks(pdf,ids,Array(count).fill('https://www.booking.com/searchresults.html?ss='+
     encodeURIComponent('Osh, Kyrgyzstan')));
 }
});

test('Published camp labels and programme towns print without mileage or town attribution',()=>{
 const ids='bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek'.split(',');
 const input=schedule.scheduleFor(ids);
 const stays={stopNights:input.stopNights,stopLabels:{8:{en:'Kok-Kiya near Kel-Suu',ru:'Кок-Кия у Кёль-Суу'}},
   via:['naryn','kadji-sai','karakol'].map((id,i)=>({after:i+8,key:'programme',km:0,label:catalog.points[id],count:1}))};
 const {run}=budgetPages(ids,defaultRates);
 const text=run(input,1668000,'en',stays);
 const daily=text.slice(text.indexOf('Overnight stop'));
 assert.match(daily,/Kok-Kiya near Kel-Suu .*Naryn .*Kaji-Sai .*Karakol .*End of trip/);
 assert.doesNotMatch(text,/GeoNames|On the way|programme|To be chosen/);
});

test('Unknown roads preserve intermediate nights without inventing a town or a distance',()=>{
 const {run}=budgetPages(['bishkek','osh','bishkek'],defaultRates);
 const stays={missing:true,stopNights:[0,1,0],via:[
   {after:1,key:'private-1',km:0,label:null,count:1},
   {after:0,key:'private-2',km:0,label:null,count:1},
 ]};
 const text=run({days:4},null,'en',stays);
 assert.match(text,/On the way · To be confirmed .*Osh .*On the way · To be confirmed .*End of trip/);
 assert.doesNotMatch(text,/GeoNames|private-|0 km|To be chosen/);
});

test('Guided PDFs, currency, missing roads and long custom service names stay inside the printable area',()=>{
 const rates={...defaultRates,guide:213.21,guideStay:79.09,reserve:3333,profit:4444,commission:5555};
 const {run,headers}=budgetPages(['bishkek','burana'],rates);
 const guided={mode:'guided',days:3,stopNights:[0,1],stayCount:2,room:35,food:false,pickupKm:10,returnKm:15};
 const en=run(guided,150000);
 assert.match(en,/Car with driver-guide/);
 assert.match(en,/2 nights × 2 people × 35 USD/);
 assert.match(en,/1,056.9 USD/);
 assert.match(en,/To be chosen/);
 assert.doesNotMatch(en,/213\.21|79\.09|profit|commission|deposit|rental/i);
 assert.ok(en.includes('305.63') && en.includes('305.64'));
 const ruMoney=run({currency:'KGS',days:2,food:false,lodging:false,ticket:5,entry:10,insurance:2,delivery:4},87500);
 assert.match(ruMoney,/90,825 KGS/);
 assert.match(ruMoney,/4 people × 437.5 KGS/);
 assert.match(ruMoney,/Delivery & return/);
 const unknown=run(guided,null);
 assert.match(unknown,/Some road distances are missing/);
 assert.doesNotMatch(unknown,/Group total 0 KGS|Group total 0 USD|NaN|undefined/);
 rates.activities=Array.from({length:64},(_,i)=>({id:'long-'+i,kind:'ticket',unit:'group',price:1,places:['burana'],
   label:{ru:'Билет',en:'Ticket '+i+' '+'X'.repeat(78)},selected:true}));
 const long=run({days:365,start:'2028-01-01',stopNights:[3,2]},10000);
 assert.equal((long.match(/Ticket \d+ /g)??[]).length,64);
 assert.equal((long.match(/End of trip/g)??[]).length,1);
 assert.ok(headers.filter(s=>s==='Daily expenses').length>10);
});

test('PDF passenger costs and bundled transport match the selected party and daily totals',()=>{
 const rates={...defaultRates,guide:213.21,secondDriver:171.32,guideStay:79.09};
 const {run}=budgetPages(['bishkek','sonkol'],rates);
 const trip={mode:'guided',days:2,ticket:5,entry:10,pickupKm:25};
 assert.match(run({...trip,travelers:5},150000),/5 people · 1 jeep with driver/);
 const en=run({...trip,travelers:6},150000);
 assert.match(en,/6 people · 2 jeeps with drivers/);
 assert.match(en,/175 km per vehicle · fuel included 1,165\.42/);
 assert.match(en,/1 night × 6 people × 30 USD 180/);
 assert.match(en,/2 days × 6 people × 25 USD 300/);
 assert.match(en,/6 people × 50 USD 300/);
 assert.match(en,/6 people × 5 USD 30/);
 assert.match(en,/180 150 582\.71 912\.71/);
 assert.match(en,/— 150 582\.71 732\.71/);
 assert.equal(en.match(/Group total 1,985\.42 USD/g)?.length,3);
 assert.doesNotMatch(en,/213\.21|171\.32|79\.09|deposit|rental/i);
 const ru=run({...trip,travelers:10,stayCount:8,foodCount:7,activities:{horse:{count:3}}},150000,'ru');
 assert.match(ru,/10 чел. · 2 джипа с водителями/);
 assert.match(ru,/1 ноч. × 8 чел. × 30 USD 240/);
 assert.match(ru,/2 дн. × 7 чел. × 25 USD 350/);
 assert.match(ru,/3 чел. × 50 USD 150/);
 assert.match(ru,/10 чел. × 5 USD 50/);
 assert.match(ru,/Всего за группу 1 965,42 USD/);
});

test('Large parties get guided transport on request and a separate one-car self-drive estimate',()=>{
 const {run}=budgetPages(['bishkek','burana'],defaultRates);
 const guided={mode:'guided',travelers:11,days:2};
 const en=run(guided,87500);
 assert.equal(en.match(/Group total On request/g)?.length,3);
 assert.match(en,/11 people · Transport on request/);
 assert.match(en,/330 275 On request On request/);
 assert.doesNotMatch(en,/missing|To confirm|split transport|Group total [0-9]|NaN|undefined/);
 const ru=run(guided,87500,'ru');
 assert.match(ru,/Всего за группу По запросу/);
 assert.doesNotMatch(ru,/Пробег известен|Уточняется|Всего за группу [0-9]/);
 const self=run({...guided,mode:'self'},87500);
 assert.match(self,/11 people · 1 rental car/);
 assert.match(self,/check that everyone and their luggage will fit/);
 assert.match(self,/Budget incl. deposit 1,880 USD/);
 assert.doesNotMatch(self,/on request|driver-guide/i);
});

test('Almaty ski weekends allow for checkpoint hours on both legs across the tour page, map and PDF',()=>{
 const {weekendCopy}=load('lib/winter-weekends.ts');
 const tour=tourGeometry.getTourRoute('ski-weekend-almaty');
 for(const lang of ['ru','en']){
  const page=weekendCopy(tour.id,lang),evening=lang==='ru'?/вечером/i:/evening/i;
  assert.doesNotMatch(page.subtitle+' '+page.days[0][1],evening);
  assert.match(weekendCopy('ski-weekend-bishkek',lang).subtitle,evening);
  for(const index of [0,2]){
   assert.match(page.days[index][1],lang==='ru'?/КПП/:/border/);
   assert.equal(tour.days[index].description[lang],page.days[index][1]);
  }
 }
});
test('Guide advice includes transit passes in both directions without changing stops',()=>{
 const {guideAdvice}=require('../lib/travel/guide-access.mjs');
 const names=ids=>guideAdvice(tourGeometry.withTransit(ids)).map(note=>note.place.ru);
 for(const [a,b,name] of [
  ['almaty','karakol','Кеген — Каркыра'],['almaty','karakol-ski-base','Кеген — Каркыра'],
  ['naryn','barskoon-waterfall','Перевал Тосор'],['naryn','kadji-sai','Перевал Тосор']
 ]){
   assert.deepEqual(names([a,b]),[name]);assert.deepEqual(names([b,a]),[name]);
   assert.deepEqual(names([a,b,a]),[name]);
 }
 assert.deepEqual(names(['almaty','korday-border','bishkek','tosor']),[]);
 const day=tourGeometry.getTourRoute('individual').days[3];
 assert.deepEqual(day.ids,['naryn','eki-naryn','tosor-pass','tosor']);assert.deepEqual(names(day.ids),['Перевал Тосор']);
 assert.deepEqual(names(['enilchek','enilchek-hot-adit','enilchek-hot-springs']),['Чон-Ашуу и Энильчек']);
});

test('Map PDF prints the guide advice once per area in RU and EN with the original QR destinations',async t=>{
 const {PDFPage}=require('pdf-lib');
 const draw=PDFPage.prototype.drawText, printed=[];
 t.mock.method(PDFPage.prototype,'drawText',function(str,options){
   printed.push(str);
   assert.ok(options.y>=20&&options.y<=810);
   return draw.call(this,str,options);
 });
 for(const lang of ['ru','en']){
   const plan=render.resolveTrip({lang,tour:'group'});
   const pdf=await PDFDocument.load(await render.renderTrip(plan,tourGeometry.tourRoadSegments(plan.ids)));
   checkStopLinks(pdf,plan.ids,plan.tour.days.slice(0,-1).map(d=>d.booking));
   const copy=printed.join(' ');
   assert.match(copy,lang==='ru'?/40 €/:/€40/);
   assert.match(copy,lang==='ru'?/лето.*4×4/:/summer.*4×4/);
   // Tosor now has its own GPS card in addition to the single guide note.
   const gps=printed.indexOf(lang==='ru'?'Остановки и GPS':'Stops & GPS');
   assert.ok(gps>0);
   const tosor=lang==='ru'?'Перевал Тосор':'Tosor Pass';
   assert.equal(printed.slice(0,gps).filter(s=>s===tosor).length,1);
   assert.equal(printed.slice(gps).filter(s=>s===tosor).length,1);
   printed.length=0;
   const crossing=render.resolveTrip({lang,tour:'ski-weekend-almaty'});
   await render.renderTrip(crossing,tourGeometry.tourRoadSegments(crossing.ids));
   assert.match(printed.join(' '),/17:00.*16:00/);
   printed.length=0;
 }
});
function guideLinks(plan){
 return plan.guide?.days.flatMap(day=>day.links?.map(link=>link.url)??[])??[];
}
function checkStopLinks(pdf,ids,bookings=[]){
 const links=pdf.getPages().slice(1).flatMap(page=>
  (page.node.Annots()?.asArray()??[]).map(ref=>pdf.context.lookup(ref,PDFDict)
   .lookup(PDFName.of('A'),PDFDict).get(PDFName.of('URI')).decodeText()));
 assert.deepEqual(links.slice(0,bookings.length),bookings);
 const uris=links.slice(bookings.length);
 assert.deepEqual(uris,ids.map(id=>{
  const {lat,lng}=catalog.points[id]??catalog.tourOnly[id];
  return 'https://www.google.com/maps/search/?api=1&query='+lat+'%2C'+lng;
 }));
 // Inspect the images in the saved PDF, including repeated stops. Match every
 // module and the white quiet zone against the URL on that same GPS card.
 const images=pdf.getPages().slice(1).flatMap(page=>
  page.node.Resources().lookup(PDFName.of('XObject'),PDFDict).entries()
   .map(([,ref])=>pdf.context.lookup(ref)));
 assert.equal(images.length,uris.length);
 for(const [i,image] of images.entries()){
   const matrix=QR.create(uris[i],{errorCorrectionLevel:'M'}).modules;
   const side=image.dict.lookup(PDFName.of('Width')).asNumber();
   const scale=side/(matrix.size+8);
   assert.ok(Number.isInteger(scale)&&scale>=3);
   const pixels=decodePDFRawStream(image).decode();
   assert.equal(pixels.length,side*side*3);
   for(let y=-4;y<matrix.size+4;y++)for(let x=-4;x<matrix.size+4;x++){
     const centre=v=>Math.floor((v+4.5)*scale);
     const black=x>=0&&x<matrix.size&&y>=0&&y<matrix.size&&matrix.get(y,x);
     assert.equal(pixels[(centre(y)*side+centre(x))*3],black?0:255);
   }
 }
}
function coverLinks(pdf){
 return pdf.getPage(0).node.Annots().asArray().map(ref=>pdf.context.lookup(ref,PDFDict)
  .lookup(PDFName.of('A'),PDFDict).get(PDFName.of('URI')).decodeText());
}
test('Offline itineraries keep up to 60 distinct cover markers and restore only the original selection',async t=>{
 const {PDFPage}=require('pdf-lib');
 const circle=PDFPage.prototype.drawCircle,markers=[];
 t.mock.method(PDFPage.prototype,'drawCircle',function(options){
   if(options.size===8.3)markers.push(options);
   return circle.call(this,options);
 });
 const origin='https://preview.example.org';
 const all=Object.keys(catalog.points);
 const samples=[{tour:'ski-weekend-almaty'},{guide:'capital-foothills'},{stops:['bishkek','sonkol','bishkek']}];
 for(let i=0;i<all.length;i+=60)samples.push({stops:all.slice(i,i+60)});
 for(const [i,selection] of samples.entries()){
   const lang=i%2?'ru':'en';
   const plan=render.resolveTrip({lang,...selection});
   markers.length=0;
   const file=await render.renderTrip(plan,[],origin);
   assert.equal(markers.length,new Set(plan.ids).size);
   for(const [index,{x,y}] of markers.entries()){
     assert.ok(x>44&&x<551&&y>256&&y<491);
     assert.ok(markers.slice(0,index).every(p=>Math.hypot(x-p.x,y-p.y)>17));
   }
   const pdf=await PDFDocument.load(file);
   const query=selection.tour?'tour='+selection.tour:selection.guide?'guide='+selection.guide:'itinerary='+plan.ids.join(',');
   assert.deepEqual(coverLinks(pdf),['https://www.openstreetmap.org/copyright',origin+'/'+lang+'/map?'+query,'https://wa.me/996557444225']);
   const photos=pdf.getPage(0).node.Resources().lookup(PDFName.of('XObject'),PDFDict).entries();
   assert.equal(photos.length,1);
   assert.equal(pdf.context.lookup(photos[0][1]).dict.get(PDFName.of('Filter')).toString(),'/DCTDecode');
   checkStopLinks(pdf,plan.ids,plan.tour?.days.slice(0,-1).map(d=>d.booking)??guideLinks(plan));
 }
 const plan=render.resolveTrip({lang:'ru',stops:['bishkek']});
 const pdf=await PDFDocument.load(await render.renderTrip(plan,[],origin+'/?login=private'));
 assert.ok(!coverLinks(pdf).some(link=>link.includes(origin)));
});
test('All guidebook stops and days export in order',async()=>{
 for(const guide of catalog.guides){
  const plan=render.resolveTrip({lang:'ru',guide:guide.id});
  assert.deepEqual(plan.ids,guide.days.flatMap(day=>day.ids).filter((id,i,ids)=>id!==ids[i-1]));
  const pdf=await PDFDocument.load(await render.renderTrip(plan));
  assert.ok(pdf.getPageCount()>=2);
  checkStopLinks(pdf,plan.ids,guideLinks(plan));
 }
});
test('Four three-day guides keep the same two overnight stops, cost estimates and hotel links on the road and in the PDF',async t=>{
 const {PDFPage}=require('pdf-lib');
 const draw=PDFPage.prototype.drawText,printed=[];
 t.mock.method(PDFPage.prototype,'drawText',function(str,opts){
   assert.ok(opts.y>=20&&opts.y<=810);
   printed.push(str);
   return draw.call(this,str,opts);
 });
 const choices={
   'three-ala-archa':['bishkek','alaarcha','alaarchapark.com/ru/booking'],
   'three-chunkurchak':['bishkek','supara-chunkurchak','booking.com/hotel/kg/supara'],
   'silk-road-valley':['bishkek','chong-kemin','Chon-Kemin'],
   'three-issyk-kul':['kadji-sai','karakol','Tosor']
 };
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
   {fetch:async()=>{throw Error('Expected local roads')}});
 assert.deepEqual(catalog.guides.filter(g=>g.days.length===3).map(g=>g.id),Object.keys(choices));
 for(const [id,[one,two,stay]] of Object.entries(choices)){
   for(const lang of ['ru','en']){
     const plan=render.resolveTrip({lang,guide:id});
     const {ids,guide}=plan;
     if(one==='bishkek')assert.deepEqual(guide.days[0].ids,['ala-too','osh-bazaar','bishkek']);
     assert.equal(ids.at(-1),'bishkek');
     const input={...schedule.scheduleFor(ids,guide.days),travelers:2,mode:lang==='ru'?'self':'guided'};
     assert.equal(input.days,3);
     assert.deepEqual(ids.filter((_,i)=>input.stopNights[i]),[one,two]);
     const legs=await travelRoads(ids);
     assert.ok(legs.length===ids.length-1 && legs.every(l=>l.meters>0&&l.road.length));
     const estimate=calculateBudget(ids,legs.reduce((n,l)=>n+l.meters,0),input,defaultRates);
     assert.ok(estimate.guided>0 && estimate.self>0);
     const urls=guideLinks(plan);
     assert.ok(urls.some(url=>url.includes(stay)),id);
     const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,'https://preview.example.org',{input,estimate}));
     const content=printed.join(' ');
     assert.ok(content.includes(lang==='ru'?'Расходы по дням':'Daily expenses'));
     assert.ok(coverLinks(pdf).includes('https://preview.example.org/'+lang+'/map?guide='+id));
     checkStopLinks(pdf,ids,[one,two].map(k=>booking.bookingSearch(k,catalog.points[k].en)).concat(urls));
     printed.length=0;
   }
 }
});
test('Bishkek weekend exports two days, a city overnight, transport options and a verified cost breakdown',async t=>{
 const {PDFPage}=require('pdf-lib');
 const draw=PDFPage.prototype.drawText,printed=[];
 t.mock.method(PDFPage.prototype,'drawText',function(str,opts){
   assert.ok(opts.y>=20&&opts.y<=810);
   printed.push(str);
   return draw.call(this,str,opts);
 });
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
   {fetch:async()=>{throw Error('Expected local roads')}});
 for(const lang of ['en','ru']){
   const plan=render.resolveTrip({lang,guide:'capital-foothills'});
   const {ids,guide}=plan;
   assert.deepEqual(ids,['ala-too','osh-bazaar','bishkek','alaarcha','bishkek']);
   const input=schedule.scheduleFor(ids,guide.days);
   assert.deepEqual(input,{days:2,stopNights:[0,0,1,0,0]});
   const legs=await travelRoads(ids);
   assert.ok(legs.length===4 && legs.every(l=>l.meters>0));
   const estimate=calculateBudget(ids,legs.reduce((n,l)=>n+l.meters,0),input,defaultRates);
   const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,undefined,{input,estimate}));
   const content=printed.join(' ');
   for(const word of lang==='ru'?['Ошский базар','Нават','Восточку','Вкус Востока','Яндекс Go','Расходы по дням']:['Osh Bazaar','Navat','Vostochka','Vkus Vostoka','Yandex Go','Daily expenses'])
     assert.ok(content.includes(word),word);
   for(const price of ['40','250','330'])assert.ok(content.includes(price));
   assert.match(content,lang==='ru'?/для поездки на машине/:/car option/);
   const urls=guideLinks(plan);
   assert.ok(urls.some(url=>url.includes('bishkek.gov.kg/ru/post/31338')));
   assert.ok(urls.includes('https://go.yandex/ru_kg/'));
   assert.ok(urls.every(url=>url.startsWith('https://')));
   checkStopLinks(pdf,ids,[booking.bookingSearch('bishkek','Bishkek'),...urls]);
   printed.length=0;
 }
});
test('Author routes keep their own ID on the cover, including trips with repeated stops',async()=>{
 const origin='https://preview.example.org';
 for(const [i,guide] of require('../lib/travel/emil.json').entries()){
   const lang=i%2?'ru':'en';
   const ids=guide.days.flatMap(d=>d.ids).filter((id,j,all)=>id!==all[j-1]);
   const plan={...render.resolveTrip({lang,stops:ids}),guide};
   const pdf=await PDFDocument.load(await render.renderTrip(plan,tourGeometry.tourRoadSegments(ids),origin));
   assert.ok(coverLinks(pdf).includes(origin+'/'+lang+'/map?guide='+guide.id));
   checkStopLinks(pdf,ids);
 }
});
test('Ala-Archa PDF combines the day and all three GPS links, retaining the return stop',async()=>{
 const author=require('../lib/travel/emil.json').find(g=>g.id==='emil-ala-archa');
 const ids=author.days[0].ids;
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
  {fetch:async()=>assert.fail('Expected stored roads')});
 const legs=await travelRoads(ids);
 for(const lang of ['en','ru']){
  const plan={...render.resolveTrip({lang,stops:ids}),guide:author};
  const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,'https://preview.example.org'));
  assert.ok(coverLinks(pdf).includes('https://preview.example.org/'+lang+'/map?guide='+author.id));
  assert.equal(pdf.getPageCount(),2);
  checkStopLinks(pdf,ids);
 }
 assert.match(render.drivingSummary('fr',ids,legs),/85,3 km.*2 h 15 min sans arrêt/);
 assert.match(render.drivingSummary('it',ids,legs),/85,3 km.*2 h 15 min senza soste/);
 assert.match(render.drivingSummary('ru',ids,legs),/85,3 км.*2 ч 15 мин без остановок/);
 assert.match(render.drivingSummary('en',ids,legs),/85.3 km.*2 hr 15 min without stops/);
 assert.equal(render.drivingSummary('en',ids,[legs[0],{...legs[1],seconds:undefined}]),'85.3 km');
 for(const invalid of [[],legs.slice(1),legs.slice().reverse(),[legs[0],{...legs[1],road:undefined}],
  [legs[0],{...legs[1],meters:NaN}]]){
  assert.equal(render.drivingSummary('en',ids,invalid),'');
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

test('Day headings keep place names and avoid repeating the adjacent day label',()=>{
 assert.equal(tourGeometry.dayHeading('День 7. Конная прогулка'),'Конная прогулка');
 assert.equal(tourGeometry.dayHeading('Day 2 — Naryn'),'Naryn');
 assert.equal(tourGeometry.dayHeading('Friday — travel to Karakol'),'Friday — travel to Karakol');
 for(const tour of tourGeometry.tourRoutes)for(const lang of ['en','ru']){
  for(const day of render.resolveTrip({lang,tour:tour.id}).guide.days){
   assert.doesNotMatch(day[lang],/^(Day|День)\s+\d+/iu);
  }
 }
});
test('All commercial tours have verified catalogue stops and full bilingual programs',async()=>{
 const tours=require('../lib/trip-pdf/tour-routes.json');
 assert.deepEqual(tours.map(r=>r.days.length),[3,3,3,3,8,6,7,10]);
 for(const tour of tours){
  for(const lang of ['ru','en','it','fr']){
   const plan=render.resolveTrip({lang,tour:tour.id});
   assert.equal(plan.guide.days.length,tour.days.length);
   assert.deepEqual(plan.ids,tour.days.flatMap(day=>day.ids).filter((id,i,ids)=>id!==ids[i-1]));
   assert.ok(plan.guide.days.every(d=>d[lang].includes(lang==='ru'?'Ночёвка:':lang==='it'?'Pernottamento:':lang==='fr'?'Nuitée ·':'Overnight:')));
   for (const d of tour.days) assert.ok(d.title[lang]&&d.description[lang]&&d.overnight[lang]);
  }
  const route=render.resolveTrip({lang:'ru',tour:tour.id});
  const pdf=await PDFDocument.load(await render.renderTrip(route));
  checkStopLinks(pdf,route.ids,tour.days.map(d=>d.booking).filter(Boolean));
  assert.ok(pdf.getPageCount()>=3);
 }
 assert.equal(render.resolveTrip({lang:'ru',tour:'unknown'}),null);
 assert.equal(render.resolveTrip({lang:'ru',tour:tours[0].id,stops:['bishkek']}),null);
});

test('Seven-day group route starts in Bishkek and reaches Kok-Kyya through Ak-Muz and Bosogo',async()=>{
 const tour=tourGeometry.getTourRoute('group');
 const ids=tourGeometry.tourStopIds(tour);
 assert.deepEqual(ids,[
  'bishkek','konorchek-access','kochkor','kalmak-ashuu-pass','sonkol','moldo-ashuu-pass','mels-pass',
  'tashrabat','ak-muz','bosogo','kok-kiya','kel-suu','kok-kiya','naryn','eki-naryn','tosor-pass',
  'tosor','skazka-canyon','barskoon-waterfall','seven-bulls','karakol','kyrchyn-gorge','bishkek',
 ]);
 assert.deepEqual(tour.days.slice(0,-1).map(day=>day.ids.at(-1)),['sonkol','tashrabat','kok-kiya','naryn','tosor','karakol']);
 assert.equal(tour.days.at(-1).booking,undefined);
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
  {fetch:async()=>{throw Error('Expected stored roads')}});
 const legs=await travelRoads(ids);
 const pageLegs=tourGeometry.tourRoadSegments(ids);
 for(const [i,leg] of legs.entries()){
  assert.ok(leg.road.length>=2);
  assert.deepEqual(leg.gaps,pageLegs[i].gaps);
  assert.deepEqual(leg.road[0],pageLegs[i].road[0]);
  assert.deepEqual(leg.road.at(-1),pageLegs[i].road.at(-1));
 }
 let index=0;
 for(const day of tour.days){
  const count=day.ids.length-1;
  const meters=legs.slice(index,index+count).reduce((sum,leg)=>sum+leg.meters,0);
  assert.equal(day.km,Math.round(meters/1000));
  index+=count;
 }
 assert.equal(index,legs.length);
 assert.equal(Math.round(legs.reduce((sum,leg)=>sum+leg.meters,0)/1000),1685);
 const scheduleInput=schedule.scheduleFor(ids,tour.days);
 assert.equal(scheduleInput.days,7);
 assert.equal(scheduleInput.stopNights.reduce((a,b)=>a+b,0),6);
});

test('Private tour keeps programme pins out of custom trips and excludes both Kel-Suu approaches from driving costs',async()=>{
 const tour=tourGeometry.getTourRoute('individual');
 const ids=tourGeometry.tourStopIds(tour);
 const intent=load('lib/travel/map-intent.ts');
 assert.deepEqual(intent.publicTourStops(tour.id,-1),ids);
 for(const id of ['kok-kiya','semenovka-gorge']){
   assert.deepEqual(intent.tourPins[id],catalog.tourOnly[id]);
   assert.ok(!Object.hasOwn(catalog.points,id));
   assert.ok(!Object.hasOwn(intent.guestPoints,id));
   assert.equal(intent.mapIntent('place='+id),'');
   assert.equal(intent.mapIntent('itinerary=bishkek,'+id),'');
   assert.equal(render.resolveTrip({lang:'ru',stops:['bishkek',id]}),null);
 }
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},{fetch:async()=>{throw Error('Expected local roads')}});
 const legs=await travelRoads(ids);
 const parking=tourGeometry.pointCoordinates('kok-kiya'),lake=tourGeometry.pointCoordinates('kel-suu');
 const i=ids.indexOf('kel-suu');
 assert.deepEqual(ids.slice(i-1,i+2),['kok-kiya','kel-suu','kok-kiya']);
 for(const [index,leg] of legs.entries()){
   assert.ok(leg.road?.length>=2 && Number.isFinite(leg.meters));
   if(index!==i-1 && index!==i)continue;
   assert.equal(leg.meters,0);
   assert.equal(leg.seconds,0);
   assert.deepEqual(leg.gaps,index===i-1?[[parking,lake]]:[[lake,parking]]);
 }
 const input=schedule.scheduleFor(ids,tour.days);
 const estimate=calculateBudget(ids,legs.reduce((sum,leg)=>sum+leg.meters,0),input,defaultRates);
 assert.equal(estimate.nights,5);
 const bookings=tour.days.slice(0,-1).map(day=>day.booking);
 for(const lang of ['ru','en']){
   const plan=render.resolveTrip({lang,tour:tour.id});
   const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,undefined,{input,estimate}));
   checkStopLinks(pdf,ids,[...bookings,...bookings]);
 }
});

test('Highland loop retains all road legs, daily distances, lodging links and GPS cards in both languages',async t=>{
 const tour=tourGeometry.getTourRoute('highland-loop');
 const ids=tourGeometry.tourStopIds(tour);
 assert.deepEqual(ids,[
  'bishkek','burana','chong-kemin','konorchek-access','kochkor','kalmak-ashuu-pass','sonkol','mels-pass',
  'tashrabat','chatyr-kul','kok-kiya','kel-suu','kok-kiya','naryn','eki-naryn','tosor-pass','tosor',
  'skazka-canyon','barskoon-waterfall','seven-bulls','karakol','sary-jaz','enilchek','enilchek-hot-adit',
  'enilchek-hot-springs','enilchek','karkyra-turn','sary-jaz-road','sary-jaz-camp','karkyra',
  'semenovka-gorge','kyrchyn-gorge','grigorievskoe-gorge','bishkek'
 ]);
 assert.deepEqual(tour.days.slice(0,-1).map(day=>day.ids.at(-1)),
   ['chong-kemin','sonkol','tashrabat','kok-kiya','naryn','tosor','karakol','enilchek','karkyra']);
 assert.equal(tour.days[9].ids[0],tour.days[8].ids.at(-1));
 const east=[[42.24701295927662,79.11911933420349],[42.28229416925444,79.1751576394032],
   [42.393165596551356,79.45426651921342],[42.675539413322696,79.1980083803244]];
 tour.days[8].ids.slice(1).forEach((id,i)=>{
   const {lat,lng}=catalog.tourOnly[id];
   assert.ok(Math.abs(lat-east[i][0])<1e-6 && Math.abs(lng-east[i][1])<1e-6,id);
 });
 const scheduleInput=schedule.scheduleFor(ids,tour.days);
 assert.equal(scheduleInput.days,10);
 assert.equal(scheduleInput.stopNights.reduce((a,b)=>a+b,0),9);
 let requests=0;
 const {travelRoads}=load('lib/travel/roads.ts',{'../trip-pdf/tour-routes':tourGeometry},
  {fetch:async()=>{requests++;throw Error('Expected stored roads')}});
 const legs=await travelRoads(ids);
 assert.equal(requests,0);
 for(const [i,{road,gaps}] of tourGeometry.tourRoadSegments(ids).entries()){
   assert.ok(road.length>=2);
   const walk=ids[i]==='kel-suu'||ids[i+1]==='kel-suu';
   if(walk) assert.equal(legs[i].meters,0);
   else assert.ok(legs[i].meters>0,legs[i].from+'/'+legs[i].to);
   assert.deepEqual(road[0],legs[i].road[0]);
   assert.deepEqual(road.at(-1),legs[i].road.at(-1));
   assert.deepEqual(gaps,legs[i].gaps);
   // Each simplified vertex must be a real point from the ordered driving path.
   let cursor=0;
   for(const [lng,lat] of road){
     const full=legs[i].road;
     while(cursor<full.length&&(full[cursor][0]!==lng||full[cursor][1]!==lat))cursor++;
     assert.ok(cursor<full.length,legs[i].from+'/'+legs[i].to);
     cursor++;
   }
 }
 const bookings=tour.days.map(d=>d.booking).filter(Boolean);
 assert.equal(bookings.length,9);
 assert.ok(!tour.days.at(-1).booking);
 assert.ok(bookings.every(url=>new URL(url).origin==='https://www.booking.com'));
 let start=0;
 for(const day of tour.days){
   const end=start+day.ids.length-1;
   assert.equal(day.km,Math.round(legs.slice(start,end).reduce((n,leg)=>n+leg.meters,0)/1000));
   start=end;
 }
 const {PDFPage}=require('pdf-lib');
 const draw=PDFPage.prototype.drawText,printed=[];
 t.mock.method(PDFPage.prototype,'drawText',function(str,options){
   printed.push(str);
   assert.ok(options.y>=20&&options.y<=810);
   return draw.call(this,str,options);
 });
 const origin='https://preview.example.org';
 for(const lang of ['ru','en','it','fr']){
   printed.length=0;
   const plan=render.resolveTrip({lang,tour:tour.id});
   const pdf=await PDFDocument.load(await render.renderTrip(plan,legs,origin));
   assert.ok(coverLinks(pdf).includes(origin+'/'+lang+'/map?tour='+tour.id));
   assert.equal(printed.filter(s=>s.includes('Booking.com')).length,9);
   for(const day of tour.days)assert.ok(printed.includes('≈ '+day.km+(lang==='ru'?' км':' km')));
   assert.ok(printed.includes(tour.days.at(-1).overnight[lang]));
   checkStopLinks(pdf,ids,bookings);
 }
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
 assert.equal(tourRoadSegments(['bishkek','osh'])[0].road,undefined);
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
