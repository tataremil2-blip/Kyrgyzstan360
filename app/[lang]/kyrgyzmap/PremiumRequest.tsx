"use client";

import {useState, type FormEvent} from "react";
import type {Locale} from "@/lib/i18n";
import ContactNotice from "../ContactNotice";
import Turnstile from "../plan-your-trip/Turnstile";

const labels = {
  ru: {
    test: "Проверка заявки. Используйте тестовый адрес, например map@example.invalid.",
    terms: "Сохраним заявку в тестовой базе. Без оплаты, писем и подписки.",
    action: "Оставить заявку на год · $14.99",
    privacy: "Конфиденциальность",
    testSuccess: "Тестовая заявка на Premium сохранена.",
    success: "Заявка на год Premium сохранена. Условия подтвердим отдельно. Деньги не списаны.",
    invalid: "Проверьте адрес электронной почты.",
    verify: "Пройдите проверку и попробуйте ещё раз.",
    wait: "Сохраняем…",
    slow: "Слишком много попыток. Повторите через 15 минут.",
    error: "Не удалось подтвердить сохранение. Повторите позже.",
    contact: "Другие способы связи",
  },
  en: {
    test: "Test request. Use a test address such as map@example.invalid.",
    terms: "Saved in the test database. No charge, email or subscription.",
    action: "Request one year of Premium · $14.99",
    privacy: "Privacy policy",
    testSuccess: "Your test Premium request has been saved.",
    success: "We’ve received your request for a year of Premium. We’ll confirm the details separately. You haven’t been charged.",
    invalid: "Check your email address.",
    verify: "Complete the verification and try again.",
    wait: "Saving…",
    slow: "Too many attempts. Try again in 15 minutes.",
    error: "We couldn’t confirm that your request was saved. Try again later.",
    contact: "Other ways to get in touch",
  },
  it: {
    test: "Richiesta di prova. Usa un indirizzo di prova come map@example.invalid.",
    terms: "La richiesta viene salvata nel database di prova. Nessun addebito, invio di email o iscrizione.",
    action: "Richiedi un anno di Premium · 14,99 $",
    privacy: "Informativa sulla privacy",
    testSuccess: "La richiesta di prova per Premium è stata salvata.",
    success: "Abbiamo ricevuto la richiesta per un anno di Premium. Ti confermeremo i dettagli a parte. Nessun addebito.",
    invalid: "Controlla il tuo indirizzo email.",
    verify: "Completa la verifica e riprova.",
    wait: "Salvataggio…",
    slow: "Troppi tentativi. Riprova tra 15 minuti.",
    error: "Non è stato possibile confermare il salvataggio. Riprova più tardi.",
    contact: "Altri modi per contattarci",
  },
  fr: {
    test: "Demande de test. Utilisez une adresse de test comme map@example.invalid.",
    terms: "Enregistrement dans la base de test, sans paiement, envoi d’e-mail ni abonnement.",
    action: "Demander un an de Premium · 14,99 $",
    privacy: "Politique de confidentialité",
    testSuccess: "Votre demande de test pour Premium a été enregistrée.",
    success: "Nous avons reçu votre demande pour un an de Premium. Nous confirmerons les détails séparément. Aucun montant n’a été prélevé.",
    invalid: "Vérifiez votre adresse e-mail.",
    verify: "Terminez la vérification et réessayez.",
    wait: "Enregistrement…",
    slow: "Trop de tentatives. Réessayez dans 15 minutes.",
    error: "Enregistrement non confirmé. Réessayez plus tard.",
    contact: "Autres moyens de nous contacter",
  },
};

export default function PremiumRequest({lang, contactUrl, preview}:{lang:Locale;contactUrl:string;preview:boolean}) {
  const t = labels[lang];
  const [state, setState] = useState<"idle"|"wait"|"success"|"invalid"|"verify"|"slow"|"error">("idle");
  const [token,setToken] = useState("");
  const [reset,setReset] = useState(0);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "wait" || state === "success") return;
    if (!preview && !token) return setState("verify");
    const email = new FormData(event.currentTarget).get("email");
    setState("wait");
    try {
      const response = await fetch("/api/map-interest", {
        method:"POST", headers:{"Content-Type":"application/json"}, redirect:"error",
        body:JSON.stringify({email, locale:lang, ...(!preview && {token})}), signal:AbortSignal.timeout(25000),
      });
      setState(response.status === 204 ? "success" : response.status === 400 ? "invalid" :
        response.status === 422 ? "verify" : response.status === 429 ? "slow" : "error");
    } catch { setState("error"); }
    finally {
      if (!preview) { setToken(""); setReset(previous=>previous+1); }
    }
  }
  return <form className="mt-email" method="post" action="/api/map-interest" onSubmit={submit} autoComplete="on">
    {state !== "success" && <>
      <label>Email
        <input type="email" name="email" required maxLength={254} inputMode="email" autoComplete="email"
          placeholder={preview?"map@example.invalid":"you@example.com"} autoCorrect="off" autoCapitalize="none" spellCheck={false}
          readOnly={state === "wait"} aria-describedby={state==="invalid"?"premium-status":"premium-notice"} aria-invalid={state === "invalid"}
          onChange={()=>{if (state !== "idle") setState("idle");}}/>
      </label>
      {preview && state !== "invalid" && <p>{t.test}</p>}
      <p id="premium-notice">{preview?t.terms:<ContactNotice lang={lang}/>} <a href={"/"+lang+"/privacy"}>{t.privacy}</a></p>
      {!preview && <Turnstile action="map_interest" locale={lang} reset={reset} onToken={setToken}/>}
      <button type="submit" disabled={state === "wait"}>{state === "wait" ? t.wait : t.action}</button>
    </>}
    <p role="status" id="premium-status">
      {state === "idle" || state === "wait" || (state === "verify" && token) ? "" :
        preview && state === "invalid" ? t.test : preview && state === "success" ? t.testSuccess : t[state]}
    </p>
    <p><a href={contactUrl}>{t.contact} ↗</a></p>
  </form>;
}
