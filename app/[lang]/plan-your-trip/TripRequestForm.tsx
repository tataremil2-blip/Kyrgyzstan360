"use client";

import type { Locale } from "@/lib/i18n";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { validEmail, validMessenger } from "@/lib/email-leads/validation";
import { emailCompletions, EmailSuggestions } from "../EmailSuggestions";
import { inquiryCampaign } from "../analytics";
import Turnstile from "./Turnstile";
import TripRequestSuccess from "./TripRequestSuccess";
import { trackAcceptedTripRequest, trackPublicEvent } from "../analytics";
import { cookieConsentEvent, cookieConsentKey } from "../browser-preferences";

const initial = { name: "", email: "", phone: "", travelDates: "", durationDays: "", travelers: "", preferences: "" };
type FieldError = "name" | "email" | "contact" | "duration" | "travelers" | "preferences";

const copy = {
  en: {
    preview: "Preview only. Check the PDF below. No email was sent and no contact was saved.",
    download: "Download the mini-guide",
    confirm: "Check your inbox. If we ask you to confirm your subscription, follow the link within 48 hours to receive the PDF.",
    standalone: "Your mini-guide is on its way. If it hasn’t arrived in a few minutes, check your spam folder.",
    waitlistThanks: "Thank you! We’ll email you when the guidebook goes on sale.",
    waitlistIntro: "Get one email when sales open. No newsletter signup.",
    heading: "Your trip",
    days: "Days — ",
    guests: "Guests — ",
    editRoute: "Edit route on the map",
    chooseTrip: "Choose another trip",
    name: "Name",
    contact: "Email, phone or Telegram",
    wishes: "Travel wishes (optional)",
    placeholder: "Dates, group size or questions about the route",
    consent: "I’d like three more emails from Emil with a travel story and offers for the guidebook and a tour. I’ll confirm by email and can unsubscribe anytime.",
    miniSubmit: "Email me the free PDF",
    waitlistSubmit: "Notify me when sales open",
    support: "Need help? Contact us: ",
    email: "Email", send: "Send request", sending: "Sending…", privacy: "By sending, you agree to our", policy: "Privacy Policy",
    errors: { name: "Enter your name.", email: "Enter a valid email address.", contact: "Enter an email address, phone number or @username.", duration: "Enter a number of days from 1 to 365, or leave it blank.", travelers: "Enter a whole number from 1 to 100, or leave it blank.", preferences: "Use 3,000 characters or fewer.", challenge: "Please complete the verification again.", rate: "Too many attempts. Please wait 15 minutes and try again.", unavailable: "We couldn't confirm your request. Please try again.", conflict: "This submission was already used. Please try again." },
  },
  fr: {
    preview: "Aperçu du PDF ci-dessous. Aucun e-mail envoyé et aucune adresse enregistrée.",
    download: "Télécharger le mini-guide",
    confirm: "Consultez votre boîte de réception. Si vous recevez un e-mail de confirmation, cliquez sur le lien dans les 48 heures pour recevoir le PDF.",
    standalone: "Votre mini-guide est en route. Si vous ne le recevez pas dans les prochaines minutes, vérifiez vos courriers indésirables.",
    waitlistThanks: "Merci ! Nous vous préviendrons par e-mail dès la mise en vente du guide.",
    waitlistIntro: "Vous recevrez un seul e-mail à la mise en vente du guide, sans inscription à la newsletter.",
    heading: "Votre voyage",
    days: "Jours — ",
    guests: "Voyageurs — ",
    editRoute: "Modifier l’itinéraire sur la carte",
    chooseTrip: "Choisir un autre voyage",
    name: "Nom",
    contact: "E-mail, téléphone ou Telegram",
    wishes: "Vos envies de voyage (facultatif)",
    placeholder: "Dates, nombre de voyageurs ou questions sur l’itinéraire",
    consent: "Je souhaite recevoir trois autres e-mails d’Emil avec un récit de voyage et des offres pour le guide et un circuit. Je confirmerai mon inscription par e-mail et pourrai me désabonner à tout moment.",
    miniSubmit: "Recevoir le PDF gratuit",
    waitlistSubmit: "Me prévenir à la mise en vente",
    support: "Besoin d’aide ? Écrivez-nous à ",
    email: "Adresse e-mail", send: "Envoyer ma demande", sending: "Envoi en cours…", privacy: "En envoyant ce formulaire, vous acceptez notre", policy: "politique de confidentialité",
    errors: {
      name: "Indiquez votre nom.", email: "Indiquez une adresse e-mail valide.",
      contact: "Indiquez une adresse e-mail, un numéro de téléphone ou un identifiant Telegram commençant par @.",
      duration: "Indiquez une durée de 1 à 365 jours ou laissez ce champ vide.",
      travelers: "Indiquez un nombre entier de 1 à 100 ou laissez ce champ vide.",
      preferences: "Limitez votre message à 3 000 caractères.", challenge: "Veuillez refaire la vérification.",
      rate: "Trop de tentatives. Veuillez réessayer dans 10 minutes.",
      unavailable: "Impossible de confirmer votre demande. Veuillez réessayer.",
      conflict: "Cette demande a déjà été envoyée. Veuillez réessayer."
    },
  },
  it: {
    preview: "Questa è un’anteprima. Puoi controllare il PDF qui sotto. Nessuna email inviata e nessun indirizzo salvato.",
    download: "Scarica la miniguida",
    confirm: "Controlla la posta. Se ricevi una richiesta di conferma dell’iscrizione, apri il link entro 48 ore per ricevere il PDF.",
    standalone: "La miniguida è in arrivo via email. Se dopo qualche minuto non la trovi, controlla la cartella dello spam.",
    waitlistThanks: "Grazie! Ti avviseremo via email quando la guida sarà in vendita.",
    waitlistIntro: "Riceverai una sola email all’apertura delle vendite. Nessuna iscrizione alla newsletter.",
    heading: "Il tuo viaggio",
    days: "Giorni — ",
    guests: "Partecipanti — ",
    editRoute: "Modifica l’itinerario sulla mappa",
    chooseTrip: "Scegli un altro tour",
    name: "Nome",
    contact: "Email, telefono o Telegram",
    wishes: "Preferenze di viaggio (facoltative)",
    placeholder: "Date, numero di persone o domande sull’itinerario",
    consent: "Desidero ricevere altre tre email da Emil con un racconto di viaggio e le sue proposte per la guida e un tour. Confermerò via email e potrò annullare l’iscrizione in qualsiasi momento.",
    miniSubmit: "Ricevi il PDF gratuito",
    waitlistSubmit: "Avvisami quando iniziano le vendite",
    support: "Hai bisogno di aiuto? Scrivici a ",
    email: "Email", send: "Invia la richiesta", sending: "Invio in corso…", privacy: "Inviando il modulo accetti la nostra", policy: "informativa sulla privacy",
    errors: {
      name: "Inserisci il tuo nome.", email: "Inserisci un indirizzo email valido.",
      contact: "Inserisci un indirizzo email, un numero di telefono o un @nomeutente.",
      duration: "Indica da 1 a 365 giorni o lascia il campo vuoto.", travelers: "Inserisci un numero intero da 1 a 100 o lascia il campo vuoto.",
      preferences: "Usa al massimo 3.000 caratteri.", challenge: "Ripeti la verifica.",
      rate: "Troppi tentativi. Attendi 15 minuti e riprova.", unavailable: "Non abbiamo potuto confermare la richiesta. Riprova.",
      conflict: "Questa richiesta è già stata inviata. Riprova."
    },
  },
  ru: {
    preview: "Предпросмотр. Проверьте PDF ниже. Письмо не отправлено, адрес не добавлен в базу.",
    download: "Скачать мини-гид",
    confirm: "Проверьте почту. Если пришёл запрос на подтверждение подписки, откройте ссылку в течение 48 часов, чтобы получить PDF.",
    standalone: "Мини-гид придёт на почту. Если через несколько минут письма нет, проверьте папку «Спам».",
    waitlistThanks: "Спасибо! Сообщим по почте, когда гайдбук поступит в продажу.",
    waitlistIntro: "Пришлём одно письмо о начале продаж. Без подписки на рассылку.",
    heading: "Выбранная поездка",
    days: "Дней — ",
    guests: "Гостей — ",
    editRoute: "Изменить маршрут на карте",
    chooseTrip: "Выбрать другой тур",
    name: "Имя",
    contact: "Email, телефон или Telegram",
    wishes: "Пожелания (необязательно)",
    placeholder: "Даты, число гостей или вопросы о маршруте",
    consent: "Хочу ещё три письма от Эмиля с рассказом о поездке и предложениями гайдбука и тура. Подтвержу по email. Могу отписаться в любой момент.",
    miniSubmit: "Получить PDF бесплатно",
    waitlistSubmit: "Сообщить о старте продаж",
    support: "Нужна помощь? Напишите нам: ",
    email: "Email", send: "Отправить заявку", sending: "Отправляем…", privacy: "Отправляя форму, вы принимаете", policy: "Политику конфиденциальности",
    errors: { name: "Укажите имя.", email: "Проверьте адрес электронной почты.", contact: "Введите email, номер телефона или @username.", duration: "Укажите от 1 до 365 дней или оставьте поле пустым.", travelers: "Укажите целое число от 1 до 100 или оставьте поле пустым.", preferences: "Используйте не более 3 000 символов.", challenge: "Пожалуйста, пройдите проверку ещё раз.", rate: "Слишком много попыток. Повторите через 15 минут.", unavailable: "Не удалось подтвердить отправку. Попробуйте ещё раз.", conflict: "Эта отправка уже использована. Попробуйте ещё раз." },
  },
};

