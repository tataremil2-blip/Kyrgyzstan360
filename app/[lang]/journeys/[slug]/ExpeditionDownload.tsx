"use client";

import {useEffect, useState} from "react";
import type {Locale} from "@/lib/i18n";
import type {ExpeditionNote} from "@/lib/travel/expedition-materials";

type Access = {
  tier: "loading" | "error" | "guest" | "member" | "demo" | "guide";
  notes: ExpeditionNote[];
};
const pending: Access = {tier: "loading", notes: []};

function request(lang: Locale, action: "expedition" | "expedition-pdf", signal?: AbortSignal) {
  return fetch("/api/travel-preview", {
    method: "POST", credentials: "same-origin", cache: "no-store", redirect: "error",
    headers: {"Content-Type": "application/json"}, body: JSON.stringify({action, lang}), signal,
  });
}

// The itinerary stays static. Fetch private notes only from the authenticated endpoint.
export function useExpeditionAccess(lang: Locale, enabled: boolean) {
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
        const response = await request(lang, "expedition", signal);
        if (!response.ok) throw Error();
        const {tier, notes, validForMs} = await response.json();
        if (!["guest", "member", "demo", "guide"].includes(tier) || !Array.isArray(notes)) throw Error();
        if (signal.aborted) return;
        if (tier === "guide") {
          if (!Number.isSafeInteger(validForMs) || validForMs <= 0) throw Error();
          expiry = window.setTimeout(refresh, Math.min(validForMs, 2147483000));
        }
        setMaterials({tier, notes: tier === "guide" ? notes : []});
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
  }, [lang, enabled, revision]);
  return {...materials, recheck: () => setRevision(n => n + 1)};
}

export function ExpeditionDownload({lang, access}: {lang: Locale; access: ReturnType<typeof useExpeditionAccess>}) {
  const ru = lang === "ru";
  const t = (russian: string, english: string) => ru ? russian : english;
  const {tier, recheck} = access;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const account = "/" + lang + "/my-travel?next=expedition%3D";
  async function download() {
    setBusy(true);
    setMessage("");
    try {
      const res = await request(lang, "expedition-pdf");
      if (res.status === 401 || (res.ok && res.headers.get("X-Expedition-Tier") !== tier)) {
        recheck();
        setMessage(t("Доступ изменился. Проверьте вход и повторите скачивание.", "Access changed. Check your sign-in and try again."));
        return;
      }
      if (!res.ok || res.headers.get("Content-Type") !== "application/pdf") throw Error();
      const file = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "Kyrgyzstan360-Central-Asia-25-" + lang + ".pdf";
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
      {tier === "guide" ? <p>{t(
        "Откройте нужный день, чтобы посмотреть места по пути и советы по границам. Всё это есть и в PDF.",
        "Open a day to see places to stop and border tips. Your PDF includes these notes too."
      )}</p> : tier === "demo" ? <p>{t(
        "В демоверсии можно скачать программу на 25 дней с картой и ночёвками. Дополнительные заметки доступны на тестовом аккаунте гайдбука.",
        "The demo includes the 25-day PDF with a map and overnight stays. Extra notes are available to the designated guidebook tester."
      )}</p> : <p>{t("Бесплатный PDF на 25 дней со схемой маршрута и ночёвками. ", "Get the free 25-day PDF with a route overview and overnight stays. ")}
        <a href={account + "guide"}>{t("С гайдбуком", "With the guidebook")}</a>
        {t(" добавятся интересные места и советы по прохождению границ.", " you also get places to visit and border crossing tips.")}</p>}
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
  return notes.map(({kind, title, text, url}) => <aside key={kind + title} className={"exp-insight exp-" + kind}>
    <header>
      <span>{kind === "border" ? (ru ? "Границы и пропуска" : "Borders & permits") : (ru ? "По пути" : "Along the way")}</span>
      {url && <a href={url} target="_blank" rel="noopener noreferrer">{ru ? "Источник" : "Source"} ↗</a>}
    </header>
    <h5>{title}</h5>
    <p>{text}</p>
  </aside>);
}
