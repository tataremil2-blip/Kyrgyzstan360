import {createHmac} from "node:crypto";
import {isIP} from "node:net";
import {contactsEnabled} from "@/lib/contacts/registry";
import {isLocale} from "@/lib/i18n";
import {database} from "@/lib/travel-requests/database";
import {queueContact} from "@/lib/travel/contact-outbox";
import {normaliseEmail, previewRecipients} from "@/lib/travel/production";

export const runtime = "nodejs";
export const maxDuration = 30;
const maxBytes = 1024;
const reply = (status: number) => new Response(null, {status, headers: {
  "Cache-Control":"private, no-store",
  ...(status === 429 ? {"Retry-After":"900"} : {}),
}});

async function readInterest(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const bytes = new Uint8Array(maxBytes);
  let length = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      if (length + chunk.value.byteLength > maxBytes) return;
      bytes.set(chunk.value, length);
      length += chunk.value.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(bytes.subarray(0, length)));
    if (!body || typeof body !== "object" || Array.isArray(body) || Object.keys(body).length !== 2 ||
        !("email" in body) || !("locale" in body) || typeof body.locale !== "string" || !isLocale(body.locale)) return;
    const email = normaliseEmail(body.email);
    // A missing explicit test list must never enable the login operator fallback.
    if (!email || (!email.endsWith("@example.invalid") &&
        !(process.env.K360_PREVIEW_LOGIN_EMAILS?.trim() && previewRecipients().includes(email)))) return;
    return {email, locale:body.locale};
  } catch { return; }
  finally { void reader.cancel().catch(() => {}); }
}

// Isolated Preview exercise. Never grant access, enrol in marketing or send mail.
export async function POST(request: Request) {
  const env = process.env;
  if (env.VERCEL !== "1" || env.VERCEL_ENV !== "preview" || !contactsEnabled()) return reply(404);
  const url = new URL(request.url);
  const trusted = [env.VERCEL_URL, env.VERCEL_BRANCH_URL].some(host =>
    host && /^[a-z0-9-]+\.vercel\.app$/.test(host) && url.origin === "https://" + host);
  if (!trusted || request.headers.get("origin") !== url.origin || request.headers.has("next-action")) return reply(403);
  if (url.search) return reply(400);
  if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(request.headers.get("content-type") ?? "")) return reply(415);
  if (Number(request.headers.get("content-length")) > maxBytes) return reply(413);
  const input = await readInterest(request);
  if (!input) return reply(400);
  const secret = env.TRIP_REQUEST_RATE_LIMIT_SECRET;
  const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
  if (!secret || secret.trim().length < 32 || !ip || !isIP(ip)) return reply(503);
  const digest = (value: string) => createHmac("sha256", secret).update("map-interest:preview:v1:" + value).digest("hex");
  try {
    const db = database();
    for (const key of ["ip:" + ip, "email:" + input.email]) {
      const {data,error} = await db.rpc("consume_trip_request_limit", {p_bucket:digest(key)})
        .abortSignal(AbortSignal.timeout(3000));
      if (error || typeof data !== "boolean") return reply(503);
      if (!data) return reply(429);
    }
    // Deduplicate refreshes of the same request within one rate-limit window.
    const now = Date.now();
    const key = digest("event:" + input.locale + ":" + input.email + ":" + Math.floor(now / 900_000));
    const result = await queueContact({
      ...input, event_key:"map-interest:" + key, occurred_at:new Date(now).toISOString(),
      kind:"premium_request", source:"premium_request", page:"/" + input.locale + "/kyrgyzmap", is_test:true,
    });
    return reply(result ? 204 : 503);
  } catch { return reply(503); }
}
