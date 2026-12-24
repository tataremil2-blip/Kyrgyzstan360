import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import { localizedHref, locales } from "../lib/i18n.ts";
import { enilchekWinterCopy } from "../lib/enilchek-winter.ts";

// Render the winter choices apart from the map, media and site header.
function winterPage(fileName) {
  const source = readFileSync(fileName, "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  });
  const exports = {};
  const require = createRequire(import.meta.url);
  const empty = () => null;
  new Function("exports", "require", outputText)(exports, id => {
    if (id === "react/jsx-runtime") return require(id);
    if (id === "@/app/LocalizedLink") return { default: ({ href, children }) =>
      createElement("a", { href: typeof href === "string" ? href : href.pathname + "?" + new URLSearchParams(href.query) }, children) };
    if (id === "@/lib/winter-offers") return { winterOffers: () => [] };
    if (id === "@/lib/trip-pdf/tour-routes") return { getTourRoute: empty };
    if (id === "@/lib/enilchek-winter") return require("../lib/enilchek-winter.ts");
    return { default: empty };
  });
  return exports.default;
}

const experiences = winterPage("app/[lang]/experiences/[slug]/WinterExperiences.tsx");
const expedition = winterPage("app/[lang]/tours/EnilchekWinter.tsx");
const catalog = readFileSync("app/[lang]/tours/page.tsx", "utf8");

for (const lang of locales) {
  test(lang + " winter catalog links to visible snowmobile and 4×4 options and a localized enquiry", () => {
    const html = renderToStaticMarkup(experiences({ lang }));
    for (const id of ["karkyra", "expeditions"]) {
      assert.ok(catalog.includes('winterExperiencePath + "#' + id + '"'));
      assert.ok(html.includes('id="' + id + '"'));
      assert.ok(html.includes('href="#' + id + '"'));
    }
    const block = html.split('id="karkyra"')[1].split("</section>")[0];
    assert.equal(block.match(/<li>/g)?.length, 3);
    const query = block.match(/href="\/plan-your-trip\?([^"]+)"/)[1];
    const params = new URLSearchParams(query.replaceAll("&amp;", "&"));
    assert.equal(params.get("from"), localizedHref("/experiences/skiing-freeride", lang));
    assert.match(params.get("trip"), { ru: /снегоходах в Каркыре/, en: /snowmobile ride in Karkyra/, it: /motoslitta a Karkyra/, fr: /motoneige à Karkyra/ }[lang]);
    const tour = renderToStaticMarkup(expedition({ lang }));
    assert.ok(tour.includes(enilchekWinterCopy(lang).title));
    assert.ok(tour.includes("reel/DVOHJUniCGo/"));
    for (const path of ["/guides/kyrgyzstan-travel-safety", "/guides/karakol-things-to-do", "/experiences/skiing-freeride#karkyra", "/winter-freeride"]) {
      assert.ok(tour.includes('href="' + path + '"'), path);
    }
  });
}