const rentalLabels = {
  en: {
    contactExample: "you@example.com",
    heading: "Your rental", chooseTrip: "Change rental option", wishes: "Rental details (optional)",
    placeholder: "Pick-up and return dates, group size, route and equipment",
  },
  fr: {
    contactExample: "vous@exemple.fr",
    heading: "Votre location", chooseTrip: "Changer de location", wishes: "Détails de la location (facultatif)",
    placeholder: "Dates de départ et de retour, nombre de personnes, itinéraire et matériel",
  },
  it: {
    contactExample: "nome@esempio.it",
    heading: "Il tuo noleggio", chooseTrip: "Modifica la scelta", wishes: "Dettagli del noleggio (facoltativi)",
    placeholder: "Date di ritiro e riconsegna, numero di persone, itinerario e attrezzatura",
  },
};

export default function TripRequestForm({
  locale, waitlist: launch = false, mini = false, rental = false, page = "", context = "", routeHref = "",
  initialDuration = "", initialTravelers = "", initialTravelDates = "", source = "",
}: {
  locale: Locale; waitlist?: boolean; mini?: boolean; rental?: boolean; page?: string; context?: string; routeHref?: string;
  initialDuration?: string; initialTravelers?: string; initialTravelDates?: string; source?: string;
}) {
  const waitlist = launch || mini;
  const rentalText = rental && locale !== "ru" ? rentalLabels[locale] : undefined;
  const text = rentalText ? { ...copy[locale], ...rentalText } : copy[locale];
  const ru = locale === "ru";
  const [form, setForm] = useState({ ...initial,  durationDays: initialDuration, travelers: initialTravelers, travelDates: initialTravelDates });
  const [errors, setErrors] = useState<string[]>([]);
  const [previewPdf, setPreviewPdf] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [reference, setReference] = useState("");
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const [sending, setSending] = useState(false);
  const pending = useRef(false);
  const submission = useRef<{ payload: string; key: string } | null>(null);
  const formShell = useRef<HTMLElement>(null);
  const waitlistEmail = useRef<HTMLInputElement>(null);
  const viewed = useRef(false);
  const started = useRef(false);

  const viewedOnce = useCallback(() => {
    if (!waitlist && !viewed.current) viewed.current = trackPublicEvent("trip_request_viewed", locale);
  }, [locale, waitlist]);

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

  function update<K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors(current => current.filter(code => code !== key && !(key === "email" && code === "contact")));
  }
  function startedOnce() {
    viewedOnce();
    if (!waitlist && !started.current) started.current = trackPublicEvent("trip_request_started", locale);
  }
  function errorFor(code: FieldError) { return errors.includes(code) ? text.errors[code] : undefined; }
  const idPrefix = mini ? "mini" : "trip";
  function error(code: FieldError) { const message = errorFor(code); return message && <span className="trip-field-error" id={`${idPrefix}-${code}-error`} role="alert">{message}</span>; }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    startedOnce();
    if (!waitlist) trackPublicEvent("trip_request_submit_attempted", locale);
    const invalid: string[] = [];
    const name = form.name.trim();
    // A browser may fill an email without firing a React change event.
    const value = (waitlistEmail.current?.value ?? form.email).trim();
    const contact = !waitlist && validMessenger(value) ? value : "";
    const email = contact ? "" : value;
    if (!waitlist && (!name || name.length > 120)) invalid.push("name");
    if (!contact && !validEmail(email)) invalid.push(waitlist ? "email" : "contact");
    if (form.preferences.length > 3000) invalid.push("preferences");
    if (invalid.length) {
      setErrors(invalid);
      event.currentTarget.querySelector<HTMLElement>(invalid[0] === "name" ? "input[autocomplete=name]" : invalid[0] === "preferences" ? "textarea" : "input[placeholder]")?.focus();
      if (!waitlist) trackPublicEvent("trip_request_validation_failed", locale, "validation", "client");
      return;
    }
    if (!token) {
      setErrors(["challenge"]);
      if (!waitlist) trackPublicEvent("trip_request_failed", locale, "challenge", "client");
      return;
    }
    pending.current = true; setSending(true); setErrors([]);
    let stage: "client" | "transport" | "api" = "client";
    try {
      const referrer = document.referrer ? new URL(document.referrer) : null;
      const lead = {
        name, email, phone: contact, travelDates: form.travelDates, durationDays: form.durationDays === "" ? null : Number(form.durationDays),
        adults: form.travelers === "" ? null : Number(form.travelers), preferences: form.preferences,
        // Legacy date and budget fields remain explicit empty/null values for API compatibility.
        dateMode: "", startDate: "", endDate: "", preferredPeriod: "", budget: null, locale,
        ...(mini ? { marketing } : {}),
        source, trip: context, kind: mini ? "mini-guide" : waitlist ? "waitlist" : "trip",
        page: page || (referrer?.origin === location.origin ? referrer.pathname : ""),
        utm: inquiryCampaign(),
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
        if (!waitlist) trackPublicEvent("trip_request_failed", locale, reason, "api");
        return;
      }
      if (mini && typeof result.previewPdf === "string") setPreviewPdf(result.previewPdf);
      setReference(result.reference);
      if (!waitlist) trackAcceptedTripRequest(response.status, result, locale, source);
      else if (!result.replayed) {
        trackPublicEvent(mini ? "mini_guide_request" : "join_waitlist", locale);
        if (mini && marketing) trackPublicEvent("newsletter_requested",locale);
      }
    } catch {
      setErrors(["unavailable"]);
      if (!waitlist) trackPublicEvent("trip_request_failed", locale, stage === "transport" ? "network" : "unavailable", stage);
    }
    finally { pending.current = false; setSending(false); setToken(""); setReset((value) => value + 1); }
  }

  const visibleErrors = token ? errors.filter(code => code !== "challenge") : errors;
  const generalErrors = visibleErrors.filter((code) => !["name", "email", "contact", "duration", "travelers", "preferences"].includes(code));
  const describedBy = (code: FieldError) => errorFor(code) ? `${idPrefix}-${code}-error` : undefined;
  const suggestions = launch && form.email.includes("@") ? emailCompletions(form.email, ru) : [];
  const emailId = mini ? "mini-guide-email" : launch ? "guide-waitlist-email" : undefined;

  if (reference && mini) return <div className="mini-result" role="status">
    {previewPdf ? <>
      {text.preview}
      <a className="mini-download" href={`data:application/pdf;base64,${previewPdf}`} download={`Kyrgyzstan360-Mini-Guide-${locale.toUpperCase()}.pdf`}>
        {text.download} ↓
      </a>
    </> : marketing
      ? text.confirm
      : text.standalone}
  </div>;
  if (reference && waitlist) return <p role="status">{text.waitlistThanks}</p>;
  if (reference) return <TripRequestSuccess locale={locale} context={context} reference={reference} />;
  return <section ref={formShell} className="trip-form-shell" id={mini ? "mini-form" : "trip-form"} aria-labelledby={mini ? "mini-heading" : waitlist ? "waitlist-title" : "trip-form-heading"}>
    <form onSubmit={submit} onChange={startedOnce} autoComplete="on" noValidate aria-describedby={generalErrors.length ? idPrefix + "-errors" : undefined}>
      <fieldset disabled={sending} className="trip-fields">
        {launch && <p id="waitlist-title">{text.waitlistIntro}</p>}
        {!waitlist && (context || initialTravelDates || initialDuration || initialTravelers) && <div className="trip-choice">
          <strong>{text.heading}</strong>
          {context && <p>{context}</p>}
          {(initialDuration || initialTravelers || initialTravelDates) && <p>{[
            initialDuration && text.days + initialDuration,
            initialTravelers && text.guests + initialTravelers,
            initialTravelDates,
          ].filter(Boolean).join(" · ")}</p>}
          {routeHref
            ? <a href={routeHref}>{text.editRoute} →</a>
            : <a href={rental ? `/${locale}/rent#vehicles` : `/${locale}/tours`}>{text.chooseTrip} →</a>}
        </div>}
        {!waitlist && <label className="trip-field">{text.name}
          <input name="name" autoComplete="name" maxLength={120} required value={form.name} onChange={event => update("name", event.target.value)} aria-invalid={Boolean(errorFor("name"))} aria-describedby={describedBy("name")} />{error("name")}
        </label>}
        <label className="trip-field" htmlFor={emailId}>{waitlist ? text.email : text.contact}
          <input type={waitlist ? "email" : "text"} name="email" autoComplete="email" autoCapitalize="none"
            id={emailId} ref={waitlist ? waitlistEmail : undefined}
            inputMode={waitlist ? "email" : undefined} spellCheck={waitlist ? false : undefined}
            autoCorrect={waitlist ? "off" : undefined} enterKeyHint={waitlist ? "send" : undefined}
            list={suggestions.length ? "guide-email-domains" : undefined}
            placeholder={rentalText?.contactExample ?? (locale === "fr"
              ? waitlist ? "vous@exemple.fr" : "vous@exemple.fr  /  +33…  /  @identifiant"
              : waitlist ? "you@example.com" : "you@example.com  /  +996…  /  @username")} maxLength={254} required
            onFocus={mini ? event => {
              const email = event.currentTarget.value;
              if (email !== form.email) update("email", email);
            } : undefined}
            onInput={mini ? event => update("email", event.currentTarget.value) : undefined}
            value={waitlist ? undefined : form.email} onChange={mini ? undefined : event => update("email", event.target.value)}
            aria-invalid={Boolean(errorFor("email") || errorFor("contact"))} aria-describedby={describedBy("email") || describedBy("contact")} />{error("email")}{error("contact")}
        </label>
        {mini && <EmailSuggestions value={form.email} locale={locale} onSelect={address => update("email", address)} />}
        {suggestions.length > 0 && <datalist id="guide-email-domains">
          {suggestions.map(address => <option key={address} value={address} />)}
        </datalist>}
        {!waitlist && <label className="trip-field">{text.wishes}
          <textarea rows={3} maxLength={3000} placeholder={text.placeholder} value={form.preferences} onChange={event => update("preferences", event.target.value)} aria-invalid={Boolean(errorFor("preferences"))} aria-describedby={describedBy("preferences")} />{error("preferences")}
        </label>}
        {mini && <label className="mini-consent">
          <input type="checkbox" checked={marketing} onChange={event => setMarketing(event.target.checked)} />
          <span>{text.consent}</span>
        </label>}
        <div className="trip-verification"><p className="trip-privacy">{text.privacy} <a href={`/${locale}/privacy`} target="_blank" rel="noopener">{text.policy}</a>.</p><Turnstile locale={locale} reset={reset} onToken={setToken} /></div>
        {generalErrors.length > 0 && <ul id={idPrefix + "-errors"} className="trip-errors" role="alert">{generalErrors.map((code) => <li key={code}>{text.errors[code as keyof typeof text.errors] ?? text.errors.unavailable}</li>)}</ul>}
        <button className="trip-submit" type="submit" disabled={sending}>{sending ? text.sending : mini ? text.miniSubmit : waitlist ? text.waitlistSubmit : text.send}</button>
      </fieldset>
      {visibleErrors.length > 0 && <p className="trip-privacy">{text.support}<a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a> · <a href="https://wa.me/996557444225" target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>}
    </form>
  </section>;
}
