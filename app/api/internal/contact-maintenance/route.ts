import {timingSafeEqual} from "node:crypto";
import {contactsEnabled} from "@/lib/contacts/registry";
import {historicalMapCount, pendingContactIds} from "@/lib/travel/cloud";
import {database} from "@/lib/travel-requests/database";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 90;

const headers = {"Cache-Control":"private, no-store"};
const empty = (status: number) => new Response(null, {status, headers});
function authenticated(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret?.trim()) return false;
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + secret);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
const isCount = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

export async function GET(request: Request) {
  if (!authenticated(request) || process.env.VERCEL_ENV !== "production") return empty(401);
  if (!contactsEnabled()) return empty(204);
  try {
    const db = database();
    const retry = await db.rpc("crm_contact_retry", {p_limit: 50});
    if (retry.error || !isCount(retry.data)) return empty(503);
    // The SQL policy already excludes pending SQL events. Do not erase a
    // contact while a more recent login or waitlist event might be in Blob.
    const apply = process.env.K360_CONTACT_RETENTION_ENABLED === "1" &&
      (await pendingContactIds().next()).done === true;
    const retention = await db.rpc("crm_contact_retention", {p_apply: apply});
    const {eligible, deleted} = retention.data ?? {};
    if (retention.error || !isCount(eligible) || !isCount(deleted)) return empty(503);
    return Response.json({retried: retry.data, eligible, deleted, dry_run: !apply}, {headers});
  } catch { return empty(503); }
}

// Explicit operator inventory only. No user IDs, addresses or import mode.
export async function POST(request: Request) {
  if (!authenticated(request)) return empty(401);
  if (!contactsEnabled()) return empty(404);
  if (request.body !== null) return empty(400);
  try {
    const count = await historicalMapCount();
    if (!isCount(count)) return empty(503);
    return Response.json({map_grants: count}, {headers});
  } catch { return empty(503); }
}
