import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import vm from "node:vm";
import ts from "typescript";

const directory = new URL("../app/[lang]/", import.meta.url);
const validation = {};
vm.runInNewContext(ts.transpileModule(readFileSync(new URL("../../lib/email-leads/validation.ts",directory),"utf8"), {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}
}).outputText, {exports: validation});
const files = ["browser-preferences", "analytics-attribution", "analytics"];
const places = {};
vm.runInNewContext(ts.transpileModule(readFileSync(new URL("../../lib/place-slugs.ts", directory), "utf8"), {
  compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022}
}).outputText, { exports: places });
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
const receipt = {};
const require = createRequire(import.meta.url);
const suggestions = {};
class MockEmailField {
  focus() { this.focused = true; }
}
vm.runInNewContext(compileComponent("../EmailSuggestions"), {
  exports: suggestions, HTMLInputElement: MockEmailField,
  require: name => name === "@/lib/email-leads/validation" ? validation : require(name),
});
vm.runInNewContext(compileComponent("TripRequestSuccess"), {
  exports: receipt,
  require(name) {
    if (name === "react" || name === "react/jsx-runtime") return require(name);
    if (name === "next/link") return { default: "a" };
    if (name === "../Messengers") return { default: () => null };
    throw new Error(`Unexpected receipt import: ${name}`);
  },
});
const compiledTurnstile = compileComponent("Turnstile");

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

