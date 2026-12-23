import "server-only";
import { database } from "../travel-requests/database";
import { normaliseEmail } from "../travel/production";
import { captureAttribution, parseUtmAllowlist, publicAnalyticsPath } from "../../app/[lang]/analytics-attribution";

type SourceFacts = {
  page?: string; referrer?: string; utm_source?: string; utm_medium?: string; utm_campaign?: string;
  first_source?: string; first_medium?: string; first_campaign?: string;
};

export type ContactEvent = SourceFacts & {
  event_key: string;
  kind: "signup_requested" | "signup_verified" | "login" | "premium_request" | "guide_waitlist" |
    "mini_guide" | "travel_request" | "guide_order" | "guide_paid" | "marketing_opt_in" |
    "unsubscribe" | "premium_updated" | "marketing_pending" | "guide_refund";
  email: string; source: string; occurred_at: string;
  verified_at?: string; analytics?: boolean; has_paid_map?: boolean;
  locale?: string; name?: string; country?: string; user_id?: string; request_id?: string; order_id?: string;
  premium_status?: "trial" | "active" | "expired" | "none";
  premium_until?: string; consent_version?: string; is_test?: boolean; suspect?: boolean;
};

// A preview must never point at the production CRM, even if its environment was copied.
export function contactsEnabled() {
  const env = process.env;
  const ref = env.K360_CONTACTS_PROJECT_REF;
  if (env.K360_CONTACTS_ENABLED !== "1" || !ref || !/^[a-z]{20}$/.test(ref) ||
      env.NEXT_PUBLIC_SUPABASE_URL !== "https://" + ref + ".supabase.co" || !env.SUPABASE_SECRET_KEY?.trim()) return false;
  const production = ref === "hrbibxosracivpvgzkyo";
  return production ? env.VERCEL_ENV === "production" && env.APP_BASE_URL === "https://www.kyrgyzstan360.com" :
    env.VERCEL_ENV === "preview" || (!env.VERCEL_ENV && env.NODE_ENV !== "production");
}

export function contactAttribution(request: Request, page?: string, campaign?: unknown, referrer?: unknown): SourceFacts {
  const origin = new URL(request.url).origin;
  const source = request.headers.get("referer") || "";
  let path = "";
  try {
    const supplied = new URL(page || source, origin);
    if (supplied.origin === origin) path = supplied.pathname;
  } catch { /* Never use a malformed raw URL. */ }
  const safe = publicAnalyticsPath(path) ||
    (/^\/(en|ru|it|fr)\/(my-travel|map|shared-trip)$/.test(path) ? path : undefined);
  const tags = new URL("/en", origin);
  const first = new URL("/en", origin);
  if (campaign && typeof campaign === "object") {
    for (const key of ["utm_source", "utm_medium", "utm_campaign"] as const) {
      const value = (campaign as Record<string, unknown>)[key];
      if (typeof value === "string" && value.length <= 64) tags.searchParams.set(key, value);
      const original = (campaign as Record<string, unknown>)[key.replace("utm_", "first_")];
      if (typeof original === "string" && original.length <= 64) first.searchParams.set(key, original);
    }
  }
  const allowed = parseUtmAllowlist(process.env.NEXT_PUBLIC_GA_UTM_ALLOWLIST);
  const attribution = captureAttribution(tags, typeof referrer === "string" && referrer.length <= 128 ? referrer : "", allowed);
  const original = captureAttribution(first, "", allowed)?.campaign;
  return { ...(safe && {page:safe}), ...(attribution?.referrer && {referrer:attribution.referrer}), ...attribution?.campaign,
    ...(original?.utm_source && {first_source:original.utm_source}), ...(original?.utm_medium && {first_medium:original.utm_medium}),
    ...(original?.utm_campaign && {first_campaign:original.utm_campaign}) };
}

export async function recordContact(event: ContactEvent) {
  if (!contactsEnabled()) throw new Error("Contact registry disabled");
  const email = normaliseEmail(event.email);
  if (!email || !event.event_key || !Number.isFinite(Date.parse(event.occurred_at))) throw new Error("Invalid contact");
  const internal = [process.env.K360_CONTACT_TEST_EMAILS, process.env.TRIP_REQUEST_OPERATOR_EMAIL, process.env.K360_ACCOUNT_OPERATOR_EMAIL,
    process.env.K360_PREVIEW_LOGIN_EMAILS].join(",").split(/[,;\s]/).some(row => row.trim().toLowerCase() === email);
  const {data,error} = await database().rpc("crm_contact_ingest", {
    p_event: { ...event, email, is_test: !!event.is_test || internal || process.env.VERCEL_ENV !== "production" },
  }).abortSignal(AbortSignal.timeout(2800));
  if (error || !data || typeof data !== "object") throw new Error("Contact write unavailable");
  return {created: data.created === true, verified_now: data.verified_now === true};
}
