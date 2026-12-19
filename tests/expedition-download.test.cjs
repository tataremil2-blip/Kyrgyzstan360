const {test}=require("node:test");
const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {brotliCompressSync}=require("node:zlib");
const {NextRequest}=require("next/server");
const {PDFDocument}=require("pdf-lib");
const ts=require("typescript");
const demo=require("../lib/travel/demo.mjs");
const access=require("../lib/travel/access.mjs");

// Only synthetic content is used in the public repository.
const shared=[
  {day:2,kind:"tip",ru:{title:"Совет",text:"Тест"},en:{title:"Tip",text:"Test"}},
  {day:3,kind:"spot",ru:{title:"Место",text:"Тест"},en:{title:"Spot",text:"Test"},
    coords:{lat:1.12345678,lng:2.12345678},url:"https://maps.app.goo.gl/Fake123"}
];
const pin="https://www.google.com/maps/search/?api=1&query=1.12345678,2.12345678";
const sampleDay={day:2,kind:"tip",
  ru:{title:"Утро",text:"Совет",links:[{title:"Озеро",url:"https://maps.app.goo.gl/Sample123"}]},
  en:{title:"Morning",text:"Hint",links:[{title:"Lake",url:"https://maps.app.goo.gl/Sample123"}]}};
const publicFields=(entries,lang)=>entries.map(({ru,en,...note})=>({
  ...note,...(lang==="ru"?ru:en),...(note.kind==="spot"?{mapUrl:pin}:{})
}));
const edition=[
  {day:2,kind:"place",ru:{title:"Место",text:"Вид"},en:{title:"Stop",text:"View"},url:"https://example.org/visit"},
  {day:2,kind:"border",ru:{title:"Переход",text:"Документы"},en:{title:"Border",text:"Documents"},url:"https://example.org/entry"}
];
function load(file, dependencies) {
  const source=readFileSync(file,"utf8");
  const {outputText}=ts.transpileModule(source,{compilerOptions:{
    module:ts.ModuleKind.CommonJS,esModuleInterop:true,target:ts.ScriptTarget.ES2022
  }});
  const out={};
  new Function("exports","require",outputText)(out,name=>{
    if(Object.hasOwn(dependencies,name))return dependencies[name];
    if(name.startsWith("node:")||["next/server","pdf-lib","@pdf-lib/fontkit"].includes(name))return require(name);
    throw Error("Unexpected dependency "+name);
  });
  return out;
}

function setup(){
  process.env.VERCEL_ENV="preview";
  process.env.TRAVEL_BOOK_TEST_UID="designated";
  process.env.K360_EXPEDITION_MEMBER_BR_V1=brotliCompressSync(JSON.stringify(shared)).toString("base64");
  process.env.K360_KG12_MEMBER_BR_V1=brotliCompressSync(JSON.stringify([sampleDay])).toString("base64");
  process.env.K360_KG12_GUIDE_BR_V1=brotliCompressSync(JSON.stringify([edition[0]])).toString("base64");
  process.env.K360_EXPEDITION_NOTES_BR_V1=brotliCompressSync(JSON.stringify(edition)).toString("base64");
  const account=demo.simulate(null,"login");
  const paid=demo.simulate(account,"pay");
  const users={
    member:{uid:"designated",account},
    reader:{uid:"designated",account:paid},
    demo:{uid:"other",account:paid},
    expired:{uid:"designated",account:{...paid,expires:1}},
    bank:{uid:"tester",account:{...paid,mode:"test",sale:{...paid.sale,mode:"test"}}},
  };
  for(const [key,change] of Object.entries({
    refunded:{status:"refunded"},failed:{status:"failed"},pending:{status:"pending"},
    mismatch:{owner:"other"},old:{capturedAt:1},wrong:{product:"other"},amount:{minor:1}
  }))users[key]={uid:"designated",account:{...paid,sale:{...paid.sale,...change}}};
  const cloud={sessionName:"test",identify:async key=>users[key]??null,Reject:class extends Error{}};
  const book=load("lib/travel/book.ts",{"./demo.mjs":demo,"./cloud":cloud,"@vercel/blob":{}});
  const materials=load("lib/travel/expedition-materials.ts",{"server-only":{},"./book":book,"./access.mjs":access});
  const pdf=load("lib/trip-pdf/expedition.ts",{
    "../central-asia-days":load("lib/central-asia-days.ts",{}),
    "../central-asia-route.json":require("../lib/central-asia-route.json"),
    "../kyrgyzstan-12-days":load("lib/kyrgyzstan-12-days.ts",{}),
    "../kyrgyzstan-12-route.json":require("../lib/kyrgyzstan-12-route.json"),
  });
  const {POST}=load("app/api/travel-preview/route.ts",{
    "@/lib/travel/transfers":{},
    "@/lib/travel/demo.mjs":demo,"@/lib/travel/cloud":cloud,"@/lib/travel/book":book,
    "@/lib/travel/expedition-materials":materials,"@/lib/trip-pdf/expedition":pdf,
    "@/lib/travel/roads":{},"@/lib/travel/emil.json":[],"@/lib/trip-pdf/render":{},"@/lib/travel/map-intent":{}
  });
  return async(key,fields={},origin="https://example.org")=>{
    const body=JSON.stringify({action:"expedition",lang:"ru",...fields});
    const res=await POST(new NextRequest("https://example.org/api/travel-preview",{method:"POST",body,
      headers:{"Content-Type":"application/json","Content-Length":String(Buffer.byteLength(body)),cookie:"test="+key,origin}}));
    assert.equal(res.headers.get("cache-control"),"private, no-store");
    return res;
  };
}

