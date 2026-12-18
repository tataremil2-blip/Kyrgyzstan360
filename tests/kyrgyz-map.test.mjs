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
const original = "https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site";
const target = "map.kyrgyzstan360.com";
for (const lang of ["en","ru"]) {
  test("Map and PDF preserve routes before and after migration, " + lang, () => {
    for (const domain of [undefined,target,"other.invalid"]) {
      const url = build(domain);
      const base = domain === target ? "https://" + target : original;
      for (const id of [undefined,...routes.map(r=>r.id)]) {
        const suffix = id ? "&tour=" + id : "";
        assert.equal(url(lang,id),base + "/?lang=" + lang + suffix);
        assert.equal(url(lang,id,true),base + "/premium?lang=" + lang + "&feature=pdf" + suffix);
      }
    }
    assert.equal(build(undefined,"development")(lang),"http://127.0.0.1:3884/?lang=" + lang);
  });
}
test("All three entry points use one map origin and encode tour IDs",()=>{
  for(const file of ["page.tsx","TourRouteMap.tsx","route-pdf/LockedPdf.tsx"]){
    const component = read("app/[lang]/" + file);
    assert.match(component,/kyrgyzMapUrl\(lang/);
    assert.doesNotMatch(component,/chatgpt\.site|map\.kyrgyzstan360\.com/);
  }
  assert.equal(new URL(build(target)("en","a&lang=ru")).searchParams.get("lang"),"en");
});
