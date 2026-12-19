"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLocale } from "@/app/LocaleProvider";
import type { MiniGuideMode } from "@/lib/email-leads/mini-guide-config";
import { miniGuideRoutes } from "@/lib/email-leads/mini-guide-routes";
import { validEmail } from "@/lib/email-leads/validation";
import { cookieConsentEvent } from "./browser-preferences";
import Turnstile from "./plan-your-trip/Turnstile";
import styles from "./mini-guide.module.css";

const shownKey = "k360-mini-guide-shown";
const copy = {
  ru: {
    title: "Бесплатный мини-гид по Кыргызстану",
    offer: "Мини-гид Эмиля «Кыргызстан за 8 дней»",
    open: "Получить бесплатно",
    close: "Закрыть",
    intro: "В PDF — 8 дней от Бишкека до Кёль-Суу и обратно, карта и места для ночёвок. В конце — план на два дня в Бишкеке и Ала-Арче. Ещё два маршрута ниже.",
    optIn: "Хочу получать спецпредложения Kyrgyzstan360 по почте. Подтвержу подписку отдельно.",
    email: "Электронная почта",
    send: "Получить гид и маршруты на почту",
    sending: "Отправляем…",
    privacy: "Как мы используем ваш email",
    preview: "Предпросмотр. Можно оставить поле пустым. Адрес не сохраняется, письма и подписка отключены.",
    see: "Открыть гид и маршруты",
    pdf: "Скачать мини-гид в PDF",
    direct: "Открыть гид и маршруты без отправки",
    sent: "Проверьте почту. В письме есть мини-гид и оба маршрута.",
    confirm: "Если вы ещё не подписаны, подтвердите подписку по ссылке в письме в течение 48 часов.",
    partial: "Не удалось оформить подписку. Мини-гид отправили.",
    errors: {
      email: "Проверьте адрес электронной почты.",
      challenge: "Пройдите проверку перед отправкой.",
      rate: "Слишком много попыток. Попробуйте через 10 минут.",
      unavailable: "Не удалось подтвердить отправку. Попробуйте ещё раз или получите материалы без письма.",
    },
  },
  en: {
    title: "Free Kyrgyzstan mini-guide",
    offer: "Emil’s eight-day guide to Kyrgyzstan",
    open: "Get it free",
    close: "Close",
    intro: "Emil’s eight-day loop to Kel-Suu includes a map and overnight stops. The PDF also covers two days in Bishkek and Ala-Archa. Explore two more routes below.",
    optIn: "Email me special offers from Kyrgyzstan360. I’ll confirm my subscription separately.",
    email: "Email address",
    send: "Email me the guide and routes",
    sending: "Sending…",
    privacy: "How we use your email",
    preview: "Preview only. You can leave the field blank. We won’t store your email, send mail or sign you up.",
    see: "View the guide and routes",
    pdf: "Download the mini-guide PDF",
    direct: "Open the guide and routes without email",
    sent: "Check your inbox for your mini-guide and both routes.",
    confirm: "If you’re new to the list, use the link in the email to confirm within 48 hours.",
    partial: "We sent your guide but couldn’t process the subscription.",
    errors: {
      email: "Check your email address.",
      challenge: "Complete the verification before sending.",
      rate: "Too many attempts. Try again in 10 minutes.",
      unavailable: "We couldn’t confirm delivery. Please try again or open the materials here.",
    },
  },
};

type Result = "direct" | "ready" | "confirm" | "partial";
type Problem = keyof typeof copy.en.errors;

function openGuide(node: HTMLDialogElement | null) {
  if (!node || node.open) return;
  node.showModal();
  try { sessionStorage.setItem(shownKey, "1"); } catch { /* Manual access still works. */ }
}

