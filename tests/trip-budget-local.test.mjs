import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import ts from "typescript";
import { tourStopIds } from "../lib/trip-pdf/tour-program.mjs";

const load = createRequire(import.meta.url);
const catalog = load("../lib/trip-pdf/catalog.json");
const tour = load("../lib/trip-pdf/tour-routes.json").find(t => t.id === "highland-loop");
const ids = tourStopIds(load("../lib/travel/self-drive-loop.json"));
const fileName = "app/[lang]/my-travel/LocalWorkspace.tsx";
const { outputText } = ts.transpileModule(readFileSync(fileName, "utf8"), {
  fileName, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
});

// Supply the browser's already-loaded state without mounting Leaflet or calling the API.
function reopen(estimate, points = catalog.points) {
  const storage = { estimates: [estimate], saved: [], stars: [], route: { ids: [] } };
  const modules = {
    react: { useState: () => [{ storage }], useEffect() {} },
    "./local-trips": {},
    "./Workspace": () => null,
  };
  const out = {};
  new Function("exports", "require", outputText)(out, key => modules[key] ?? load(key.replace(/^@\//, "../")));
  return out.default({ owner: "local", estimateKey: estimate.id, lang: "en",
    catalog: { ...catalog, points }, emil: [] });
}

test("An old eight-day estimate reopens with its exact stops and costs, leaving the saved tour intact", () => {
  assert.equal(ids.length, 17);
  const snapshot = { input: { days: 8, travelers: 3 }, version: "saved", amount: 4000 };
  const estimate = { id: "a".repeat(32), route: { tour: "highland-loop", ids }, snapshot };
  const original = structuredClone(estimate);
  const { props } = reopen(estimate);
  assert.equal(props.initialTour, "");
  assert.equal(props.initialTool, "budget");
  assert.deepEqual(props.initialData.route.ids, ids);
  assert.deepEqual(props.source.route, { ids });
  assert.deepEqual(props.source.snapshot, snapshot);
  assert.deepEqual(estimate, original);
});

test("Only the archived sequence gets a personal route, with no access to removed or tour-only pins", () => {
  const open = (route, points) => reopen({ id: "b".repeat(32), route }, points);
  const old = { tour: "highland-loop", ids };
  const points = { ...catalog.points };
  delete points["kadji-sai"];
  assert.equal(open(old, points).type, "main");
  assert.equal(open({ ...old, ids: ids.slice(1) }).type, "main");
  assert.equal(open({ ...old, tour: "unknown" }).type, "main");
  assert.equal(open({ ...old, guide: "other" }).type, "main");
  const current = { tour: "highland-loop", ids: tourStopIds(tour) };
  assert.equal(open(current).props.initialTour, current.tour);
  assert.deepEqual(open(current).props.source.route, current);
});
