import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import crypto from "node:crypto";
import net from "node:net";
import ts from "typescript";

const source = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const route = "app/api/email-leads/route.ts";
const origin = "https://www.kyrgyzstan360.com";
const env = {
  VERCEL: "1", VERCEL_ENV: "production", NODE_ENV: "production", APP_BASE_URL: origin,
  TRIP_REQUEST_RATE_LIMIT_SECRET: "x".repeat(36), TURNSTILE_SECRET_KEY: "fixture",
  RESEND_FROM_EMAIL: source(route).match(/const sender = "([^"]+)"/)[1],
  TRIP_REQUEST_OPERATOR_EMAIL: source(route).match(/const recipient = "([^"]+)"/)[1],
  RESEND_API_KEY: "fixture", K360_CONTACTS_ENABLED: "0",
};
function load(path, mocks = {}, fetch = () => { throw Error("Unexpected network call"); }) {
  const { outputText } = ts.transpileModule(source(path), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const out = {};
  new Function("exports", "require", "process", "fetch", outputText)(out, id => {
    assert.ok(Object.hasOwn(mocks, id), "Unexpected import " + id);
    return mocks[id];
  }, { env }, fetch);
  return out;
}
const analytics = load("app/[lang]/analytics-attribution.ts", { "@/lib/place-slugs": load("lib/place-slugs.ts") });
const measurement = load("lib/travel-requests/attribution.ts", { "../../app/[lang]/analytics-attribution": analytics });
const message = load("lib/email-leads/message.ts");
const validation = load("lib/email-leads/validation.ts");
const sample = {
  kind: "trip", name: "Test", phone: "+12025550123", token: "fixture", page: "/en",
  analytics: true, landingPath: "/it", referrer: "https://www.instagram.com/private?email=hidden",
  utm: { utm_source: "instagram", utm_medium: "social", utm_campaign: "ski_weekend",
    utm_content: "reel", utm_term: "Private-Name", first_source: "google", first_medium: "organic",
    gclid: "private-id", extra: "hidden" },
};

function fixture() {
  const rows = [], jobs = new Map(), emails = [];
  const db = {
    rpc: () => ({data: [...jobs.values()].filter(job => job.kind === "operator_email")}),
    from(table) {
      if (table === "notification_jobs") return {
        upsert(batch) {
          for (const job of batch) jobs.set(job.id, {...job, attempts:1});
          return { abortSignal: () => ({}) };
        },
        update() { return { eq() { return this; } }; },
      };
      assert.equal(table, "travel_requests");
      let match = () => true;
      return {
        insert(row) { rows.push({...row, id: "row", reference_number: "test"}); return this; },
        select() { return this; }, gte() { return this; }, order() { return this; },
        limit() { return this; }, abortSignal() { return this; },
        eq(key, item) { match = row => row[key] === item; return this; },
        in(key, items) { match = row => items.includes(row[key]); return this; },
        single() { return {data: rows.find(match)}; }, maybeSingle() { return this.single(); },
      };
    },
  };
  const database = {database: () => db};
  const crm = load("lib/email-leads/crm.ts", {"node:crypto": crypto, "../travel-requests/database": database});
  const notices = load("lib/travel-requests/notifications.ts", {
    "./database": database, "./claim-operator-mail": {}, "./validation": {formatCountries: () => ""},
    "../email-leads/message": message,
  }, (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    emails.push(JSON.parse(options.body).text);
    return Response.json({id: "00000000-0000-0000-0000-000000000000"});
  });
  const api = load(route, {
    "@/lib/email-leads/guide": {}, "next/server": {after: () => {}},
    "@/lib/travel-requests/notifications": notices, "@/lib/email-leads/message": message,
    "@/lib/travel-requests/attribution": measurement, "@/lib/email-leads/crm": crm,
    "node:crypto": crypto, "node:net": net, "@vercel/firewall": {checkRateLimit: () => ({})},
    "@/lib/email-leads/validation": validation,
  }, url => {
    assert.match(url, /turnstile/);
    return Response.json({success: true, hostname: new URL(origin).hostname, action: "trip_request"});
  });
  async function post(input) {
    const response = await api.POST(new Request(origin + "/api/email-leads", {
      method: "POST", headers: {origin, "content-type": "application/json", "x-vercel-forwarded-for": "192.0.2.1"},
      body: JSON.stringify(input),
    }));
    assert.equal(response.status, 201);
    return response.json();
  }
  return { post, rows, jobs, emails, notices };
}

test("WhatsApp-only enquiry keeps filtered context without a contact registry and shows it in operator email", async () => {
  const f = fixture();
  const receipt = await f.post(sample);
  assert.equal(receipt.replayed, false);
  assert.equal(receipt.crmStored, true);
  const {details, customer_email} = f.rows[0];
  assert.equal(customer_email, "");
  assert.equal(details.contact, "Phone / WhatsApp");
  assert.equal(details.page, "/en");
  assert.equal(details.contact_attribution, undefined);
  assert.deepEqual(details.attribution, {landingPath: "/it", referrer: "instagram.com"});
  assert.deepEqual(details.utm, {utm_source: "instagram", utm_medium: "social", utm_campaign: "ski_weekend",
    utm_content: "reel", first_source: "google", first_medium: "organic"});
  await f.notices.deliverTripNotifications();
  assert.equal(f.emails.length, 1);
  assert.match(f.emails[0], /First source — google \/ organic/);
  assert.match(f.emails[0], /Last source — instagram \/ social \/ ski_weekend/);
  assert.match(f.emails[0], /Landing page — \/it/);
  assert.match(f.emails[0], /Referring site — instagram.com/);
  assert.doesNotMatch(f.emails[0], /private|hidden|gclid/i);
});

test("retry with changed UTM or revoked consent returns stored reference and original attribution", async () => {
  const f = fixture();
  const receipt = await f.post(sample);
  for (const changes of [{utm: {utm_source:"whatsapp"}}, {analytics: false, utm: {}}]) {
    assert.deepEqual(await f.post({...sample, ...changes}), {...receipt, replayed: true});
  }
  assert.equal(f.rows.length, 1);
  assert.equal(f.rows[0].details.utm.utm_source, "instagram");
  assert.equal(f.jobs.size, 2);
  assert.equal((await f.post({...sample, adults: 3})).replayed, false);
  assert.equal(f.rows.length, 2);
});

test("no consent, missing or invalid analytics still saves the trip without attributing it", async () => {
  for (const input of [{...sample, analytics:false}, {...sample, analytics:undefined},
    {...sample, utm:{utm_source:"Personal-Name"}, landingPath:"/en/my-travel", referrer:"https://private.invalid"}]) {
    const f = fixture();
    await f.post(input);
    const {details} = f.rows[0];
    assert.deepEqual(details.utm, {});
    assert.deepEqual(message.requestAttributionFields(details.utm, details.attribution), [["Traffic source","Unknown"]]);
    assert.doesNotMatch(JSON.stringify(details), /instagram|google|private|Personal-Name/i);
  }
});

test("a tagged retry from before rollout keeps its legacy reference and queues no extra request", async () => {
  const f = fixture();
  const {data} = validation.validateLead(sample);
  const fingerprint = crypto.createHmac("sha256", env.TRIP_REQUEST_RATE_LIMIT_SECRET)
    .update("email-lead-v1:production:" + JSON.stringify(data)).digest("hex");
  const reference = "WEB-" + fingerprint.slice(0, 16).toUpperCase();
  f.rows.push({id:"prior", reference_number:"prior", fingerprint, details:{reference}});
  assert.deepEqual(await f.post(sample), {reference, replayed:true, crmStored:true});
  assert.equal(f.rows.length, 1);
  assert.equal(f.jobs.size, 0);
});

test("map referral and email survive a disabled registry without treating the channel as a contact", async () => {
  const f = fixture();
  const host = "kyrgyzcraft-journey.iphone11proemil.chatgpt.site";
  await f.post({...sample, phone:"", email:"synthetic@example.invalid", landingPath:"/ru", locale:"ru",
    referrer:"https://" + host + "/?trip=private", utm:{utm_source:"kyrgyzmap",utm_medium:"referral",utm_campaign:"ready_tours"}});
  const {details} = f.rows[0];
  assert.equal(details.contact, "Email");
  assert.equal(details.contact_attribution, undefined);
  assert.deepEqual(details.attribution, {landingPath:"/ru", referrer:host});
  assert.deepEqual(message.requestAttributionFields(details.utm, details.attribution)[1], ["Last source", "kyrgyzmap / referral / ready_tours"]);
  const before = message.requestAttributionFields({...details.utm,first_source:"unattributed"}, details.attribution);
  assert.deepEqual(before[0], ["First source", "Unknown"]);
});
