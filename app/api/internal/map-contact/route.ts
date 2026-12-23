import {createHmac, timingSafeEqual} from "node:crypto";
import {contactsEnabled} from "@/lib/contacts/registry";
import {queueContact} from "@/lib/travel/contact-outbox";
import {limit, Reject} from "@/lib/travel/cloud";
import {normaliseEmail} from "@/lib/travel/production";

export const runtime = "nodejs";
export const maxDuration = 30;
const maxBytes = 2048;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const reply = (status: number) => new Response(null, {status, headers: {
  "Cache-Control": "private, no-store",
  ...(status === 429 ? {"Retry-After":"60"} : {}),
}});

// The signature covers the bytes on the wire. Bound chunked bodies too.
async function rawBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      if (length + chunk.value.byteLength > maxBytes) {
        await reader.cancel();
        return null;
      }
      bytes.set(chunk.value, length);
      length += chunk.value.byteLength;
    }
    return bytes.subarray(0, length);
  } catch { return null; }
}

function parse(raw: Uint8Array) {
  try {
    const body = JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(raw));
    if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length !== 4) return;
    const {event_id, locale, occurred_at} = body;
    const email = normaliseEmail(body.email);
    if (!email || typeof event_id !== "string" || !uuid.test(event_id) ||
        !["en","it","fr","ru"].includes(locale) || typeof occurred_at !== "string") return;
    const time = Date.parse(occurred_at);
    if (!Number.isFinite(time) || time <= 0 || time > Date.now() + 300_000 ||
        new Date(time).toISOString() !== occurred_at) return;
    return {event_id, email, locale, occurred_at};
  } catch { return; }
}

// Only the separate map server can submit an accepted annual enquiry.
// This endpoint cannot confirm an email, grant access or subscribe anyone.
export async function POST(request: Request) {
  const secret = process.env.K360_PREMIUM_CONTACT_SECRET;
  if (!contactsEnabled() || !secret || secret.trim().length < 32 ||
      [process.env.CRON_SECRET, process.env.TRIP_REQUEST_RATE_LIMIT_SECRET,
        process.env.SUPABASE_SECRET_KEY].includes(secret)) return reply(503);
  if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get("content-type") ?? "")) return reply(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  const timestamp = request.headers.get("x-k360-timestamp") ?? "";
  const signature = request.headers.get("x-k360-signature") ?? "";
  if (!/^[0-9]{10}$/.test(timestamp) || Math.abs(Math.floor(Date.now()/1000) - Number(timestamp)) > 300 ||
      !/^[a-f0-9]{64}$/.test(signature)) return reply(401);
  const raw = await rawBody(request);
  if (!raw) return reply(413);
  const expected = createHmac("sha256", secret).update(timestamp + ".").update(raw).digest();
  if (!timingSafeEqual(expected, Buffer.from(signature, "hex"))) return reply(401);
  const event = parse(raw);
  if (!event) return reply(400);
  try {
    // The account store derives private bucket IDs. Never put an address in
    // a key, even if the external sender retries a request with a new signature.
    await limit("premium-bridge", 60_000, 60);
    await limit("premium-bridge:" + event.email, 60_000, 5);
    const result = await queueContact({
      kind: "premium_request", source: "premium_request", referrer: "map.kyrgyzstan360.com",
      event_key: "premium:" + event.event_id, email: event.email, locale: event.locale,
      occurred_at: event.occurred_at,
    });
    return reply(result ? 204 : 503);
  } catch (error) {
    return reply(error instanceof Reject && error.status === 429 ? 429 : 503);
  }
}
