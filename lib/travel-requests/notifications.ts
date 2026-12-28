import { database } from "./database";
import { claimOperatorMail } from "./claim-operator-mail";
import { operatorMessage } from "../email-leads/message";
import { formatCountries } from "./validation";

function required(value: string | undefined) {
  if (!value) throw new Error("Provider is not configured");
  return value;
}

function text(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : "Not specified";
}

function escapeHtml(value: unknown) {
  return text(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character] ?? character));
}

function emailShell(title: string, content: string) {
  return `<!doctype html><html><body style="margin:0;background:#f5f2eb;color:#1e293b;font-family:Arial,sans-serif"><main style="max-width:600px;margin:0 auto;padding:28px 16px"><section style="background:#fff;border:1px solid #e7e0d4;border-radius:16px;overflow:hidden"><header style="background:#12372a;color:#fff;padding:28px"><div style="font-size:12px;letter-spacing:2px;font-weight:700">KYRGYZSTAN360</div><h1 style="font-size:26px;line-height:1.2;margin:14px 0 0">${title}</h1></header><div style="padding:28px">${content}</div></section></main></body></html>`;
}

function value(input: unknown) {
  if (Array.isArray(input)) return input.filter((item): item is string | number => typeof item === "string" || typeof item === "number").join(", ");
  if (typeof input === "string" || typeof input === "number") return String(input);
  return "—";
}

function travelerChangeLines(payload: unknown) {
  const fields = payload && typeof payload === "object" && !Array.isArray(payload)
    ? (payload as { fields?: unknown }).fields : null;
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) return ["Trip preferences updated"];
  const changes = fields as Record<string, unknown>;
  const line = (label: string, change: unknown, render = value) => {
    if (!change || typeof change !== "object" || Array.isArray(change)) return null;
    const pair = change as { from?: unknown; to?: unknown };
    return `${label}: ${render(pair.from)} → ${render(pair.to)}`;
  };
  const dates = changes.dates && typeof changes.dates === "object" && !Array.isArray(changes.dates)
    ? changes.dates as { from?: unknown; to?: unknown } : null;
  const dateValue = (input: unknown) => input && typeof input === "object" && !Array.isArray(input)
    ? ((input as { startDate?: unknown }).startDate ? `${value((input as { startDate?: unknown }).startDate)} – ${value((input as { endDate?: unknown }).endDate)}` : value((input as { preferredPeriod?: unknown }).preferredPeriod) !== "—" ? value((input as { preferredPeriod?: unknown }).preferredPeriod) : "Flexible dates") : value(input);
  const travelers = changes.travelers && typeof changes.travelers === "object" && !Array.isArray(changes.travelers)
    ? changes.travelers as { from?: unknown; to?: unknown } : null;
  const travelerValue = (input: unknown) => input && typeof input === "object" && !Array.isArray(input)
    ? `${value((input as { adults?: unknown }).adults)} adults, ${value((input as { children?: unknown }).children)} children` : value(input);
  return [
    line("Destinations", changes.countries),
    dates ? `Travel dates: ${dateValue(dates.from)} → ${dateValue(dates.to)}` : null,
    travelers ? `Travelers: ${travelerValue(travelers.from)} → ${travelerValue(travelers.to)}` : null,
    line("Budget", changes.budget, (input) => input === "—" ? input : `USD ${value(input)}`),
    line("Interests", changes.interests),
    line("Trip preferences", changes.preferences),
  ].filter((item): item is string => Boolean(item));
}

const previewTelegramBot = "Kyrgyzstan_360_leads_bot";

function shouldVerifyPreviewTelegramIdentity() {
  return process.env.VERCEL_ENV === "preview"
    && process.env.VERCEL_GIT_COMMIT_REF === "feature/travel-requests-mvp";
}

