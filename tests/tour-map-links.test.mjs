import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";
import {renderToStaticMarkup} from "react-dom/server";

const load=createRequire(import.meta.url);
const routes=load("../lib/trip-pdf/tour-routes.json");

function component(file,modules,hash=""){
  const code=ts.transpileModule(readFileSync("app/[lang]/"+file+".tsx","utf8"),{
    fileName:file+".tsx",
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
  }).outputText;
  const out={};
  new Function("exports","require","location",code)(out,key=>modules[key]??load(key),{hash});
  return props=>renderToStaticMarkup(out.default(props));
}

test("Place notes show the guide contact, distinguish the two permits and keep village and pass separate",()=>{
  const render=component("map/GuideAdvice",{
    "@/lib/travel/guide-access.mjs":load("../lib/travel/guide-access.mjs"),"./guide-advice.css":{}
  });
  for(const lang of ["en","ru"]){
    const card=id=>render({lang,ids:[id],place:true});
    const kel=card("kel-suu");
    assert.match(kel,/2026–2027/);assert.match(kel,/40 €|€40/);
    assert.match(kel,/wa\.me\/[0-9]+\?text=/);assert.match(kel,/rel="noopener noreferrer"/);
    const ice=card("enilchek-hot-adit");
    assert.doesNotMatch(ice,/€|40 EUR/);
    for(const html of [kel,ice]){
      assert.match(html,lang==="ru"?/две недели.*на месяц/:/two weeks.*one-month/);
    }
    assert.match(card("kegen-border"),/17:00.*16:00/);assert.match(card("kegen-border"),/digitalborder\.gps\.gov\.kg/);
    assert.match(card("sonkol"),lang==="ru"?/мая по ноябрь/:/May through November/);
    assert.equal(card("tosor"),"");assert.match(card("tosor-pass"),/4×4/);
    assert.match(card("tosor-pass"),lang==="ru"?/с мая по август/:/May to August/);
    assert.doesNotMatch(card("tosor-pass"),/ноябрь|November/);
    assert.equal(card("bishkek"),"");
  }
});

test("Tour pages keep map and PDF links on the same tour and language in Preview only",()=>{
  for(const preview of [true,false]){
    const render=component("TourRouteMap",{
      "@/lib/travel/demo.mjs":{previewEnabled:()=>preview},
      "./TourRouteContent":()=>null
    });
    for(const lang of ["ru","en"])for(const route of routes){
      const html=render({lang,route});
      const links=Array.from(html.matchAll(/href="([^"]+)"/g),m=>m[1].replaceAll("&amp;","&"));
      if(preview){
        assert.deepEqual(links,Array(2).fill("/"+lang+"/map?tour="+route.id));
        assert.doesNotMatch(html,/\$14\.99|chatgpt\.site/);
      }else{
        const base="https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/";
        assert.deepEqual(links,[base+"?lang="+lang+"&tour="+route.id,base+"premium?lang="+lang+"&feature=pdf&tour="+route.id]);
      }
    }
  }
});

test("Locked PDF links use the tour from the fragment or the local trip view",()=>{
  for(const lang of ["ru","en"])for(const [hash,query] of [
    ["#tour=winter-freeride","tour=winter-freeride"],["","view=trip"],["#tour=%2F%2Fexample.org","view=trip"]
  ]){
    const render=component("route-pdf/LockedPdf",{
      "next/navigation":{useParams:()=>({lang})},
      react:{useSyncExternalStore:(_,read)=>read()}
    },hash);
    const html=render({preview:true});
    assert.ok(html.includes('href="/'+lang+'/map?'+query+'"'));
    assert.doesNotMatch(html,/\$14\.99|chatgpt\.site/);
    assert.match(render({preview:false}),/chatgpt\.site\/premium\?/);
  }
});
