// Node server only. Merchant API, flat fields, test mode only.
// https://freedompay.kg/docs/merchant-api/pay
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

import { guideOffer } from "./guide.mjs";

function validateGuidePrice(order) {
  if (order.product === guideOffer.id) {
    requireValid(order.currency === guideOffer.currency && order.minor === guideOffer.minor);
  }
}

const salt = () => randomBytes(16).toString("hex");
function requireValid(condition) {
  if (!condition) throw new Error("Invalid Freedom Pay transaction");
}

// Only accept flat, unambiguous fields. Pass original entries before any
// collapsing of duplicate keys. Nested provider fields need a separate parser.
function fieldsFrom(entries) {
  const fields = Object.create(null);
  for (const [key, value] of entries) {
    requireValid(/^[A-Za-z0-9_]{1,80}$/.test(key) && !Object.hasOwn(fields, key));
    requireValid(typeof value === "string" && value.length <= 4096 && !value.includes(";") && !value.includes(String.fromCharCode(0)) && !/[\r\n]/.test(value));
    fields[key] = value;
  }
  requireValid(/^[a-zA-Z0-9]{1,128}$/.test(fields.pg_salt || ""));
  return fields;
}

function signature(script, fields, secret) {
  const keys = Object.keys(fields).filter(k => k !== "pg_sig").sort();
  // MD5 is the provider's required wire format.
  return createHash("md5").update([script, ...keys.map(k => fields[k]), secret].join(";")).digest("hex");
}

function verify(script, entries, secret) {
  const fields = fieldsFrom(entries);
  requireValid(/^[a-f0-9]{32}$/i.test(fields.pg_sig || ""));
  const expected = Buffer.from(signature(script, fields, secret), "hex");
  requireValid(timingSafeEqual(expected, Buffer.from(fields.pg_sig, "hex")));
  return fields;
}

function minor(value) {
  requireValid(typeof value === "string" && /^\d{1,10}(\.\d{1,2})?$/.test(value));
  const [whole, fraction = ""] = value.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function testMerchant({ merchantId, secret, origin, checkoutOrigins }) {
  requireValid(typeof merchantId === "string" && /^[1-9]\d+$/.test(merchantId));
  requireValid(typeof secret === "string" && secret.trim().length > 0);
  requireValid(new URL(origin).origin === origin && origin.startsWith("https://"));
  requireValid(Array.isArray(checkoutOrigins) && checkoutOrigins.length > 0);
  const script = "result";
  return {
    // Order is a persisted server-side quote, never request body or query data.
    prepare(order) {
      requireValid(/^k360-[a-f0-9]{32}$/.test(order.id || ""));
      requireValid([guideOffer.id, "tour-deposit", "tour-balance"].includes(order.product));
      requireValid(order.currency === "KGS" && ["ru", "en"].includes(order.lang));
      requireValid(Number.isSafeInteger(order.minor) && order.minor > 0 && order.minor < 1e12);
      validateGuidePrice(order);
      const amount = Math.floor(order.minor / 100) + "." + String(order.minor % 100).padStart(2, "0");
      const fields = {
        pg_order_id: order.id, pg_merchant_id: merchantId, pg_amount: amount,
        pg_currency: order.currency, pg_description: "Kyrgyzstan360 " + order.product,
        pg_testing_mode: "1", pg_language: order.lang, pg_request_method: "POST",
        // Only bank cards report the capture required before granting access.
        pg_payment_method: "bankcard", pg_auto_clearing: "1", pg_idempotency_key: order.id,
        pg_result_url: origin + "/api/freedompay/" + script,
        pg_success_url: origin + "/" + order.lang + "/payment/pending",
        pg_failure_url: origin + "/" + order.lang + "/payment/failed",
        pg_success_url_method: "GET", pg_failure_url_method: "GET", pg_salt: salt(),
      };
      return {
        url: "https://api.freedompay.kg/init_payment.php",
        fields: { ...fields, pg_sig: signature("init_payment.php", fields, secret) },
      };
    },
    readInit(entries) {
      const f = verify("init_payment.php", entries, secret);
      requireValid(f.pg_status === "ok" && /^[1-9]\d*$/.test(f.pg_payment_id || ""));
      const target = new URL(f.pg_redirect_url);
      requireValid(target.protocol === "https:" && !target.username && !target.password &&
        checkoutOrigins.includes(target.origin));
      return { paymentId: f.pg_payment_id, redirect: target.href };
    },
    // Store must bind the signed init payment ID before redirecting the buyer.
    async result(entries, store) {
      const f = verify(script, entries, secret);
      requireValid(f.pg_testing_mode === "1" && (!Object.hasOwn(f,"pg_merchant_id") || f.pg_merchant_id === merchantId));
      requireValid(/^k360-[a-f0-9]{32}$/.test(f.pg_order_id || "") && /^[1-9]\d*$/.test(f.pg_payment_id || ""));
      const saved = await store.lookup(f.pg_order_id);
      requireValid(saved && saved.mode === "test" && saved.merchantId === merchantId &&
        saved.id === f.pg_order_id && saved.paymentId === f.pg_payment_id &&
        saved.currency === f.pg_currency && saved.minor === minor(f.pg_amount));
      validateGuidePrice(saved);
      requireValid(["0","1","2"].includes(f.pg_result));
      if (f.pg_result === "1") {
        // Fail closed on authorization-only notifications or missing capture data.
        requireValid(f.pg_captured === "1" &&
          (!Object.hasOwn(f, "pg_payment_method") || f.pg_payment_method === "bankcard"));
        // Atomic compare-and-set + outbox, replay must be a no-op.
        await store.recordCapturedOnce(saved);
      } else {
        requireValid(!Object.hasOwn(f, "pg_captured") || f.pg_captured === "0");
        if (f.pg_result === "0") await store.recordFailed?.(saved);
        else requireValid(saved.status === "pending");
      }
      const ack = {pg_status:"ok", pg_description:"Recorded", pg_salt:salt()};
      const sig = signature(script, ack, secret);
      return "<response><pg_status>ok</pg_status><pg_description>Recorded</pg_description>" +
        "<pg_salt>" + ack.pg_salt + "</pg_salt><pg_sig>" + sig + "</pg_sig></response>";
    },
  };
}