function setup({ search = "", measurementId = "G-TESTANALYTICS", session = storage(),
  referrer = "https://www.google.com/search?q=private+search",
} = {}) {
  const local = storage();
  const scripts = [];
  const window = Object.assign(new EventTarget(), { location: new URL(`${origin}/en${search}`) });
  const document = {
    referrer,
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
      require: (id) => id === "@/lib/place-slugs" ? places : exports[id.replace(/^\.\//, "")],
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

function setupForm({ locale = "en", waitlist = false, mini = false, rentalType, consent, visible = true, abortSignal = AbortSignal,
  session, referrer, search = "?trip=Private%20query%20note&utm_source=google",
  respond = () => Response.json({ reference, replayed: false, crmStored: true }, { status: 201 }),
} = {}) {
  const analytics = setup({ session, referrer });
  analytics.navigate(`/${locale}/plan-your-trip${search}`);
  const chooseConsent = (choice) => {
    analytics.consent(choice);
    analytics.syncPublicAnalytics();
    analytics.window.dispatchEvent(new Event(analytics.preferences.cookieConsentEvent));
  };
  chooseConsent(consent);

  const slots = [];
  const calls = [];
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
    if (props.ref) props.ref.current = { nodeName: type.toUpperCase() };
    return { type, props };
  };
  const imports = {
    react: React,
    "react/jsx-runtime": { jsx: element, jsxs: element },
    "@/lib/email-leads/validation": validation,
    "../EmailSuggestions": suggestions,
    "../ContactNotice": { default: "ContactNotice" },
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
    exports, location: {origin:"https://www.kyrgyzstan360.com"}, document: {referrer:""}, window: analytics.window, URL, URLSearchParams, AbortSignal: abortSignal, IntersectionObserver,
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
    tree = exports.default({ locale, waitlist, mini, rental: !!rentalType, rentalType });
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
  const focused = [];
  return {
    focused, ...analytics, chooseConsent, calls, elements, intersect, render,
    change(type, predicate, value) {
      elements(type).find(predicate).props.onChange({ target: { value } });
      const form = elements("form")[0].props;
      form.onChange?.();
      render();
    },
    token() {
      elements("Turnstile")[0].props.onToken("fake-turnstile-token");
      render();
    },
    submit() { return elements("form")[0].props.onSubmit({ preventDefault() {}, currentTarget: { querySelector: selector => ({focus: () => focused.push(selector)}) } }); },
  };
}

function fillRequired(form) {
  form.change("input", (node) => node.props.autoComplete === "name", "Synthetic Traveler");
  form.change("input", (node) => node.props.type === "text", "synthetic@example.invalid");
}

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
  assert.deepEqual(form.focused, ["input[autocomplete=name]"]);
  assert.equal(form.events("trip_request_failed").length, 0);

  fillRequired(form);
  assert.equal(form.elements("input").filter(node => node.props["aria-invalid"]).length, 0);
  await form.submit();
  assert.equal(form.calls.length, 0);
  assert.equal(form.events("trip_request_started").length, 1);
  assert.equal(form.events("trip_request_submit_attempted").length, 2);
  assert.equal(form.events("trip_request_failed")[0].reason, "challenge");
  assert.equal(form.events("trip_request_failed")[0].stage, "client");
  assert.equal(form.events("trip_request_conversion").length, 0);
});

test("guide launch uses saved email, optional domain completions and explicit submission only", async () => {
  for (const locale of ["en", "ru", "it", "fr"]) {
    const form = setupForm({ locale, waitlist: true, consent: "accepted" });
    const field = () => form.elements("input")[0].props;
    assert.equal(field().name, "email");
    assert.equal(field().type, "email");
    assert.equal(field().autoComplete, "email");
    assert.equal(field().value, undefined);
    assert.equal(field().list, undefined);
    form.change("input", () => true, "test+label@G");
    assert.equal(field().list, form.elements("datalist")[0].props.id);
    assert.deepEqual(form.elements("option").map(node => node.props.value), ["test+label@gmail.com"]);
    form.change("input", () => true, "test@private.example");
    assert.equal(field().list, undefined);
    form.token();
    // Simulate a password manager that updates only the DOM, without a change event.
    field().ref.current.value = "saved@example.invalid";
    assert.equal(form.calls.length, 0);
    await form.submit();
    assert.equal(form.calls.length, 1);
    assert.equal(form.calls[0].kind, "waitlist");
    assert.equal(form.calls[0].email, "saved@example.invalid");
    assert.equal(form.calls[0].marketing, undefined);
    assert.doesNotMatch(JSON.stringify(form.window.dataLayer), /saved@example|test\+label/);
  }
});

test("mini-guide takes the actual autofilled field, without subscribing or auto-submitting", async () => {
  for (const locale of ["en", "ru", "it", "fr"]) {
    const form = setupForm({ locale, mini: true, consent: "accepted" });
    const field = () => form.elements("input")[0].props;
    assert.equal(form.elements("form")[0].props.autoComplete, "on");
    assert.equal(field().id, "mini-guide-email");
    for (const prop of ["type", "name", "autoComplete", "inputMode"]) assert.equal(field()[prop], "email");
    assert.equal(field().value, undefined);
    assert.equal(form.elements("input")[1].props.checked, false);
    form.change("input", () => true, "old@");
    form.token();
    field().ref.current.value = "saved+mini@example.invalid";
    assert.equal(form.calls.length, 0);
    await form.submit();
    assert.equal(form.calls.length, 1);
    assert.equal(form.calls[0].kind, "mini-guide");
    assert.equal(form.calls[0].email, "saved+mini@example.invalid");
    assert.equal(form.calls[0].marketing, false);
    assert.doesNotMatch(JSON.stringify(form.window.dataLayer), /saved\+mini/);
  }
});

test("domain shortcuts preserve the mailbox, respect browser autofill and never submit", () => {
  const selected = [];
  const options = (value, ru=false) => suggestions.EmailSuggestions({ value, ru, onSelect: address => selected.push(address) });
  assert.equal(options(""), null);
  assert.equal(options("name@custom.example"), null);
  assert.equal(options("name@@"), null);
  assert.equal(options("name@ya", true).props.children[0].props.children, "@yandex.ru");
  assert.equal(options("name@ya").props.children[0].props.children, "@yahoo.com");
  const field = new MockEmailField();
  field.value = "a+trip";
  const button = options(field.value).props.children[0].props;
  assert.equal(button.type, "button");
  const click = () => button.onClick({currentTarget: {form: {elements: {namedItem: name => name === "email" && field}}}});
  click();
  assert.equal(field.value, "a+trip@gmail.com");
  assert.equal(field.focused, true);
  field.value = "saved@custom.example";
  click();
  assert.equal(field.value, "saved@custom.example");
  assert.deepEqual(selected, ["a+trip@gmail.com"]);
});

test("travel inquiries display the confirmed number without adding it to links or analytics", async () => {
  const labels = { en: "Request number", ru: "Номер заявки", it: "Numero della richiesta", fr: "Numéro de demande" };
  for (const [locale, label] of Object.entries(labels)) {
    const form = setupForm({ locale, consent: locale === "ru" ? "rejected" : "accepted" });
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
    const confirmations = form.elements("TripRequestSuccess");
    assert.equal(confirmations.length, 1);
    const html = renderToStaticMarkup(createElement(receipt.default, confirmations[0].props));
    assert.ok(html.includes(label));
    assert.ok(html.includes(`>${reference}</strong>`));
    assert.doesNotMatch(html, /href="[^"]*WEB-/);
    assert.doesNotMatch(JSON.stringify(form.window.dataLayer ?? []), /WEB-/);
    const hits = form.events("trip_request_conversion");
    assert.equal(hits.length, locale === "ru" ? 0 : 1);
    if (hits.length) assert.equal(hits[0].language, locale);
    if (locale === "ru") assert.equal(form.events().length, 0);
  }
});

test("a second submit while the POST is pending cannot emit another attempt or conversion", async () => {
  let complete;
  const response = new Promise((resolve) => { complete = resolve; });
  const form = setupForm({ consent: "accepted", respond: () => response });
  fillRequired(form);
  form.change("input", (node) => node.props.type === "text", "+1 (800) 555-0100");
  form.change("textarea", () => true, "Private travel wishes");
  form.token();
  const first = form.submit();
  form.render();
  assert.equal(form.elements("button").find((node) => node.props.type === "submit").props.disabled, true);
  await form.submit();
  assert.equal(form.calls.length, 1);
  assert.equal(form.events("trip_request_submit_attempted").length, 1);
  assert.equal(form.events("trip_request_conversion").length, 0);
  complete(Response.json({ reference, replayed: false, crmStored: true }, { status: 201 }));
  await first;
  assert.equal(form.events("trip_request_conversion").length, 1);
  assert.equal(form.calls[0].phone, "+1 (800) 555-0100");
  assert.equal(form.calls[0].preferences, "Private travel wishes");
  assert(!JSON.stringify(form.window.dataLayer).match(/Synthetic Traveler|synthetic@example|555-0100|Private|fake-turnstile|WEB-/));
});

test("email-only receipts keep the success UI without creating any lead or waitlist event", async () => {
  for (const crmStored of [undefined, false, "true", 1]) {
    const form = setupForm({ consent: "accepted",
      respond: () => Response.json({ reference, replayed: false, crmStored }, { status: 201 }) });
    fillRequired(form);
    form.token();
    await form.submit();
    form.render();
    assert.equal(form.elements("TripRequestSuccess")[0].props.reference, reference);
    for (const event of ["trip_request_conversion", "join_waitlist", "mini_guide_request", "trip_request_failed"]) {
      assert.equal(form.events(event).length, 0);
    }
  }
});

test("API rejections, network errors and replayed requests do not convert", async () => {
  const cases = [
    { respond: () => Response.json({ code: "rate" }, { status: 429 }), reason: "rate", stage: "api" },
    { respond: () => Response.json({ code: "challenge" }, { status: 400 }), reason: "challenge", stage: "api" },
    { respond: () => Response.json({ reference, replayed: false }, { status: 200 }), reason: "unavailable", stage: "api" },
    { respond: () => Response.json({ reference: "WEB-invalid" }, { status: 201 }), reason: "unavailable", stage: "api" },
    { respond: () => new Response("not json", { status: 502 }), reason: "unavailable", stage: "api" },
    { respond: () => { throw new TypeError("Private transport detail"); }, reason: "network", stage: "transport" },
    { respond: () => Response.json({ reference, replayed: true, crmStored: true }, { status: 201 }) },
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
    if (!reason) assert.equal(form.elements("TripRequestSuccess")[0].props.reference, reference);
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

test("no GA tag, hits or attribution storage without opt-in or a configured measurement ID", () => {
  const a = setup({ search: `?gclid=${click}&utm_source=google` });
  a.syncPublicAnalytics();
  a.trackPublicEvent("build_your_adventure_click", "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "en");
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
  const guard=commands.findIndex(([cmd,key,value])=>cmd==="set"&&key==="send_page_view"&&value===false);
  assert(guard>=0 && guard<commands.findIndex(([cmd])=>cmd==="js"));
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
  a.trackAcceptedTripRequest(201, { reference, replayed: false }, "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: "true" }, "en");
  a.trackAcceptedTripRequest(503, { reference, replayed: false, crmStored: true }, "en");
  a.trackAcceptedTripRequest(201, { reference, replayed: true, crmStored: true }, "en");
  a.trackAcceptedTripRequest(201, { reference, crmStored:true }, "en");
  assert.equal(a.events("trip_request_conversion").length, 0);
  a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "en", "highland-loop");
  a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "en", "highland-loop");
  assert.equal(a.events("trip_request_conversion").length, 1);
  assert.equal(a.events("trip_request_conversion")[0].tour_id, "highland-loop");
  assert(!JSON.stringify(a.window.dataLayer).includes(reference));
});

for (const [id, duration] of [["osh-to-bishkek", "12"], ["central-asia-25-days", "25"]]) {
  test(id + " views and accepted enquiries use the same tour ID", () => {
    const a = setup();
    a.consent("accepted");
    a.navigate("/ru/tours/" + id);
    a.syncPublicAnalytics();
    assert.equal(a.events("tour_view")[0].tour_id, id);
    a.navigate("/ru/plan-your-trip?source=" + id + "&duration=" + duration);
    a.syncPublicAnalytics();
    a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "ru", id);
    assert.equal(a.events("trip_request_conversion")[0].tour_id, id);
  });
}

test("accepted KOLFEST enquiries use the public journey source", () => {
  const a = setup();
  const source = "journey-summer-festival-adventure";
  a.consent("accepted");
  a.navigate("/ru/plan-your-trip?source=" + source);
  a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "ru", source);
  assert.equal(a.events("trip_request_conversion")[0].tour_id, source);
});

test("page views and form lifecycle events never become lead conversions", () => {
  const a = setup();
  a.consent("accepted");
  a.syncPublicAnalytics();
  a.trackPublicEvent("trip_request_started", "en");
  a.trackPublicEvent("trip_request_failed", "en", { reason: "validation" });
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

test("only approved public guides get distinct consented views and landing paths", () => {
  for (const id of ["altyn-arashan-from-karakol", "central-asia-itinerary", "karakol-jyrgalan-skiing",
    "kel-suu-kok-kiya", "kyrgyzstan-road-trip-cost", "song-kul-lake", "issyk-kul-north-or-south",
    "day-trips-from-bishkek", "best-time-to-visit-kyrgyzstan", "kyrgyzstan-itinerary-7-or-10-days",
    "kyrgyzstan-car-rental", "kyrgyzstan-self-drive-or-guided", "kyrgyzstan-4x4-routes",
    "best-places-in-kyrgyzstan", "osh-to-alay-valley", "horse-riding-in-kyrgyzstan",
    "kyrgyzstan-travel-tips", "hiking-in-kyrgyzstan", "karakol-things-to-do",
    "bishkek-one-day-itinerary"]) {
    const a = setup();
    a.navigate(`/en/guides/${id}?email=private@example.org#secret-fragment`);
    a.syncPublicAnalytics();
    assert.equal(a.scripts.length, 0);
    assert.equal(a.session.getItem("k360-article-trail-v1"), null);
    a.consent("accepted");
    a.syncPublicAnalytics();
    a.syncPublicAnalytics();
    const views = a.events("page_view");
    assert.equal(views.length, 1);
    assert.equal(views[0].article_id, id);
    assert.equal(views[0].page_location, origin + "/en/guides/" + id);
    assert.equal(views[0].landing_path, "/en/guides/" + id);
    assert.equal(a.events("trip_request_conversion").length, 0);
    a.navigate("/en/guides/private-name?article=" + id);
    a.syncPublicAnalytics();
    const unknown = a.events("page_view").at(-1);
    assert.equal(unknown.article_id, undefined);
    assert.equal(unknown.page_location, origin + "/en/guides/detail");
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /private|secret-fragment|article=/);
  }
});

test("a guide and its linked tour carry a safe ID into one successful form submission across reloads", async () => {
  const id = "kel-suu-kok-kiya";
  const article = setup();
  article.navigate("/ru/guides/" + id);
  article.consent("accepted");
  article.syncPublicAnalytics();
  const tour = setup({ session: article.session, referrer: origin + "/ru/guides/" + id + "?comment=private" });
  tour.navigate("/ru/tours/highland-loop");
  tour.consent("accepted");
  tour.syncPublicAnalytics();
  assert.equal(tour.events("tour_view")[0].article_id, id);
  assert.equal(tour.events("tour_view")[0].tour_id, "highland-loop");
  const form = setupForm({ locale: "ru", consent: "accepted", session: tour.session,
    referrer: origin + "/ru/tours/highland-loop", search: "?trip=secret-note&article=private" });
  fillRequired(form);
  form.token();
  await form.submit();
  form.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "ru");
  form.trackAcceptedTripRequest(201, { reference: "WEB-0123456789ABCDEF", replayed: true, crmStored: true }, "ru");
  for (const name of ["page_view", "trip_request_viewed", "trip_request_started",
    "trip_request_submit_attempted", "trip_request_conversion"]) {
    assert.equal(form.events(name).length, 1);
    assert.equal(form.events(name)[0].article_id, id);
    assert.equal(form.events(name)[0].landing_path, "/ru/guides/" + id);
  }
  assert.doesNotMatch(JSON.stringify(form.window.dataLayer), /private|secret-note|Synthetic|synthetic@|WEB-/);
  assert.equal(form.session.getItem("k360-article-trail-v1"), null);
});

test("guide → rental → accepted request retains article and rental category across full navigations", async () => {
  for (const locale of ["ru", "en", "fr", "it"]) {
    for (const rentalType of ["car", "motorcycle", "equipment"]) {
      const guide = rentalType === "motorcycle" ? "kyrgyzstan-motorcycle-rental" : "kyrgyzstan-car-rental";
      const articlePath = "/" + locale + "/guides/" + guide;
      const rentalPath = "/" + locale + "/rent";
      const article = setup();
      article.navigate(articlePath);
      article.consent("accepted");
      article.trackPublicLink(rentalPath + "#private", false);
      assert.equal(article.events("rental_click")[0].article_id, guide);
      const rental = setup({ session: article.session, referrer: origin + articlePath });
      rental.navigate(rentalPath);
      rental.consent("accepted");
      rental.trackPublicLink("/" + locale + "/plan-your-trip?trip=private", true);
      assert.equal(rental.events("build_your_adventure_click")[0].article_id, guide);
      const form = setupForm({ locale, consent: "accepted", rentalType, session: article.session,
        referrer: origin + rentalPath, search: "?trip=private&from=" + rentalPath });
      fillRequired(form);
      form.token();
      await form.submit();
      form.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, locale, "", rentalType);
      for (const event of ["trip_request_viewed", "trip_request_started", "trip_request_submit_attempted", "trip_request_conversion"]) {
        const hits = form.events(event);
        assert.equal(hits.length, 1);
        assert.equal(hits[0].article_id, guide);
        assert.equal(hits[0].request_type, "rental");
        assert.equal(hits[0].rental_type, rentalType);
        assert.equal(hits[0].tour_id, undefined);
        assert.equal(hits[0].landing_path, articlePath);
      }
      assert.equal(form.session.getItem("k360-article-trail-v1"), null);
      assert.doesNotMatch(JSON.stringify(form.window.dataLayer), /private|Synthetic|synthetic@|WEB-/);
    }
  }
});

test("the places hub and each public slug use safe paths and track only approved destinations", () => {
  for (const locale of ["en", "fr", "it", "ru"]) {
    const a = setup();
    const hub = "/" + locale + "/places";
    a.navigate(hub);
    a.trackPublicLink("https://wa.me/1234", false);
    assert.equal(a.events().length, 0);
    a.consent("accepted");
    a.syncPublicAnalytics();
    assert.equal(a.events("page_view")[0].page_location, origin + hub);
    for (const slug of places.placeSlugs) {
      a.navigate(hub + "/" + slug + "?email=private@example.invalid#sensitive");
      a.syncPublicAnalytics();
      const hit = a.events("page_view").at(-1);
      assert.equal(hit.place_id, slug);
      assert.equal(hit.language, locale);
      assert.equal(hit.page_location, origin + hub + "/" + slug);
    }
    const id = places.placeSlugs.at(-1);
    a.trackPublicLink("/" + locale + "/map?stops=private", false);
    a.trackPublicLink("/" + locale + "/kyrgyzmap?email=private", false);
    a.trackPublicLink("https://map.kyrgyzstan360.com/?feature=pdf&stops=private", false);
    a.trackPublicLink("https://wa.me/12345678?text=private", false);
    a.trackPublicLink("https://t.me/private", false);
    a.trackPublicLink("/" + locale + "/tours/group#private", false);
    a.trackPublicLink("/" + locale + "/rent", false);
    a.trackPublicLink("/" + locale + "/plan-your-trip?trip=private", true);
    a.trackPublicLink("https://wa.me.example.invalid/private", false);
    a.trackPublicLink("https://external.invalid/" + locale + "/rent", false);
    a.trackPublicLink("/" + locale + "/tours/private", false);
    for (const name of ["map_link_click", "map_info_click", "map_pdf_click", "whatsapp_click", "telegram_click", "tour_click",
      "rental_click", "build_your_adventure_click"]) {
      assert.equal(a.events(name).length, 1);
      assert.equal(a.events(name)[0].place_id, id);
    }
    assert.equal(a.events("tour_click")[0].target_tour_id, "group");
    assert.equal(a.events("trip_request_conversion").length, 0);
    a.navigate(hub + "/private-personal-name");
    a.syncPublicAnalytics();
    assert.equal(a.events("page_view").length, places.placeSlugs.length + 1);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /private|12345678|sensitive|stops=/);
  }
});

