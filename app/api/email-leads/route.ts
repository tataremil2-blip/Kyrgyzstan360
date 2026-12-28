import { enqueueGuide, dispatchGuide, guideAttachment } from "@/lib/email-leads/guide";
import { after } from "next/server";
import { deliverTripNotifications } from "@/lib/travel-requests/notifications";
import { operatorMessage } from "@/lib/email-leads/message";
import type { RequestMeasurement } from "@/lib/travel-requests/attribution";
import { recordTrip } from "@/lib/email-leads/crm";
import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { checkRateLimit } from "@vercel/firewall";
import { validateLead } from "@/lib/email-leads/validation";

export const runtime = "nodejs";
export const maxDuration = 60;
const recipient = "tataremil2@gmail.com";
const sender = "Kyrgyzstan360 <travel@kyrgyzstan360.com>";
const maxBytes = 16000;
function result(body: object, status: number) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "600" } : {}) } });
}
function failure(code: string, status = 503) { return result({ code }, status); }

async function readBody(request: Request, signal: AbortSignal): Promise<Record<string, unknown> | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(maxBytes);
  let length = 0;
  const abort = () => { void reader.cancel().catch(() => {}); };
  signal.addEventListener("abort", abort, { once: true });
  try {
    for (;;) {
      signal.throwIfAborted();
      const part = await reader.read();
      if (part.done) break;
      length += part.value.length;
      if (length > maxBytes) return null;
      buffer.set(part.value, length - part.value.length);
    }
    signal.throwIfAborted();
    const input: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, length)));
    return input && typeof input === "object" && !Array.isArray(input) ? input as Record<string, unknown> : null;
  } catch { return null; }
  finally { signal.removeEventListener("abort", abort); void reader.cancel().catch(() => {}); }
}

