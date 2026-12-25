import { type NextRequest, NextResponse } from "next/server";
import { accountsEnabled, previewChallenge, trustedOrigin } from "@/lib/travel/production";
import { canExplore } from "@/lib/travel/access.mjs";
import { sessionName, lifetime, identify, logout, confirmLink, openInvitation, requestLink, cancelReminder, Reject, limit } from "@/lib/travel/cloud";
import { contactAttribution, contactsEnabled, type ContactEvent } from "@/lib/contacts/registry";
import { deferContact } from "@/lib/travel/contact-outbox";
import { stopLimit } from "@/lib/travel/map-intent";
import { travelRoads } from "@/lib/travel/roads";
import itineraries from "@/lib/travel/emil.json";
import { renderTrip, resolveTrip } from "@/lib/trip-pdf/render";
import { budgetAction, pdfEstimate } from "@/lib/trip-budget/service";

export const runtime = "nodejs";
export const maxDuration = 60;
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const deny = (status: number) => new Response(null, { status, headers });
const json = (value: unknown) => NextResponse.json(value, { headers });
const cookie = { httpOnly: true, secure: true, path: "/", sameSite: "lax" as const };

async function verifyLogin(token: unknown, hostname: string, ip: string) {
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const secret = previewChallenge() ? "1x0000000000000000000000000000000AA" : process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !ip) throw new Reject(503);
  const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST", body: new URLSearchParams({secret, response: token, remoteip: ip}),
    signal: AbortSignal.timeout(8000), cache: "no-store"
  });
  if (!check.ok) throw new Reject(503);
  const result = await check.json();
  // Cloudflare test widgets report example.com and omit action. Only
  // allowlisted preview mailboxes can use that challenge in requestLink.
  if (previewChallenge()) return result.success === true && result.hostname === "example.com" && !result.action;
  return result.success === true && result.action === "travel_login" && result.hostname === hostname;
}

export async function POST(req: NextRequest) {
  const {origin, hostname} = req.nextUrl;
  if (!accountsEnabled() || !trustedOrigin(origin)) return deny(404);
  if (req.headers.get("origin") !== origin || req.headers.has("next-action")) return deny(403);
  const size = Number(req.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size < 1 || size > 16000) return deny(413);
  const type = req.headers.get("content-type")?.split(";")[0];
  if (type !== "application/json" && type !== "application/x-www-form-urlencoded") return deny(415);
  try {
    const body = type === "application/json" ? await req.json().catch(() => null) : Object.fromEntries(await req.formData());
    if (!body || Array.isArray(body) || typeof body.action !== "string") return deny(400);
    const {action, lang} = body;
    const language = lang === "fr" || lang === "ru" || lang === "it" || lang === "en" ? lang : undefined;
    const key = req.cookies.get(sessionName)?.value;
    if (action === "logout") {
      await logout(key);
      const result = NextResponse.redirect(new URL(`/${language ?? "en"}/my-travel`, origin), {status:303, headers});
      result.cookies.set(sessionName, "", {...cookie, maxAge:0});
      return result;
    }
    if (action === "cancel-reminder") {
      const user = await identify(key);
      if (!user || user.uid !== body.owner) return deny(403);
      await cancelReminder(user.uid, user.account.mapAccessUntil);
      return NextResponse.redirect(new URL(`/${language ?? "en"}/my-travel`, origin), {status:303, headers});
    }
    if (type !== "application/json") return deny(415);
    if (action === "request") {
      const ip = req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "";
      if (!language || !await verifyLogin(body.token, hostname, ip)) return deny(400);
      const requested = await requestLink(body.email, ip, origin, language, body.next, body.flow, body.invitation);
      if (requested && contactsEnabled()) {
        const page = typeof body.page === "string" ? body.page : undefined;
        const analytics = body.analytics === true;
        await deferContact({...requested, ...contactAttribution(req, page, analytics ? body.campaign : undefined,
          analytics ? body.referrer : undefined), analytics});
      }
      // Do not distinguish a throttled address from a newly mailed one.
      return json({ok:true});
    }
    if (action === "confirm") {
      let confirmed: ContactEvent | undefined;
      const session = await confirmLink(body.key, body.reminder === true ? language : undefined,
        contactsEnabled() ? event => { confirmed = event; } : undefined);
      if (confirmed) await deferContact({...confirmed, ...contactAttribution(req, typeof body.page==="string"?body.page:undefined), analytics: body.analytics === true});
      const invitation = body.invite ? openInvitation(body.key, body.invite) : undefined;
      // Only the existing verified CRM outcome can produce this one-shot signal.
      const result = json({ok:true, invitation,
        ...(body.analytics===true&&confirmed?.kind==="signup_verified"?{registered:true}:{})});
      result.cookies.set(sessionName, session, {...cookie, maxAge:lifetime});
      return result;
    }
    const user = await identify(key);
    if (!user) return deny(401);
    const {account} = user;
    if (body.owner !== undefined && body.owner !== account.id) return deny(403);
    if (!canExplore(account)) return deny(403);
    // No payment, sharing or storage mutations are accepted by the public planner.
    if (!["session", "roads", "download", "budget"].includes(action)) return deny(400);
    if (action === "roads" || action === "download") {
      if (body.email !== undefined || (body.stops !== undefined &&
          (!Array.isArray(body.stops) || body.stops.length > stopLimit))) return deny(400);
      if (body.budget !== undefined && (action !== "download" || body.owner !== account.id)) return deny(403);
      const guide = itineraries.find(item => item.id === body.guide);
      if (guide && (body.tour !== undefined || body.stops !== undefined)) return deny(400);
      const plan = resolveTrip(guide ? {lang, stops:guide.days.flatMap(day => day.ids).filter((id,i,ids) => id !== ids[i-1])} : body);
      if (!plan) return deny(400);
      if (guide) plan.guide = guide;
      if (action === "download") await limit("pdf:" + account.id, 3600000, 30);
      const segments = await travelRoads(plan.ids);
      if (action === "roads") return json({segments});
      const budget = body.budget === undefined ? undefined : await pdfEstimate(plan.ids,segments,body.budget);
      const file = await renderTrip(plan,segments,origin,budget);
      return new Response(new Uint8Array(file), {headers:{...headers, "Content-Type":"application/pdf",
        "Content-Disposition":'attachment; filename="KyrgyzMap.pdf"'}});
    }
    // Reject in-flight writes from a different browser session after switching accounts.
    if (body.owner !== account.id) return deny(403);
    if (action === "session") return json({ok:true});
    if (action === "budget") return json(await budgetAction(account.id,true,body));
    return deny(400);
  } catch (error) {
    return deny(error instanceof Reject ? error.status : 503);
  }
}
