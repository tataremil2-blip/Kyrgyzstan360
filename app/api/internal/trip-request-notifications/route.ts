import { timingSafeEqual } from "node:crypto";
import { recoverTripQueue } from "@/lib/email-leads/crm";
import { deliverScheduledMail, deliverTripNotifications } from "@/lib/travel-requests/notifications";
import { database } from "@/lib/travel-requests/database";

export const maxDuration = 90;
export const dynamic = "force-dynamic";

async function probe() {
  try {
    const db = database();
    const read = await db.from("travel_requests").select("id").limit(0).abortSignal(AbortSignal.timeout(4000));
    if (read.error) return false;
    const write = await db.from("crm_monitor").upsert({ singleton: true, checked_at: new Date().toISOString() })
      .abortSignal(AbortSignal.timeout(4000));
    return !write.error;
  } catch { return false; }
}

// Independent of Supabase. A stable Resend key suppresses duplicate alerts in the same UTC hour.
async function alertOperator(reason: "database" | "worker") {
  const env = process.env;
  const to = "tataremil2@gmail.com";
  const from = "Kyrgyzstan360 <travel@kyrgyzstan360.com>";
  if (!env.RESEND_API_KEY || env.TRIP_REQUEST_OPERATOR_EMAIL !== to || env.RESEND_FROM_EMAIL !== from) return false;
  const issue = reason === "database" ? "Не удалось прочитать или записать данные в Supabase после двух проверок."
    : "Не удалось обработать очередь почты и Telegram. Проверьте состояние задач и журнал сервера.";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(7000),
      headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json",
        "Idempotency-Key": "crm-monitor-" + reason + "-" + Math.floor(Date.now() / 3600000) },
      body: JSON.stringify({ from, to: [to], subject: "Kyrgyzstan360 · Проверьте CRM", text: issue +
        " Сверьте новые заявки с почтой оператора. Панель https://www.kyrgyzstan360.com/admin" }),
    });
    return res.ok;
  } catch { return false; }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from("Bearer " + secret);
  const headers = { "Cache-Control": "no-store" };
  if (!secret || process.env.VERCEL_ENV !== "production" || actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return Response.json({ ok: false }, { status: 401, headers });
  }
  let reason: "database" | "worker" = "database";
  try {
    if (!await probe()) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      if (!await probe()) throw new Error("CRM unavailable");
    }
    reason = "worker";
    // Drain independently so an outage in one channel cannot strand the other.
    const results = await Promise.allSettled([
      deliverTripNotifications(undefined, true), deliverScheduledMail(), recoverTripQueue(),
    ]);
    const [telegram, email, repair] = results;
    if (telegram.status === "rejected" || email.status === "rejected" || repair.status === "rejected") {
      throw new Error("Notification worker failed");
    }
    if (repair.value) console.info("K360 recovered notifications", repair.value);
    const processed = telegram.value + email.value;
    console.info("K360 CRM monitor ok", processed);
    return Response.json({ ok: true, processed }, { headers });
  } catch {
    const notified = await alertOperator(reason);
    console.error("K360 CRM monitor failed", reason, notified ? "alert accepted" : "alert failed");
    return Response.json({ ok: false }, { status: 503, headers });
  }
}
