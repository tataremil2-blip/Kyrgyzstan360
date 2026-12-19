import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import vm from "node:vm";
import ts from "typescript";

const require = createRequire(import.meta.url);
const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const base = "https://www.kyrgyzstan360.com";
const confirmation = "11111111-1111-4111-8111-111111111111";
const stop = "22222222-2222-4222-8222-222222222222";
const ticket = { confirmation, stop_key: stop };
const input = { email: "Guest@Example.com", token: "token", locale: "en" };
const request = (body, extra = {}) => new Request(base + "/api/guide/request", {
  method: "POST",
  headers: { origin: base, "x-vercel-forwarded-for": "192.0.2.1", "content-type": "application/json", ...extra },
  body: JSON.stringify(body),
});

const cache = new Map();
function compile(path) {
  if (!cache.has(path)) cache.set(path, ts.transpileModule(source(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText);
  return cache.get(path);
}

function fixture(options = {}) {
  const env = {
    VERCEL: "1", NODE_ENV: "production", VERCEL_ENV: "production", APP_BASE_URL: base,
    RESEND_API_KEY: "re_example", RESEND_FROM_EMAIL: "Kyrgyzstan360 <travel@kyrgyzstan360.com>",
    TRIP_REQUEST_RATE_LIMIT_SECRET: "fake-012345678901234567890123456789", TURNSTILE_SECRET_KEY: "mock",
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: "test", NEXT_PUBLIC_SUPABASE_URL: "https://example.invalid",
    SUPABASE_SECRET_KEY: "test", K360_MINI_GUIDE_ENABLED: "1", ...options.env,
  };
  const calls = { mail: [], verify: 0, rates: [], rpc: [] };
  const dependencies = {
    "@vercel/firewall": { checkRateLimit(id, args) {
      calls.rates.push({ id, ...args });
      return options.limit ?? { rateLimited: false };
    } },
    "@/lib/travel-requests/database": { database: () => ({
      rpc(name, args) {
        calls.rpc.push({ name, ...args });
        if (name === "request_mini_guide_offers") return options.storage ?? { data: ticket };
        if (name === "mini_guide_offer_action") return { data: options.validTicket ?? true };
        throw Error(name);
      },
    }) },
  };
  function run(file) {
    const exports = {};
    vm.runInNewContext(compile(file), {
      exports, URL, URLSearchParams, Request, Response, Headers, TextDecoder, Uint8Array, AbortSignal, setTimeout, clearTimeout,
      require(name) {
        if (name.startsWith("node:")) return require(name);
        if (!dependencies[name]) throw Error(name);
        return dependencies[name];
      },
      process: { env, cwd: process.cwd },
      fetch: async (url, init) => {
        if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
          calls.verify++;
          return Response.json({ success: true, hostname: new URL(base).hostname, action: "mini_guide", ...options.verification });
        }
        if (url !== "https://api.resend.com/emails") throw Error("Unexpected provider");
        calls.mail.push({ ...JSON.parse(init.body), key: init.headers["Idempotency-Key"] });
        return Response.json(options.receipt ?? { id: confirmation }, { status: options.status ?? 200 });
      },
    });
    return exports;
  }
  for (const name of ["validation", "mini-guide-config", "mini-guide-routes"]) {
    dependencies["@/lib/email-leads/" + name] = run("lib/email-leads/" + name + ".ts");
  }
  return { api: run("app/api/guide/request/route.ts"), action: run("app/api/guide/route.ts"), calls };
}

test("local and preview allow the real bilingual PDFs with no mail, storage or verification", async () => {
  for (const env of [{ VERCEL_ENV: "preview" }, { VERCEL: "", VERCEL_ENV: "" }, { K360_MINI_GUIDE_ENABLED: "" }]) {
    const { api, calls } = fixture({ env });
    for (const locale of ["en", "ru"]) {
      const result = await api.GET(new Request(base + "/api/guide/request?lang=" + locale));
      assert.equal(result.headers.get("content-type"), "application/pdf");
      assert.match(result.headers.get("content-disposition"), new RegExp(locale.toUpperCase() + ".pdf"));
      assert.equal(Buffer.from(await result.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
    }
    assert.equal((await api.GET(new Request(base + "/api/guide/request?lang=other"))).status, 400);
    assert.equal((await api.POST(request({ ...input, marketing: true }))).status, 503);
    assert.deepEqual(calls, { mail: [], verify: 0, rates: [], rpc: [] });
  }
});

test("a guide without opt-in includes both concrete routes and attachment, never touches subscribers", async () => {
  for (const locale of ["ru", "en"]) {
    const { api, calls } = fixture();
    const response = await api.POST(request({ ...input, locale }));
    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), { sent: true, offers: false });
    assert.equal(calls.rpc.length, 0);
    assert.equal(calls.mail.length, 1);
    const mail = calls.mail[0];
    assert.deepEqual(mail.to, ["guest@example.com"]);
    assert.doesNotMatch(mail.text, /offer=|leave=|unsubscribe|спецпредлож/i);
    assert.ok(mail.text.includes(base + "/" + locale + "/map?tour=highland-loop"));
    assert.ok(mail.text.includes(base + "/" + locale + "/tours/highland-loop"));
    assert.match(mail.text, /preset=issyk-north/);
    assert.match(mail.text, /preset=alay/);
    assert.match(mail.text, locale === "ru" ? /Бурана.*Каракол/ : /Burana.*Karakol/);
    assert.match(mail.text, locale === "ru" ? /Талдык.*Сары-Могол/ : /Taldyk.*Sary-Mogol/);
    const pdf = mail.attachments[0];
    assert.ok(pdf.filename.endsWith(locale.toUpperCase() + ".pdf"));
    assert.equal(Buffer.from(pdf.content, "base64").subarray(0, 5).toString(), "%PDF-");
    assert.match(mail.key, /^mini-guide\/[0-9a-f]{64}$/);
    assert.equal(calls.rates.length, 2);
    assert.notEqual(calls.rates[0].rateLimitKey, calls.rates[1].rateLimitKey);
  }
});

test("opt-in still delivers immediately with a separate confirmation and one-click unsubscribe", async () => {
  const { api, calls } = fixture();
  const result = await api.POST(request({ ...input, marketing: true }));
  assert.deepEqual(await result.json(), { sent: true, offers: true });
  assert.deepEqual(calls.rpc, [{ name: "request_mini_guide_offers", addr: "guest@example.com", lang: "en" }]);
  const mail = calls.mail[0];
  assert.equal(mail.attachments.length, 1);
  assert.ok(mail.text.includes("offer=" + confirmation));
  assert.ok(mail.text.includes("leave=" + stop));
  assert.ok(mail.headers["List-Unsubscribe"].includes("leave=" + stop));
  assert.equal(mail.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");

  const broken = fixture({ storage: { error: true } });
  const partial = await broken.api.POST(request({ ...input, marketing: true }));
  assert.deepEqual(await partial.json(), { sent: true, offers: false });
  assert.doesNotMatch(broken.calls.mail[0].text, /offer=|leave=/);
});

test("rejects untrusted requests and unverified or ambiguous delivery", async () => {
  for (const [options, body, headers, status] of [
    [{}, { ...input, marketing: "true" }, {}, 400],
    [{}, { ...input, email: "a\r\nBcc: x@example.com" }, {}, 400],
    [{}, { ...input, extra: "a".repeat(5000) }, {}, 400],
    [{}, input, { origin: "https://other.invalid" }, 403],
    [{ limit: { rateLimited: true } }, input, {}, 429],
    [{ limit: { error: "not-found" } }, input, {}, 503],
    [{ verification: { action: "trip_request" } }, input, {}, 400],
    [{ verification: { hostname: "other.invalid" } }, input, {}, 400],
  ]) {
    const { api, calls } = fixture(options);
    assert.equal((await api.POST(request(body, headers))).status, status);
    assert.equal(calls.mail.length + calls.rpc.length, 0);
  }
  for (const options of [{ status: 500 }, { receipt: {} }]) {
    assert.equal((await fixture(options).api.POST(request(input))).status, 503);
  }
});

test("scanner GET cannot activate, POST confirmation checks origin and validity, unsubscribe works when paused", async () => {
  const confirmUrl = base + "/api/guide?lang=en&offer=" + confirmation;
  const stopUrl = base + "/api/guide?lang=ru&leave=" + stop;
  const { action, calls } = fixture({ env: { K360_MINI_GUIDE_ENABLED: "" } });
  for (const url of [confirmUrl, stopUrl]) {
    const response = await action.GET(new Request(url));
    assert.equal(response.status, 200);
    assert.doesNotMatch(await response.text(), /offer=|leave=|<script/);
  }
  assert.equal((await action.POST(new Request(confirmUrl, { method: "POST" }))).status, 400);
  assert.equal(calls.rpc.length, 0);
  const confirm = () => new Request(confirmUrl, { method: "POST", headers: { origin: base } });
  assert.equal((await action.POST(confirm())).status, 200);
  assert.equal((await action.POST(new Request(stopUrl, { method: "POST" }))).status, 200);
  assert.deepEqual(calls.rpc.map(item => item.stop_mail), [false, true]);
  assert.equal((await fixture({ validTicket: false }).action.POST(confirm())).status, 400);
  const preview = fixture({ env: { VERCEL_ENV: "preview" } });
  assert.equal((await preview.action.POST(confirm())).status, 400);
  assert.equal(preview.calls.rpc.length, 0);
});

test("each free PDF links all eight days, seven overnight searches, the tour and previous booklet", async () => {
  const { PDFDocument, PDFName } = require("pdf-lib");
  const route = require("../lib/trip-pdf/tour-routes.json").find(item => item.id === "highland-loop");
  assert.equal(route.days.length, 8);
  for (const lang of ["ru", "en"]) {
    const { api } = fixture({ env: { VERCEL_ENV: "preview" } });
    const response = await api.GET(new Request(base + "/api/guide/request?lang=" + lang));
    const pdf = await PDFDocument.load(await response.arrayBuffer());
    assert.equal(pdf.getPageCount(), 21);
    const pages = pdf.getPages();
    const annotations = i => pages[i].node.Annots().asArray().map(ref => pdf.context.lookup(ref));
    const links = i => annotations(i).map(item => item.lookup(PDFName.of("A"))?.lookup(PDFName.of("URI"))?.decodeText()).filter(Boolean);
    const jumps = i => annotations(i).map(item => item.lookup(PDFName.of("Dest"))?.get(0)).filter(Boolean);
    assert.ok(jumps(0).includes(pages[12].ref));
    assert.ok(links(1).includes(base + "/" + lang + "/map?tour=" + route.id));
    assert.ok(links(9).includes(base + "/" + lang + "/tours/" + route.id));
    for (const [index, day] of route.days.entries()) {
      assert.ok(jumps(1).includes(pages[2 + index].ref));
      assert.ok(jumps(2 + index).includes(pages[1].ref));
      const booking = links(2 + index).filter(href => new URL(href).hostname === "www.booking.com");
      assert.deepEqual(booking, index < 7 ? [day.booking] : []);
      if (index < 7) assert.ok(new URL(booking[0]).searchParams.get("ss"));
    }
  }
});
