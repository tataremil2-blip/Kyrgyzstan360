import { authClient } from "@/lib/admin/auth";
import { database } from "@/lib/travel-requests/database";
import { uuidPattern } from "@/lib/travel-requests/validation";
import { contactsEnabled } from "./registry";

type Consent = "opt_in" | "pending" | "unknown" | "unsubscribed";
type Attribution = Partial<Record<"page" | "utm_source" | "utm_medium" | "utm_campaign" | "referrer"
  | "first_source" | "first_medium" | "first_campaign", string>>;
export type Contact = {
  contact_id: string; email: string; name: string | null; country: string | null;
  locale: string; user_id: string | null; created_at: string; last_seen: string | null;
  last_event_at: string; verified_at: string | null; registered_at: string | null; registration_source: string | null;
  first_source: string; last_source: string; sources: string[];
  first_attribution: Attribution | null; last_attribution: Attribution | null;
  premium_status: "none" | "trial" | "active" | "expired"; premium_until: string | null;
  marketing_status: Consent; consent_at: string | null; consent_source: string | null; consent_version: string | null;
  guide_status: Consent; guide_consent_at: string | null; guide_consent_version: string | null;
  is_test: boolean; suspect: boolean; suppressed: boolean; unsubscribed_at: string | null;
};

export type ContactDetail = Contact & { events: Array<{
  kind: string; source: string; locale: string; occurred_at: string; attribution: Attribution | null;
  request_id: string | null; order_id: string | null; consent_version: string | null;
}> };
export type ContactList = {
  rows: Contact[]; total: number; owner: boolean; locales: string[]; sources: string[];
  counts: Record<"today" | "yesterday" | "week" | "month" | "period" | "confirmed" | "mini_guide"
    | "travel_request" | "premium_active" | "premium_trial" | "premium_expired" | "guide_paid" | "marketing_opt_in" | "tests", number>;
};

const allowed = {
  verified: ["yes", "no"],
  test: ["yes", "no", "all"],
  premium: ["none", "trial", "active", "expired"],
  marketing: ["opt_in", "pending", "unknown", "unsubscribed"],
  segment: ["marketing"],
};
export type ContactFilters = Partial<Record<keyof typeof allowed | "q" | "from" | "to" | "source" | "locale", string>>;

function isDay(s: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && s >= "0001-01-01" && Number.isFinite(Date.parse(s))
    && new Date(s).toISOString().slice(0, 10) === s;
}

// Reject invalid values instead of turning a filtered export into a full export.
function parseFilters(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const filters: ContactFilters = { test: "no" };
  for (const [key, raw] of Object.entries(input)) {
    if (typeof raw !== "string") return null;
    const value = raw.trim();
    if (!value) continue;
    switch (key) {
      case "q":
        if (value.length > 254 || /[\r\n\0]/.test(value)) return null;
        break;
      case "from": case "to":
        if (!isDay(value)) return null;
        break;
      case "source": case "locale":
        if (!/^[a-z0-9_.:-]{1,80}$/i.test(value)) return null;
        break;
      default:
        if (!Object.hasOwn(allowed, key) || !allowed[key as keyof typeof allowed].includes(value)) return null;
    }
    filters[key as keyof ContactFilters] = value;
  }
  if (filters.from && filters.to && filters.from > filters.to) return null;
  if (filters.segment === "marketing") filters.test = "no";
  return filters;
}

function csvField(input: unknown) {
  let value = String(input ?? "").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ");
  if (/^[\s\p{Cf}]*[=+@＝＋＠\-－]/u.test(value)) value = "'" + value;
  return '"' + value.replaceAll('"', '""') + '"';
}

function encodeCsv(rows: Contact[], marketing: boolean) {
  const fields: (keyof Contact)[] = marketing
    ? ["email", "name", "locale", "consent_at", "consent_source", "consent_version"]
    : ["contact_id", "email", "name", "locale", "country", "created_at", "last_seen", "last_event_at",
      "registration_source", "registered_at", "verified_at", "first_source", "last_source", "sources", "premium_status",
      "premium_until", "marketing_status", "consent_at", "consent_source", "consent_version", "guide_status",
      "suppressed", "unsubscribed_at", "is_test", "suspect"];
  const lines = [fields.join(",")];
  for (const row of rows) {
    lines.push(fields.map(key => csvField(key === "sources" ? row.sources.join("|") : row[key])).join(","));
  }
  return "\uFEFF" + lines.join("\r\n") + "\r\n";
}

