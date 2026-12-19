import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import ts from "typescript";
import React from "react";
import {renderToStaticMarkup} from "react-dom/server";
import {sharedPath,sharedStops} from "../app/[lang]/shared-trip/links.mjs";

const load=createRequire(import.meta.url);
const catalog=load("../lib/trip-pdf/catalog.json");
const labels=lang=>Object.fromEntries(Object.entries(catalog.points).map(([id,p])=>[id,p[lang]]));
function component(file,modules={}) {
  const code=ts.transpileModule(readFileSync("app/[lang]/"+file+".tsx","utf8"),{
    fileName:file+".tsx",
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
  }).outputText;
  const out={};
  new Function("exports","require",code)(out,key=>modules[key]??(key.endsWith(".css")?{}:load(key)));
  return out.default;
}

test("Share links contain only ordered stops in the fragment and preserve repeat visits",()=>{
  const links=[...catalog.guides,...load("../lib/travel/emil.json")].map(g=>
    g.days.flatMap(day=>day.ids).filter((id,i,all)=>id!==all[i-1]));
  const longest=Object.keys(catalog.points).sort((a,b)=>b.length-a.length).slice(0,2);
  const full=Array(30).fill(longest).flat();
  links.push(["bishkek","burana","bishkek"],Object.keys(catalog.points).slice(-60),full);
  for(const lang of ["ru","en"])for(const ids of links){
    const url=new URL(sharedPath(lang,ids),"https://preview.example/");
    assert.equal(url.pathname,"/"+lang+"/shared-trip");
    assert.equal(url.search,"");
    assert.equal(url.hash,"#stops="+ids.join(","));
    assert.deepEqual(sharedStops(url.hash,labels(lang)),ids);
  }
  for(const fragment of ["","#stops=","#stops=unknown","#stops=constructor","#stops=bishkek,,burana",
    "#stops=bishkek&key=secret","#stops=bishkek%2Cburana","#login=test","#stops="+full.concat(longest[0]).join(",")]){
    assert.deepEqual(sharedStops(fragment,labels("ru")),[]);
  }
  assert.equal(sharedPath("en",["bishkek&owner=test"]),"/en/shared-trip");
  assert.equal(sharedPath("en",full.concat(longest[0])),"/en/shared-trip");
});

test("Shared trips are Preview only and the browser receives place names without GPS, contacts or account data",async()=>{
  let preview=true;
  const page=component("shared-trip/page",{
    "next/navigation":{notFound:()=>{throw Error("404")}},
    "@/lib/travel/demo.mjs":{previewEnabled:()=>preview},
    "@/lib/trip-pdf/catalog.json":catalog,
    "./SharedTrip":()=>null
  });
  const open=lang=>page({params:Promise.resolve({lang})});
  for(const lang of ["ru","en"])assert.deepEqual((await open(lang)).props,{lang,labels:labels(lang)});
  await assert.rejects(open("de"),/404/);
  preview=false;
  await assert.rejects(open("ru"),/404/);
});

test("Read-only view shows only the selected stops, keeps the language link, and rejects invalid fragments",()=>{
  let hash="#stops=bishkek,burana,bishkek";
  const Shared=component("shared-trip/SharedTrip",{
    "@/app/[lang]/SiteMark":component("SiteMark"),
    "./links.mjs":{sharedPath,sharedStops},
    "next/image":()=>null,
    react:{useSyncExternalStore:()=>hash}
  });
  const view=lang=>renderToStaticMarkup(React.createElement(Shared,{lang,labels:labels(lang)}));
  for(const lang of ["ru","en"]){
    const html=view(lang);
    assert.equal((html.match(/<li>/g)||[]).length,3);
    assert.match(html,lang==="ru"?/Бишкек.*Бурана.*Бишкек/:/Bishkek.*Burana.*Bishkek/);
    assert.ok(html.includes(sharedPath(lang==="ru"?"en":"ru",["bishkek","burana","bishkek"])));
    assert.doesNotMatch(html,/my-travel|<form|<button|\/map[?#]|Karakol|Каракол|\.pdf/);
  }
  hash="#stops=bishkek&name=private";
  assert.match(view("ru"),/role="alert"/);
  assert.doesNotMatch(view("en"),/private|Bishkek/);
});

test("Account links use stable route keys and show rename, share and restore actions in either language",()=>{
  const Account=component("my-travel/AccountTrips",{
    "@/lib/trip-pdf/catalog.json":catalog,"../shared-trip/links.mjs":{sharedPath}
  });
  const route={ids:["bishkek","burana"],name:"Spring <trip>",key:"a".repeat(32)};
  const deleted={ids:["sonkol"],name:"Lake",key:"b".repeat(32)};
  for(const lang of ["ru","en"]){
    const html=renderToStaticMarkup(React.createElement(Account,{lang,owner:"private-owner",emil:[],stars:[],
      savedTrips:[route],trashTrips:[deleted],directory:null}));
    assert.ok(html.includes('href="/'+lang+'/map?saved='+route.key+'"'));
    assert.match(html,/Spring &lt;trip&gt;/);
    assert.match(html,lang==="ru"?/Переименовать.*Удалить.*Поделиться.*Восстановить/:/Rename.*Remove.*Share.*Restore/);
    assert.doesNotMatch(html,/private-owner|<trip>|saved=0/);
  }
});
