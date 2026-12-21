"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { trackPublicEvent } from "./analytics";
import { cookieConsentEvent } from "./browser-preferences";
import { useLocale } from "@/app/LocaleProvider";
import TripRequestForm from "./plan-your-trip/TripRequestForm";
import "./plan-your-trip/trip-request.css";
import "./mini-guide.css";

const seenKey = "kyrgyzstan360-mini-guide-seen-v1";
let seenThisVisit = false;

function alreadySeen() {
  if (seenThisVisit) return true;
  try { return localStorage.getItem(seenKey) === "1"; }
  catch { return false; }
}

function GiftLabel({ ru }: { ru: boolean }) {
  return <span className="mini-label">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M4 11v10h16V11M2 7h20v4H2zM12 7v14M12 7C12 5 10 1 7 2S4 7 8 7h4Zm0 0c0-2 2-6 5-5s3 5-1 5h-4Z"/>
    </svg>
    {ru ? "Подарок от Эмиля" : "A gift from Emil"}
  </span>;
}

export default function MiniGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { locale } = useLocale();
  const page = usePathname();
  const ru = locale === "ru";
  const title = ru ? "Кыргызстан за 2–3 дня" : "Kyrgyzstan in 2–3 days";

  const show = useCallback(() => {
    const box = dialog.current;
    if (!box || box.open) return;
    box.showModal();
    box.scrollTop = 0;
    setOpen(true);
    seenThisVisit = true;
    try { localStorage.setItem(seenKey, "1"); } catch { /* The in-memory flag still works. */ }
    trackPublicEvent("mini_guide_open", locale);
  }, [locale]);

  useEffect(() => {
    // Leave enquiries, deep links and an active interaction undisturbed.
    if (alreadySeen() || page.endsWith("/plan-your-trip")) return;
    let timer: number;
    function schedule() {
      clearTimeout(timer);
      if (document.hidden || alreadySeen()) return;
      timer = window.setTimeout(() => {
        if (alreadySeen() || document.hidden || location.hash ||
            document.querySelector('.cookie-consent, dialog[open], [aria-modal="true"], header [aria-expanded="true"]') ||
            document.activeElement?.matches("input, textarea, select, [contenteditable], :focus-visible")) return;
        show();
      }, 5500);
    }
    schedule();
    window.addEventListener(cookieConsentEvent, schedule);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(cookieConsentEvent, schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [page, show]);

  return <aside className="mini-offer" id="mini-guide">
    <div className="mini-postcard">
      <Image src="/field/canyon-ridge.webp" alt="" fill sizes="(max-width: 680px) 95vw, 260px" />
    </div>
    <div className="mini-summary">
      <GiftLabel ru={ru} />
      <strong>{title}</strong>
      <p>{ru
        ? "За два дня посмотрите Бишкек и Ала-Арчу. На три дня я собрал ещё четыре маршрута — от ночёвки в Чункурчаке до поездки вокруг Иссык-Куля."
        : "Spend two days in Bishkek and Ala-Archa, stay overnight in the mountains or circle Issyk-Kul. Choose from five itineraries with maps and tips on where to sleep."}</p>
    </div>
    <button type="button" className="mini-trigger" aria-haspopup="dialog" onClick={show}>
      {ru ? "Получить мини-гид" : "Get the free PDF"} <span aria-hidden="true">→</span>
    </button>
    <dialog ref={dialog} aria-labelledby="mini-heading" className="mini-dialog"
      onClose={() => setOpen(false)}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="mini-layout">
        <button type="button" className="mini-close" aria-label={ru ? "Закрыть" : "Close"} onClick={() => dialog.current?.close()}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m5 5 10 10M5 15 15 5" /></svg>
        </button>
        <div className="mini-portrait">
          {open && <Image src="/field/emil-in-the-mountains.webp" alt="" fill sizes="(max-width: 680px) 100vw, 300px" loading="eager" />}
          <span>{ru ? "Эмиль Закиров" : "Emil Zakirov"}<small>{ru ? "Ваш гид по Кыргызстану" : "Your local guide"}</small></span>
        </div>
        <div className="mini-body">
          <GiftLabel ru={ru} />
          <h2 id="mini-heading">{title}</h2>
          <p className="mini-intro">{ru
            ? "Оставьте email, и я пришлю мини-гид с пятью маршрутами из Бишкека. Внутри — планы по дням, карты и советы по ночлегу."
            : "I’ll email you a mini-guide with five trips from Bishkek, day-by-day plans, maps and places to stay."}</p>
          {open && <TripRequestForm locale={locale} mini page={page} />}
        </div>
      </div>
    </dialog>
  </aside>;
}
