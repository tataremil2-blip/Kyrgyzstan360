import type { MetadataRoute } from "next";
import { siteOrigin } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview") return { rules: { userAgent: "*", disallow: "/" } };
  const disallow = ["/admin", "/account", "/api", "/en/admin", "/ru/admin", "/en/account", "/ru/account"];
  return { rules: { userAgent: "*", allow: "/", disallow }, sitemap: siteOrigin + "/sitemap.xml" };
}