test("a place can lead directly to the form, a tour or rental without losing a linked guide", () => {
  for (const via of ["/en/places/song-kul", "/en/rent", "/en/tours/individual"]) {
    const a = setup();
    a.consent("accepted");
    for (const path of ["/en/guides/song-kul-lake", "/en/places/song-kul", via]) {
      a.navigate(path);
      a.syncPublicAnalytics();
    }
    const b = setup({ session: a.session, referrer: origin + via });
    b.consent("accepted");
    b.navigate("/en/plan-your-trip?from=/en/places/jeti-oguz");
    b.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "en",
      via.endsWith("individual") ? "individual" : "", via.endsWith("rent") ? "car" : undefined);
    const conversion = b.events("trip_request_conversion")[0];
    assert.equal(conversion.place_id, "song-kul");
    assert.equal(conversion.article_id, "song-kul-lake");
    assert.equal(conversion.tour_id, via.endsWith("individual") ? "individual" : undefined);
    assert.equal(conversion.rental_type, via.endsWith("rent") ? "car" : undefined);
  }
});

test("place attribution drops on expiry, revocation, a new campaign, unrelated or forged referrals", () => {
  const path = "/fr/places/ala-kul";
  const key = "k360-article-trail-v1";
  for (const [referrer, place, at] of [
    [origin + path, path, Date.now() - 31 * 60_000],
    [origin + path, "/fr/places/unknown", Date.now()],
    [origin + "/fr/about-emil", path, Date.now()],
    ["https://external.invalid" + path, path, Date.now()],
  ]) {
    const a = setup({ referrer });
    a.consent("accepted");
    a.session.setItem(key, JSON.stringify({ place, via: path, at }));
    a.navigate("/fr/plan-your-trip?from=" + path);
    a.trackAcceptedTripRequest(201, { reference, replayed: false, crmStored: true }, "fr", "", "secret");
    assert.equal(a.events("trip_request_conversion")[0].place_id, undefined);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /secret|ala-kul|unknown/);
  }
  const a = setup();
  const visit = url => { a.navigate(url); a.syncPublicAnalytics(); };
  a.consent("accepted");
  visit(path);
  visit("/fr/rent?utm_source=ig");
  assert.equal(a.events("page_view").at(-1).place_id, undefined);
  visit(path);
  visit("/fr/about-emil");
  visit("/fr/plan-your-trip?from=" + path);
  assert.equal(a.events("page_view").at(-1).place_id, undefined);
  visit(path);
  a.consent("rejected");
  a.syncPublicAnalytics();
  assert.equal(a.session.getItem(key), null);
  a.trackPublicLink("https://t.me/private", false);
  assert.equal(a.events("telegram_click").length, 0);
});

