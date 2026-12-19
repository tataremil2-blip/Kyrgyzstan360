import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import ts from "typescript";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const offers = JSON.parse(read("lib/travel/tour-offers.json"));

function copyModule(name) {
  const { outputText } = ts.transpileModule(read("lib/" + name + ".ts"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const exports = {};
  new Function("exports", outputText)(exports);
  return exports;
}

const { weekendCopy } = copyModule("winter-weekends");
const { kelSuuWinterCopy } = copyModule("kel-suu-winter");
const { enilchekWinterCopy } = copyModule("enilchek-winter");

function som(price) {
  const match = price.match(/(?:KGS\s+[\d,]+|[\d ]+\s+(?:KGS|сом))/);
  assert.ok(match, "Missing KGS amount in " + price);
  return Number(match[0].replace(/\D/g, ""));
}

for (const lang of ["ru", "en"]) {
  test(lang + " map offers match published tour prices in som", () => {
    const kel = kelSuuWinterCopy(lang);
    const prices = {
      "ski-weekend-bishkek": som(weekendCopy("ski-weekend-bishkek", lang).price),
      "ski-weekend-almaty": som(weekendCopy("ski-weekend-almaty", lang).price),
      "kel-suu-winter-expedition": som(kel.price),
      "enilchek-winter-expedition": som(enilchekWinterCopy(lang).price),
      "winter-freeride": 196300,
      individual: 157400,
      group: 164400,
    };
    assert.deepEqual(Object.keys(offers).sort(), [...Object.keys(prices), "highland-loop"].sort());
    const privateTrip = offers["highland-loop"][lang];
    assert.equal(privateTrip.amount, lang === "ru" ? "Цена по запросу" : "Price on request");
    assert.match(privateTrip.unit, lang === "ru" ? /за машину.*до 4 гостей/ : /per vehicle.*up to 4 guests/);
    for (const [id, amount] of Object.entries(prices)) {
      assert.equal(som(offers[id][lang].amount), amount, id);
    }
    const summer = read("app/[lang]/tours/[slug]/page.tsx");
    for (const id of ["group", "individual", "winter-freeride"]) {
      const detail = id === "winter-freeride" ? read("app/[lang]/winter-freeride/page.tsx") : summer;
      assert.ok(detail.includes(prices[id].toLocaleString("en-US").replaceAll(",", " ") + " KGS"), id);
    }
    assert.match(kel.permit, lang === "ru" ? /40 €.*сомах/ : /€40.*KGS/);
  });
}
