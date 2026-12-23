"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { usePathname, useSearchParams } from "next/navigation";
import { syncPublicAnalytics, trackPublicEvent } from "./analytics";
import { cookieConsentEvent, cookieConsentKey } from "./browser-preferences";

export default function PublicAnalytics() {
  const pathname = usePathname();
  const search = useSearchParams();
  useEffect(() => { syncPublicAnalytics(); }, [pathname, search]);
  useEffect(() => {
    function onConsent() { syncPublicAnalytics(); }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === cookieConsentKey) onConsent();
    }
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0) return;
      const link=event.target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.protocol!=="https:") return;
      const prefix = window.location.pathname.split("/")[1];
    const lang = prefix === "fr" || prefix === "it" || prefix === "ru" ? prefix : "en";
      if (link.hostname==="map.kyrgyzstan360.com") {
        trackPublicEvent(new URL(link.href).searchParams.get("feature")==="pdf" ? "map_pdf_click" : "map_open",lang);
        return;
      }
      if (link.hostname==="wa.me" || link.hostname==="t.me") {
        trackPublicEvent(link.hostname==="wa.me" ? "whatsapp_click" : "telegram_click",lang);
        return;
      }
      const anchor = event.target.closest<HTMLAnchorElement>("a[href][data-build-adventure]");
      if (!anchor || anchor.hasAttribute("hreflang") || anchor.hasAttribute("download")) return;
      const target = new URL(anchor.href);
      if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return;
      const match = /^\/(en|ru|it|fr)\/plan-your-trip\/?$/.exec(target.pathname);
      if (match) trackPublicEvent("build_your_adventure_click", match[1] === "fr" || match[1] === "it" || match[1] === "ru" ? match[1] : "en");
    }
    window.addEventListener(cookieConsentEvent, onConsent);
    window.addEventListener("storage", onStorage);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(cookieConsentEvent, onConsent);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  // Do not load analytics on invitation URLs, including their query string.
  return /^\/(?:en|fr|it|ru)\/(?:r|shared-trip)\/?$/.test(pathname) ? null : <Analytics />;
}