test("article attribution ends on consent withdrawal, unrelated pages, or a new campaign", () => {
  const a = setup();
  a.consent("accepted");
  const guide = "/en/guides/central-asia-itinerary";
  const form = "/en/plan-your-trip";
  const visit = path => { a.navigate(path); a.syncPublicAnalytics(); };
  visit(guide);
  visit(form);
  a.trackPublicEvent("trip_request_started", "en");
  assert.equal(a.events("trip_request_started")[0].article_id, "central-asia-itinerary");
  visit(guide);
  a.consent("rejected");
  a.syncPublicAnalytics();
  assert.equal(a.session.getItem("k360-article-trail-v1"), null);
  visit(form);
  a.consent("accepted");
  a.syncPublicAnalytics();
  assert.equal(a.events("page_view").at(-1).article_id, undefined);
  visit(guide);
  visit("/en/about-emil");
  visit(form);
  assert.equal(a.events("page_view").at(-1).article_id, undefined);
  visit(guide);
  visit(form + "?utm_source=ig");
  assert.equal(a.events("page_view").at(-1).article_id, undefined);
});

test("a stale, forged, or external article source cannot populate form analytics", () => {
  const guide = "/en/guides/kel-suu-kok-kiya";
  const key = "k360-article-trail-v1";
  for (const [referrer, article, at] of [
    [origin + guide, guide, Date.now() - 31 * 60_000],
    [origin + guide, "/en/guides/private-name", Date.now()],
    [origin + "/en/about-emil", guide, Date.now()],
    ["https://external.example" + guide, guide, Date.now()],
  ]) {
    const a = setup({ referrer });
    a.session.setItem(key, JSON.stringify({ via: guide, article, at }));
    a.consent("accepted");
    a.navigate("/en/plan-your-trip?article=kel-suu-kok-kiya");
    a.trackPublicEvent("trip_request_viewed", "en");
    assert.equal(a.events("trip_request_viewed")[0].article_id, undefined);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /private-name|kel-suu-kok-kiya/);
  }
});

