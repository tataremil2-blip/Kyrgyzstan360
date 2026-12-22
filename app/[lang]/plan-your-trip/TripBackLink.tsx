"use client";

import type { Locale } from "@/lib/i18n";

export default function TripBackLink({ locale }: { locale: Locale }) {
  return <a className="trip-request-back" href={`/${locale}`} onClick={(event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
    // The Navigation API only exposes same-origin entries, including client-side transitions.
    const navigation = (window as Window & { navigation?: { canGoBack: boolean } }).navigation;
    const fromSite = window.history.length > 1 && document.referrer.startsWith(window.location.origin + "/");
    if (navigation?.canGoBack ?? fromSite) {
      event.preventDefault();
      window.history.back();
    }
  }}>
    <span aria-hidden="true">←</span> {locale === "fr" ? "Retour" : locale === "it" ? "Indietro" : locale === "ru" ? "Назад" : "Back"}
  </a>;
}
