import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
import ts from "typescript";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const routes = JSON.parse(read("lib/trip-pdf/tour-routes.json"));
const source = ts.transpileModule(read("lib/kyrgyz-map.ts"), {
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;
function build(domain, mode = "production") {
  const exports = {};
  vm.runInNewContext(source, {exports, URL, process:{env:{NODE_ENV:mode,NEXT_PUBLIC_K360_MAP_DOMAIN:domain}}});
  return exports.kyrgyzMapUrl;
}
const target = "map.kyrgyzstan360.com";
for (const lang of ["en","ru"]) {
  test("Map and PDF preserve routes on the branded domain, " + lang, () => {
    for (const domain of [undefined,target,"other.invalid"]) {
      const url = build(domain);
      const base = "https://" + target;
      for (const id of [undefined,...routes.map(r=>r.id)]) {
        const suffix = id ? "&tour=" + id : "";
        assert.equal(url(lang,id),base + "/?lang=" + lang + suffix);
        assert.equal(url(lang,id,true),base + "/premium?lang=" + lang + "&feature=pdf" + suffix);
      }
    }
    assert.equal(build(undefined,"development")(lang),"https://map.kyrgyzstan360.com/?lang=" + lang);
  });
}
test("Homepage links only to the local map and keeps account access",()=>{
  const home = read("app/[lang]/page.tsx");
  assert.ok(home.includes('"/" + lang + "/map"'));
  assert.equal(home.match(/href=\{mapUrl\}/g)?.length, 2);
  assert.match(home, /\/my-travel/);
  assert.doesNotMatch(home, /kyrgyzMapUrl|map\.kyrgyzstan360\.com|Прежняя версия карты|Previous map version/);
});
test("New tour links use the local map and legacy links stay on the branded domain",()=>{
  for(const file of ["TourRouteMap.tsx","route-pdf/LockedPdf.tsx"]){
    const component = read("app/[lang]/" + file);
    if (file === "TourRouteMap.tsx") assert.ok(component.includes("/${lang}/map?tour=${encodeURIComponent(route.id)}"));
    else assert.match(component,/kyrgyzMapUrl\(lang/);
    assert.doesNotMatch(component,/chatgpt\.site|map\.kyrgyzstan360\.com/);
  }
  assert.equal(new URL(build(target)("en","a&lang=ru")).searchParams.get("lang"),"en");
});