test("KyrgyzMap referrals carry only approved labels into opted-in inquiries",()=>{
  const visit = setup({search:"?utm_source=kyrgyzcraft&utm_medium=referral&utm_campaign=ready_tours&trip=private&utm_term=personal"});
  visit.consent("rejected");
  visit.syncPublicAnalytics();
  assert.deepEqual(Object.keys(visit.inquiryCampaign()),[]);
  visit.consent("accepted-attribution");
  visit.syncPublicAnalytics();
  assert.deepEqual({...visit.inquiryCampaign()},{utm_source:"kyrgyzcraft",utm_medium:"referral",utm_campaign:"ready_tours"});
  visit.navigate("/en/experiences/private-example");
  visit.syncPublicAnalytics();
  assert.equal(visit.events("page_view").at(-1).page_location.split("?")[0], origin+"/en/experiences/detail");
});

test("Tourist.com bookings keep the profile campaign with consent and strip private referral paths", () => {
  const visit = setup({
    search: "?utm_source=tourist&utm_medium=referral&utm_campaign=profile&email=private",
    referrer: "https://tourist.com/p/135330/kyrgyzstan360_adventures?ref=private",
  });
  visit.syncPublicAnalytics();
  assert.deepEqual(Object.keys(visit.inquiryCampaign()), []);
  visit.consent("accepted-attribution");
  visit.syncPublicAnalytics();
  assert.deepEqual({ ...visit.inquiryCampaign() }, { utm_source: "tourist", utm_medium: "referral", utm_campaign: "profile" });
  assert.equal(visit.events("page_view").at(-1).page_referrer, "https://tourist.com/");
  visit.consent("rejected");
  visit.syncPublicAnalytics();
  assert.deepEqual(Object.keys(visit.inquiryCampaign()), []);
});