const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Content-Type-Options": "nosniff",
  "X-Robots-Tag": "noindex, nofollow",
};
const failure = (status: number) => new Response(null, { status, headers });
const exportLimit = 10_000;

// Every operation verifies the current session, then checks active staff membership.
// The actor is taken exclusively from Supabase Auth. RPCs check it again atomically.
export async function contactRequest(request: Request, endpoint: "data" | "export") {
  if (!contactsEnabled()) return failure(404);
  if (request.method !== "POST") return failure(405);
  const site = request.headers.get("sec-fetch-site");
  if (request.headers.get("origin") !== new URL(request.url).origin || (site && site !== "same-origin")) return failure(403);
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") return failure(415);
  if (Number(request.headers.get("content-length")) > 8192) return failure(413);
  try {
    const client = await authClient();
    const auth = await client.auth.getUser();
    if (auth.error || !auth.data.user) return failure(401);
    const actor = auth.data.user.id;
    const db = database();
    const staff = await db.from("staff_members").select("user_id,contacts_owner")
      .eq("user_id", actor).eq("active", true).maybeSingle();
    if (staff.error) return failure(503);
    if (staff.data?.user_id !== actor) return failure(403);
    const owner = staff.data.contacts_owner === true;

    const raw = await request.text();
    if (raw.length > 8192) return failure(413);
    let body;
    try { body = JSON.parse(raw); } catch { return failure(400); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return failure(400);
    const exporting = endpoint === "export";
    if (exporting || body.action === "list") {
      if (exporting && !owner) return failure(403);
      if (exporting && body.action !== "export") return failure(400);
      const filters = parseFilters(body.filters);
      const page = body.page ?? 1;
      if (!filters || !Number.isSafeInteger(page) || page < 1 || page > 1_000_000 || (exporting && page !== 1)) return failure(400);
      const result = await db.rpc("crm_contact_list", {
        p_actor: actor, p_filters: filters, p_limit: exporting ? exportLimit : 40, p_offset: (page - 1) * 40,
        p_export: exporting,
      });
      if (result.error || !result.data) return failure(503);
      const list = result.data as ContactList;
      if (!exporting) return Response.json({ ...list, owner }, { headers });
      // RPC commits an audit record before returning. Never deliver a partial file.
      if (list.total > exportLimit || list.rows.length !== list.total) return failure(409);
      const marketing = filters.segment === "marketing";
      if (marketing && list.rows.some(row => row.marketing_status !== "opt_in" || !row.verified_at
        || !row.consent_at || row.consent_version !== "travel-news-v1" || row.suppressed !== false
        || row.is_test !== false || row.suspect !== false)) return failure(409);
      return new Response(encodeCsv(list.rows, marketing), { headers: {
        ...headers, "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="k360-' + (marketing ? "newsletter" : "contacts") + '.csv"',
      } });
    }

    if (typeof body.id !== "string" || !uuidPattern.test(body.id)) return failure(400);
    const args = { p_actor: actor, p_id: body.id };
    if (body.action === "detail") {
      const result = await db.rpc("crm_contact_detail", args);
      if (result.error) return failure(503);
      if (!result.data || result.data.contact_id !== body.id) return failure(404);
      return Response.json(result.data, { headers });
    }
    if (body.action !== "delete" && body.action !== "unsubscribe") return failure(400);
    if (!owner) return failure(403);
    if (body.confirm !== body.action + ":" + body.id) return failure(400);
    const rpc = body.action === "delete" ? "crm_contact_delete" : "crm_contact_unsubscribe";
    const result = await db.rpc(rpc, args);
    if (result.error) return failure(503);
    return result.data === true ? new Response(null, { status: 204, headers }) : failure(404);
  } catch {
    return failure(503);
  }
}
