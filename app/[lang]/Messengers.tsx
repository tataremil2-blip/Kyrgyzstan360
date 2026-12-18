"use client";
import { useLocale } from "@/app/LocaleProvider";
import { trackPublicEvent } from "./analytics";
import "./messengers.css";

export default function Messengers({ trip = "", compact = false }: { trip?: string; compact?: boolean }) {
  const { locale } = useLocale();
  const message = trip ? "?text=" + encodeURIComponent((locale === "ru" ? "Здравствуйте! Интересует поездка — " : "Hello! I’m interested in ") + trip.slice(0, 350)) : "";
  return <span className={compact ? "k360-chat is-compact" : "k360-chat"}>
    <a href={"https://wa.me/996557444225" + message} aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer" onClick={() => trackPublicEvent("whatsapp_click", locale)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" d="M4 17a9.5 9.5 0 1 1 3 3l-5 1Z"/><path fill="currentColor" d="M8 7q1-1 2 2l.4 1-1 1q1 2 4 3l1-1q1-1 3 1l.5.7q-.5 3-4 2Q7 14 7 9Z"/></svg>
      {!compact && "WhatsApp"}
    </a>
    <a href={"https://t.me/Emil_Zakirov_TRVLKG" + message} aria-label="Telegram" title="Telegram" target="_blank" rel="noopener noreferrer" onClick={() => trackPublicEvent("telegram_click", locale)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 11 21 3q2-.7 1.5 2L19 21q-.4 1-2 .2l-7-5.5 8-9-10 8-6-2q-2-.7 0-1.7"/></svg>
      {!compact && "Telegram"}
    </a>
  </span>;
}
