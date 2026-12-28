import { createHash } from "node:crypto";
import { database } from "../travel-requests/database";
import type { RequestMeasurement } from "../travel-requests/attribution";
import type { Lead } from "./validation";

type DB = ReturnType<typeof database>;
const delivery = "operator-v2";
const day = 86_400_000;

// A deterministic UUIDv8 lets the existing unique keys arbitrate concurrent retries.
function stableId(key: string) {
  const hex = createHash("sha256").update(key).digest("hex");
  return [hex.slice(0, 8), hex.slice(8, 12), "8" + hex.slice(13, 16), "a" + hex.slice(17, 20), hex.slice(20, 32)].join("-");
}

async function queue(db: DB, ids: string[], signal: AbortSignal) {
  if (!ids.length) return;
  // One bulk statement for both channels. Never reset a sent, failed or leased job.
  const jobs = ids.flatMap(request_id => ["telegram", "operator_email"].map(kind => ({
    id: stableId("k360-job/" + request_id + "/" + kind), request_id, kind, auto_retry: true,
  })));
  const result = await db.from("notification_jobs").upsert(jobs, {
    onConflict: "id", ignoreDuplicates: true,
  }).abortSignal(signal);
  if (result.error) throw new Error("Could not queue trip notifications");
}

// Recover a process interrupted between committing the request and inserting its jobs.
// Only new website requests have this marker. Never re-mail historical customers.
export async function recoverTripQueue() {
  const db = database();
  const signal = AbortSignal.timeout(12000);
  const missing = await db.from("travel_requests").select("id,notification_jobs()")
    .eq("details->>delivery", delivery).eq("notification_jobs.kind", "operator_email")
    .is("notification_jobs", null).order("created_at").limit(25).abortSignal(signal);
  if (missing.error) throw new Error("Could not check trip notifications");
  await queue(db, missing.data.map(row => row.id), signal);
  return missing.data.length;
}

export async function recordTrip(data: Lead, fingerprint: string, reference: string, signal: AbortSignal,
  attribution?: Record<string,string|boolean>, mode: "notify" | "test-only" = "notify",
  measurement: RequestMeasurement = { utm: {} }, legacyFingerprint?: string) {
  if (data.kind !== "trip") throw new Error("Expected a trip request");
  if (mode === "test-only" && (process.env.VERCEL_ENV !== "preview" ||
    !data.email.toLowerCase().endsWith("@example.invalid"))) throw new Error("Invalid test submission");
  const db = database();
  const now = Date.now();
  // The rolling lookup includes yesterday's submissions and pre-release email receipts.
  const query = db.from("travel_requests").select("id,reference_number,details");
  const existing = await (legacyFingerprint
    ? query.in("fingerprint", [fingerprint, legacyFingerprint]) : query.eq("fingerprint", fingerprint))
    .gte("created_at", new Date(now - day).toISOString())
    .order("created_at", { ascending: false }).limit(1).abortSignal(signal).maybeSingle();
  if (existing.error) throw new Error("Could not check trip request");
  let saved = existing.data;
  let replayed = !!saved;
  if (!saved) {
    const requestKey = stableId("k360-web/" + Math.floor(now / day) + "/" + fingerprint);
    const telegram = data.phone.startsWith("@");
    const row = {
      request_key: requestKey, fingerprint, customer_name: data.name, customer_email: data.email,
      locale: data.locale, consent_version: "trip-privacy-2026-12", source: "website",
      flexible_dates: data.dateMode === "flexible", preferred_period: data.travelDates.slice(0, 80) || data.preferredPeriod || null,
      start_date: data.startDate || null, end_date: data.endDate || null,
      adults: data.adults, budget: data.budget,
      details: {
        ...(attribution && {contact_attribution:attribution}),
        delivery: mode === "test-only" ? "preview-no-mail" : delivery,
        reference, travelDates: data.travelDates, trip: data.trip, tourId: data.source,
        page: data.page, durationDays: data.durationDays,
        contact: telegram ? "Telegram" : data.phone ? "Phone / WhatsApp" : "Email",
        phone: telegram ? "" : data.phone, telegram: telegram ? data.phone : "",
        preferences: data.preferences, utm: measurement.utm,
        ...(measurement.attribution && { attribution: measurement.attribution }),
      },
    };
    const inserted = await db.from("travel_requests").insert(row)
      .select("id,reference_number,details").abortSignal(signal).single();
    replayed = inserted.error?.code === "23505";
    const result = replayed
      ? await db.from("travel_requests").select("id,reference_number,details")
        .eq("request_key", requestKey).eq("fingerprint", fingerprint).abortSignal(signal).single()
      : inserted;
    if (result.error) throw new Error("Could not save trip request");
    saved = result.data;
  }
  if (!saved?.id || !saved.reference_number) throw new Error("Missing saved trip request");
  if (mode === "notify" && saved.details?.delivery === delivery) await queue(db, [saved.id], signal);
  const original = saved.details?.reference;
  return { number: saved.reference_number as string, replayed,
    reference: typeof original === "string" && /^WEB-[A-F0-9]{16}$/.test(original) ? original : reference };
}