test("Expedition access is decided server-side on each request and never trusts tier or payment flags",async()=>{
  const send=setup();
  for(const key of ["guest","expired"]){
    assert.deepEqual(await (await send(key)).json(),{tier:"guest",notes:[]});
    assert.equal((await send(key,{action:"expedition-pdf"})).status,401);
  }
  for(const key of ["member","pending","refunded","failed","mismatch","old","wrong","amount","demo"])for(const lang of ["ru","en"]){
    const {validForMs,...data}=await (await send(key,{lang})).json();
    assert.ok(validForMs>0 && validForMs<=7200000);
    assert.deepEqual(data,{tier:key==="demo"?"demo":"member",notes:publicFields(shared,lang)});
  }
  for(const fields of [{tier:"guide"},{owner:"designated"},{lang:"xx"},{action:"expedition-pdf",paid:true}]){
    assert.equal((await send("member",fields)).status,400);
  }
  assert.equal((await send("reader",{},"https://elsewhere.example")).status,403);
  for(const key of ["reader","bank"])for(const lang of ["ru","en"]){
    const {validForMs,...data}=await (await send(key,{lang})).json();
    assert.ok(validForMs>0 && validForMs<=7200000);
    assert.deepEqual(data,{tier:"guide",notes:publicFields([...shared,...edition],lang)});
  }
  process.env.VERCEL_ENV="production";
  assert.equal((await send("reader")).status,404);
});

test("The 12-day itinerary has separate member and book notes, files and access checks",async()=>{
  const send=setup(),journey="12-days-kyrgyzstan";
  for(const value of ["","other",null,["12-days-kyrgyzstan"],"__proto__"]){
    assert.equal((await send("member",{journey:value})).status,400);
  }
  for(const key of ["guest","expired"]){
    assert.deepEqual(await (await send(key,{journey})).json(),{tier:"guest",notes:[]});
    assert.equal((await send(key,{action:"expedition-pdf",journey})).status,401);
  }
  for(const lang of ["ru","en"])for(const key of ["member","refunded","demo","reader","bank"]){
    const paid=key==="reader"||key==="bank";
    const result=await (await send(key,{journey,lang})).json();
    assert.deepEqual(result.notes,publicFields(paid?[sampleDay,edition[0]]:[sampleDay],lang));
    if(key!=="reader"&&key!=="member")continue;
    const res=await send(key,{action:"expedition-pdf",journey,lang});
    assert.equal(res.status,200);
    assert.ok(res.headers.get("content-disposition").endsWith('Kyrgyzstan360-Kyrgyzstan-12-'+lang+'.pdf"'));
    const doc=await PDFDocument.load(await res.arrayBuffer());
    assert.match(doc.getTitle(),/^12 /);
    const links=doc.context.enumerateIndirectObjects().map(([,entry])=>String(entry)).filter(text=>text.includes("/URI")).join(" ");
    assert.ok(links.includes(sampleDay[lang].links[0].url));
    assert.equal(links.includes(edition[0].url),paid);
    assert.ok(!links.includes(pin));
  }
  for(const change of [{day:13},{ru:{...sampleDay.ru,links:[{title:"Fake",url:"https://example.org/"}]}}]){
    process.env.K360_KG12_MEMBER_BR_V1=brotliCompressSync(JSON.stringify([{...sampleDay,...change}])).toString("base64");
    assert.equal((await send("member",{journey})).status,503);
    assert.equal((await send("member",{journey:"25-days-central-asia"})).status,200);
  }
});

