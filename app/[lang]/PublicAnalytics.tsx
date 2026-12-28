"use client";

import { useEffect } from "react";
import {leaveMap} from "./map/measurement";
import { Analytics } from "@vercel/analytics/next";
import { usePathname, useSearchParams } from "next/navigation";
import { syncPublicAnalytics, trackPublicLink, trackPublicEvent } from "./analytics";
import { cookieConsentEvent, cookieConsentKey } from "./browser-preferences";

export default function PublicAnalytics() {
  const pathname = usePathname();
  const search = useSearchParams();
  useEffect(() => { leaveMap(); syncPublicAnalytics(); }, [pathname, search]);
  useEffect(() => {
    const lang=pathname.split("/")[1];
    const benefits=document.querySelector(".ky-page #premium h2");
    if(!benefits||!(lang==="en"||lang==="ru"||lang==="it"||lang==="fr")||!window.IntersectionObserver)return;
    let visible=false,sent=false;
    function report(){
      if(!sent&&visible&&!document.hidden&&navigator.onLine)sent=trackPublicEvent("map_benefits_view",lang as "en"|"ru"|"it"|"fr");
    }
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;report()});
    observer.observe(benefits);
    document.addEventListener("visibilitychange",report);
    window.addEventListener(cookieConsentEvent,report);
    return ()=>{observer.disconnect();document.removeEventListener("visibilitychange",report);window.removeEventListener(cookieConsentEvent,report)};
  },[pathname]);
  useEffect(() => {
    function onConsent() { syncPublicAnalytics(); }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === cookieConsentKey) onConsent();
    }
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element) || event.button !== 0) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("hreflang") || anchor.hasAttribute("download")) return;
      trackPublicLink(anchor.href, anchor.hasAttribute("data-build-adventure"), anchor.dataset.contactPlacement);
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
