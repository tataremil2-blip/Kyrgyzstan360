import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";

const load=createRequire(import.meta.url);
const code=ts.transpileModule(readFileSync("app/[lang]/map/TripBudget.tsx","utf8"),{
  fileName:"TripBudget.tsx",compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}
}).outputText;
const ui={};
new Function("exports","require",code)(ui,key=>key.endsWith(".css")?{}:load(key));
const empty={consumption:"",fuel:"",nights:"",stay:"",other:""};

test("Trip costs use the real distance and only the rates entered for the group",()=>{
  const input={consumption:"8,5",fuel:"67.50",nights:"2",stay:"2 500",other:"800"};
  assert.deepEqual(ui.estimateBudget(200000,input),{driving:1147.5,lodging:5000,total:6947.5});
  assert.equal(ui.estimateBudget(300000,input).total,7521.25);
  assert.equal(ui.estimateBudget(0,{...empty,other:"1400"}).total,1400);
  assert.equal(ui.estimateBudget(120000,empty),"empty");
});

test("Incomplete, invalid or unpriced inputs do not generate a misleading total",()=>{
  assert.equal(ui.estimateBudget(120000,{...empty,consumption:"8"}),"fuel");
  assert.equal(ui.estimateBudget(120000,{...empty,stay:"1200"}),"stay");
  assert.equal(ui.estimateBudget(120000,{...empty,nights:"1.5",stay:"1200"}),"invalid");
  for(const other of ["-5","0.001","4e8","NaN","Infinity"])assert.equal(ui.estimateBudget(120000,{...empty,other}),"invalid");
});

test("RU and EN budget panels start closed, without defaults or a network form",()=>{
  for(const lang of ["ru","en"]){
    const html=renderToStaticMarkup(createElement(ui.default,{lang,meters:120000}));
    assert.match(html,lang==="ru"?/Рассчитать стоимость поездки/:/Estimate trip costs/);
    assert.doesNotMatch(html,/<form|<details[^>]*\sopen|value="[^"]+"/);
    assert.equal((html.match(/autoComplete="off"/gi)??[]).length,5);
    const waiting=renderToStaticMarkup(createElement(ui.default,{lang}));
    assert.match(waiting,lang==="ru"?/полный маршрут по дорогам/:/complete driving route/);
  }
});