async function verifyPreviewTelegramIdentity(token: string) {
  const response = await fetch("https://api.telegram.org/bot" + token + "/getMe", {
    method: "GET",
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) return "provider_http_" + response.status;

  const result = await response.json() as {
    ok?: boolean;
    result?: { username?: string };
  };
  return result.ok && result.result?.username === previewTelegramBot
    ? null
    : "provider_identity_mismatch";
}

type Job = { id: string; request_id: string; kind: string; attempts: number; payload?: unknown };

export async function deliverScheduledMail() {
  const db = database();
  const jobs = await claimOperatorMail(db);
  if (jobs.some(job => job.kind !== "operator_email")) throw new Error("Unexpected mail job");
  return deliverJobs(db, jobs);
}

export async function deliverTripNotifications(reference?: string, scheduled = false) {
  const db = database();
  const jobs = scheduled ? await db.rpc("claim_crm_telegram") : await db.rpc("claim_trip_notifications", { p_reference: reference ?? null });
  if (jobs.error) throw new Error("Could not claim notification jobs");
  const batch: Job[] = jobs.data ?? [];
  if (scheduled && batch.some(job => job.kind !== "telegram")) throw new Error("Unexpected job type");
  return deliverJobs(db, batch);
}

async function deliverJobs(db: ReturnType<typeof database>, jobs: Job[]) {
  let storageFailed = false;
  await Promise.all(jobs.map(async job => {
    let requestNumber = "";
    let providerId: string | null = null;
    let errorCode: string | null = null;
    try {
      const { data: trip, error } = await db.from("travel_requests")
        .select("id,reference_number,customer_name,customer_email,locale,countries,start_date,end_date,flexible_dates,preferred_period,adults,children,budget,details")
        .eq("id", job.request_id).single();
      if (error || !trip) throw new Error("Request unavailable");
      requestNumber = trip.reference_number;
      const card = new URL("/admin/requests/" + trip.id, required(process.env.APP_BASE_URL)).href;
      const details = trip.details && typeof trip.details === "object" ? trip.details as Record<string, unknown> : {};
      const dates = trip.start_date ? trip.start_date + " – " + trip.end_date : trip.preferred_period || (trip.flexible_dates ? "Flexible dates" : "Not specified");
      const budget = trip.budget === null ? "Not specified" : "USD " + trip.budget;
      const travelers = trip.adults === null ? "Not specified" : trip.adults + " travelers";
      const interests = Array.isArray(details.interests) ? details.interests.filter((interest): interest is string => typeof interest === "string").join(", ") : "";
      const travelerUpdate = job.kind === "traveler_update_telegram";
      const travelerDetails = job.kind === "traveler_details_telegram";
      const operatorText = travelerUpdate ? [
        "✏️ Traveler updated request", "", "Request: " + trip.reference_number,
        "Traveler: " + trip.customer_name, "", "Changed:", ...travelerChangeLines(job.payload), "", "Open in CRM: " + card,
      ].join("\n") : travelerDetails ? [
        "💬 Traveler added information", "", "Request: " + trip.reference_number,
        "Traveler: " + trip.customer_name, "", text(job.payload && typeof job.payload === "object" ? (job.payload as { body?: unknown }).body : ""),
        "", "Open in CRM: " + card,
      ].join("\n") : [
        "New Travel Request — " + trip.customer_name, "", "Request ID: " + trip.reference_number,
        "Email: " + trip.customer_email, details.phone ? "WhatsApp: " + text(details.phone) : null,
        dates !== "Not specified" ? "Dates: " + dates : null, travelers !== "Not specified" ? "Travelers: " + travelers : null,
        budget !== "Not specified" ? "Budget per person: " + budget : null,
        text(details.preferences) !== "Not specified" ? "Message: " + text(details.preferences) : null,
        "", "Open in CRM: " + card,
      ].filter((line): line is string => Boolean(line)).join("\n");
      const telegram = job.kind === "telegram" || travelerUpdate || travelerDetails;
      const operator = job.kind === "operator_email";
      // Only operator-v2 jobs use the new website format. Keep older notifications intact.
      const webReference = details.delivery === "operator-v2" && typeof details.reference === "string" &&
        /^WEB-[A-F0-9]{16}$/.test(details.reference) ? details.reference : "";
      const webMail = operator && webReference ? {
        subject: "Kyrgyzstan360 travel request " + webReference,
        reply_to: trip.customer_email || undefined,
        text: operatorMessage({
          name: trip.customer_name, email: trip.customer_email,
          phone: String(details.telegram || details.phone || ""),
          preferences: String(details.preferences ?? ""), page: String(details.page ?? ""),
          source: String(details.tourId ?? ""), trip: String(details.trip ?? ""),
          attribution: details.attribution,
          campaign: Object.entries(details.utm ?? {}).map(([k, v]) => k + "=" + v),
          durationDays: typeof details.durationDays === "number" ? details.durationDays : null,
          adults: trip.adults, budget: trip.budget, locale: trip.locale,
        }, webReference, new URL(card).origin, String(details.travelDates || dates), card),
      } : null;
      const frenchCustomer = job.kind === "customer_email" && trip.locale === "fr";
      const title = frenchCustomer ? "Votre demande de voyage au Kirghizistan" : operator ? "New travel request · " + trip.reference_number : "Your Kyrgyzstan360 adventure starts here";
      const body = operator ? operatorText : frenchCustomer ? [
        "Merci pour votre demande. Nous vous contacterons bientôt pour préparer votre voyage.",
        trip.start_date ? "Dates du voyage — " + dates : trip.preferred_period || (trip.flexible_dates ? "Dates flexibles" : ""),
        trip.adults === null ? "" : "Nombre de voyageurs — " + trip.adults,
        "Votre demande est enregistrée. Vous n’avez pas besoin de la renvoyer.",
        "Kyrgyzstan360",
      ].filter(Boolean).join("\n\n") : [
        "Your Kyrgyzstan360 adventure starts here", "",
        "We've received your travel request. Our team will review your preferences and contact you shortly to start building your personalized Central Asia itinerary.", "",
        dates !== "Not specified" ? "Dates: " + dates : null,
        travelers !== "Not specified" ? "Travelers: " + travelers : null, "",
        "You don't need to submit another request — your request is already in our system.", "",
        "Kyrgyzstan360", "Adventure starts where the road ends.",
      ].join("\n");
      const html = operator
        ? emailShell("New Travel Request", `<p style="margin:0 0 20px">A new website request is ready for review.</p><table style="width:100%;border-collapse:collapse;font-size:14px">${[
          ["Request", trip.reference_number], ["Name", trip.customer_name], ["Email", trip.customer_email],
          ["Phone / WhatsApp", text(details.phone)], ["Countries", formatCountries(trip.countries ?? [])], ["Dates", dates],
          ["Travelers", travelers], ["Budget", budget], ["Interests", interests || "—"],
        ].map(([label, value]) => `<tr><td style="padding:9px 0;border-bottom:1px solid #eee;color:#64748b;width:38%">${escapeHtml(label)}</td><td style="padding:9px 0;border-bottom:1px solid #eee">${escapeHtml(value)}</td></tr>`).join("")}</table><h2 style="font-size:16px;margin:24px 0 8px">Special requests</h2><p style="white-space:pre-wrap;margin:0 0 26px">${escapeHtml(details.preferences)}</p><a href="${escapeHtml(card)}" style="display:inline-block;background:#d97706;color:#fff;text-decoration:none;padding:12px 18px;border-radius:8px;font-weight:700">Open in CRM</a>`)
        : frenchCustomer ? emailShell(title, body.split("\n\n").map(line => "<p>" + escapeHtml(line) + "</p>").join(""))
        : emailShell("Your Kyrgyzstan360 adventure starts here", `<p style="font-size:16px;line-height:1.6;margin-top:0">Thanks, ${escapeHtml(trip.customer_name)}. We&rsquo;ve received your request and will get back to you by email.</p><p style="margin:28px 0 0"><strong>Kyrgyzstan360</strong><br><span style="color:#64748b">Adventure starts where the road ends.</span></p>`);
      const telegramToken = telegram ? required(process.env.TELEGRAM_BOT_TOKEN?.trim()) : null;
      if (telegram && shouldVerifyPreviewTelegramIdentity()) {
        errorCode = await verifyPreviewTelegramIdentity(telegramToken!);
      }
      if (!errorCode) {
        const url = telegram
          ? "https://api.telegram.org/bot" + telegramToken + "/sendMessage"
          : "https://api.resend.com/emails";
        const response = await fetch(url, {
          method: "POST", signal: AbortSignal.timeout(10000),
          headers: telegram ? { "Content-Type": "application/json" } : {
            "Content-Type": "application/json", Authorization: "Bearer " + required(process.env.RESEND_API_KEY),
            "Idempotency-Key": "trip-notification/" + job.id,
          },
          body: JSON.stringify(telegram ? {
            chat_id: required(process.env.TELEGRAM_CHAT_ID?.trim()), text: `Заявка ${trip.reference_number}\n${webReference ? webReference + "\n" : ""}${card}`, link_preview_options: { is_disabled: true },
          } : {
            from: required(process.env.RESEND_FROM_EMAIL),
            to: [operator ? required(process.env.TRIP_REQUEST_OPERATOR_EMAIL) : trip.customer_email],
            ...(webMail ?? { subject: title, text: body, html }),
          }),
        });
        if (!response.ok) {
          errorCode = "provider_http_" + response.status;
        } else {
          const result = await response.json();
          if (telegram && (!result.ok || !Number.isInteger(result.result?.message_id))) errorCode = "provider_rejected";
          else if (!telegram && (typeof result.id !== "string" || !/^[a-f0-9-]{36}$/i.test(result.id))) errorCode = "provider_rejected";
          else providerId = String(telegram ? result.result.message_id : result.id);
        }
      }
    } catch {
      errorCode = "delivery_unavailable";
    }
    const state = errorCode ? (job.attempts >= 5 ? "failed" : "pending") : "sent";
    const { error } = await db.from("notification_jobs").update({
      state, error_code: errorCode, provider_id: providerId,
      available_at: new Date(Date.now() + 300_000 * 2 ** (job.attempts - 1)).toISOString(),
    }).eq("id", job.id).eq("state", "sending").eq("attempts", job.attempts);
    if (error) storageFailed = true;
    if (!error && !errorCode && job.kind === "telegram") console.info("K360 Telegram accepted", requestNumber);
    if (!error && !errorCode && job.kind === "operator_email") console.info("K360 operator email accepted", requestNumber);
    if (error || errorCode) console.error("Trip notification status", requestNumber, job.kind, error ? "storage_error" : errorCode);
  }));
  if (storageFailed) throw new Error("Failed to persist notification result");
  return jobs.length;
}
