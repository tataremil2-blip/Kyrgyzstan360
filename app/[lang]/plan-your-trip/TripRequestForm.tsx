"use client";

import { useRef, useState, type FormEvent } from "react";
import { utmKeys, validate } from "@/lib/travel-requests/validation";
import Turnstile from "./Turnstile";
import TripRequestSuccess from "./TripRequestSuccess";
import { trackAcceptedTripRequest, trackPublicEvent } from "../analytics";

type DateMode = "" | "exact" | "approximate" | "flexible";
const initial = {
  name: "", email: "", phone: "", dateMode: "" as DateMode, startDate: "", endDate: "", preferredPeriod: "",
  durationDays: "", travelers: "", budget: "", preferences: "",
};

const copy = {
  en: {
    invalidWhatsApp: "Enter a WhatsApp number with its country code, or leave it blank.",
    name: "Full name", email: "Email", whatsapp: "WhatsApp", dates: "Travel dates", exact: "Exact dates", approximate: "Approximate dates", flexible: "Flexible dates",
    start: "Start date", end: "End date", period: "Approximate month", duration: "Trip duration", days: "days", travelers: "Number of travelers", budget: "Budget per person",
    message: "Tell us what you’d like from your trip", placeholder: "Tell us anything you’d like us to know…", send: "Send my request to Emil", sending: "Sending…", contactHint: "Your name and email are enough. We’ll discuss the trip details together.",
    privacy: "By sending, you agree to our", policy: "Privacy Policy",
    errors: { name: "Enter your full name.", email: "Enter a valid email address.", dates: "Check the travel dates.", duration: "Enter a number of days from 1 to 365, or leave it blank.", travelers: "Enter a number from 1 to 100.", budget: "Enter a positive amount with up to two decimal places.", preferences: "Use 3,000 characters or fewer.", challenge: "Please complete the verification again.", rate: "Too many attempts. Please wait 15 minutes and try again.", unavailable: "We couldn't confirm your request. Please try again.", conflict: "This submission was already used. Please try again." },
  },
  ru: {
    invalidWhatsApp: "Укажите номер WhatsApp с кодом страны или оставьте поле пустым.",
    name: "Имя и фамилия", email: "Электронная почта", whatsapp: "WhatsApp", dates: "Даты поездки", exact: "Точные даты", approximate: "Примерные даты", flexible: "Гибкие даты",
    start: "Дата начала", end: "Дата окончания", period: "Примерный месяц", duration: "Продолжительность поездки", days: "дней", travelers: "Количество путешественников", budget: "Бюджет на человека",
    message: "Расскажите, чего вы ждёте от путешествия", placeholder: "Расскажите всё, что считаете важным…", send: "Отправить заявку Эмилю", sending: "Отправляем…", contactHint: "Достаточно имени и email. Подробности поездки обсудим вместе.",
    privacy: "Отправляя форму, вы принимаете", policy: "Политику конфиденциальности",
    errors: { name: "Укажите имя и фамилию.", email: "Проверьте адрес электронной почты.", dates: "Проверьте даты путешествия.", duration: "Укажите от 1 до 365 дней или оставьте поле пустым.", travelers: "Укажите число от 1 до 100.", budget: "Введите положительную сумму с точностью до двух знаков.", preferences: "Используйте не более 3 000 символов.", challenge: "Пожалуйста, пройдите проверку ещё раз.", rate: "Слишком много попыток. Повторите через 15 минут.", unavailable: "Не удалось подтвердить отправку. Попробуйте ещё раз.", conflict: "Эта отправка уже использована. Попробуйте ещё раз." },
  },
};

