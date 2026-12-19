const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");
const { NextRequest } = require("next/server");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const catalog = require("../lib/trip-pdf/catalog.json");

const compiled = new Map();
function load(file, env, modules = {}) {
  if (!compiled.has(file)) {
    const { outputText } = ts.transpileModule(fs.readFileSync(file, "utf8"), { fileName: file, compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
    } });
    compiled.set(file, new Function("exports", "require", "process", outputText));
  }
  const result = {};
  compiled.get(file)(result, name => {
    if (Object.hasOwn(modules, name)) return modules[name];
    if (name === "server-only" || name.endsWith(".css")) return {};
    if (["node:crypto", "next/server", "react", "react/jsx-runtime"].includes(name)) return require(name);
    throw Error("Unexpected module " + name);
  }, { env });
  return result;
}
const owner = "33b06024-b591-4c2b-98ba-e8269074e165";
const id = "8d91cc65-4c9b-44de-bdf4-ef7f9b165c25";
const { defaultRates } = load("lib/trip-budget/default-rates.ts", {});
const draft = () => structuredClone(defaultRates);
const origin = "https://branch.invalid";
class Reject extends Error { constructor(status) { super("Rejected"); this.status = status; } }
const denied = code => err => err instanceof Reject && err.status === code;

function setup(createClient = () => { throw Error("Unexpected DB call"); }) {
  const env = { VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "branch.invalid", K360_TRIP_ADMIN_ID: owner, TRAVEL_STORE_ID: "private" };
  const rows = new Map();
  const cloud = {
    Reject, sessionName: "travel", digest: s => s,
    identify: async token => token === "none" ? null : {
      uid: (token === "owner" || token === "expired" ? "a" : "b").repeat(64),
      account: { id: token === "buyer" ? id : owner, expires: token === "expired" ? 0 : Date.now() + 60000 },
    },
    read: async path => rows.has(path) ? { value: rows.get(path) } : null,
    change: async (path, fn) => rows.set(path, fn(rows.get(path))),
  };
  const rates = load("lib/trip-budget/rates.ts", env, {
    "./admin": load("lib/trip-budget/admin.ts", env),
    "./default-rates": { defaultRates }, "@/lib/travel/cloud": cloud,
    "@/lib/trip-pdf/catalog.json": catalog, "@/lib/travel-requests/database": {},
    "@supabase/supabase-js": { createClient },
  });
  const admin = { "@/lib/travel/cloud": cloud, "@/lib/trip-budget/rates": rates };
  const { POST } = load("app/api/trip-rates/route.ts", env, admin);
  const { proxy } = load("proxy.ts", env, { "./lib/i18n": { isLocale: v => ["ru", "en"].includes(v) } });
  const post = (token, data, extra = {}) => {
    const body = JSON.stringify(data);
    return POST(new NextRequest(origin + "/api/trip-rates", { method: "POST", body, headers: {
      origin, "content-type": "application/json", "content-length": String(Buffer.byteLength(body)),
      cookie: "travel=" + token, ...extra,
    } }));
  };
  return { rates, rows, env, admin, post, proxy };
}

test("Preview proxy allows only the guarded rate paths without reactivating login, the legacy CRM or Server Actions", () => {
  const { env, proxy } = setup();
  const status = (path, method, headers) => proxy(new NextRequest(origin + path, { method, headers })).status;
  for (const path of ["/admin", "/admin/login", "/admin/trip-rates/other", "/ru/admin/trip-rates", "/api/trip-rates"]) {
    assert.equal(status(path, "GET"), 404);
  }
  assert.equal(status("/admin/trip-rates", "GET"), 200);
  assert.equal(status("/api/trip-rates", "POST"), 200);
  assert.equal(status("/admin/trip-rates", "POST"), 404);
  assert.equal(status("/api/trip-rates", "POST", { "next-action": "invalid" }), 404);
  delete env.K360_TRIP_ADMIN_ID;
  assert.equal(status("/admin/trip-rates", "GET"), 404);
  env.K360_TRIP_ADMIN_ID = owner;
  env.VERCEL_ENV = "production";
  assert.equal(status("/admin/trip-rates", "GET"), 404);
  assert.equal(status("/api/trip-rates", "POST"), 404);
});

