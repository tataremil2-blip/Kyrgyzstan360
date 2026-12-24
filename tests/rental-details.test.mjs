import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

function load(fileName, mocks = {}) {
  const file = new URL("../" + fileName, import.meta.url);
  const require = createRequire(file);
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    fileName, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, key => mocks[key] ?? require(key));
  return exports;
}

const root = "app/[lang]/rent/";
const i18n = load("lib/i18n.ts");
const details = load("lib/rental-details.ts");
const copy = load(root + "rental-copy.ts");
const mocks = {
  "next/image": () => null, "@/app/LocalizedLink": { LocalizedAnchor: "a" },
  "@/lib/i18n": i18n, "@/lib/rental-details": details, "./rental-copy": copy,
  "@/lib/seo": {
    metadataFor: (lang, path) => ({ lang, path }),
    pageSchema: (lang, path) => ({ lang, path }),
  },
  "../SeoJsonLd": load("app/[lang]/SeoJsonLd.tsx"),
  "../LandingHeader": () => null, "../phase4-home.css": {}, "../landing.css": {}, "./rental.css": {},
};
const layout = load(root + "layout.tsx", mocks).default;
const hub = load(root + "page.tsx", {
  ...mocks, "./Rental": load(root + "Rental.tsx", {
    ...mocks, "@/lib/trip-budget/default-rates": load("lib/trip-budget/default-rates.ts"),
  }),
});
const component = load(root + "RentalDetail.tsx", mocks);
const categories = { "/rent/motorcycles": "moto", "/rent/camping-gear": "gear" };

for (const lang of i18n.locales) {
  test(lang + " rentals link to the correct category and reuse the rental inquiry", async () => {
    const params = Promise.resolve({ lang });
    const render = async (page, path) => {
      const expected = { lang, path };
      assert.deepEqual(await page.generateMetadata({ params }), expected);
      const children = await page.default({ params });
      const html = renderToStaticMarkup(await layout({ params, children }));
      const scripts = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)];
      assert.deepEqual(scripts.map(script => JSON.parse(script[1])), [expected]);
      assert.equal(html.match(/<h1>/g)?.length, 1);
      return html;
    };

    const overview = await render(hub, "/rent");
    for (const [path, category] of Object.entries(categories)) {
      const data = details.rentalDetails[path];
      assert.ok(existsSync("public" + data.image));
      assert.ok(overview.includes('href="' + path + '"'));
      const page = load("app/[lang]" + path + "/page.tsx", { ...mocks, "../RentalDetail": component });
      const html = await render(page, path);
      assert.ok(html.includes("<h1>" + data[lang].title + "</h1>"));
      assert.ok(html.includes('href="' + data.guide + '"'));
      assert.ok(html.includes('href="/rent"'));
      assert.equal(html.match(/<summary>/g)?.length, data[lang].faq.length);

      const calls = [...html.matchAll(/<a [^>]*data-build-adventure[^>]*>/g)];
      assert.ok(calls.length > 0);
      for (const [tag] of calls) {
        const href = tag.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&");
        const url = new URL(i18n.localizedHref(href, lang), "https://example.invalid");
        assert.equal(url.pathname, "/" + lang + "/plan-your-trip");
        assert.equal(url.hash, "#trip-form");
        assert.deepEqual(Object.fromEntries(url.searchParams), {
          from: "/" + lang + "/rent", trip: copy.rentalCopy[lang][category],
        });
      }
    }
  });
}
