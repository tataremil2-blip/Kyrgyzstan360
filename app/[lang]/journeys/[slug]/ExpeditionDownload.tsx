"use client";

import {useEffect, useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {Expedition, ExpeditionNote} from "@/lib/travel/expedition-materials";

type Access = {
  tier: "loading" | "error" | "guest" | "member" | "demo" | "guide";
  notes: ExpeditionNote[];
};
const pending: Access = {tier: "loading", notes: []};

function request(lang: Locale, journey: Expedition, action: "expedition" | "expedition-pdf", signal?: AbortSignal) {
  return fetch("/api/travel-preview", {
    method: "POST", credentials: "same-origin", cache: "no-store", redirect: "error",
    headers: {"Content-Type": "application/json"}, body: JSON.stringify({action, lang, journey}), signal,
  });
}

// The itinerary stays static. Fetch private notes only from the authenticated endpoint.
export function useExpeditionAccess(lang: Locale, enabled: boolean, journey: Expedition) {
  const [materials, setMaterials] = useState<Access>(pending);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let controller: AbortController | undefined;
    let expiry: number | undefined;
    function clear() {
      window.clearTimeout(expiry);
      controller?.abort();
      setMaterials(pending);
    }
    async function refresh() {
      clear();
      if (document.hidden) return;
      controller = new AbortController();
      const {signal} = controller;
      try {
        const response = await request(lang, journey, "expedition", signal);
        if (!response.ok) throw Error();
        const {tier, notes, validForMs} = await response.json();
        if (!["guest", "member", "demo", "guide"].includes(tier) || !Array.isArray(notes)) throw Error();
        if (signal.aborted) return;
        if (tier !== "guest") {
          if (!Number.isSafeInteger(validForMs) || validForMs <= 0) throw Error();
          expiry = window.setTimeout(refresh, Math.min(validForMs, 2147483000));
        }
        setMaterials({tier, notes: tier === "guest" ? [] : notes});
      } catch {
        if (!signal.aborted) setMaterials({tier: "error", notes: []});
      }
    }
    // Another tab may log out, change accounts or complete the purchase.
    function restore(event: PageTransitionEvent) {
      if (event.persisted) void refresh();
    }
    void refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pagehide", clear);
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearTimeout(expiry);
      controller?.abort();
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pagehide", clear);
      window.removeEventListener("pageshow", restore);
    };
  }, [lang, enabled, journey, revision]);
  return {...materials, journey, recheck: () => setRevision(n => n + 1)};
}

