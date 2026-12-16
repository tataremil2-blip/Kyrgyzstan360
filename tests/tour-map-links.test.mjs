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