test("first and latest safe sources persist within the tab and clear on revocation",()=>{
  const a=setup({search:"?utm_source=ig&utm_medium=social&utm_campaign=summer_2027&email=hidden@example.org"});
  a.consent("accepted");
  a.syncPublicAnalytics();
  a.navigate("/ru/guide-book?utm_source=newsletter&utm_medium=email&utm_campaign=mini_guide&utm_content=tour");
  a.syncPublicAnalytics();a.syncPublicAnalytics();
  assert.equal(a.events("guidebook_view").length,1);
  assert.deepEqual({...a.inquiryCampaign()},{utm_source:"newsletter",utm_medium:"email",utm_campaign:"mini_guide",utm_content:"tour",first_source:"ig",first_medium:"social",first_campaign:"summer_2027"});
  a.navigate("/ru/tours/ski-weekend-bishkek");
  a.syncPublicAnalytics();a.syncPublicAnalytics();
  assert.equal(a.events("tour_view").length,1);
  assert.equal(a.events("tour_view")[0].tour_id,"ski-weekend-bishkek");
  a.trackPublicEvent("whatsapp_click","ru");
  a.navigate("/en/experiences/private-guest");
  a.syncPublicAnalytics();
  assert.doesNotMatch(JSON.stringify(a.window.dataLayer),/private-guest|hidden@/);
  a.consent("rejected");a.syncPublicAnalytics();
  assert.equal(a.session.getItem("k360-first-campaign-v1"),null);
  assert.deepEqual({...a.inquiryCampaign()},{});
});
test("recognised organic search is recorded without the search text",()=>{
  const a=setup();a.consent("accepted");a.syncPublicAnalytics();
  assert.deepEqual({...a.inquiryCampaign()},{utm_source:"google",utm_medium:"organic"});
});

