import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const directory = new URL("../app/[lang]/", import.meta.url);
const files = ["browser-preferences", "analytics-attribution", "analytics"];
const modules = Object.fromEntries(files.map((name) => [
  name,
  ts.transpileModule(readFileSync(new URL(`${name}.ts`, directory), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText,
]));
function compileComponent(name) {
  return ts.transpileModule(readFileSync(new URL(`plan-your-trip/${name}.tsx`, directory), "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      jsx: ts.JsxEmit.ReactJSX,
    },
  }).outputText;
}
const compiledForm = compileComponent("TripRequestForm");
const compiledTurnstile = compileComponent("Turnstile");
const compiledPage = compileComponent("page");
const routes = JSON.parse(readFileSync(new URL("../../lib/trip-pdf/tour-routes.json", directory), "utf8"));

const origin = "https://www.kyrgyzstan360.com";
const click = "CjwKCAiA_TESTclick_123456789";
const reference = "WEB-2D6A01BD79B492FC";

function storage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

function setup({ search = "", measurementId = "G-TESTANALYTICS", session = storage() } = {}) {
  const local = storage();
  const scripts = [];
  const window = Object.assign(new EventTarget(), { location: new URL(`${origin}/en${search}`) });
  const document = {
    referrer: "https://www.google.com/search?q=private+search",
    title: "Private browser title",
    createElement: () => ({}),
    head: { append: (element) => scripts.push(element) },
  };
  const exports = {};
  for (const name of files) {
    exports[name] = {};
    vm.runInNewContext(modules[name], {
      exports: exports[name], URL, window, document, localStorage: local, sessionStorage: session,
      process: { env: {
        NEXT_PUBLIC_GA_MEASUREMENT_ID: measurementId,
        NEXT_PUBLIC_GA_UTM_ALLOWLIST: JSON.stringify({ utm_campaign: ["summer-2027"] }),
      } },
      require: (id) => exports[id.replace(/^\.\//, "")],
    });
  }
  const consent = (choice) => choice
    ? local.setItem(exports["browser-preferences"].cookieConsentKey, choice)
    : local.removeItem(exports["browser-preferences"].cookieConsentKey);
  const events = (name) => (window.dataLayer ?? [])
    .filter((args) => args[0] === "event" && (!name || args[1] === name))
    .map((args) => args[2]);
  const navigate = (path) => { window.location = new URL(path, origin); };
  return { ...exports.analytics, consent, navigate, events, scripts, session, window,
    preferences: exports["browser-preferences"],
  };
}

function setupForm({ locale = "en", consent, visible = true, abortSignal = AbortSignal, props = {},
  respond = () => Response.json({ reference, replayed: false }, { status: 201 }),
} = {}) {
  const analytics = setup();
  analytics.navigate(`/${locale}/plan-your-trip?trip=Private%20query%20note&utm_source=google`);
  const chooseConsent = (choice) => {
    analytics.consent(choice);
    analytics.syncPublicAnalytics();
    analytics.window.dispatchEvent(new Event(analytics.preferences.cookieConsentEvent));
  };
  chooseConsent(consent);

  const slots = [];
  const calls = [];
  const fields = new Map();
  const observed = new Set();
  let cursor = 0;
  let effects = [];
  let tree;
  const sameDeps = (previous, deps) => deps && previous?.length === deps.length &&
    deps.every((value, i) => Object.is(value, previous[i]));
  const React = {
    useRef(initial) { return slots[cursor++] ??= { current: initial }; },
    useState(initial) {
      const index = cursor++;
      if (!(index in slots)) slots[index] = typeof initial === "function" ? initial() : initial;
      return [slots[index], (value) => {
        slots[index] = typeof value === "function" ? value(slots[index]) : value;
      }];
    },
    useCallback(callback, deps) {
      const index = cursor++;
      if (!sameDeps(slots[index]?.deps, deps)) slots[index] = { deps, callback };
      return slots[index].callback;
    },
    useEffect(effect, deps) {
      const index = cursor++;
      const previous = slots[index];
      if (sameDeps(previous?.deps, deps)) return;
      effects.push(() => {
        previous?.cleanup?.();
        slots[index] = { deps, cleanup: effect() };
      });
    },
  };
  const element = (type, props) => {
    if (props.ref) props.ref.current = { nodeName: type.toUpperCase(), querySelector: () => null };
    if (props.name && !fields.has(props.name)) fields.set(props.name, props.defaultValue ?? "");
    return { type, props };
  };
  const imports = {
    react: React,
    "react/jsx-runtime": { jsx: element, jsxs: element },
    "@/lib/travel-requests/validation": { utmKeys: ["utm_source"] },
    "./Turnstile": { default: "Turnstile" },
    "./TripRequestSuccess": { default: "TripRequestSuccess" },
    "../analytics": analytics,
    "../browser-preferences": analytics.preferences,
  };
  const exports = {};
  class IntersectionObserver {
    constructor(callback) { this.callback = callback; }
    observe(target) { this.target = target; observed.add(this); }
    disconnect() { observed.delete(this); }
    unobserve() { this.disconnect(); }
  }
  analytics.window.IntersectionObserver = IntersectionObserver;
  vm.runInNewContext(compiledForm, {
    exports, window: analytics.window, URLSearchParams, AbortSignal: abortSignal, IntersectionObserver,
    FormData: Map,
    crypto: { randomUUID: () => "00000000-0000-4000-8000-000000000001" },
    require(name) {
      assert.ok(Object.hasOwn(imports, name), `Unexpected import ${name}`);
      return imports[name];
    },
    fetch(url, options) {
      assert.equal(url, "/api/email-leads");
      assert.equal(options.method, "POST");
      calls.push(JSON.parse(options.body));
      return respond();
    },
  });
  function render() {
    cursor = 0;
    effects = [];
    tree = exports.default({ locale, ...props });
    effects.forEach((effect) => effect());
  }
  function elements(type) {
    function find(node) {
      if (Array.isArray(node)) return node.flatMap(find);
      if (!node?.props) return [];
      return [...(node.type === type ? [node] : []), ...find(node.props.children)];
    }
    return find(tree);
  }
  const intersect = (isIntersecting) => {
    for (const observer of [...observed]) {
      observer.callback([{ isIntersecting, target: observer.target, intersectionRatio: isIntersecting ? 1 : 0 }]);
    }
  };
  render();
  intersect(visible);
  return {
    ...analytics, chooseConsent, calls, elements, intersect, render, fields,
    change(type, predicate, value) {
      const field = elements(type).find(predicate).props;
      fields.set(field.name, value);
      const form = elements("form")[0].props;
      form.onChange?.();
      render();
    },
    token() {
      elements("Turnstile")[0].props.onToken("fake-turnstile-token");
      render();
    },
    submit() { return elements("form")[0].props.onSubmit({ currentTarget: fields, preventDefault() {} }); },
  };
}

function fillRequired(form) {
  form.change("input", (node) => node.props.autoComplete === "name", "Synthetic Traveler");
  form.change("input", (node) => node.props.type === "email", "synthetic@example.invalid");
}

async function tripPage(env, lang, searchParams, budgetReview) {
  const jsx = (type, props) => ({ type, props });
  const imports = {
    "react/jsx-runtime": { jsx, jsxs: jsx },
    "@/lib/i18n": { isLocale: locale => ["en", "ru"].includes(locale) },
    "@/lib/trip-pdf/tour-routes.json": { default: routes },
    "@/lib/email-leads/budget-review": { budgetReview },
    "./TripRequestForm": { default: "TripRequestForm" },
  };
  const exports = {};
  vm.runInNewContext(compiledPage, { exports, process: { env }, require: name => imports[name] ?? {} });
  const page = await exports.default({ params: { lang }, searchParams });
  return [page.props.children].flat().find(node => node.type === "TripRequestForm")?.props;
}

test("legacy estimates keep the optional party field and reject missing reviews", async () => {
  const ref = { id:"a".repeat(32), intent:"rent", fingerprint:"b".repeat(64) };
  const query = { estimate:ref.id, intent:ref.intent, trip:"bad", travelers:"50", duration:"9", dates:"bad" };
  const env = { VERCEL_ENV:"preview" };
  for (const locale of ["en","ru"]) {
    const ready = async (id, intent, lang) => {
      assert.deepEqual([id,intent,lang], [ref.id, ref.intent, locale]);
      return { state:"ready", ref, owner:"privateOwner", title:"Rental", rows:[["Meals","20 USD"]],
        total:"300 USD", itinerary:"privateRoute", dates:"2027-06-01 – 2027-06-03", days:3 };
    };
    const props = await tripPage(env,locale,query,ready);
    assert.equal(props.previewOnly, true);
    assert.equal(props.budgetRef,ref);
    assert.doesNotMatch(JSON.stringify(props), /privateOwner|privateRoute|300 USD|bad|travelers/);
    const preview = setupForm({locale,consent:"accepted",props});
    fillRequired(preview); preview.token(); await preview.submit();
    assert.equal(preview.calls.length,0);
    assert.equal(preview.events("trip_request_conversion").length,0);
    for (const state of ["signin","invalid","refresh"]) {
      assert.equal(await tripPage(env,locale,query,async () => ({state})), undefined);
    }
    const live = await tripPage({...env,K360_PREVIEW_LIVE_FORM:"1"},locale,query,ready);
    const form = setupForm({locale,consent:"accepted",props:live});
    form.navigate("/"+locale+"/plan-your-trip?estimate="+ref.id+"&intent="+ref.intent);
    for (const field of ["durationDays","travelDates"]) {
      assert.equal(form.elements("input").find(n => n.props.name === field).props.readOnly, true);
    }
    fillRequired(form); form.token();
    form.fields.set("travelers","5"); await form.submit();
    assert.equal(form.calls.length,0);
    form.fields.set("travelers","3"); await form.submit();
    assert.equal(form.calls.length,1);
    assert.deepEqual(form.calls[0].budgetRef,ref);
    assert.equal(form.calls[0].durationDays,3);
    assert.equal(form.calls[0].travelDates,"2027-06-01 – 2027-06-03");
    assert.equal(form.events("trip_request_conversion").length,1);
    assert.doesNotMatch(JSON.stringify(form.events()),/aaaaaaaaaaaa|bbbbbbbbbbbb|2027-06|synthetic@/);
  }
});

test("reviewed party size is fixed, overrides URL hints and must match on submit", async () => {
  const ref = {id:"a".repeat(32), intent:"private", fingerprint:"b".repeat(64)};
  for (const [locale, travelers] of [["en",6],["ru",100]]) {
    const props = await tripPage({VERCEL_ENV:"preview", K360_PREVIEW_LIVE_FORM:"1"}, locale,
      {estimate:ref.id, intent:ref.intent, travelers:"2"}, async () => ({
        state:"ready", ref, title:"Jeep tour", rows:[], days:3, travelers,
        onRequest:travelers>10, total:travelers>10 ? "Стоимость по запросу" : "600 USD",
      }));
    assert.equal(props.initialTravelers,String(travelers));
    const form = setupForm({locale,consent:"accepted",props});
    const party = form.elements("input").find(n => n.props.name === "travelers").props;
    assert.equal(party.readOnly,true);
    assert.equal(party.defaultValue,String(travelers));
    fillRequired(form); form.token();
    for (const value of ["","2"]) {
      form.fields.set("travelers",value);
      await form.submit();
      assert.equal(form.calls.length,0);
    }
    form.fields.set("travelers",party.defaultValue);
    await form.submit();
    assert.equal(form.calls.length,1);
    assert.equal(form.calls[0].adults,travelers);
    assert.equal(form.events("trip_request_conversion").length,1);
    assert.doesNotMatch(JSON.stringify(form.events()), /travelers|adults|fingerprint/);
  }
});

test("an expired estimate offers a map refresh without a conversion", async () => {
  const budgetRef = { id:"a".repeat(32), intent:"assist", fingerprint:"b".repeat(64) };
  const form = setupForm({locale:"ru",consent:"accepted",props:{budgetRef},respond:() => Response.json({code:"estimate"}, {status:409})});
  fillRequired(form); form.token(); await form.submit(); form.render();
  assert.ok(form.elements("a").some(n => n.props.href === "/ru/map?estimate="+budgetRef.id));
  assert.equal(form.events("trip_request_conversion").length,0);
  assert.equal(form.events("trip_request_failed").length,1);
});

test("only the travel review branch on Vercel Preview can enter no-send mode", async () => {
  const review = { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_REF: "codex/travel-space-preview" };
  const query = { previewOnly: "true", name: "Private name", email: "private@example.invalid", phone: "1234567" };
  for (const [env, expected] of [
    [review, true], [{ ...review, VERCEL_ENV: "production" }, false],
    [{ ...review, K360_PREVIEW_LIVE_FORM: "1" }, false],
    [{ ...review, VERCEL_GIT_COMMIT_REF: "another-branch" }, false], [{}, false],
  ]) {
    const props = await tripPage(env, "en", query);
    assert.equal(props.previewOnly, expected);
    assert.doesNotMatch(JSON.stringify(props), /Private name|private@example|1234567/);
  }
});

test("summer map titles prefill matching dates, party size and duration without inventing a source", async () => {
  for (const route of routes.filter(({ id }) => ["group", "individual"].includes(id))) {
    for (const lang of ["ru", "en"]) {
      const query = { trip: route.title[lang], duration: String(route.days.length), dates: "July", travelers: "4" };
      const props = await tripPage({}, lang, query);
      assert.equal(props.initialDuration, query.duration);
      assert.equal(props.initialTravelers, query.travelers);
      assert.equal(props.initialTravelDates, query.dates);
      assert.equal(props.source, "");
      const invalid = await tripPage({}, lang, { ...query, duration: "365", travelers: "101" });
      assert.equal(invalid.initialDuration, "");
      assert.equal(invalid.initialTravelers, "");
    }
  }
});

test("browser autofill and tour details are read from the current fields even without change events", async () => {
  const form = setupForm({
    props: { context: "Group tour", initialDuration: "8", initialTravelers: "4", initialTravelDates: "July" },
  });
  assert.equal(form.elements("Turnstile").length, 0);
  assert.equal(form.elements("form")[0].props.method, "post");
  form.fields.set("name", "Synthetic Traveler");
  form.fields.set("email", "synthetic@example.invalid");
  form.fields.set("phone", "@traveler");
  await form.submit();
  form.render();
  assert.equal(form.calls.length, 0);
  assert.equal(form.elements("ul").some(node => node.props.id === "trip-errors"), true);
  form.token();
  assert.equal(form.elements("ul").some(node => node.props.id === "trip-errors"), false);
  assert.equal(form.elements("a").some(node => node.props.href.startsWith("mailto:")), false);
  await form.submit();
  assert.equal(form.calls.length, 1);
  const { name, email, phone, preferences, durationDays, adults, travelDates } = form.calls[0];
  assert.deepEqual({ name, email, phone, preferences, durationDays, adults, travelDates }, {
    name: "Synthetic Traveler", email: "synthetic@example.invalid", phone: "@traveler", preferences: "Group tour",
    durationDays: 8, adults: 4, travelDates: "July",
  });
});

test("the map review form validates locally and never posts, converts or claims a booking", async () => {
  for (const locale of ["ru", "en"]) {
    const form = setupForm({ locale, consent: "accepted", props: { previewOnly: true } });
    assert.equal(form.elements("Turnstile")[0].props.previewOnly, true);
    assert.equal(form.elements("button").find(node => node.props.type === "submit").props.disabled, true);
    form.token();
    await form.submit();
    form.render();
    assert.equal(form.elements("input").filter(node => node.props["aria-invalid"]).length, 2);
    fillRequired(form);
    await form.submit();
    form.render();
    assert.match(form.elements("p").find(node => node.props.role === "status").props.children, /Проверка пройдена|passed the check/);
    assert.equal(form.elements("TripRequestSuccess").length, 0);
    assert.equal(form.calls.length, 0);
    assert.equal(form.events("trip_request_submit_attempted").length, 0);
    assert.equal(form.events("trip_request_conversion").length, 0);
  }
});

test("a form view requires both visibility and consent and is only counted once per mount", () => {
  const form = setupForm({ visible: false });
  assert.equal(form.events("trip_request_viewed").length, 0);
  form.chooseConsent("accepted");
  assert.equal(form.events("trip_request_viewed").length, 0);
  form.chooseConsent("rejected");
  form.intersect(true);
  assert.equal(form.events("trip_request_viewed").length, 0);
  form.chooseConsent("accepted");
  assert.equal(form.events("trip_request_viewed").length, 1);
  form.intersect(false);
  form.intersect(true);
  form.render();
  form.chooseConsent("rejected");
  form.chooseConsent("accepted-attribution");
  assert.equal(form.events("trip_request_viewed").length, 1);
  assert.equal(form.events("trip_request_started").length, 0);
  assert.equal(form.events("trip_request_conversion").length, 0);
});

test("an empty form and missing Turnstile token report distinct client failures without sending a POST", async () => {
  const form = setupForm({ consent: "accepted" });
  await form.submit();
  form.render();
  assert.equal(form.calls.length, 0);
  assert.equal(form.events("trip_request_started").length, 1);
  assert.equal(form.events("trip_request_submit_attempted").length, 1);
  assert.equal(form.events("trip_request_validation_failed")[0].reason, "validation");
  assert.equal(form.events("trip_request_validation_failed")[0].stage, "client");
  assert.equal(form.elements("input").filter((node) => node.props["aria-invalid"]).length, 2);
  assert.equal(form.events("trip_request_failed").length, 0);

  fillRequired(form);
  await form.submit();
  assert.equal(form.calls.length, 0);
  assert.equal(form.events("trip_request_started").length, 1);
  assert.equal(form.events("trip_request_submit_attempted").length, 2);
  assert.equal(form.events("trip_request_failed")[0].reason, "challenge");
  assert.equal(form.events("trip_request_failed")[0].stage, "client");
  assert.equal(form.events("trip_request_conversion").length, 0);
});

test("English and Russian travel inquiries accept just name and email, with analytics optional", async () => {
  for (const locale of ["en", "ru"]) {
    const form = setupForm({ locale, consent: locale === "en" ? "accepted" : "rejected" });
    const required = form.elements("input").filter((node) => node.props.required).map((node) => node.props.autoComplete);
    assert.deepEqual(required, ["name", "email"]);
    fillRequired(form);
    form.token();
    await form.submit();
    form.render();
    assert.equal(form.calls.length, 1);
    assert.equal(form.calls[0].locale, locale);
    assert.equal(form.calls[0].phone, "");
    assert.equal(form.calls[0].preferences, "");
    assert.equal(form.calls[0].durationDays, null);
    assert.equal(form.calls[0].adults, null);
    assert.equal(form.elements("TripRequestSuccess").length, 1);
    const hits = form.events("trip_request_conversion");
    assert.equal(hits.length, locale === "en" ? 1 : 0);
    if (hits.length) assert.equal(hits[0].language, locale);
    if (locale === "ru") assert.equal(form.events().length, 0);
  }
});

test("a second submit while the POST is pending cannot emit another attempt or conversion", async () => {
  let complete;
  const response = new Promise((resolve) => { complete = resolve; });
  const form = setupForm({ consent: "accepted", respond: () => response });
  fillRequired(form);
  form.change("input", (node) => node.props.autoComplete === "tel", "+1 (800) 555-0100");
  form.change("textarea", () => true, "Private travel wishes");
  form.token();
  const first = form.submit();
  form.render();
  assert.equal(form.elements("button").find((node) => node.props.type === "submit").props.disabled, true);
  await form.submit();
  assert.equal(form.calls.length, 1);
  assert.equal(form.events("trip_request_submit_attempted").length, 1);
  assert.equal(form.events("trip_request_conversion").length, 0);
  complete(Response.json({ reference, replayed: false }, { status: 201 }));
  await first;
  assert.equal(form.events("trip_request_conversion").length, 1);
  assert.equal(form.calls[0].phone, "+1 (800) 555-0100");
  assert.equal(form.calls[0].preferences, "Private travel wishes");
  assert(!JSON.stringify(form.window.dataLayer).match(/Synthetic Traveler|synthetic@example|555-0100|Private|fake-turnstile|WEB-/));
});

test("API rejections, network errors and replayed requests do not convert", async () => {
  const cases = [
    { respond: () => Response.json({ code: "rate" }, { status: 429 }), reason: "rate", stage: "api" },
    { respond: () => Response.json({ code: "challenge" }, { status: 400 }), reason: "challenge", stage: "api" },
    { respond: () => Response.json({ reference, replayed: false }, { status: 200 }), reason: "unavailable", stage: "api" },
    { respond: () => new Response("not json", { status: 502 }), reason: "unavailable", stage: "api" },
    { respond: () => { throw new TypeError("Private transport detail"); }, reason: "network", stage: "transport" },
    { respond: () => Response.json({ reference, replayed: true }, { status: 201 }) },
  ];
  for (const { respond, reason, stage } of cases) {
    const form = setupForm({ consent: "accepted", respond });
    fillRequired(form);
    form.token();
    await form.submit();
    form.render();
    assert.equal(form.calls.length, 1);
    assert.equal(form.events("trip_request_submit_attempted").length, 1);
    assert.equal(form.events("trip_request_conversion").length, 0);
    assert.equal(form.elements("TripRequestSuccess").length, reason ? 0 : 1);
    const failure = form.events("trip_request_failed");
    assert.equal(failure.length, reason ? 1 : 0);
    if (reason) {
      assert.equal(failure[0].reason, reason);
      assert.equal(failure[0].stage, stage);
    }
    assert(!JSON.stringify(form.window.dataLayer).includes("Private transport detail"));
  }
});

test("a browser missing AbortSignal.timeout reports a client failure before sending", async () => {
  const form = setupForm({ consent: "accepted", abortSignal: {} });
  fillRequired(form);
  form.token();
  await form.submit();
  form.render();
  assert.equal(form.calls.length, 0);
  assert.equal(form.events("trip_request_submit_attempted").length, 1);
  assert.equal(form.events("trip_request_failed")[0].reason, "unavailable");
  assert.equal(form.events("trip_request_failed")[0].stage, "client");
  assert.equal(form.events("trip_request_conversion").length, 0);
  assert.equal(form.elements("button").find((node) => node.props.type === "submit").props.disabled, false);
});

test("missing Turnstile configuration reports only a consented, deduplicated client failure", () => {
  const analytics = setup();
  analytics.navigate("/ru/plan-your-trip");
  const effects = [];
  const imports = {
    react: {
      useRef: (current) => ({ current }),
      useState: (value) => [value, () => assert.fail("Missing configuration must not initialize a widget")],
      useEffect: (effect) => effects.push(effect),
    },
    "react/jsx-runtime": { jsx: (type, props) => ({ type, props }) },
    "../analytics": analytics,
  };
  const exports = {};
  vm.runInNewContext(compiledTurnstile, {
    exports, process: { env: {} },
    require(name) {
      assert.ok(Object.hasOwn(imports, name), `Unexpected import ${name}`);
      return imports[name];
    },
  });
  const alert = exports.default({ locale: "ru", reset: 0, onToken() { assert.fail("No token is available"); } });
  assert.equal(alert.props.role, "alert");
  assert.match(alert.props.children, /Проверка формы временно недоступна/);
  effects[0]();
  assert.equal(analytics.events().length, 0);
  analytics.consent("accepted");
  effects[0]();
  effects[0]();
  const failures = analytics.events("trip_request_verification_failed");
  assert.equal(failures.length, 1);
  assert.equal(failures[0].reason, "unavailable");
  assert.equal(failures[0].stage, "client");
  assert.equal(failures[0].language, "ru");
  assert.equal(analytics.events("trip_request_submit_attempted").length, 0);
  assert.equal(analytics.events("trip_request_conversion").length, 0);
});

test("the visible Cloudflare test key is restricted to the no-send trip request", async () => {
  for (const [action, previewOnly, expected] of [
    ["trip_request", true, "1x00000000000000000000AA"], ["trip_request", false, "configured"],
    ["trip_pdf", true, "configured"], ["mini_guide", true, "configured"],
  ]) {
    let options;
    let failure;
    const tokens = [];
    const effects = [];
    const jsx = (type, props) => {
      if (props.ref) props.ref.current = { clientWidth: 310 };
      return { type, props };
    };
    const imports = {
      react: {
        useRef: current => ({ current }),
        useState: value => [value, next => { failure = next; }],
        useEffect: effect => effects.push(effect),
      },
      "react/jsx-runtime": { jsx, jsxs: jsx },
      "../analytics": { trackPublicEvent: () => false },
    };
    const window = Object.assign(new EventTarget(), {
      turnstile: { render: (_, config) => { options = config; return "widget"; }, remove() {} },
    });
    const exports = {};
    vm.runInNewContext(compiledTurnstile, {
      exports, window, process: { env: { NEXT_PUBLIC_TURNSTILE_SITE_KEY: "configured" } }, require: name => imports[name],
    });
    exports.default({ action, locale: "ru", reset: 0, previewOnly, onToken: token => tokens.push(token) });
    const unmount = effects[0]();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(options.sitekey, expected);
    assert.equal(options.action, action);
    options["error-callback"]("110200");
    assert.equal(failure.reason, action === "trip_request" ? "configuration" : "unavailable");
    assert.deepEqual(tokens, [""]);
    options.callback("verified");
    assert.equal(failure, null);
    unmount();
    options.callback("stale");
    assert.deepEqual(tokens, ["", "verified"]);
  }
});

test("no GA tag, hits or attribution storage without opt-in or a configured measurement ID", () => {
  const a = setup({ search: `?gclid=${click}&utm_source=google` });
  a.syncPublicAnalytics();
  a.trackPublicEvent("build_your_adventure_click", "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: false }, "en");
  a.consent("rejected");
  a.syncPublicAnalytics();
  assert.equal(a.scripts.length, 0);
  assert.equal(a.events().length, 0);
  assert.equal(a.session.getItem("k360-analytics-attribution-v1"), null);

  const unconfigured = setup({ measurementId: "" });
  unconfigured.consent("accepted");
  unconfigured.syncPublicAnalytics();
  assert.equal(unconfigured.scripts.length, 0);
});

test("analytics opt-in sends manual views with only approved campaign and public-source values", () => {
  const a = setup({ search: `?gclid=${click}&utm_source=google&utm_campaign=summer-2027&utm_term=Jane-Smith&email=jane@example.net&phone=01234567890` });
  a.syncPublicAnalytics();
  a.consent("accepted");
  a.syncPublicAnalytics();
  a.syncPublicAnalytics();
  assert.equal(a.scripts.length, 1);
  assert.equal(a.scripts[0].referrerPolicy, "no-referrer");
  let views = a.events("page_view");
  assert.equal(views.length, 1);
  assert.equal(views[0].page_location, `${origin}/en?utm_source=google&utm_campaign=summer-2027`);
  assert.equal(views[0].page_referrer, "https://www.google.com/");
  const commands = a.window.dataLayer.map((args) => Array.from(args));
  assert.equal(commands.find((args) => args[0] === "config")[2].send_page_view, false);
  assert.equal(commands.find((args) => args[0] === "consent" && args[1] === "update")[2].ad_user_data, "denied");
  assert(!JSON.stringify(commands).match(/Jane|private|example\.net|012345|Private browser title|CjwK/));

  a.trackPublicEvent("build_your_adventure_click", "en");
  a.navigate("/en/plan-your-trip?trip=private+request+note");
  a.syncPublicAnalytics();
  views = a.events("page_view");
  assert.equal(views.length, 2);
  assert.equal(views[1].page_location, `${origin}/en/plan-your-trip?utm_source=google&utm_campaign=summer-2027`);
  assert.equal(views[1].landing_path, "/en");
  assert.equal(views[1].page_referrer, `${origin}/en`);
  assert.equal(a.events("build_your_adventure_click").length, 1);
});

test("separate ad-attribution opt-in preserves the click ID across full navigation and revocation clears it", () => {
  const a = setup({ search: `?gclid=${click}` });
  a.consent("accepted-attribution");
  a.syncPublicAnalytics();
  assert.equal(new URL(a.events("page_view")[0].page_location).searchParams.get("gclid"), click);
  const b = setup({ session: a.session });
  b.navigate("/ru/plan-your-trip?secret=ignored");
  b.consent("accepted-attribution");
  b.syncPublicAnalytics();
  assert.equal(new URL(b.events("page_view")[0].page_location).searchParams.get("gclid"), click);
  assert.equal(b.events("page_view")[0].landing_path, "/en");
  b.consent(undefined);
  b.syncPublicAnalytics();
  b.trackPublicEvent("build_your_adventure_click", "ru");
  assert.equal(b.events().length, 1);
  assert.equal(b.window["ga-disable-G-TESTANALYTICS"], true);
  assert.equal(b.session.getItem("k360-analytics-attribution-v1"), null);
});

test("only a 201 fresh accepted lead counts once and its reference stays out of GA4", () => {
  const a = setup();
  a.consent("accepted");
  a.navigate("/en/plan-your-trip");
  a.trackAcceptedTripRequest(503, { reference, replayed: false }, "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: true }, "en");
  a.trackAcceptedTripRequest(201, { reference }, "en");
  assert.equal(a.events("trip_request_conversion").length, 0);
  a.trackAcceptedTripRequest(201, { reference, replayed: false }, "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: false }, "en");
  assert.equal(a.events("trip_request_conversion").length, 1);
  assert(!JSON.stringify(a.window.dataLayer).includes(reference));
});

test("page views and form lifecycle events never become lead conversions", () => {
  const a = setup();
  a.consent("accepted");
  a.syncPublicAnalytics();
  a.trackPublicEvent("trip_request_started", "en");
  a.trackPublicEvent("trip_request_failed", "en", "validation");
  a.navigate("/en/plan-your-trip");
  a.syncPublicAnalytics();
  a.navigate("/ru/winter-freeride");
  a.syncPublicAnalytics();

  assert.equal(a.events("page_view").length, 3);
  assert.equal(a.events("trip_request_started").length, 1);
  assert.equal(a.events("trip_request_failed").length, 1);
  assert.equal(a.events("trip_request_conversion").length, 0);
  assert.equal(a.events("ads_conversion___1").length, 0);
});

test("dynamic URLs and later referrers cannot disclose arbitrary path segments", () => {
  const a = setup();
  a.consent("accepted");
  a.navigate("/en/tours/private-customer-slug");
  a.syncPublicAnalytics();
  a.navigate("/en/plan-your-trip");
  a.syncPublicAnalytics();
  const views = a.events("page_view");
  assert.equal(views[0].page_location, `${origin}/en/tours/detail`);
  assert.equal(views[1].page_referrer, `${origin}/en/tours/detail`);
  assert(!JSON.stringify(a.window.dataLayer).includes("private-customer-slug"));
  a.navigate("/en/account");
  a.syncPublicAnalytics();
  assert.equal(a.events("page_view").length, 2);
});