export default function MiniGuideDialog({ mode }: { mode: MiniGuideMode }) {
  const { locale } = useLocale();
  const text = copy[locale];
  const routes = miniGuideRoutes(locale);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [problem, setProblem] = useState<Problem>();
  const [result, setResult] = useState<Result>();
  const [sending, setSending] = useState(false);
  const download = useRef<HTMLAnchorElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const live = mode === "live";
  const showMaterials = mode === "download" || !!result;
  const pdf = "/api/guide/request?lang=" + locale;

  useEffect(() => {
    if (mode === "download") return;
    let timer: number;
    function schedule() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        try { if (sessionStorage.getItem(shownKey)) return; } catch { return; }
        if (document.hidden || document.activeElement !== document.body ||
            document.querySelector(".cookie-consent, dialog[open], [aria-modal=true], .k360-mobile-menu[open]")) return;
        openGuide(dialog.current);
        setOpen(true);
      }, 12000);
    }
    schedule();
    window.addEventListener(cookieConsentEvent, schedule);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(cookieConsentEvent, schedule);
    };
  }, [mode]);

  useEffect(() => {
    if (result && dialog.current?.open) {
      dialog.current.scrollTop = 0;
      download.current?.focus({ preventScroll: true });
    }
  }, [result]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const marketing = data.has("marketing");
    if ((live || email) && !validEmail(email)) {
      setProblem("email");
      form.querySelector("input")?.focus();
      return;
    }
    if (!live) {
      // Demo addresses never leave the browser.
      setResult("ready");
      return;
    }
    if (!token) return setProblem("challenge");
    setSending(true);
    setProblem(undefined);
    try {
      const response = await fetch("/api/guide/request", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, locale, marketing, token }),
        signal: AbortSignal.timeout(30000),
      });
      const reply = await response.json();
      if (response.status === 201 && reply?.sent === true) {
        setResult(!marketing ? "ready" : reply.offers === true ? "confirm" : "partial");
      } else {
        setProblem(["email", "rate", "challenge"].includes(reply?.code) ? reply.code : "unavailable");
      }
    } catch {
      setProblem("unavailable");
    } finally {
      setSending(false);
      setToken("");
      setReset(value => value + 1);
    }
  }

  return <aside className={"k360-container " + styles.offer} id="mini-guide">
    <button className={styles.trigger} type="button" aria-haspopup="dialog"
      onClick={() => { openGuide(dialog.current); setOpen(true); }}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        <path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17" />
      </svg>
      <strong>{text.offer}</strong>
      <span>{text.open} <span aria-hidden="true">→</span></span>
    </button>

    <dialog className={styles.popup} ref={dialog} aria-labelledby="mini-guide-heading" aria-describedby="mini-guide-intro"
      onClose={() => { setOpen(false); setToken(""); setBlocked(false); setProblem(undefined); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.content}>
        <button type="button" className={styles.close} aria-label={text.close} onClick={() => dialog.current?.close()}>×</button>
        <h2 id="mini-guide-heading">{text.title}</h2>
        <p id="mini-guide-intro">{text.intro}</p>
        {showMaterials ? <>
          {live && result !== "direct" && <p role="status">{result === "partial" ? text.partial : text.sent} {result === "confirm" && text.confirm}</p>}
          <a ref={download} className={"k360-primary-button " + styles.submit} href={pdf} download>{text.pdf} ↓</a>
          <div className={styles.route}>
            <strong>{locale === "ru" ? "Маршрут Эмиля на 8 дней" : "Emil’s eight-day itinerary"}</strong>
            <a href={"/" + locale + "/map?tour=highland-loop"}>{locale === "ru" ? "Открыть на карте" : "Open on the map"} →</a>
            <a href={"/" + locale + "/tours/highland-loop"}>{locale === "ru" ? "Посмотреть программу тура" : "View the tour itinerary"} →</a>
          </div>
          {routes.map(route => <div key={route.path} className={styles.route}>
            <a href={route.path}>{route.name} →</a>
            <strong>{route.stops}</strong>
            <p>{route.note}</p>
          </div>)}
        </> : <>
          <ol className={styles.routes}>{routes.map(route => <li key={route.path}>{route.name}</li>)}</ol>
          {open && <form method="post" onSubmit={submit} noValidate>
            <fieldset disabled={sending}>
              <label className={styles.email}>{text.email}
                <input type="email" name="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false}
                  placeholder="name@example.com" required={live} maxLength={254} aria-invalid={problem === "email"}
                  aria-describedby={problem === "email" ? "mini-email-error" : !live ? "mini-preview" : undefined} />
              </label>
              {!live && <small id="mini-preview">{text.preview}</small>}
              <label className={styles.optIn}><input type="checkbox" name="marketing" />{text.optIn}</label>
              {live && <Turnstile action="mini_guide" locale={locale} onToken={setToken} onBlocked={setBlocked} reset={reset} />}
              {problem && <p id="mini-email-error" role="alert">{text.errors[problem]}</p>}
              {(blocked || problem === "unavailable" || problem === "rate") &&
                <button type="button" className={styles.direct} onClick={() => setResult("direct")}>{text.direct}</button>}
              <button type="submit" disabled={blocked} className={"k360-primary-button " + styles.submit}>{sending ? text.sending : live ? text.send : text.see}</button>
              <a href={"/" + locale + "/privacy#mini-guide"} target="_blank" rel="noopener" className={styles.privacy}>{text.privacy}</a>
            </fieldset>
          </form>}
        </>}
      </div>
    </dialog>
  </aside>;
}
