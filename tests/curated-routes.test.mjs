import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import {Children, createElement, isValidElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";

const load = createRequire(import.meta.url);
const tours = load("../lib/trip-pdf/tour-routes.json");
const presets = load("../lib/travel/guest-routes.json");
const offers = load("../lib/travel/tour-offers.json");
const {points} = load("../lib/trip-pdf/catalog.json");
const fileName = "app/[lang]/map/ReadyTours.tsx";
const code = ts.transpileModule(readFileSync(fileName, "utf8"), {
  fileName, compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true},
}).outputText;
const modules = {
  "./tours.css": {},
  "./MapSheet": ({children}) => children,
  "./MapDock": {routesTitle: {ru: "Готовые маршруты", en: "Curated routes"}},
};
const out = {};
new Function("exports", "require", code)(out, key => modules[key] ?? load(key.replace(/^@\//, "../")));
const ReadyTours = out.default;

function buttons(tree) {
  const result = [];
  Children.forEach(tree, child => {
    if (!isValidElement(child)) return;
    if (child.type === "button") result.push(child);
    else result.push(...buttons(child.props.children));
  });
  return result;
}

for (const lang of ["ru", "en"]) for (const member of [false, true]) {
  const label = lang + (member ? " member" : " guest");
  const props = {lang, day: -1, name: id => points[id][lang]};
  if (member) Object.assign(props, {guidebook: () => {}, pdf: createElement("button", null, "Export PDF")});

  test(label + " shows every tour before the two editable recommendations", () => {
    const selected = [];
    const menu = ReadyTours({...props, choose: id => selected.push(id), applyPreset: p => selected.push(p.id)});
    const controls = buttons(menu);
    const rows = controls.filter(b => b.props.className?.split(" ").includes("ready-tour-row"));
    assert.equal(rows.length, tours.length + 2);
    assert.equal(new Set(rows.map(b => renderToStaticMarkup(b.props.children))).size, rows.length);
    for (const row of rows) row.props.onClick();
    assert.deepEqual(selected.slice(0, tours.length).sort(), tours.map(t => t.id).sort());
    assert.deepEqual(selected.slice(tours.length), ["issyk-north", "alay"]);
    const recommendations = rows.filter(b => b.props.className.split(" ").includes("km-choice"));
    assert.deepEqual(recommendations, rows.slice(-2));
    for (const [i, row] of recommendations.entries()) {
      const preset = presets.find(p => p.id === selected[tours.length + i]);
      assert.ok(renderToStaticMarkup(row).includes(preset[lang]));
    }
    const guides = controls.filter(b => b.props["aria-haspopup"] === "dialog");
    assert.equal(guides.length, member ? 1 : 0);
    if (member) assert.ok(controls.indexOf(guides[0]) > controls.indexOf(rows[tours.length - 1]));
  });

  test(label + " links each tour to its own programme and booking form", () => {
    for (const tour of tours) {
      const html = renderToStaticMarkup(createElement(ReadyTours, {...props, tour}));
      const links = Array.from(html.matchAll(/href="([^"]+)"/g), m => m[1].replaceAll("&amp;", "&"));
      const path = tour.id === "winter-freeride" ? "/winter-freeride" : "/tours/" + tour.id;
      assert.ok(links.includes("/" + lang + path), tour.id);
      const book = links.find(link => link.startsWith("/" + lang + "/plan-your-trip?"));
      assert.ok(book, tour.id);
      const query = new URL(book, "https://example.invalid").searchParams;
      assert.equal(query.get("trip"), tour.title[lang]);
      assert.equal(query.get("duration"), String(tour.days.length));
      assert.equal(query.get("source"), offers[tour.id][lang].source ?? null);
      assert.equal(html.includes("Export PDF"), member);
    }
  });
}
