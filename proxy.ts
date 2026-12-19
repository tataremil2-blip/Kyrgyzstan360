import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "./lib/i18n";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const withoutLocale = path.replace(/^\/(en|ru)(?=\/|$)/, "");
  // The individual page and its JSON endpoint also check the private account
  // session. Do not reopen the CRM, legacy login or any Server Actions.
  if (process.env.VERCEL_ENV === "preview" && process.env.K360_TRIP_ADMIN_ID &&
      !request.headers.has("next-action") &&
      ((path === "/admin/trip-rates" && ["GET", "HEAD"].includes(request.method)) ||
       (path === "/api/trip-rates" && request.method === "POST"))) {
    const res = NextResponse.next();
    res.headers.set("Cache-Control", "private, no-store");
    return res;
  }
  if(/^\/api\/freedompay\/(init|receipt|result)$/.test(path) && request.method==="POST" &&
     process.env.VERCEL_ENV==="preview" && process.env.FREEDOM_TEST_ENABLED==="1" &&
     !request.headers.has("next-action")) return NextResponse.next();
  if(path==="/api/travel-preview" && request.method==="POST" && !request.headers.has("next-action") && (process.env.VERCEL_ENV==="preview" || (!process.env.VERCEL && !process.env.VERCEL_ENV && process.env.K360_LOCAL_DEMO==="1"))) return NextResponse.next();
  // Email-first release: prevent legacy API calls AND Next Server Action POST forwarding.
  if ((path === "/api/guide" || path === "/api/guide/request") &&
      ["GET", "POST"].includes(request.method) && !request.headers.has("next-action")) return NextResponse.next();
  if (path === "/api/email-leads" || path === "/api/route-pdf") return NextResponse.next();
  if (withoutLocale === "/api" || withoutLocale.startsWith("/api/") ||
      /^\/(admin(?:-v2)?|account)(?:\/|$)/.test(withoutLocale)) {
    return new NextResponse("Not available in this release", { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  if (!["GET", "HEAD"].includes(request.method)) return new NextResponse(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  if (path.includes(".") || path.startsWith("/_next/")) return NextResponse.next();
  const first = path.split("/")[1];
  if (isLocale(first)) return NextResponse.next();
  if (/^[a-z]{2}(?:-[A-Za-z]{2})?$/.test(first)) return NextResponse.next();
  const url = request.nextUrl.clone();
  const saved = request.cookies.get("k360-language")?.value;
  const locale = path === "/" && saved && isLocale(saved) ? saved : "en";
  url.pathname = `/${locale}${path === "/" ? "" : path}`;
  const response = NextResponse.redirect(url, path === "/" ? 307 : 308);
  if (path === "/") response.headers.set("Cache-Control", "private, no-store");
  return response;
}
export const config = {
  matcher: ["/((?!_next(?:/|$)).*)", { source: "/:path*", has: [{ type: "header", key: "next-action" }] }],
};