export async function POST(request: Request) {
  const deadline = AbortSignal.timeout(22_000);
  try {
    const env = process.env;
    if (env.VERCEL !== "1" || env.NODE_ENV !== "production" ||
        !["preview", "production"].includes(env.VERCEL_ENV ?? "")) return failure("unavailable");
    // Only this deployment can exercise the real source tables with synthetic addresses.
    // Never accept a client-supplied mode, recipient, or database target.
    const rehearsal = env.VERCEL_ENV === "preview" && env.VERCEL_GIT_COMMIT_REF === "feature/crm-contact-registry";
    const origin = new URL(rehearsal ? request.url : env.APP_BASE_URL ?? "");
    if (rehearsal) {
      const {contactsEnabled} = await import("@/lib/contacts/registry");
      if (!contactsEnabled() || env.K360_CONTACTS_PROJECT_REF !== "epyifhlwdhzlpfpnavkg" ||
        ![env.VERCEL_URL,env.VERCEL_BRANCH_URL].includes(origin.hostname) ||
        request.headers.has("next-action") || origin.search) return failure("invalid",403);
      origin.pathname = "/";
    }
    if (origin.protocol !== "https:" || origin.username || origin.password || origin.port || origin.search || origin.hash ||
        origin.pathname !== "/" || (env.VERCEL_ENV === "production" && origin.origin !== "https://www.kyrgyzstan360.com") ||
        (env.VERCEL_ENV === "preview" && !origin.hostname.endsWith(".vercel.app"))) return failure("unavailable");
    if (new URL(request.url).origin !== origin.origin || request.headers.get("origin") !== origin.origin) return failure("invalid", 403);
    if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return failure("invalid", 415);
    const hashKey = env.TRIP_REQUEST_RATE_LIMIT_SECRET;
    const turnstileKey = rehearsal ? "1x0000000000000000000000000000000AA" : env.TURNSTILE_SECRET_KEY;
    if (!hashKey || hashKey.length < 32 ||
        !turnstileKey || /\s/.test(turnstileKey) ||
        (!rehearsal && (env.RESEND_FROM_EMAIL !== sender || env.TRIP_REQUEST_OPERATOR_EMAIL !== recipient))) return failure("unavailable");

    const input = await readBody(request, AbortSignal.any([deadline, AbortSignal.timeout(4000)]));
    if (!input) return failure("invalid", 400);
    const { data, errors } = validateLead(input);
    if (errors.length) return result({ code: "validation", errors }, 400);
    if (rehearsal && (data.kind === "waitlist" || !data.email.toLowerCase().endsWith("@example.invalid") ||
        data.phone || input.marketing === true)) return result({code:"validation", errors:["email"]},400);
    // Only the guidebook waitlist on this preview branch can share the account mail sender.
    const mapPreviewWaitlist = env.VERCEL_ENV === "preview" &&
      env.VERCEL_GIT_COMMIT_REF === "codex/travel-space-preview" && data.kind === "waitlist";
    const key = env.RESEND_API_KEY ?? (mapPreviewWaitlist ? env.TRAVEL_RESEND_KEY : undefined);
    // Preview exercises the form and the exact attachment without writing leads or sending mail.
    const previewGift = data.kind === "mini-guide" && env.VERCEL_ENV === "preview";
    const productionTrip = data.kind === "trip" && env.VERCEL_ENV === "production";
    if (!rehearsal && !productionTrip && !previewGift && (!key || !/^re_[A-Za-z0-9_-]+$/.test(key))) return failure("unavailable");
    if (typeof input.token !== "string" || !input.token || input.token.length > 2048) return failure("challenge", 400);
    const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
    if (!ip || !isIP(ip)) return failure("unavailable");
    const digest = (value: string) => createHmac("sha256", hashKey).update(value).digest("hex");
    // Vercel counters are shared across instances; never substitute an in-memory fallback.
    // Only the minimum headers reach the Firewall SDK, with a trusted configured host.
    const headers = new Headers({ host: origin.host, "x-real-ip": ip, "x-forwarded-for": ip });
    const limits = await Promise.all([ "ip:" + ip, data.email ? "email:" + data.email.toLowerCase() : "contact:" + data.phone.toLowerCase().replace(/[ ().+-]/g, "") ].map((value) =>
      checkRateLimit("k360-email-leads", { headers, rateLimitKey: digest(env.VERCEL_ENV + ":" + value), timeout: 2500 })));
    if (limits.some((limit) => limit.error === "not-found")) return failure("unavailable");
    if (limits.some((limit) => limit.rateLimited || limit.error === "blocked")) return failure("rate", 429);

    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", redirect: "error", cache: "no-store",
      body: new URLSearchParams({ secret: turnstileKey, response: input.token, remoteip: ip }),
      signal: AbortSignal.any([deadline, AbortSignal.timeout(7000)]),
    });
    if (!check.ok) return failure("unavailable");
    const challenge = await check.json();
    const validWidget = rehearsal ? challenge.hostname === "example.com" && !challenge.action :
      challenge.hostname === origin.hostname && challenge.action === "trip_request";
    if (challenge.success !== true || !validWidget) return failure("challenge", 400);

    // Stable content-based key also deduplicates a refresh/retry with a new client UUID.
    // A retry after a lost response can have new UTM labels or a different consent choice.
    // Preserve the original hash for untagged trips and for all non-CRM submissions.
    const crmTrip = productionTrip || (rehearsal && data.kind === "trip");
    // Attribution is independent of the optional email registry. Do not allow a
    // failed analytics import to block a travel enquiry.
    let measurement: RequestMeasurement | undefined;
    if (crmTrip && input.analytics === true) {
      try {
        const { requestMeasurement } = await import("@/lib/travel-requests/attribution");
        measurement = requestMeasurement(input, origin.origin);
      } catch { /* Keep the real enquiry without any marketing labels. */ }
    }
    const prefix = "email-lead-v1:" + env.VERCEL_ENV + ":";
    const fingerprint = digest(prefix + JSON.stringify(crmTrip ? { ...data, campaign: [] } : data));
    const legacy = crmTrip && data.campaign.length ? digest(prefix + JSON.stringify(data)) : undefined;
    const reference = "WEB-" + fingerprint.slice(0, 16).toUpperCase();
    if (rehearsal) {
      if (data.kind === "trip") {
        const saved = await recordTrip(data, fingerprint, reference, deadline, undefined, "test-only",
          measurement, legacy);
        return result({reference:saved.reference ?? reference, replayed:saved.replayed, crmPreview:true}, 201);
      }
      const pdf = await guideAttachment(data.locale);
      const job = await enqueueGuide(data, false);
      if (job) {
        // The production-only worker cannot run here. Keep the original request
        // for deduplication and the CRM trigger, with no scheduled delivery.
        const {database} = await import("@/lib/travel-requests/database");
        const closed = await database().from("guide_mail").update({due:null})
          .eq("id",job).eq("step",-1).select("id").abortSignal(deadline).single();
        if (closed.error || !closed.data) return failure("unavailable");
      }
      return result({reference, replayed:!job, crmPreview:true, previewPdf:pdf.content},201);
    }
    if (previewGift) {
      const pdf = await guideAttachment(data.locale);
      return result({ reference, replayed: true, previewPdf: pdf.content }, 201);
    }
    let attribution;
    if (env.K360_CONTACTS_ENABLED === "1" && data.email) {
      try {
        const {contactsEnabled, contactAttribution} = await import("@/lib/contacts/registry");
        if (contactsEnabled()) {
          const analytics = input.analytics === true;
          attribution = { ...contactAttribution(request, data.page, analytics ? input.utm : undefined,
            analytics ? input.referrer : undefined), analytics };
        }
      } catch { /* Optional attribution cannot block delivery. */ }
    }
    if (data.kind === "mini-guide") {
      const job = await enqueueGuide(data, input.marketing === true, attribution);
      if (job) after(() => dispatchGuide(job));
      return result({ reference, replayed: !job }, 201);
    }
    if (productionTrip) {
      try {
        const saved = await recordTrip(data, fingerprint, reference, deadline, attribution, "notify",
          measurement, legacy);
        const acceptedReference = saved.reference ?? reference;
        console.info("K360 CRM stored", acceptedReference, saved.number, data.locale, saved.replayed ? "replay" : "new");
        after(async () => {
          try { await deliverTripNotifications(saved.number); }
          catch { console.error("K360 notifications pending", acceptedReference); }
        });
        // Only a confirmed production travel request carries this marker.
        return result({ reference: acceptedReference, replayed: saved.replayed, crmStored: true }, 201);
      } catch {
        console.error("K360 CRM save or queue failed", reference);
        return failure("unavailable");
      }
    }
    const legacyDates = data.dateMode === "exact" ? data.startDate + " – " + data.endDate :
      data.dateMode === "approximate" ? data.preferredPeriod : data.dateMode === "flexible" ? "Flexible" : "";
    const dates = data.travelDates || legacyDates || "Not specified";
    const email = {
      from: sender, to: [recipient], reply_to: data.email || undefined,
      subject: (env.VERCEL_ENV === "preview" ? "[PREVIEW TEST] " : "") + (data.kind === "waitlist" ? "Kyrgyzstan360 guide waitlist " : "Kyrgyzstan360 travel request ") + reference,
      // Plain text only. User input cannot create HTML, headers or additional recipients.
      text: data.kind === "waitlist" ? [
        "Guidebook 2027 — one launch notification requested", data.email, data.locale, reference,
      ].join("\n") : operatorMessage(data, reference, origin.origin, dates),
    };
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "error", cache: "no-store",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json", "Idempotency-Key": "k360-email-lead/" + fingerprint },
      body: JSON.stringify(email), signal: AbortSignal.any([deadline, AbortSignal.timeout(9000)]),
    });
    if (!sent.ok) return failure("unavailable");
    const receipt = await sent.json();
    if (typeof receipt.id !== "string" || !/^[a-f0-9-]{36}$/i.test(receipt.id)) return failure("unavailable");
    if (attribution && data.kind === "waitlist") {
      try {
        const {deferContact} = await import("@/lib/travel/contact-outbox");
        await deferContact({event_key:"guide-waitlist:"+digest(receipt.id), kind:"guide_waitlist",
          email:data.email, source:"guide_waitlist", locale:data.locale, occurred_at:new Date().toISOString(), ...attribution});
      } catch { console.warn("Waitlist contact pending review"); }
    }
    return result({ reference, replayed: sent.headers.get("idempotent-replayed") === "true" }, 201);
  } catch {
    // Provider errors may contain personal data or credentials; never log their bodies/messages.
    return failure("unavailable");
  }
}
