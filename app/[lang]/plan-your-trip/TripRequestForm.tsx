"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { utmKeys } from "@/lib/travel-requests/validation";
import Turnstile from "./Turnstile";
import TripRequestSuccess from "./TripRequestSuccess";
import { trackAcceptedTripRequest, trackPublicEvent } from "../analytics";
import { cookieConsentEvent, cookieConsentKey } from "../browser-preferences";

const initial = { name: "", email: "", phone: "", travelDates: "", durationDays: "", travelers: "", preferences: "" };
type FieldError = "name" | "email" | "contact" | "duration" | "travelers" | "preferences";

const copy = {
  en: {
    wishes: "What kind of trip do you have in mind?", wishesPlaceholder: "For example: I’d love to see mountain lakes, enjoy scenic hikes, and explore places away from the crowds.",
    ideas: ["7 days in Kyrgyzstan — mountains and lakes", "I have 5 days and want to see the highlights", "Fewer crowds, more hiking", "I’d love a real 4x4 expedition"],
    travelers: "Number of travelers", duration: "Trip duration", days: "days", dates: "When would you like to travel?", datesPlaceholder: "July, August, or September 10–17",
    contactHeading: "How can we reach you?", name: "Full name", email: "Email", contact: "WhatsApp or Telegram",
    send: "Send request", sending: "Sending…", privacy: "By sending, you agree to our", policy: "Privacy Policy",
    errors: { name: "Enter your full name.", email: "Enter a valid email address.", contact: "Enter a WhatsApp number or Telegram username, or leave it blank.", duration: "Enter a number of days from 1 to 365, or leave it blank.", travelers: "Enter a whole number from 1 to 100, or leave it blank.", preferences: "Use 3,000 characters or fewer.", challenge: "Please complete the verification again.", rate: "Too many attempts. Please wait 15 minutes and try again.", unavailable: "We couldn't confirm your request. Please try again.", conflict: "This submission was already used. Please try again." },
  },
  ru: {
    wishes: "Какое путешествие вы представляете?", wishesPlaceholder: "Например: хочу увидеть горные озёра, пройти красивые треккинговые маршруты и побывать в местах без толп туристов",
    ideas: ["7 дней по Кыргызстану — горы и озёра", "Есть 5 дней, хочу увидеть самое красивое", "Меньше туристов, больше хайкинга", "Хочу настоящую джип-экспедицию"],
    travelers: "Количество путешественников", duration: "Продолжительность поездки", days: "дней", dates: "Когда хотите поехать?", datesPlaceholder: "Июль, август или 10–17 сентября",
    contactHeading: "Как с вами связаться?", name: "Имя и фамилия", email: "Электронная почта", contact: "WhatsApp или Telegram",
    send: "Отправить заявку", sending: "Отправляем…", privacy: "Отправляя форму, вы принимаете", policy: "Политику конфиденциальности",
    errors: { name: "Укажите имя и фамилию.", email: "Проверьте адрес электронной почты.", contact: "Укажите номер WhatsApp или username Telegram, либо оставьте поле пустым.", duration: "Укажите от 1 до 365 дней или оставьте поле пустым.", travelers: "Укажите целое число от 1 до 100 или оставьте поле пустым.", preferences: "Используйте не более 3 000 символов.", challenge: "Пожалуйста, пройдите проверку ещё раз.", rate: "Слишком много попыток. Повторите через 15 минут.", unavailable: "Не удалось подтвердить отправку. Попробуйте ещё раз.", conflict: "Эта отправка уже использована. Попробуйте ещё раз." },
  },
};

function isContact(value: string) {
  return /^\+?[\d ().-]{7,40}$/.test(value) || /^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(value);
}