test("Kyrgyzstan stages, daily route endpoints and the published itinerary agree",()=>{
  const {kyrgyzstanDays:days,kyrgyzstanStages:stages}=load("lib/kyrgyzstan-12-days.ts",{});
  const route=require("../lib/kyrgyzstan-12-route.json");
  assert.deepEqual(stages.map(s=>[s.start,s.end]),[[1,3],[4,6],[7,9],[10,12]]);
  assert.equal(days.length,12);
  assert.equal(route.days.length,12);
  assert.equal(route.days[0][0],"osh");
  assert.ok(route.days[6].includes("kel-suu"));
  assert.ok(route.days[7].includes("ak-sai-canyons"));
  assert.equal(route.days[7].at(-1),"karakol");
  assert.equal(route.days[10].at(-1),"karakol");
  assert.equal(route.days[11].at(-1),"bishkek");
  for(const [i,stops] of route.days.entries()){
    assert.equal(days[i].day,i+1);
    for(const lang of ["ru","en"]){
      const copy=days[i][lang];
      assert.ok(copy.description&&copy.overnight&&copy.route);
      assert.ok(stops.every(id=>route.points[id][lang]));
    }
    if(i)assert.equal(stops[0],route.days[i-1].at(-1));
    for(let k=1;k<stops.length;k++){
      const a=stops[k-1],b=stops[k];
      if(a===b)continue;
      const sections=[route.roads,route.tracks,route.walks].filter(set=>set[a+"/"+b]||set[b+"/"+a]);
      assert.equal(sections.length,1,a+" to "+b);
    }
  }
});

test("Shared edition rejects paid content and invalid pins without revealing private data",async()=>{
  const send=setup();
  for(const entry of [edition[0],{...shared[1],coords:{lat:91,lng:1}},{...shared[1],url:"https://example.org/bad"}]){
    process.env.K360_EXPEDITION_MEMBER_BR_V1=brotliCompressSync(JSON.stringify([entry])).toString("base64");
    assert.equal((await send("member")).status,503);
    assert.deepEqual(await (await send("guest")).json(),{tier:"guest",notes:[]});
  }
  delete process.env.K360_EXPEDITION_MEMBER_BR_V1;
  assert.deepEqual((await (await send("member")).json()).notes,[]);
});

test("Signed-in PDFs include both pin links, only a buyer gets extra guide sources in either language",async()=>{
  const send=setup();
  for(const lang of ["ru","en"])for(const key of ["member","reader"]){
    const res=await send(key,{action:"expedition-pdf",lang});
    assert.equal(res.status,200);
    assert.equal(res.headers.get("content-type"),"application/pdf");
    assert.equal(res.headers.get("x-expedition-tier"),key==="reader"?"guide":"member");
    assert.ok(res.headers.get("content-disposition").endsWith(lang+'.pdf"'));
    const doc=await PDFDocument.load(await res.arrayBuffer());
    assert.ok(doc.getPageCount()>=6);
    assert.match(doc.getTitle(),lang==="ru"?/Центральной Азии/:/Central Asia/);
    const links=doc.context.enumerateIndirectObjects().map(([,entry])=>String(entry)).filter(text=>text.includes("/URI"));
    assert.equal(links.filter(text=>text.includes("https://example.org/")).length,key==="reader"?2:0);
    assert.equal(links.filter(text=>text.includes(pin)).length,1);
    assert.equal(links.filter(text=>text.includes(shared[1].url)).length,1);
  }
});
