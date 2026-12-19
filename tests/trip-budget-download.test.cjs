const test = require("node:test");
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {NextRequest} = require("next/server");
const ts = require("typescript");
const demo = require("../lib/travel/demo.mjs");

// Exercise the actual Next handler, budget service, engine and entitlement check.
// No cookies, saved budgets, road provider, storage credentials or mail are needed.
function compile(file) {
  const {outputText} = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true},
  });
  const init = new Function("exports", "require", outputText);
  return (imports = {}) => {
    const mod = {};
    init(mod, name => {
      if (name === "next/server" || name === "node:crypto") return require(name);
      assert.ok(Object.hasOwn(imports, name), "Unexpected import " + name);
      return imports[name];
    });
    return mod;
  };
}

const service = compile("lib/trip-budget/service.ts");
const handler = compile("app/api/travel-preview/route.ts");
const engine = compile("lib/trip-budget/engine.ts")();
const {defaultRates} = compile("lib/trip-budget/default-rates.ts")();
const stops = ["bishkek", "burana"];
const input = {
  currency: "KGS", days: 2, stopNights: [0, 1], stayCount: 3, foodCount: 2, meal: 15,
  car: "custom", daily: 100, insurance: 4, delivery: 5, detourKm: 15, limit: 60, excess: 0.5,
  ticket: 3, entry: 10,
};
const budget = {input, version: "test-version", amount: 1127};
const request = {owner: "alice", budget};

function fixture(complete = true) {
  process.env.VERCEL_ENV = "preview";
  const account = {...demo.simulate(null, "login"), id: "alice"};
  const paid = demo.simulate(account, "pay");
  const sessions = {buyer: paid, member: account, expired: {...paid, expires: 1}};
  class Reject extends Error { constructor(status) { super(String(status)); this.status = status; } }
  const cloud = {sessionName: "test", Reject, identify: async key => sessions[key] ? {account: sessions[key]} : null};
  const rates = {...defaultRates, version: budget.version, reserve: 345, profit: 456, commission: 567};
  const leg = {from: stops[0], to: stops[1], gaps: []};
  const legs = [complete ? {...leg, road: [[0, 0], [1, 1]], meters: 125000} : leg];
  const renders = [];
  const roads = {travelRoads: async () => legs};
  const budgetService = service({
    "server-only": {}, "../travel/cloud": cloud, "../travel/roads": roads,
    "../travel/map-intent": {}, "../trip-pdf/tour-program.mjs": {}, "../trip-pdf/catalog.json": {},
    "./engine": engine, "./rates": {loadRates: async () => rates},
  });
  const {POST} = handler({
    "@/lib/travel/demo.mjs": demo, "@/lib/travel/cloud": cloud, "@/lib/travel/roads": roads,
    "@/lib/travel/emil.json": [], "@/lib/travel/map-intent": require("../lib/travel/route-stops.mjs"), "@/lib/travel/book": {},
    "@/lib/travel/expedition-materials": {}, "@/lib/trip-pdf/expedition": {}, "@/lib/travel/transfers": {},
    "@/lib/trip-budget/service": budgetService,
    "@/lib/trip-pdf/render": {
      resolveTrip: ({lang, stops}) => ({lang, ids: stops}),
      renderTrip: async (plan, segments, origin, breakdown) => {
        renders.push({plan, segments, breakdown});
        return Buffer.from("%PDF-test");
      },
    },
  });
  async function download(fields, session = "buyer") {
    const origin = "https://preview.example.org";
    const body = JSON.stringify({action: "download", lang: "ru", stops, ...fields});
    const res = await POST(new NextRequest(origin + "/api/travel-preview", {
      method: "POST", body, headers: {origin, cookie: "test=" + session,
        "Content-Type": "application/json", "Content-Length": String(Buffer.byteLength(body))},
    }));
    assert.equal(res.headers.get("cache-control"), "private, no-store");
    if (res.ok) {
      assert.equal(res.headers.get("content-type"), "application/pdf");
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
      assert.match(res.headers.get("content-disposition"), /^attachment;/);
    }
    return res.status;
  }
  return {download, renders, legs, rates};
}

test("The authenticated PDF handler preserves all 60 stops and rejects stop 61", async () => {
  const {download, renders} = fixture();
  const ids=Array(30).fill(["osh","bishkek"]).flat();
  assert.equal(await download({stops:ids}),200);
  assert.deepEqual(renders[0].plan.ids,ids);
  assert.equal(await download({stops:[...ids,"osh"]}),400);
  assert.equal(renders.length,1);
});

test("The PDF estimate needs an active buyer and matching account", async () => {
  const {download, renders} = fixture();
  assert.equal(await download(request, "guest"), 401);
  for (const session of ["member", "expired"]) assert.equal(await download(request, session), 403);
  assert.equal(await download({budget}), 403);
  assert.equal(await download({...request, owner: "bob"}), 403);
  assert.equal(renders.length, 0);
});

test("Stale quotes, tampered totals and invalid input never produce an attachment", async () => {
  const {download, renders} = fixture();
  assert.equal(await download({...request, action: "roads"}), 400);
  for (const invalid of [null, {input}, {...budget, estimate: {budget: 1}}, {...budget, rates: {deposit: 0}}]) {
    assert.equal(await download({...request, budget: invalid}), 400);
  }
  for (const change of [{version: "other"}, {amount: 1126.99}, {amount: null}]) {
    assert.equal(await download({...request, budget: {...budget, ...change}}), 412);
  }
  for (const change of [{days: 1}, {stopNights: [0]}, {rates: {deposit: 0}}, {roadKm: 0}]) {
    assert.equal(await download({...request, budget: {...budget, input: {...input, ...change}}}), 400);
  }
  assert.equal(renders.length, 0);
});

test("The download uses the map's prices and driving legs for self-drive and guided estimates", async () => {
  const {download, renders, legs, rates} = fixture();
  // USD 427 expenses and 700 refundable deposit. KGS conversion happens only for display.
  assert.equal(await download(request), 200);
  const guided = {...input, mode: "guided", pickupKm: 20, returnKm: 15};
  // USD 540 combined service, 40 mileage, 90 accommodation, 60 meals and 22 tickets.
  assert.equal(await download({...request, lang: "en", budget: {...budget, input: guided, amount: 752}}), 200);
  for (const [i, choices] of [input, guided].entries()) {
    const {plan, segments, breakdown} = renders[i];
    assert.equal(plan.lang, i ? "en" : "ru");
    assert.deepEqual(segments, legs);
    assert.deepEqual(breakdown.input, choices);
    assert.deepEqual(breakdown.estimate, engine.calculateBudget(stops, 125000, choices, rates));
    for (const key of ["guide", "secondDriver", "guideStay", "profit", "reserve", "commission"]) {
      assert.ok(!Object.hasOwn(breakdown.estimate.rates, key));
    }
  }
});

test("Unknown distance never becomes free mileage, and plain downloads still work", async () => {
  const {download, renders} = fixture(false);
  assert.equal(await download(request), 412);
  assert.equal(await download({...request, budget: {...budget, amount: null}}), 200);
  const {estimate} = renders[0].breakdown;
  assert.equal(estimate.roadKm, null);
  assert.equal(estimate.budget, null);
  assert.equal(estimate.lodging, 90);
  assert.equal(await download({}), 200);
  assert.equal(renders[1].breakdown, undefined);
});