test("ad click contributes a channel with opt-in but the raw click never enters a form",()=>{
  const a=setup({search:"?gclid="+click});
  a.consent("accepted-attribution");a.syncPublicAnalytics();
  assert.deepEqual({...a.inquiryCampaign()},{utm_source:"google",utm_medium:"cpc"});
  a.trackAcceptedTripRequest(201,{reference,replayed:false,crmStored:true},"en","ski-weekend-almaty");
  assert.equal(a.events("trip_request_conversion")[0].tour_id,"ski-weekend-almaty");
});

test("book receipt reports one purchase for a confirmed transaction with consent",()=>{
 const a=setup();a.navigate("/ru/payment/pending?pg_sig=never-send");
 const id="k360-"+"a".repeat(32);
 a.trackBookPurchase(id,"ru");assert.equal(a.events().length,0);
 a.consent("accepted");a.trackBookPurchase("bad","ru");a.trackBookPurchase(id,"ru");a.trackBookPurchase(id,"ru");
 assert.equal(a.events("purchase").length,1);
 const e=a.events("purchase")[0];
 assert.equal(e.value,1300);assert.equal(e.currency,"KGS");assert.equal(e.transaction_id,id);
 assert.doesNotMatch(JSON.stringify(a.window.dataLayer),/never-send/);
});
test("public planning pages record only consented paths without private route or email parameters", () => {
  for (const path of ["/ru/road-trip-planner", "/en/trip-calculator"]) {
    const a = setup();
    a.navigate(path + "?email=private@example.org&stops=secret-location#secret-fragment");
    a.syncPublicAnalytics();
    assert.equal(a.scripts.length, 0);
    a.consent("accepted");
    a.syncPublicAnalytics();
    a.syncPublicAnalytics();
    const views = a.events("page_view");
    assert.equal(views.length, 1);
    assert.equal(views[0].page_location, origin + path);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /private@example|secret-location|secret-fragment/);
  }
});

test("a WhatsApp shortcut records only its placement and public tour, never chat data or a conversion", () => {
  const href = "https://wa.me/123456789?text=private%40example.invalid%20secret-trip";
  for (const placement of ["form", "tour", "rental", "route"]) {
    const a = setup();
    a.navigate("/fr/tours/ski-weekend-almaty?trip=secret-trip");
    a.trackPublicLink(href, false, placement);
    assert.equal(a.scripts.length, 0);
    a.consent("accepted");
    a.syncPublicAnalytics();
    a.trackPublicLink(href, false, placement);
    assert.equal(a.events("whatsapp_click").length, 1);
    assert.equal(a.events("whatsapp_click")[0].contact_placement, placement);
    assert.equal(a.events("whatsapp_click")[0].tour_id, "ski-weekend-almaty");
    assert.equal(a.events("page_view").length, 1);
    a.trackPublicLink(href, false, "arbitrary-value");
    assert.equal(a.events("whatsapp_click")[1].contact_placement, undefined);
    a.trackPublicLink("/fr/rent", false, placement);
    assert.equal(a.events("rental_click")[0].contact_placement, undefined);
    a.consent("rejected");
    a.trackPublicLink(href, false, placement);
    assert.equal(a.events("whatsapp_click").length, 2);
    assert.equal(a.events("trip_request_conversion").length, 0);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /arbitrary-value|123456789|secret-trip|example.invalid|wa\.me/);
  }
});

test("sync, UTM changes and consent toggles never recount a displayed tour, but returning to it does", () => {
  const a = setup();
  const path = "/en/tours/ski-weekend-almaty";
  a.navigate(path);
  for (const choice of ["accepted", "accepted-attribution", "rejected", "rejected", "accepted"]) {
    a.consent(choice);
    a.syncPublicAnalytics();
  }
  a.navigate(path + "?utm_source=instagram#tour-map");
  a.syncPublicAnalytics();
  assert.equal(a.events("page_view").length, 1);
  assert.equal(a.events("tour_view").length, 1);
  assert.equal(a.scripts.length, 1);
  a.navigate("/en/rent");
  a.syncPublicAnalytics();
  a.navigate(path);
  a.syncPublicAnalytics();
  assert.equal(a.events("page_view").length, 3);
  assert.equal(a.events("tour_view").length, 2);
  a.consent("rejected");
  a.navigate("/en");
  a.syncPublicAnalytics();
  a.consent("accepted");
  a.navigate(path);
  a.syncPublicAnalytics();
  assert.equal(a.events("page_view").length, 4);
  const reload = setup({ session: a.session });
  reload.consent("accepted");
  reload.navigate(path);
  reload.syncPublicAnalytics();
  assert.equal(reload.events("page_view").length, 1);
});

