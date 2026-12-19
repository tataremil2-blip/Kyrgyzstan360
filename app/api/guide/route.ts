import { guideOrigin, offerStorageEnabled } from "@/lib/email-leads/mini-guide-config";
import { database } from "@/lib/travel-requests/database";

// GET is read-only because email security scanners often prefetch both URLs.
async function action(request: Request, submit: boolean) {
  const url = new URL(request.url);
  const ru = url.searchParams.get("lang") === "ru";
  const lang = ru ? "ru" : "en";
  const stop = url.searchParams.has("leave");
  const ticket = url.searchParams.get(stop ? "leave" : "offer");
  const label = stop ? (ru ? "Отписаться" : "Unsubscribe") : (ru ? "Подтвердить подписку" : "Confirm subscription");

  function view(title: string, status = 200, button = false) {
    const action = button ? '<form method="post"><button>' + label + '</button></form>' :
      '<a href="/' + lang + '">' + (ru ? "На главную" : "Back to Kyrgyzstan360") + '</a>';
    return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Kyrgyzstan360</title><style>body{background:#fafbf8;color:#193832;font:16px/1.5 system-ui;padding:6vw}
      main{max-width:510px;margin:8vh auto;background:#e5eee9;padding:clamp(20px,5vw,42px);border-radius:20px}
      button{background:#14594e;color:white;padding:14px 20px;border:0;border-radius:14px;font:inherit;cursor:pointer}
      a{color:inherit}h1{font-size:26px;line-height:1.25}</style>
      <main><b>KYRGYZSTAN360</b><h1>${title}</h1>${action}</main></html>`, {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow",
        "Referrer-Policy": "origin",
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
      },
    });
  }

  const invalid = () => view(ru ? "Ссылка недействительна, уже использована или устарела." :
    "This link is invalid, already used or expired.", 400);
  if (!offerStorageEnabled() || url.origin !== guideOrigin || !ticket ||
      !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket)) return invalid();
  if (!submit) {
    return view(stop
      ? (ru ? "Отказаться от спецпредложений Kyrgyzstan360?" : "Stop special offers from Kyrgyzstan360?")
      : (ru ? "Получать спецпредложения Kyrgyzstan360 по почте?" : "Get Kyrgyzstan360 special offers by email?"), 200, true);
  }
  // Mail providers may submit a one-click unsubscribe without an Origin header.
  if (!stop && request.headers.get("origin") !== guideOrigin) return invalid();
  try {
    const { data, error } = await database().rpc("mini_guide_offer_action", { ticket, stop_mail: stop });
    if (error) throw new Error();
    if (data !== true) return invalid();
    return view(stop
      ? (ru ? "Вы отписались от спецпредложений." : "You’ve unsubscribed from special offers.")
      : (ru ? "Подписка на спецпредложения подтверждена." : "Your subscription to special offers is confirmed."));
  } catch {
    return view(ru ? "Попробуйте ещё раз чуть позже." : "Please try again shortly.", 503, true);
  }
}

export function GET(request: Request) { return action(request, false); }
export function POST(request: Request) { return action(request, true); }
