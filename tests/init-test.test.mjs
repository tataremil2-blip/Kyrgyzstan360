import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { testMerchant } from "../lib/payments/freedompay.mjs";
import { initTestPayment } from "../lib/payments/init-test.mjs";

const config = { merchantId: "123", secret: "fixture", origin: "https://shop.example",
  checkoutOrigins: ["https://pay.example"] };
const merchant = testMerchant(config);
const order = { id: "k360-" + "a".repeat(32), mode: "test", merchantId: config.merchantId,
  product: "guide-2027", currency: "KGS", minor: 130000, lang: "en" };
const redirect = "https://pay.example/pay.html?customer=token&lang=en";
const failure = { message: "Freedom Pay test checkout unavailable" };

function sign(fields) {
  const values = Object.keys(fields).sort().map(key => fields[key]);
  return createHash("md5").update(["init_payment.php", ...values, config.secret].join(";")).digest("hex");
}

function signedXml(overrides = {}) {
  const fields = { pg_status: "ok", pg_payment_id: "4567788", pg_redirect_url: redirect,
    pg_redirect_url_type: "need data", pg_salt: "abc", ...overrides };
  const rows = Object.entries({ ...fields, pg_sig: sign(fields) }).map(([key, value]) =>
    "<" + key + ">" + value.replaceAll("&", "&amp;") + "</" + key + ">");
  return '<?xml version="1.0" encoding="utf-8"?>\n<response>\n  ' + rows.join("\n  ") + "\n</response>\n";
}

test("EN/RU send only signed test quote fields and return the verified hosted checkout", async t => {
  const xml = signedXml({ pg_extra: "Тест" }).replace("&amp;", "&#x26;").replace("ok<", "&#111;k<");
  const request = t.mock.method(globalThis, "fetch", async () => new Response(xml));
  for (const lang of ["en", "ru"]) {
    const result = await initTestPayment(merchant, { ...order, lang, owner: "private-user" });
    assert.deepEqual(result, { paymentId: "4567788", redirect });
    const [url, options] = request.mock.calls.at(-1).arguments;
    assert.equal(url, "https://api.freedompay.kg/init_payment.php");
    assert.equal(options.method, "POST");
    assert.equal(options.redirect, "error");
    assert.equal(options.cache, "no-store");
    assert.equal(options.credentials, "omit");
    assert.ok(options.signal instanceof AbortSignal);
    assert.ok(options.body instanceof FormData);
    const { pg_sig, ...fields } = Object.fromEntries(options.body);
    assert.equal(pg_sig, sign(fields));
    assert.equal(fields.pg_testing_mode, "1");
    assert.equal(fields.pg_language, lang);
    assert.equal(fields.pg_idempotency_key, order.id);
    assert.equal(fields.pg_amount, "1300.00");
    assert.equal(fields.pg_currency, "KGS");
    assert.equal(fields.pg_result_url, config.origin + "/api/freedompay/result");
    assert.equal(fields.pg_success_url, config.origin + "/" + lang + "/payment/pending");
    assert.ok(!Object.values(fields).includes("private-user"));
  }
  assert.equal(request.mock.callCount(), 2);
});

test("reject mismatched quotes, live mode and alternate endpoints before making a request", async t => {
  const request = t.mock.method(globalThis, "fetch", async () => new Response(signedXml()));
  for (const change of [{ mode: "live" }, { mode: "demo" }, { merchantId: "999" }, { minor: 1 }]) {
    await assert.rejects(initTestPayment(merchant, { ...order, ...change }), failure);
  }
  const quote = merchant.prepare(order);
  for (const altered of [{ ...quote, url: "https://alternate.example" },
    { ...quote, fields: { ...quote.fields, pg_testing_mode: "0" } }]) {
    await assert.rejects(initTestPayment({ ...merchant, prepare: () => altered }, order), failure);
  }
  assert.equal(request.mock.callCount(), 0);
});

test("only valid signed results bound to the test merchant and an allowed checkout origin pass", async t => {
  let xml = signedXml();
  t.mock.method(globalThis, "fetch", async () => new Response(xml));
  assert.equal((await initTestPayment(merchant, order)).redirect, redirect);
  for (const change of [{ pg_status: "error" }, { pg_payment_id: "0" }, { pg_merchant_id: "999" },
    { pg_testing_mode: "0" }, { pg_currency: "USD" }, { pg_order_id: "another" },
    { pg_redirect_url: "https://pay.example.invalid/" }, { pg_redirect_url: "http://pay.example/" },
    { pg_redirect_url: "https://customer@pay.example/" }]) {
    xml = signedXml(change);
    await assert.rejects(initTestPayment(merchant, order), failure);
  }
  xml = signedXml().replace("4567788", "999");
  await assert.rejects(initTestPayment(merchant, order), failure);
  xml = signedXml().replace(/<pg_sig>.*<\/pg_sig>/, "");
  await assert.rejects(initTestPayment(merchant, order), failure);
});

test("reject malformed XML, duplicates, nested markup, entities and invalid UTF-8 before readInit", async t => {
  const valid = signedXml();
  let payload;
  t.mock.method(globalThis, "fetch", async () => new Response(payload));
  const readInit = t.mock.fn(() => ({}));
  for (payload of [
    valid.replace("<response>", "<response><pg_status>ok</pg_status>"),
    valid.replace("ok<", "<foo>ok</foo><"),
    valid.replace("ok<", "<![CDATA[ok]]><"),
    valid.replace("<response>", '<!DOCTYPE response><response>'),
    valid.replace("<response>", '<response attr="1">'),
    valid.replace("</pg_status>", "</pg_other>"),
    valid.replace("ok<", "ok]]><"),
    valid.replace("utf-8", "utf-16"),
    valid.replace("&amp;", "&"),
    valid.replace("&amp;", "&custom;"),
    valid.replace("&amp;", "&#0;"),
    valid.replace("&amp;", "&#xD800;"),
    valid + valid,
    valid + "trailing bytes",
    new Uint8Array([0xff, 0xff]),
    "",
  ]) {
    await assert.rejects(initTestPayment({ ...merchant, readInit }, order), failure);
  }
  assert.equal(readInit.mock.callCount(), 0);
});

test("HTTP, timeout and size errors are sanitized without retry or checkout fallback", async t => {
  const valid = signedXml();
  const replies = [
    () => new Response(valid, { status: 302 }),
    () => new Response(valid, { status: 500 }),
    () => new Response(valid, { headers: { "Content-Length": "99999999" } }),
    () => new Response(valid + " ".repeat(33000)),
    () => { throw new Error("timeout " + redirect); },
  ];
  const request = t.mock.method(globalThis, "fetch", async () => replies.shift()());
  while (replies.length > 0) await assert.rejects(initTestPayment(merchant, order), failure);
  assert.equal(request.mock.callCount(), 5);
});
