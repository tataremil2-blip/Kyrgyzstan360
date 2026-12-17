const test = require("node:test");
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {renderToStaticMarkup} = require("react-dom/server");
const {createElement} = require("react");
const ts = require("typescript");

const fileName = "app/[lang]/map/GuestBenefits.tsx";
const code = ts.transpileModule(readFileSync(fileName,"utf8"),{
  fileName, compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}
}).outputText;
const components = {};
new Function("exports","require",code)(components,require);
const {GuestBenefits,GuestUpgrade} = components;

test("Each public place has a distinct localised upgrade invitation without any direct payment link",async()=>{
  const {guestOverview}=await import("../lib/travel/place-categories.mjs");
  for (const lang of ["en","ru"]) {
    const copies=new Set();
    for(const [id] of guestOverview) {
      const card=renderToStaticMarkup(createElement(GuestUpgrade,{lang,id,open:()=>assert.fail("opened on render")}));
      assert.match(card,lang==="ru"?/Купить полную версию/:/Buy full access/);
      assert.equal(card.match(/<button /g)?.length,1);
      assert.doesNotMatch(card,/href=|undefined|mailto:|tel:/);
      const copy=card.match(/<p>(.*?)<\/p>/)?.[1];
      assert.ok(copy,id);
      assert.equal(copies.has(copy),false,id);
      copies.add(copy);
      assert.equal(/[а-яА-Я]/.test(copy),lang==="ru",id);
      if(id==="bishkek")assert.match(copy,/бар|bar/i);
      if(id==="alaarcha")assert.match(copy,/пеш|trail/i);
    }
  }
});

test("The access panel lists benefits and distinguishes upcoming additions in both languages",()=>{
  for(const lang of ["en","ru"]){
    const text=renderToStaticMarkup(createElement(GuestBenefits,{lang,total:105},"offer"));
    assert.match(text,/offer/);
    assert.match(text,/105/);
    assert.match(text,/PDF/);
    assert.match(text,/guest-upcoming/);
    assert.match(text,lang==="ru"?/горного такси/:/mountain taxi/);
    assert.match(text,lang==="ru"?/Год обновлений/:/year of updates/);
  }
});
