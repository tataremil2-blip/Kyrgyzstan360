import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const folder = "app/[lang]/guides/[slug]";
function compile(fileName, resolve) {
  const { outputText } = ts.transpileModule(readFileSync(fileName, "utf8"), {
    fileName,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, resolve);
  return exports;
}
const i18n = compile("lib/i18n.ts");
const guides = compile("lib/travel-guides.ts", id => compile("lib/" + id + ".ts"));
const slugs = compile("lib/place-slugs.ts");
const places = compile("lib/places/catalog.ts", id => compile("lib/places/" + id + ".ts"));
const placeLabels = compile("app/[lang]/places/labels.ts");
const { sectionLinks } = compile(folder + "/section-links.ts");

test("guide sections lead to real local routes without repeating the sidebar or reading suggestions", async () => {
  for (const lang of i18n.locales) {
    const modules = {
      "react/jsx-runtime": require("react/jsx-runtime"),
      "@/lib/travel-guides": guides,
      "@/lib/place-slugs": slugs,
      "@/lib/places/catalog": places,
      "../../places/labels": placeLabels,
      "@/lib/i18n": i18n,
      "@/lib/seo": { pageSchema: () => ({}) },
      "./section-links": { sectionLinks },
      "@/app/LocalizedLink": { LocalizedAnchor: ({ href, children }) =>
        createElement("a", { href: i18n.localizedHref(href, lang) }, children) },
      "../GuideCards": { default: () => null, PhotoCredit: () => null },
    };
    const page = compile(folder + "/page.tsx", id => modules[id] ?? { default: () => null }).default;
    const destinations = new Set();
    for (const [slug, path] of [
      ["kyrgyzstan-motorcycle-rental", "/rent/motorcycles"],
      ["hiking-in-kyrgyzstan", "/rent/camping-gear"],
      ["ala-kul-trek-karakol", "/rent/camping-gear"],
    ]) {
      const html = renderToStaticMarkup(await page({ params: Promise.resolve({ lang, slug }) }));
      assert.equal(html.split('href="/' + lang + path + '"').length, 2, slug + " " + lang);
    }
    for (const key of slugs.placeSlugs) {
      const slug = places.placeInfo[key].guide;
      const html = renderToStaticMarkup(await page({ params: Promise.resolve({ lang, slug }) }));
      assert.ok(html.includes('href="/' + lang + '/places/' + key + '"'), slug);
      assert.ok(html.includes('href="/' + lang + '/places"'), slug);
    }
    for (const [slug, parts] of Object.entries(sectionLinks)) {
      const guide = guides.findGuide(slug);
      const seen = new Set([guide.related.split("#")[0], ...guides.relatedGuides(guide).map(g => "/guides/" + g.slug)]);
      const html = renderToStaticMarkup(await page({ params: Promise.resolve({ lang, slug }) }));
      for (const [part, { href, label }] of Object.entries(parts)) {
        const [path, fragment] = href.split("#");
        const source = slug + " (" + lang + ") " + href;
        assert.ok(!seen.has(path) && path !== "/guides/" + slug, source);
        seen.add(path);
        destinations.add(path);
        const target = guides.findGuide(path.slice("/guides/".length));
        if (path.startsWith("/guides/")) {
          assert.ok(target, source);
          if (fragment) assert.ok(target[lang].sections.some((_, i) => fragment === "part-" + (i + 1)), source);
        }
        const localized = 'href="/' + lang + href + '"';
        assert.equal(html.split(localized).length, 2, source);
        const section = html.split('id="part-' + part + '"')[1]?.split("</section>")[0];
        assert.ok(section?.includes(localized) && label[lang] && section.includes(label[lang]), source);
      }
    }
    for (const path of ["/rent", "/tours/group", "/road-trip-planner", "/kyrgyzmap", "/winter-freeride",
      "/guides/kyrgyzstan-14-day-itinerary", "/guides/kyrgyzstan-may-or-september",
      "/guides/kyrgyzstan-nomadic-life", "/guides/kyrgyzstan-travel-safety"]) assert.ok(destinations.has(path), path);
  }
});
