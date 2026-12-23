import { NextResponse, type NextRequest } from "next/server";
import { isLocale } from "./lib/i18n";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const withoutLocale = path.replace(/^\/(en|ru|it|fr)(?=\/|$)/, "");
  if ((path === "/api/map-roads" || path === "/api/shared-overview") && request.method === "POST" && !request.headers.has("next-action")) {
    return NextResponse.next();
  }
  if(path==="/api/map-premium" && request.method==="POST" && !request.headers.has("next-action")) return NextResponse.next();
  if (path === "/api/map-interest" && request.method === "POST" && !request.headers.has("next-action") &&
      process.env.VERCEL === "1" && (process.env.VERCEL_ENV === "preview" ||
        (process.env.VERCEL_ENV === "production" && request.nextUrl.origin === "https://www.kyrgyzstan360.com"))) return NextResponse.next();
  // These handlers independently
  // check the production origin, signed-in user and action-specific permissions.
  if ((path === "/api/travel" || path === "/api/trip-rates" || path === "/api/contact-preference") &&
      request.method === "POST" && !request.headers.has("next-action")) {
    return NextResponse.next();
  }
  // Staff pages and mutations independently verify active membership.
  if (path === "/admin" || path.startsWith("/admin/")) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  }
  if (path === "/api/internal/trip-request-notifications" && request.method === "GET") return NextResponse.next();
  if (path === "/api/internal/guide-mail" && request.method === "GET") return NextResponse.next();
  if (path === "/api/internal/map-reminders" && request.method === "GET") return NextResponse.next();
  if (path === "/api/internal/contact-maintenance" && ["GET","POST"].includes(request.method) && !request.headers.has("next-action")) return NextResponse.next();
  if (path === "/api/internal/map-contact" && request.method === "POST" && !request.headers.has("next-action")) return NextResponse.next();
  if (path === "/api/guide" && ["GET","POST"].includes(request.method)) return NextResponse.next();
  if (request.method === "POST" && ["/api/freedompay/checkout","/api/freedompay/result"].includes(path)) return NextResponse.next();
  if (request.method === "GET" && path === "/api/freedompay/download") return NextResponse.next();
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
