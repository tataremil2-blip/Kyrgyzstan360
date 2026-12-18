import type { Lead } from "./validation";
import { database } from "../travel-requests/database";
import { deliverTripNotifications } from "../travel-requests/notifications";

// The operator already has the full email. Never send form fields through this fallback.
async function alertByReference(reference: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat || !/^WEB-[A-F0-9]{16}$/.test(reference)) return;
  try {
    const response = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(6500),
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: "Заявка " + reference + " · Проверьте почту. CRM недоступна." }),
    });
    const receipt = response.ok ? await response.json() : null;
    if (receipt?.ok && Number.isInteger(receipt.result?.message_id)) {
      console.info("K360 Telegram fallback accepted");
      return;
    }
  } catch { /* Never log provider URLs or response bodies. */ }
  console.error("K360 fallback alert failed");
}

// Resend returns the same receipt UUID on an idempotent replay. Never overwrite staff edits.
export async function recordTrip(data: Lead, receiptId: string, fingerprint: string, reference: string, replay = false) {
  if (data.kind !== "trip") return;
  let queued = false;
  try {
    queued = await saveAndQueue(data, receiptId, fingerprint, reference);
  } catch { console.error("K360 CRM unavailable"); }
  if (!queued && !replay) await alertByReference(reference);
}

async function saveAndQueue(data: Lead, receiptId: string, fingerprint: string, reference: string) {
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
    return false;
  }
  console.info("K360 CRM stored");
  const job = await db.from("notification_jobs").insert({ id: receiptId, request_id: saved.data.id, kind: "telegram", auto_retry: true });
  if (job.error && job.error.code !== "23505") {
    console.error("K360 CRM queue failed", job.error.code);
    return false;
  }
  try { await deliverTripNotifications(saved.data.reference_number); }
  catch { console.error("K360 notification pending"); }
  return true;
}
