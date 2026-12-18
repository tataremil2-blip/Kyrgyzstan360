import type { Lead } from "./validation";
import { database } from "../travel-requests/database";
import { deliverTripNotifications } from "../travel-requests/notifications";

// Resend returns the same receipt UUID on an idempotent replay. Never overwrite staff edits.
export async function recordTrip(data: Lead, receiptId: string, fingerprint: string, reference: string) {
  if (data.kind !== "trip") return;
  const db = database();
  const telegram = data.phone.startsWith("@");
  const row = {
    request_key: receiptId, fingerprint, customer_name: data.name, customer_email: data.email,
    locale: data.locale, consent_version: "trip-privacy-2026-12", source: "website",
    flexible_dates: data.dateMode === "flexible", preferred_period: data.travelDates.slice(0, 80) || data.preferredPeriod || null,
    start_date: data.startDate || null, end_date: data.endDate || null,
    adults: data.adults, budget: data.budget,
    details: {
      reference, travelDates: data.travelDates, trip: data.trip, tourId: data.source, page: data.page, durationDays: data.durationDays,
      contact: telegram ? "Telegram" : data.phone ? "Phone / WhatsApp" : "Email",
      phone: telegram ? "" : data.phone, telegram: telegram ? data.phone : "",
      preferences: data.preferences, utm: Object.fromEntries(data.campaign.map(pair => pair.split("="))),
    },
  };
  // Do not use the legacy RPC which also schedules two extra emails.
  const inserted = await db.from("travel_requests").insert(row).select("id,reference_number").single();
  const saved = inserted.error?.code === "23505"
    ? await db.from("travel_requests").select("id,reference_number").eq("request_key", receiptId).eq("fingerprint", fingerprint).single()
    : inserted;
  if (saved.error || !saved.data) {
    console.error("K360 CRM write failed", saved.status, saved.error?.code || "no_row");
    return;
  }
  console.info("K360 CRM stored");
  const job = await db.from("notification_jobs").insert({ id: receiptId, request_id: saved.data.id, kind: "telegram" });
  if (job.error && job.error.code !== "23505") {
    console.error("K360 CRM queue failed", job.error.code);
    return;
  }
  await deliverTripNotifications(saved.data.reference_number);
}
