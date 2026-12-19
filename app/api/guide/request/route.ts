import { createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import { isIP } from "node:net";
import { join } from "node:path";
import { checkRateLimit } from "@vercel/firewall";
import type { Locale } from "@/lib/i18n";
import { validEmail } from "@/lib/email-leads/validation";
import { guideOrigin, guideSender, miniGuideMode } from "@/lib/email-leads/mini-guide-config";
import { miniGuideRoutes } from "@/lib/email-leads/mini-guide-routes";
import { database } from "@/lib/travel-requests/database";

export const runtime = "nodejs";
export const maxDuration = 35;

const uuid = /^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
function fail(code = "unavailable", status = 503) {
  return Response.json({ code }, { status, headers: { ...headers, ...(status === 429 ? { "Retry-After": "600" } : {}) } });
}

async function pdf(locale: Locale) {
  const filename = locale === "ru" ? "Kyrgyzstan360-Mini-Guide-RU.pdf" : "Kyrgyzstan360-Mini-Guide-EN.pdf";
  const bytes = await readFile(join(process.cwd(), "lib/email-leads", filename));
  return { filename, bytes };
}

// The free PDF is also available when delivery is paused. Never accept a file path.
export async function GET(request: Request) {
  const lang = new URL(request.url).searchParams.get("lang");
  if (lang !== "ru" && lang !== "en") return fail("invalid", 400);
  try {
    const { filename, bytes } = await pdf(lang);
    return new Response(new Uint8Array(bytes), {
      headers: { ...headers, "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="' + filename + '"' },
    });
  } catch { return fail(); }
}

async function readInput(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(4096);
  const timer = setTimeout(() => void reader.cancel().catch(() => {}), 4000);
  try {
    let count = 0;
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      if (count + part.value.length > buffer.length) return null;
      buffer.set(part.value, count);
      count += part.value.length;
    }
    const data: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(buffer.subarray(0, count)));
    return data && typeof data === "object" && !Array.isArray(data) ? data as Record<string, unknown> : null;
  } catch { return null; }
  finally { clearTimeout(timer); void reader.cancel().catch(() => {}); }
}

async function offerTicket(email: string, lang: Locale) {
  try {
    const { data, error } = await database().rpc("request_mini_guide_offers", { addr: email, lang });
    if (error || !uuid.test(data?.stop_key) || !(data.confirmation === null || uuid.test(data.confirmation))) return null;
    return data as { confirmation: string | null; stop_key: string };
  } catch {
    // A mailing-list outage should not block the PDF.
    return null;
  }
}

function message(locale: Locale, ticket: Awaited<ReturnType<typeof offerTicket>>) {
  const ru = locale === "ru";
  const text = [
    ru ? "В приложенном PDF вы найдёте восьмидневный маршрут Эмиля с картой и ночёвками. В конце — отдельный план на два дня в Бишкеке и Ала-Арче. Сохраните мини-гид на телефоне." :
      "The attached PDF includes Emil’s eight-day route with a map and overnight stops, plus two days in Bishkek and Ala-Archa. Save the mini-guide on your phone before your trip.",
    (ru ? "Карта маршрута на 8 дней" : "Eight-day route map") + " — " + guideOrigin + "/" + locale + "/map?tour=highland-loop",
    (ru ? "Программа тура" : "Tour itinerary") + " — " + guideOrigin + "/" + locale + "/tours/highland-loop",
    ru ? "Ещё два маршрута" : "Two more routes",
    ...miniGuideRoutes(locale).map(({ name, stops, note, path }, index) =>
      [(index + 1) + ". " + name, stops, note, guideOrigin + path].join("\n")),
  ];
  const subject = ru ? "Ваш мини-гид и два маршрута по Кыргызстану" : "Your Kyrgyzstan mini-guide and two routes";
  if (!ticket) return { subject, text: text.join("\n\n") };

  const manage = guideOrigin + "/api/guide?lang=" + locale;
  if (ticket.confirmation) {
    text.push(ru
      ? "Хотите получать спецпредложения Kyrgyzstan360? Подтвердите подписку в течение 48 часов. Если вы её не запрашивали, просто пропустите этот шаг."
      : "Would you like special offers from Kyrgyzstan360? Confirm within 48 hours. If you didn’t request a subscription, skip this step.",
      manage + "&offer=" + ticket.confirmation);
  }
  const stop = manage + "&leave=" + ticket.stop_key;
  text.push((ru ? "Отказаться от спецпредложений" : "Unsubscribe from special offers") + " — " + stop);
  return { subject, text: text.join("\n\n"),
    headers: { "List-Unsubscribe": "<" + stop + ">", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } };
}

export async function POST(request: Request) {
  if (miniGuideMode() !== "live") return fail();
  try {
    const origin = new URL(request.url);
    if (origin.origin !== guideOrigin || request.headers.get("origin") !== guideOrigin) return fail("invalid", 403);
    if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return fail("invalid", 415);
    const input = await readInput(request);
    if (!input || (input.locale !== "ru" && input.locale !== "en") ||
        (input.marketing !== undefined && typeof input.marketing !== "boolean")) return fail("invalid", 400);
    const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
    if (!validEmail(email)) return fail("email", 400);
    if (typeof input.token !== "string" || !input.token || input.token.length > 2048) return fail("challenge", 400);
    const ip = request.headers.get("x-vercel-forwarded-for")?.trim();
    if (!ip || !isIP(ip)) return fail();
    const digest = (value: string) => createHmac("sha256", process.env.TRIP_REQUEST_RATE_LIMIT_SECRET!).update(value).digest("hex");
    const rateHeaders = new Headers({ host: origin.host, "x-real-ip": ip, "x-forwarded-for": ip });
    const limits = await Promise.all(["ip:" + ip, "email:" + email].map(value =>
      checkRateLimit("k360-email-leads", { headers: rateHeaders, rateLimitKey: digest("mini-guide:" + value), timeout: 2500 })));
    if (limits.some(limit => limit.rateLimited || limit.error === "blocked")) return fail("rate", 429);
    if (limits.some(limit => limit.error)) return fail();

    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(6000),
      body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: input.token, remoteip: ip }),
    });
    if (!verification.ok) return fail();
    const challenge = await verification.json();
    if (challenge.success !== true || challenge.hostname !== origin.hostname || challenge.action !== "mini_guide") return fail("challenge", 400);

    const { filename, bytes } = await pdf(input.locale);
    const ticket = input.marketing === true ? await offerTicket(email, input.locale) : null;
    const mail = message(input.locale, ticket);
    const key = digest(JSON.stringify([email, mail, Math.floor(Date.now() / 600000)]));
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(9000),
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.RESEND_API_KEY, "Idempotency-Key": "mini-guide/" + key },
      body: JSON.stringify({ from: guideSender, to: [email], ...mail, attachments: [{ filename, content: bytes.toString("base64") }] }),
    });
    if (!response.ok || !uuid.test((await response.json())?.id)) return fail();
    return Response.json({ sent: true, offers: !!ticket }, { status: 201, headers });
  } catch { return fail(); }
}