export default function TripRequestForm({ locale, context = "", initialDuration = "", initialTravelers = "", initialTravelDates = "", source = "" }: { locale: "en" | "ru"; context?: string; initialDuration?: string; initialTravelers?: string; initialTravelDates?: string; source?: string }) {
  const text = copy[locale];
  const [form, setForm] = useState({ ...initial, preferences: context, durationDays: initialDuration, travelers: initialTravelers, travelDates: initialTravelDates });
  const [errors, setErrors] = useState<string[]>([]);
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const submission = useRef<{ payload: string; key: string } | null>(null);
  const formShell = useRef<HTMLElement>(null);
  const viewed = useRef(false);
  const started = useRef(false);

  const viewedOnce = useCallback(() => {
    if (!viewed.current) viewed.current = trackPublicEvent("trip_request_viewed", locale);
  }, [locale]);

  useEffect(() => {
    const section = formShell.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting === true;
      if (visible) viewedOnce();
    });
    observer.observe(section);

    function onConsent() { if (visible) viewedOnce(); }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === cookieConsentKey) onConsent();
    }
    window.addEventListener(cookieConsentEvent, onConsent);
    window.addEventListener("storage", onStorage);
    return () => {
      observer.disconnect();
      window.removeEventListener(cookieConsentEvent, onConsent);
      window.removeEventListener("storage", onStorage);
    };
  }, [viewedOnce]);

  function update<K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) { setForm((current) => ({ ...current, [key]: value })); }
  function startedOnce() {
    viewedOnce();
    if (!started.current) started.current = trackPublicEvent("trip_request_started", locale);
  }
  function errorFor(code: FieldError) { return errors.includes(code) ? text.errors[code] : undefined; }
  function error(code: FieldError) { const message = errorFor(code); return message && <span className="trip-field-error" id={`trip-${code}-error`} role="alert">{message}</span>; }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    startedOnce();
    trackPublicEvent("trip_request_submit_attempted", locale);
    const invalid: string[] = [];
    const name = form.name.trim();
    const email = form.email.trim();
    const contact = form.phone.trim();
    if (!name || name.length > 120) invalid.push("name");
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalid.push("email");
    if (contact && (!isContact(contact) || /[\u0000-\u001f\u007f]/.test(contact))) invalid.push("contact");
    if (form.preferences.length > 3000) invalid.push("preferences");
    const wholeNumber = (value: string, max: number) => value === "" || (/^[1-9]\d{0,2}$/.test(value) && Number(value) <= max);
    if (!wholeNumber(form.travelers, 100)) invalid.push("travelers");
    if (!wholeNumber(form.durationDays, 365)) invalid.push("duration");
    if (invalid.length) {
      setErrors(invalid);
      trackPublicEvent("trip_request_validation_failed", locale, "validation", "client");
      return;
    }
    if (!token) {
      setErrors(["challenge"]);
      trackPublicEvent("trip_request_failed", locale, "challenge", "client");
      return;
    }
    pending.current = true; setSending(true); setErrors([]);
    let stage: "client" | "transport" | "api" = "client";
    try {
      const params = new URLSearchParams(window.location.search);
      const lead = {
        name, email, phone: contact, travelDates: form.travelDates, durationDays: form.durationDays === "" ? null : Number(form.durationDays),
        adults: form.travelers === "" ? null : Number(form.travelers), preferences: form.preferences,
        // Legacy date and budget fields remain explicit empty/null values for API compatibility.
        dateMode: "", startDate: "", endDate: "", preferredPeriod: "", budget: null, locale,
        source, utm: Object.fromEntries(utmKeys.map((key) => [key, params.get(key)])),
      };
      const payload = JSON.stringify(lead);
      if (submission.current?.payload !== payload) submission.current = { payload, key: crypto.randomUUID() };
      const request = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, key: submission.current.key, token }),
        signal: AbortSignal.timeout(25_000),
      };
      stage = "transport";
      const response = await fetch("/api/email-leads", request);
      stage = "api";
      const result = await response.json();
      if (response.status !== 201 || typeof result?.reference !== "string" || !/^WEB-[A-F0-9]{16}$/.test(result.reference)) {
        const reason = ["challenge", "rate", "conflict", "validation"].includes(result?.code) ? result.code : "unavailable";
        if (reason === "conflict") submission.current = null;
        setErrors(reason === "validation" && Array.isArray(result.errors) ? result.errors : [reason]);
        trackPublicEvent("trip_request_failed", locale, reason, "api");
        return;
      }
      setReference(result.reference);
      trackAcceptedTripRequest(response.status, result, locale);
    } catch {
      setErrors(["unavailable"]);
      trackPublicEvent("trip_request_failed", locale, stage === "transport" ? "network" : "unavailable", stage);
    }
    finally { pending.current = false; setSending(false); setToken(""); setReset((value) => value + 1); }
  }

  const generalErrors = errors.filter((code) => !["name", "email", "contact", "duration", "travelers", "preferences"].includes(code));
  const describedBy = (code: FieldError) => errorFor(code) ? `trip-${code}-error` : undefined;

  if (reference) return <TripRequestSuccess locale={locale} />;
  return <section ref={formShell} className="trip-form-shell" id="trip-form" aria-labelledby="trip-form-heading">
    <form onSubmit={submit} onChange={startedOnce} noValidate aria-describedby={generalErrors.length ? "trip-errors" : undefined}>
      <fieldset disabled={sending} className="trip-fields">
        <label className="trip-field">{text.wishes}<textarea rows={5} maxLength={3000} placeholder={text.wishesPlaceholder} value={form.preferences} onChange={(event) => update("preferences", event.target.value)} aria-invalid={Boolean(errorFor("preferences"))} aria-describedby={describedBy("preferences")} />{error("preferences")}</label>
        <ul className="trip-ideas" aria-label={locale === "ru" ? "Примеры идей" : "Example ideas"}>{text.ideas.map((idea) => <li key={idea}>{idea}</li>)}</ul>
        <div className="trip-number-fields">
          <label className="trip-field">{text.travelers}<input type="number" min="1" max="100" inputMode="numeric" value={form.travelers} onChange={(event) => update("travelers", event.target.value)} aria-invalid={Boolean(errorFor("travelers"))} aria-describedby={describedBy("travelers")} />{error("travelers")}</label>
          <label className="trip-field">{text.duration}<span className="trip-duration-input"><input type="number" min="1" max="365" inputMode="numeric" value={form.durationDays} onChange={(event) => update("durationDays", event.target.value)} aria-invalid={Boolean(errorFor("duration"))} aria-describedby={describedBy("duration")} /><span>{text.days}</span></span>{error("duration")}</label>
        </div>
        <label className="trip-field">{text.dates}<input maxLength={180} value={form.travelDates} placeholder={text.datesPlaceholder} onChange={(event) => update("travelDates", event.target.value)} /></label>
        <section className="trip-contact-section" aria-labelledby="trip-contact-heading">
          <h2 id="trip-contact-heading">{text.contactHeading}</h2>
          <div className="trip-contact-fields">
            <label className="trip-field">{text.name}<input autoComplete="name" maxLength={120} required value={form.name} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(errorFor("name"))} aria-describedby={describedBy("name")} />{error("name")}</label>
            <label className="trip-field">{text.email}<input type="email" autoComplete="email" maxLength={254} required value={form.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(errorFor("email"))} aria-describedby={describedBy("email")} />{error("email")}</label>
            <label className="trip-field">{text.contact}<input autoComplete="tel" maxLength={40} value={form.phone} onChange={(event) => update("phone", event.target.value)} aria-invalid={Boolean(errorFor("contact"))} aria-describedby={describedBy("contact")} />{error("contact")}</label>
          </div>
        </section>
        <div className="trip-verification"><p className="trip-privacy">{text.privacy} <a href={`/${locale}/privacy`} target="_blank" rel="noopener">{text.policy}</a>.{" "}
          <a href={`/${locale}/terms#payment`} target="_blank" rel="noopener">{locale === "ru" ? "Туры — 20% при бронировании, 80% в день начала. Условия и возврат" : "Tours — 20% at booking, 80% on the first day. Terms and refunds"}</a></p><Turnstile locale={locale} reset={reset} onToken={setToken} /></div>
        {generalErrors.length > 0 && <ul id="trip-errors" className="trip-errors" role="alert">{generalErrors.map((code) => <li key={code}>{text.errors[code as keyof typeof text.errors] ?? text.errors.unavailable}</li>)}</ul>}
        <button className="trip-submit" type="submit" disabled={sending}>{sending ? text.sending : text.send}</button>
      </fieldset>
      {errors.length > 0 && <p className="trip-privacy">{locale === "ru" ? "Нужна помощь? Напишите нам: " : "Need help? Contact us: "}<a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a> · <a href="https://wa.me/996557444225" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>}
    </form>
  </section>;
}