export default function TripRequestForm({ locale, context = "" }: { locale: "en" | "ru"; context?: string }) {
  const text = copy[locale];
  const [form, setForm] = useState({ ...initial, preferences: context });
  const [errors, setErrors] = useState<string[]>([]);
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const submission = useRef<{ payload: string; key: string } | null>(null);
  const started = useRef(false);

  function update<K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) { setForm((current) => ({ ...current, [key]: value })); }
  function startedOnce() { if (!started.current) { started.current = true; trackPublicEvent("trip_request_started", locale); } }
  function clearDates(mode: DateMode) { update("dateMode", mode); if (mode !== "exact") { update("startDate", ""); update("endDate", ""); } if (mode !== "approximate") update("preferredPeriod", ""); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const params = new URLSearchParams(window.location.search);
    const { errors: invalid, data } = validate({
      ...form, locale, countries: [], interests: [], flexible: form.dateMode === "flexible", adults: form.travelers === "" ? null : Number(form.travelers), children: null,
      budget: form.budget === "" ? null : Number(form.budget), contact: form.phone ? "whatsapp" : "email", consent: true,
      utm: Object.fromEntries(utmKeys.map((key) => [key, params.get(key)])),
    });
    const durationError = form.durationDays !== "" && (!/^[1-9]\d{0,2}$/.test(form.durationDays) || Number(form.durationDays) > 365);
    if (durationError) invalid.push("duration");
    if (invalid.length) { setErrors([...new Set(invalid)]); return; }
    startedOnce();
    if (!token) { setErrors(["challenge"]); return; }
    pending.current = true; setSending(true); setErrors([]);
    try {
      const lead = { ...data, durationDays: form.durationDays === "" ? null : Number(form.durationDays) };
      const payload = JSON.stringify(lead);
      if (submission.current?.payload !== payload) submission.current = { payload, key: crypto.randomUUID() };
      const response = await fetch("/api/email-leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, key: submission.current.key, token }), signal: AbortSignal.timeout(25_000) });
      const result = await response.json();
      if (!response.ok || typeof result.reference !== "string") { const reason = ["challenge", "rate", "conflict", "validation"].includes(result.code) ? result.code : "unavailable"; if (reason === "conflict") submission.current = null; setErrors(reason === "validation" && Array.isArray(result.errors) ? result.errors : [reason]); trackPublicEvent("trip_request_failed", locale, reason); return; }
      setReference(result.reference);
      trackAcceptedTripRequest(response.status, result, locale);
    } catch { setErrors(["unavailable"]); trackPublicEvent("trip_request_failed", locale, "network"); }
    finally { pending.current = false; setSending(false); setToken(""); setReset((value) => value + 1); }
  }

  const fieldError = (code: "name" | "email" | "dates" | "duration" | "travelers" | "budget" | "preferences") => errors.includes(code) ? text.errors[code] : undefined;
  const generalErrors = errors.filter((code) => !["name", "email", "dates", "duration", "travelers", "budget", "preferences"].includes(code));
  const describedBy = (code: "name" | "email" | "dates" | "duration" | "travelers" | "budget" | "preferences") => fieldError(code) ? `trip-${code}-error` : undefined;
  const error = (code: "name" | "email" | "dates" | "duration" | "travelers" | "budget" | "preferences") => fieldError(code) && <span className="trip-field-error" id={`trip-${code}-error`} role="alert">{fieldError(code)}</span>;

  if (reference) return <TripRequestSuccess locale={locale} />;
  return <section className="trip-form-shell" id="trip-form" aria-labelledby="trip-form-heading">
    <form onSubmit={submit} onChange={startedOnce} noValidate aria-describedby={generalErrors.length ? "trip-errors" : undefined}>
      <fieldset disabled={sending} className="trip-fields">
        <label className="trip-field">{text.name}<input autoComplete="name" maxLength={120} required value={form.name} onChange={(event) => update("name", event.target.value)} aria-invalid={Boolean(fieldError("name"))} aria-describedby={describedBy("name")} />{error("name")}</label>
        <label className="trip-field">{text.email}<input type="email" autoComplete="email" maxLength={254} required value={form.email} onChange={(event) => update("email", event.target.value)} aria-invalid={Boolean(fieldError("email"))} aria-describedby={describedBy("email")} />{error("email")}</label>
        <p className="trip-contact-hint">{text.contactHint}</p>
        <div className="trip-verification"><p className="trip-privacy">{text.privacy} <a href={`/${locale}/privacy`} target="_blank" rel="noopener">{text.policy}</a>.</p><Turnstile locale={locale} reset={reset} onToken={setToken} /></div>
        {generalErrors.length > 0 && <ul id="trip-errors" className="trip-errors" role="alert">{generalErrors.map((code) => <li key={code}>{code === "contact" ? text.invalidWhatsApp : text.errors[code as keyof typeof text.errors] ?? text.errors.unavailable}</li>)}</ul>}
        <button className="trip-submit" type="submit" disabled={sending}>{sending ? text.sending : text.send}</button>
        <label className="trip-field">{text.whatsapp}<input type="tel" autoComplete="tel" maxLength={30} value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
        <fieldset className="trip-date-modes" aria-describedby={describedBy("dates")}>
          <legend>{text.dates}</legend><div className="trip-date-options">{(["exact", "approximate", "flexible"] as const).map((mode) => <label key={mode}><input type="radio" name="dateMode" checked={form.dateMode === mode} onChange={() => clearDates(mode)} /><span>{text[mode]}</span></label>)}</div>
          {form.dateMode === "exact" && <div className="trip-date-fields"><label className="trip-field">{text.start}<input type="date" value={form.startDate} onChange={(event) => update("startDate", event.target.value)} /></label><label className="trip-field">{text.end}<input type="date" min={form.startDate || undefined} value={form.endDate} onChange={(event) => update("endDate", event.target.value)} /></label></div>}
          {form.dateMode === "approximate" && <label className="trip-field">{text.period}<input type="month" value={form.preferredPeriod} onChange={(event) => update("preferredPeriod", event.target.value)} /></label>}
          {error("dates")}
        </fieldset>
        <label className="trip-field trip-duration">{text.duration}<span className="trip-duration-input"><input type="number" min="1" max="365" inputMode="numeric" value={form.durationDays} onChange={(event) => update("durationDays", event.target.value)} aria-invalid={Boolean(fieldError("duration"))} aria-describedby={describedBy("duration")} /><span>{text.days}</span></span>{error("duration")}</label>
        <label className="trip-field">{text.travelers}<input type="number" min="1" max="100" inputMode="numeric" value={form.travelers} onChange={(event) => update("travelers", event.target.value)} aria-invalid={Boolean(fieldError("travelers"))} aria-describedby={describedBy("travelers")} />{error("travelers")}</label>
        <label className="trip-field">{text.budget}<input type="number" min="0.01" step="0.01" inputMode="decimal" value={form.budget} onChange={(event) => update("budget", event.target.value)} aria-invalid={Boolean(fieldError("budget"))} aria-describedby={describedBy("budget")} />{error("budget")}</label>
        <label className="trip-field">{text.message}<textarea rows={5} maxLength={3000} placeholder={text.placeholder} value={form.preferences} onChange={(event) => update("preferences", event.target.value)} aria-invalid={Boolean(fieldError("preferences"))} aria-describedby={describedBy("preferences")} />{error("preferences")}</label>
        <button className="trip-submit trip-submit-secondary" type="submit" disabled={sending}>{sending ? text.sending : text.send}</button>
      </fieldset>
      {errors.length > 0 && <p className="trip-privacy">{locale === "ru" ? "Нужна помощь? Напишите нам: " : "Need help? Contact us: "}<a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a> · <a href="https://wa.me/996557444225" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>}
    </form>
  </section>;
}