test("a phone-only inquiry carries the consented entry route and the hosted map origin, never raw parameters", async () => {
  const map = "https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site";
  const a = setup({ referrer: map + "/?private=secret" });
  a.navigate("/en/rent?phone=private");
  a.consent("accepted");
  a.syncPublicAnalytics();
  assert.deepEqual({ ...a.inquiryCampaign() }, { utm_source: "kyrgyzmap", utm_medium: "referral" });
  const form = setupForm({ consent: "accepted", session: a.session, referrer: origin + "/en/rent", search: "?from=/en/rent" });
  form.change("input", node => node.props.autoComplete === "name", "Synthetic Traveler");
  form.change("input", node => node.props.type === "text", "+1 202 555 0123");
  form.token();
  await form.submit();
  assert.equal(form.calls.length, 1);
  const payload = form.calls[0];
  assert.equal(payload.email, "");
  assert.equal(payload.analytics, true);
  assert.equal(payload.landingPath, "/en/rent");
  assert.equal(payload.referrer, map + "/");
  assert.equal(payload.utm.utm_source, "kyrgyzmap");
  assert.equal(form.events("trip_request_conversion").length, 1);
  assert.doesNotMatch(JSON.stringify(form.window.dataLayer), /555|private|secret|Synthetic/);
  form.chooseConsent("rejected");
  assert.deepEqual({ ...form.contactMeasurement() }, {});
  const fake = setup({ referrer: map + ".example.invalid/path" });
  fake.consent("accepted");
  fake.syncPublicAnalytics();
  assert.equal(fake.contactMeasurement().referrer, undefined);
});

test("a later campaign cannot replace the original safe entry page in an inquiry", () => {
  const a = setup({ referrer: "" });
  a.navigate("/it/tours/private-name?utm_source=instagram");
  a.consent("accepted");
  a.syncPublicAnalytics();
  a.navigate("/it/plan-your-trip?utm_source=google&email=secret");
  a.syncPublicAnalytics();
  assert.equal(a.contactMeasurement().landingPath, "/it/tours/detail");
  assert.equal(a.inquiryCampaign().first_source, "instagram");
  assert.equal(a.inquiryCampaign().utm_source, "google");
  assert.doesNotMatch(JSON.stringify(a.contactMeasurement()), /private-name|secret/);
});

test("a failed analytics dispatch never marks an accepted request as counted", () => {
  const a = setup();
  a.consent("accepted");
  a.syncPublicAnalytics();
  const gtag = a.window.gtag;
  a.window.gtag = (...args) => {
    if (args[1] === "trip_request_conversion") throw new Error("blocked");
    gtag(...args);
  };
  const accepted = { reference, replayed: false, crmStored: true };
  a.trackAcceptedTripRequest(201, accepted, "en");
  assert.equal(a.events("trip_request_conversion").length, 0);
  a.window.gtag = gtag;
  a.trackAcceptedTripRequest(201, accepted, "en");
  a.trackAcceptedTripRequest(201, accepted, "en");
  assert.equal(a.events("trip_request_conversion").length, 1);
});

test("repeated consent on a displayed detail page never adds a view or exposes the slug", () => {
  for (const path of ["/it/journeys/12-days-kyrgyzstan", "/ru/tours/extreme-group",
    "/fr/journeys/private-name", "/en/experiences/private-name", "/ru/guides/private-name"]) {
    const a = setup();
    a.navigate(path + "?email=private-address#secret");
    for (const choice of ["accepted", undefined, "rejected", "rejected", "accepted-attribution"]) {
      a.consent(choice);
      a.syncPublicAnalytics();
      if (choice === "rejected") {
        assert.equal(a.session.getItem("k360-analytics-attribution-v1"), null);
        assert.equal(a.session.getItem("k360-first-campaign-v1"), null);
      }
    }
    assert.equal(a.events("page_view").length, 1, path);
    assert.equal(a.events("tour_view").length, /\/(tours|experiences)\//.test(path) ? 1 : 0, path);
    assert.doesNotMatch(JSON.stringify(a.window.dataLayer), /private-name|private-address|secret/);
    assert.equal(a.scripts.length, 1);
  }
});

test("different journeys and returns count even when they share the same reported URL", () => {
  const a = setup();
  const visit = (slug, choice) => {
    a.navigate("/en/journeys/" + slug);
    a.consent(choice);
    a.syncPublicAnalytics();
  };
  visit("12-days-kyrgyzstan", "accepted");
  visit("12-days-kyrgyzstan", "rejected");
  visit("25-days-central-asia", "rejected");
  assert.equal(a.events("page_view").length, 1);
  visit("25-days-central-asia", "accepted");
  visit("12-days-kyrgyzstan", "accepted");
  visit("summer-festival-adventure", "accepted");
  assert.equal(a.events("page_view").length, 4);
  assert.ok(a.events("page_view").every(view => view.page_location === origin + "/en/journeys/detail"));
});
