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
function reopen(estimate, points = catalog.points, hash = "") {
  const storage = { estimates: [estimate], saved: [], stars: [], route: { ids: [] } };
  const modules = {
    react: { useState: () => [{ storage, hash }], useEffect() {} },
    "../shared-trip/links.mjs": load("../app/[lang]/shared-trip/links.mjs"),
    "./local-trips": {},
    "./Workspace": () => null,
  };
  const out = {};
  new Function("exports", "require", outputText)(out, key => modules[key] ?? load(key.replace(/^@\//, "../")));
  return out.default({ owner: "local", estimateKey: estimate.id, lang: "en",
    catalog: { ...catalog, points }, emil: [] });
}

test("an incoming itinerary selects an isolated copy and rejects mismatched programmes", () => {
  const {sharedPath} = load("../app/[lang]/shared-trip/links.mjs");
  const open = (ids, options) => reopen({ id:"old",route:{ids:["burana"]} }, catalog.points,
    "#"+sharedPath("en",ids,options).split("#")[1]);
  const stops=tourStopIds(tour);
  const {props}=open(stops,{tour:tour.id,days:tour.days.length});
  assert.equal(props.incoming,true);
  assert.equal(props.initialTour,tour.id);
  assert.deepEqual(props.initialData.route.ids,stops);
  assert.equal(props.source,undefined);
  assert.equal(open(stops.slice(1),{tour:tour.id}).type,"main");
  assert.equal(open(stops,{}).type,"main");
  assert.equal(open(["bishkek","burana"],{guide:"unknown"}).type,"main");
});

test("file imports open a separate session only for available stops and exact programmes", () => {
  const initial={storage:{route:{ids:["burana"]},stars:[],saved:[],estimates:[],revision:8},hash:""};
  let state=initial;
  let url;
  const modules = {
    react:{useState:()=>[state,next=>{state=next;}],useEffect(){}},
    "../shared-trip/links.mjs":load("../app/[lang]/shared-trip/links.mjs"),
    "./local-trips":{readLocalTrips:()=>initial.storage},
    "./Workspace":()=>null,
  };
  const out={};
  const win={history:{replaceState:(_data,_unused,next)=>{url=next;}}};
  new Function("exports","require","window",outputText)(out,
    key=>modules[key]??load(key.replace(/^@\//,"../")),win);
  const render=()=>out.default({owner:"local",until:Date.now()+120000,lang:"ru",catalog,emil:[]});
  const original=render();
  const exact={ids:tourStopIds(tour),tour:tour.id,days:tour.days.length};
  for(const bad of [{ids:["unknown"]},{...exact,ids:exact.ids.slice(1)},{ids:exact.ids},
    {ids:["burana"],guide:"no-such-guide"}]){
    assert.equal(original.props.loadFile(bad),false);
    assert.equal(state,initial);
    assert.equal(url,undefined);
  }
  assert.equal(original.props.loadFile(exact),true);
  assert.equal(render().props.initialTour,tour.id);
  const personal={name:"Путешествие",ids:["bishkek","burana","bishkek"],days:1,nights:[0,1,0]};
  assert.equal(render().props.loadFile(personal),true);
  const restored=render().props;
  assert.equal(restored.incoming,true);
  assert.equal(restored.fromFile,true);
  assert.deepEqual(restored.initialData.route,personal);
  assert.equal(restored.initialTour,"");
  assert.deepEqual(initial.storage.route,{ids:["burana"]});
  assert.equal(url,"/ru/map?view=trip");
});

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

function localModule(path, modules = {}, localStorage) {
  const { outputText } = ts.transpileModule(readFileSync(path, "utf8"), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
  });
  const out = {};
  new Function("exports", "require", "localStorage", outputText)(out,
    key => modules[key] ?? load(key.replace(/^@\//, "../")), localStorage);
  return out;
}
const engineModules = { "@/lib/trip-budget/engine": localModule("lib/trip-budget/engine.ts") };

test("personal stays survive a local save and a shared snapshot without an extra day", () => {
  const { planDraft, sharedSchedule, selectedSchedule } = localModule("app/[lang]/shared-trip/schedule.ts", engineModules);
  const { emptyLocalTrips, readLocalTrips } = localModule("app/[lang]/my-travel/local-trips.ts", engineModules,
    { getItem: () => JSON.stringify(data) });
  const data = emptyLocalTrips();
  const ids = ["bishkek", "osh", "bishkek"];
  const input = { daysByNights: true, stopNights: [0,2,0], viaNights: [[0,"123",2]] };
  const route = { ids, ...sharedSchedule(input, { days: 4 }) };
  assert.deepEqual({ids, ...selectedSchedule(input)},route);
  assert.equal(selectedSchedule({autoNights:true,daysByNights:true}),undefined);
  data.saved = [{ ...route, key: "a".repeat(32) }];
  assert.deepEqual(planDraft(readLocalTrips("local").saved[0]).custom.input, input);
  assert.deepEqual(planDraft({ ...route, days: 5 }).custom.input,
    { days: 5, stopNights: input.stopNights, viaNights: input.viaNights });
  assert.deepEqual(planDraft({ ids, nights: input.stopNights }).custom.input, { stopNights: input.stopNights });
  for (const changes of [{ guide: "tour" }, { tour: "tour" }, { days: 3 }, { nights: [1] }, { via: [[0,"123",-1]] }]) {
    data.route = { ...route, ...changes };
    assert.equal(readLocalTrips("local"), null);
  }
});

test("an inserted stop keeps nights with the right visits before another quote or reload",()=>{
  const { matchStops } = localModule("lib/trip-budget/schedule.ts");
  const { selectedSchedule, planDraft } = localModule("app/[lang]/shared-trip/schedule.ts",engineModules);
  const ids = ["bishkek","kochkor","sonkol","kochkor","bishkek"];
  const next = ids.toSpliced(1,0,"kok-moynok-canyons");
  const input = {daysByNights:true,travelers:3,stopNights:[0,1,0,2,1],viaNights:[[2,"112",1]]};
  const changed=matchStops({ids,input},next);
  assert.deepEqual(changed,{...input,stopNights:[0,0,1,0,2,1],viaNights:[[3,"112",1]]});
  const portable=selectedSchedule(changed);
  assert.deepEqual(portable,{days:5,nights:changed.stopNights,via:changed.viaNights});
  assert.deepEqual(planDraft({ids:next,...portable}).custom.input,
    {daysByNights:true,stopNights:changed.stopNights,viaNights:changed.viaNights});
  assert.equal(selectedSchedule({...changed,daysByNights:false,days:7}).days,7);
  assert.deepEqual(matchStops({ids,input:{viaNights:[[2,"112",1]]}},next).viaNights,[[3,"112",1]]);
});

function checkArchivedGuide(guide, oldIds, currentIds, days, stopNights) {
  const old = { guide, ids: oldIds };
  const current = { guide, ids: currentIds };
  const personal = { ids: old.ids };
  const estimate = {
    id: "c".repeat(32), revision: 3, updated: 10, route: old, travelers: 2,
    title: { ru: "Выходные", en: "Weekend" },
    snapshot: { input: { days, travelers: 2, stopNights }, version: "old", amount: 350 },
  };
  const data = {
    route: old, stars: ["ala-too"], revision: 4,
    saved: [{ ...old, key: "a".repeat(32), name: "My route" }, { ...current, key: "d".repeat(32) }],
    trash: [{ ...old, key: "b".repeat(32) }, { ...old, guide: "other", key: "f".repeat(32) },
      { ...old, ids: old.ids.slice(1), key: "9".repeat(32) }],
    estimates: [estimate, { ...estimate, id: "e".repeat(32), route: { ...old, tour: "other" } }],
  };
  const localStorage = { getItem: key => key === "k360:local-trips:v1:local" ? JSON.stringify(data) : null };
  const { readLocalTrips } = localModule("app/[lang]/my-travel/local-trips.ts", engineModules, localStorage);
  const local = readLocalTrips("local");
  const expected = structuredClone(data);
  for (const row of [expected.route, expected.saved[0], expected.trash[0], expected.estimates[0].route]) delete row.guide;
  assert.deepEqual(local, expected);
  assert.deepEqual(reopen(local.estimates[0]).props.source, { ...estimate, route: personal });
}

test("The old Bishkek guide reopens as a personal trip in every local collection", () => {
  checkArchivedGuide("capital-foothills", ["bishkek", "ala-too", "alaarcha", "bishkek"],
    ["ala-too", "osh-bazaar", "bishkek", "alaarcha", "bishkek"], 2, [0, 1, 0, 0]);
});

test("The original Chong-Kemin guide keeps its own stops, nights and costs without adding Konorchek", () => {
  checkArchivedGuide("silk-road-valley", ["bishkek", "burana", "chong-kemin", "bishkek"],
    ["ala-too", "osh-bazaar", "bishkek", "burana", "chong-kemin", "konorchek-access", "bishkek"], 3, [1, 0, 1, 0]);
});