export function ExpeditionDownload({lang, access, openDay}: {
  lang: Locale; access: ReturnType<typeof useExpeditionAccess>; openDay: (day: number) => void;
}) {
  const ru = lang === "ru";
  const t = (russian: string, english: string) => ru ? russian : english;
  const {tier, recheck, notes, journey} = access;
  const kg = journey === "12-days-kyrgyzstan";
  const days = [...new Set(notes.filter(n => n.kind === "spot" || n.kind === "tip").map(n => n.day))];
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const account = "/" + lang + "/my-travel?next=" + (kg ? "kg12" : "expedition") + "%3D";
  async function download() {
    setBusy(true);
    setMessage("");
    try {
      const res = await request(lang, journey, "expedition-pdf");
      if (res.status === 401 || (res.ok && res.headers.get("X-Expedition-Tier") !== tier)) {
        recheck();
        setMessage(t("Доступ изменился. Проверьте вход и повторите скачивание.", "Access changed. Check your sign-in and try again."));
        return;
      }
      if (!res.ok || res.headers.get("Content-Type") !== "application/pdf") throw Error();
      const file = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "Kyrgyzstan360-" + (kg ? "Kyrgyzstan-12-" : "Central-Asia-25-") + lang + ".pdf";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      setMessage(t("Скачивание началось. PDF можно открыть без интернета.", "Download started. You can read the PDF offline."));
    } catch {
      setMessage(t("Не удалось скачать PDF. Попробуйте ещё раз.", "Couldn’t download the PDF. Please try again."));
    } finally {
      setBusy(false);
    }
  }
  return <div id="expedition-download" className="exp-download">
    <div>
      <h3>{tier === "guide"
        ? t("Маршрут с рекомендациями", "Itinerary with travel tips")
        : t("Возьмите маршрут с собой", "Take the itinerary with you")}</h3>
      {kg ? <p>{days.length > 0
        ? t("В каждом дне есть совет Эмиля. Скачайте PDF со схемой пути, ночёвками и ссылками на места в Google Картах.",
          "Each day includes a tip from Emil. The PDF has a route map, overnight stops and links to places on Google Maps.")
        : t("Войдите по почте, чтобы увидеть советы Эмиля и бесплатно скачать маршрут на 12 дней с ночёвками и ссылками на Google Карты.",
          "Sign in by email for Emil’s tips and a free 12-day itinerary with overnight stops and Google Maps links.")}</p>
      : days.length > 0 ? <>
        <p>{t("Откройте день, чтобы увидеть секретные места и советы Эмиля по границам. Все заметки есть и в PDF.",
          "Choose a day for Emil’s hidden spots and border tips. The PDF includes all your notes.")}</p>
        <div className="exp-shortcuts">{days.map(day =>
          <button type="button" key={day} onClick={() => openDay(day)}>{t("День ", "Day ")}{day}</button>
        )}</div>
      </> : <p>{t(
        "Войдите по почте, чтобы открыть секретные места Эмиля, советы по границам и скачать бесплатный маршрут на 25 дней.",
        "Sign in by email to see Emil’s hidden spots and border tips and download the free 25-day itinerary."
      )}</p>}
      {(tier === "guest" || tier === "member") && <p>
        <a href={account + "guide"}>{t("С гайдбуком", "With the guidebook")}</a>
        {kg ? t(" откроются рекомендации по гостевым домам и юрточным лагерям.", " you also get guesthouse and yurt camp recommendations.")
          : t(" вы получите больше идей для остановок и памятки по документам.", " you also get more stops and guidance on travel documents.")}</p>}
      {message && <p role="status">{message}</p>}
    </div>
    {tier === "loading" ? <span role="status">{t("Проверяем доступ…", "Checking access…")}</span>
      : tier === "error" ? <button type="button" className="exp-save" onClick={recheck}>{t("Повторить проверку", "Retry access check")}</button>
      : tier === "guest" ? <a className="exp-save" href={account + "pdf"}>{t("Войти и скачать PDF", "Sign in to download PDF")}</a>
      : <button type="button" className="exp-save" disabled={busy} onClick={download}>
        {busy ? t("Готовим PDF…", "Preparing PDF…") : t("Скачать маршрут · PDF", "Download itinerary · PDF")}
      </button>}
  </div>;
}

export function DayNotes({lang, notes}: {lang: Locale; notes: ExpeditionNote[]}) {
  const ru = lang === "ru";
  const labels = ru
    ? {spot: "Секретное место Эмиля", tip: "Совет Эмиля", border: "Границы и пропуска", place: "По пути"}
    : {spot: "Emil’s hidden spot", tip: "Emil’s tip", border: "Borders & permits", place: "Along the way"};
  return notes.map(({kind, title, text, url, coords, mapUrl, links}) => <aside key={kind + title} className={"exp-insight exp-" + kind}>
    <header>
      <span>{kind === "place" && links ? (ru ? "Где остановиться" : "Where to stay") : labels[kind]}</span>
      {url && <a href={url} target="_blank" rel="noopener noreferrer">
        {kind === "spot" ? (ru ? "О месте" : "Listing") : (ru ? "Источник" : "Source")} ↗
      </a>}
    </header>
    <h5>{title}</h5>
    <p>{text}</p>
    {links && <div className="exp-place-links">
      {links.map(link => <a href={link.url} target="_blank" rel="noopener noreferrer" key={link.url}>
        {link.title} <span aria-hidden="true">↗</span>
      </a>)}
    </div>}
    {coords && mapUrl && <div className="exp-coords">
      <span>{coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}</span>
      <a href={mapUrl} target="_blank" rel="noopener noreferrer">
        {ru ? "Точка Эмиля в Google Картах" : "Emil’s pin on Google Maps"} ↗
      </a>
    </div>}
  </aside>);
}
