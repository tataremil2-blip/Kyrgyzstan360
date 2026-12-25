"use client";

import { useEffect } from "react";
import {leaveMap} from "./map/measurement";
import { Analytics } from "@vercel/analytics/next";
import { usePathname, useSearchParams } from "next/navigation";
import { syncPublicAnalytics, trackPublicLink } from "./analytics";
import { cookieConsentEvent, cookieConsentKey } from "./browser-preferences";

export default function PublicAnalytics() {
  const pathname = usePathname();
  const search = useSearchParams();
  useEffect(() => { leaveMap(); syncPublicAnalytics(); }, [pathname, search]);
  useEffect(() => {
    function onConsent() { syncPublicAnalytics(); }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === cookieConsentKey) onConsent();
    }
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("hreflang") || anchor.hasAttribute("download")) return;
      trackPublicLink(anchor.href, anchor.hasAttribute("data-build-adventure"));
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
  return /^\/(?:en|fr|it|ru)\/(?:r|shared-trip|map)\/?$/.test(pathname) ? null : <Analytics />;
}
