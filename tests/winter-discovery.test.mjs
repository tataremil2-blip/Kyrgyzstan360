import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
const { outputText } = ts.transpileModule(readFileSync("app/[lang]/winter-freeride/page.tsx", "utf8"), {
  fileName: "page.tsx",
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
});

async function render(lang, instant) {
  let connected = false;
  class RequestDate extends Date {
    constructor() {
      assert.ok(connected, "Evaluate departures at request time, not during the build");
      super(instant);
    }
  }
  const mocks = {
    "react/jsx-runtime": require("react/jsx-runtime"),
    "next/server": { connection: async () => { connected = true; } },
    "@/lib/i18n": { isLocale: value => value === lang },
    "@/lib/journeys": { freerideFieldPhotos: [] },
    "@/lib/trip-pdf/tour-routes": { getTourRoute: () => ({}) },
    "@/app/LocalizedLink": { default: ({ href, children }) => {
      const path = typeof href === "string" ? href : href.pathname + "?" + new URLSearchParams(href.query);
      return createElement("a", { href: "/" + lang + path }, children);
    } },
  };
  const exports = {};
  new Function("exports", "require", "Date", outputText)(exports, id => mocks[id] ?? { default: () => null }, RequestDate);
  return renderToStaticMarkup(await exports.default({ params: Promise.resolve({ lang }) }));
}

test("winter links and prefilled enquiries survive in every locale without offering a past start", async () => {
  for (const lang of ["en", "ru", "it", "fr"]) {
    const html = await render(lang, "2026-12-24T14:00:00Z");
    assert.doesNotMatch(html, /2026-12-15/);
    assert.equal(html.match(/dates=20/g)?.length, 9);
    assert.match(html, /source=winter-freeride-8-days&amp;duration=8&amp;dates=2026-12-25\+%E2%80%94\+2027-01-01/);
    for (const path of ["/tours/enilchek-winter-expedition", "/tours/ski-weekend-bishkek",
      "/tours/ski-weekend-almaty", "/experiences/skiing-freeride#karkyra", "/journeys/freeride-in-jyrgalan"]) {
      assert.ok(html.includes('href="/' + lang + path + '"'), lang + path);
    }
  }
});

test("Bishkek midnight retires the last departure and leaves an undated enquiry", async () => {
  const last = await render("en", "2027-03-15T17:59:59Z");
  assert.equal(last.match(/dates=20/g)?.length, 1);
  assert.match(last, /dates=2027-03-15/);
  const closed = await render("en", "2027-03-15T18:00:00Z");
  assert.doesNotMatch(closed, /dates=20|winter-calendar-card|WINTER 2026/);
  const booking = closed.match(/<section class="winter-availability".*?<\/section>/s)?.[0];
  assert.match(booking, /next winter season/);
  assert.match(booking, /\/en\/plan-your-trip\?source=winter-freeride-8-days&amp;duration=8&amp;trip=/);
});
