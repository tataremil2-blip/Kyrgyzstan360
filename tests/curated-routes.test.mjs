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

function elements(tree, type) {
  const result = [];
  Children.forEach(tree, child => {
    if (!isValidElement(child)) return;
    if (child.type === type) result.push(child);
    else result.push(...elements(child.props.children, type));
  });
  return result;
}

for (const lang of ["ru", "en"]) for (const member of [false, true]) {
  const label = lang + (member ? " member" : " guest");
  const props = {lang, day: -1, name: id => points[id][lang]};
  if (member) Object.assign(props, {guidebook: () => {}, pdf: createElement("button", null, "Export PDF")});

  test(label + " starts with closed summer, winter and self-drive groups in that order", () => {
    const selected = [];
    const menu = ReadyTours({...props, choose: id => selected.push(id), applyPreset: p => selected.push(p.id)});
    const groups = elements(menu, "details");
    const headings = lang === "ru"
      ? ["Летние туры", "Зимние туры", "Рекомендуем для самостоятельной поездки"]
      : ["Summer tours", "Winter tours", "Our self-drive picks"];
    assert.equal(groups.length, headings.length);
    const routes = groups.map((group, i) => {
      assert.ok(group.props.className.split(" ").includes("ready-tours-group"));
      assert.ok(!group.props.open);
      const [summary] = Children.toArray(group.props.children);
      assert.equal(summary.type, "summary");
      assert.equal(renderToStaticMarkup(summary.props.children), "<h3>" + headings[i] + "</h3>");
      for (const button of elements(group, "button")) button.props.onClick();
      return selected.splice(0);
    });
    assert.deepEqual(routes[0], ["individual", "group"]);
    assert.deepEqual(routes[1], [
      "ski-weekend-bishkek", "ski-weekend-almaty", "kel-suu-winter-expedition",
      "enilchek-winter-expedition", "winter-freeride",
    ]);
    assert.deepEqual(routes[2], ["issyk-north", "alay"]);
  });

  test(label + " shows every tour before the two editable recommendations", () => {
    const selected = [];
    const menu = ReadyTours({...props, choose: id => selected.push(id), applyPreset: p => selected.push(p.id)});
    const controls = elements(menu, "button");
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
