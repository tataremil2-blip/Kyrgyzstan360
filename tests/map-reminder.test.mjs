import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../lib/travel/map-reminder.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, {compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}});
const template = {};
new Function("exports", compiled.outputText)(template);

for (const lang of ["ru", "en"]) {
  const ru = lang === "ru";
  const url = `https://www.kyrgyzstan360.com/${lang}/kyrgyzmap#updates`;
  const buy = ru ? "Купить полную карту" : "Buy full map access";
  const preview = ru ? "Что войдёт в полную версию" : "See what’s included";
  for (const saleOpen of [false, true]) {
    test(`KyrgyzMap reminder in ${lang} ${saleOpen ? "offers purchase" : "only previews the upcoming package"}`, () => {
      const result = template.mapReminder(lang, saleOpen);
      assert.deepEqual(Object.keys(result).sort(), ["html", "subject", "text"]);
      assert.match(result.subject, ru ? /пробный месяц.*закончился/ : /free month.*ended/);
      for (const body of [result.text, result.html]) {
        assert.match(body, ru ? /Автоматических списаний нет/ : /won’t be charged automatically/);
        assert.match(body, ru ? /После оплаты.*в подарок.*PDF.*английском/ : /After payment.*complimentary.*English.*PDF/);
        assert.match(body, ru ? /Узбекистана.*Таджикистана.*Казахстана/ : /Uzbekistan.*Tajikistan.*Kazakhstan/);
        assert.match(body, ru ? /один раз напомнить/ : /one-time reminder/);
        assert.ok(body.includes(saleOpen ? buy : preview));
        assert.ok(!body.includes(saleOpen ? preview : buy));
        assert.deepEqual(body.match(/https?:\/\/[^\s"<]+/g), [url]);
      }
      assert.ok(result.html.includes(`href="${url}"`));
    });
  }
}

test("Italian reminders distinguish pre-sale from purchase and link back to Italian Premium",()=>{
  for(const saleOpen of [false,true]){
    const {text,html}=template.mapReminder("it",saleOpen);
    for(const body of [text,html]){
      assert.match(body,/alcun addebito automatico/);
      assert.ok(body.includes("https://www.kyrgyzstan360.com/it/kyrgyzmap#updates"));
      assert.ok(body.includes(saleOpen?"Acquista l’accesso alla mappa completa":"Scopri cosa è incluso"));
    }
  }
});

test("French reminder links to the French map and distinguishes the offer from a purchase",()=>{
  for(const saleOpen of [false,true]){
    const {subject,text,html}=template.mapReminder("fr",saleOpen);
    assert.match(subject,/mois gratuit.*terminé/);
    for(const body of [text,html]){
      assert.match(body,/Aucun prélèvement automatique/);
      assert.ok(body.includes("https://www.kyrgyzstan360.com/fr/kyrgyzmap#updates"));
      assert.ok(body.includes(saleOpen?"Acheter l’accès à la carte complète":"Voir les avantages inclus"));
      assert.ok(!body.includes(saleOpen?"Voir les avantages inclus":"Acheter l’accès à la carte complète"));
    }
  }
});