test("Private rates require the assigned cloud account on the page and again at save time", async () => {
  const { env, rows, rates, admin, post } = setup();
  let token;
  const page = load("app/admin/trip-rates/page.tsx", env, {
    ...admin, "@/lib/trip-pdf/catalog.json": catalog, "./RateEditor": () => null,
    "next/headers": { cookies: async () => ({ get: () => ({ value: token }) }) },
    "next/navigation": { notFound: () => { throw Error("404"); } },
  }).default;
  for (token of ["none", "expired", "buyer", ""]) {
    await assert.rejects(page({ searchParams: Promise.resolve({}) }), /404/);
    const response = await post(token, draft());
    assert.equal(response.status, 403);
    assert.equal(await response.text(), "");
  }
  token = "owner";
  const view = await page({ searchParams: Promise.resolve({ lang: "en" }) });
  assert.equal(view.props.initial.guide, 200);
  assert.equal(view.props.initial.secondDriver, 150);
  for (const [extra, expected] of [
    [{ origin: "https://other.invalid" }, 403], [{ "next-action": "x" }, 403],
    [{ "content-type": "text/plain" }, 415], [{ "content-length": "260000" }, 413],
  ]) assert.equal((await post(token, draft(), extra)).status, expected);
  env.VERCEL_ENV = "production";
  assert.equal((await post(token, draft())).status, 404);
  await assert.rejects(rates.saveRates(owner, draft()), denied(404));
  assert.equal(rows.size, 0);
});

test("A verified profile selector authorizes only one live Preview identity and records its account UUID", async () => {
  const {env, rates, rows, post} = setup();
  const selector = "uid:" + "a".repeat(64);
  env.K360_TRIP_ADMIN_ID = selector;
  for (const token of ["none", "expired", "buyer", "other"]) {
    assert.equal(await rates.rateAdministrator(token), null);
    assert.equal((await post(token, {...draft(),uid:selector.slice(4)})).status,403);
  }
  const actor = await rates.rateAdministrator("owner");
  assert.equal(actor.account.id, owner);
  const response = await post("owner", draft());
  assert.equal(response.status, 200);
  assert.equal((await response.text()).includes(selector.slice(4)),false);
  assert.equal([...rows.values()][0].actor,owner);
  for (const bad of ["", selector.slice(4), selector.slice(0,-1), selector+" ", "uid:"+"b".repeat(64)]) {
    env.K360_TRIP_ADMIN_ID = bad;
    assert.equal(await rates.rateAdministrator("owner"),null);
    await assert.rejects(rates.saveRates(actor,draft()),denied(403));
  }
  env.K360_TRIP_ADMIN_ID=selector;
  env.VERCEL_ENV="production";
  assert.equal(await rates.rateAdministrator("owner"),null);
  assert.equal((await post("owner",draft())).status,404);
});

test("Rates validate known pins, service identity, price precision, nonzero FX and special transport rules", () => {
  const { rates } = setup();
  assert.deepEqual(rates.parseRates(defaultRates), defaultRates);
  for (const mutate of [
    d => d.fx = 0, d => d.cars.suv = 12.345, d => d.guide = -1, d => d.meal = Infinity,
    d => d.secondDriver = -1, d => d.secondDriver = 150.005, d => d.secondDriver = "150",
    d => d.version = "bad", d => d.activities.push(d.activities[0]), d => d.activities.shift(),
    d => d.activities[0].places.push("missing-point"), d => d.activities[0].unit = "group",
    d => d.activities[0].places.push("kel-suu"), d => d.activities[0].label.private = "not a field",
    d => d.activities.find(a => a.id === "uaz-day").places = ["karakol"],
    d => d.activities.push({ ...d.activities[0], id: "constructor" }),
  ]) {
    const d = draft();
    mutate(d);
    assert.throws(() => rates.parseRates(d), denied(400));
  }
});

test("Legacy rate cards gain the second driver only on read until an administrator saves a complete draft", async () => {
  const { post, rows, rates } = setup();
  const first = await (await post("owner", { ...draft(), guide: 215, fx: 88 })).json();
  const record = [...rows.values()][0];
  delete record.rates.secondDriver;
  const loaded = await rates.loadRates();
  assert.deepEqual(loaded, { ...first, secondDriver: 150 });
  assert.ok(!Object.hasOwn(record.rates, "secondDriver"));
  assert.equal((await post("owner", record.rates)).status, 400);
  const edited = { ...loaded, secondDriver: 165.50 };
  const saved = await (await post("owner", edited)).json();
  assert.notEqual(saved.version, first.version);
  assert.deepEqual(await rates.loadRates(), { ...edited, version: saved.version });
  assert.equal((await post("owner", loaded)).status, 409);

  [...rows.values()][0].rates.secondDriver = null;
  await assert.rejects(rates.loadRates(), denied(503));
});

test("Private store updates service pins and tickets atomically, isolates branches and rejects stale tabs", async () => {
  const { env, post, rows, rates } = setup();
  const d = draft();
  d.activities[0].places = ["kel-suu"];
  d.activities.push({ id: "extra-" + id, price: 7.5, unit: "person", label: { en: "Entry", ru: "Вход" },
    kind: "ticket", selected: true, places: ["karakol", "bishkek"] });
  d.fx = 88.25;
  const res = await post("owner", d);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("cache-control"), /no-store/);
  const first = await res.json();
  assert.notEqual(first.version, d.version);
  assert.deepEqual(await rates.loadRates(), { ...d, version: first.version });
  assert.equal((await post("owner", d)).status, 409);
  assert.equal((await post("owner", { ...first, fx: -1 })).status, 400);
  first.activities.pop();
  assert.equal((await post("owner", first)).status, 200);
  assert.equal((await rates.loadRates()).activities.length, defaultRates.activities.length);
  assert.equal(rows.size, 1);
  env.VERCEL_BRANCH_URL = "other.invalid";
  assert.equal(await rates.loadRates(), defaultRates);
  env.VERCEL_BRANCH_URL = "branch.invalid";
  rows.set([...rows.keys()][0], { rates: { bad: true } });
  await assert.rejects(rates.loadRates(), denied(503));
});

test("Dedicated SQL opt-in uses conditional updates and never switches to a different price list on failure", async () => {
  let record;
  const { env, rates, rows } = setup((url, key) => {
    assert.equal(url, "https://dedicated.invalid");
    assert.equal(key, "test");
    return { from(table) {
      assert.equal(table, "trip_budget_rates");
      const filters = {};
      let patch, insert = false;
      return {
        eq(col, val) { filters[col] = val; return this; },
        update(data) { patch = data; return this; },
        insert(data) { patch = data; insert = true; return this; },
        select() { return this; },
        async maybeSingle() {
          if (insert && record) return { error: { code: "23505" } };
          if (patch && !insert && filters["rates->>version"] !== record.rates.version) return { data: null };
          if (!insert && record && filters.scope !== record.scope) return { data: null };
          if (patch) record = { ...record, ...patch };
          return { data: record ?? null };
        },
      };
    } };
  });
  env.K360_TRIP_DB_URL = "https://dedicated.invalid";
  await assert.rejects(rates.loadRates(), denied(503));
  env.K360_TRIP_DB_SECRET = "test";
  const actor = await rates.rateAdministrator("owner");
  const first = await rates.saveRates(actor, draft());
  await assert.rejects(rates.saveRates(actor, draft()), denied(409));
  record.rates = { ...record.rates };
  delete record.rates.secondDriver;
  assert.deepEqual(await rates.loadRates(), first);
  const second = await rates.saveRates(actor, { ...first, deposit: 450, secondDriver: 175 });
  assert.deepEqual(await rates.loadRates(), second);
  await assert.rejects(rates.saveRates(actor, first), denied(409));
  assert.equal(rows.size, 0);
  const sql = fs.readFileSync("supabase/migrations/20261219000200_trip_budget_rates.sql", "utf8");
  assert.match(sql, /enable row level security/);
  assert.match(sql, /revoke all .* from public, anon, authenticated/);
});

test("Administrator price editor renders both languages without importing server pricing into its client module", () => {
  const Editor = load("app/admin/trip-rates/RateEditor.tsx", {}).default;
  for (const locale of ["ru", "en"]) {
    const html = renderToStaticMarkup(React.createElement(Editor, { initial: draft(), locale, places: [] }));
    assert.ok(html.includes(locale === "ru" ? "Второй водитель, USD/день" : "Second driver, USD/day"));
    assert.ok(html.includes('value="150"'));
    assert.ok(html.includes(locale === "ru" ? "Пограничные зоны" : "Border zones"));
    assert.ok(html.includes(locale === "ru" ? "Добавить билет" : "Add ticket"));
    assert.ok(html.includes(locale === "ru" ? "Сохранить тарифы" : "Save rates"));
    assert.ok(html.includes("87.5"));
  }
});
