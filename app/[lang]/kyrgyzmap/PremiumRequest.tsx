"use client";

import {useState, type FormEvent} from "react";
import type {Locale} from "@/lib/i18n";

const labels = {
  ru: {
    test: "Проверка заявки. Используйте тестовый адрес, например map@example.invalid.",
    terms: "Сохраним заявку в тестовой базе. Без оплаты, писем и подписки.",
    action: "Оставить заявку на год · $14.99",
    privacy: "Конфиденциальность",
    success: "Тестовая заявка на Premium сохранена.",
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
    success: "Your test Premium request has been saved.",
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
    success: "La richiesta di prova per Premium è stata salvata.",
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
    success: "Votre demande de test pour Premium a été enregistrée.",
    wait: "Enregistrement…",
    slow: "Trop de tentatives. Réessayez dans 15 minutes.",
    error: "Enregistrement non confirmé. Réessayez plus tard.",
    contact: "Autres moyens de nous contacter",
  },
};

export default function PremiumRequest({lang, contactUrl}:{lang:Locale;contactUrl:string}) {
  const t = labels[lang];
  const [state, setState] = useState<"idle"|"wait"|"success"|"test"|"slow"|"error">("idle");
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "wait" || state === "success") return;
    const email = new FormData(event.currentTarget).get("email");
    setState("wait");
    try {
      const response = await fetch("/api/map-interest", {
        method:"POST", headers:{"Content-Type":"application/json"}, redirect:"error",
        body:JSON.stringify({email, locale:lang}), signal:AbortSignal.timeout(25000),
      });
      setState(response.status === 204 ? "success" : response.status === 400 ? "test" :
        response.status === 429 ? "slow" : "error");
    } catch { setState("error"); }
  }
  return <form className="mt-email" method="post" action="/api/map-interest" onSubmit={submit} autoComplete="on">
    {state !== "success" && <>
      <label>Email
        <input type="email" name="email" required maxLength={254} inputMode="email" autoComplete="email"
          placeholder="map@example.invalid" autoCorrect="off" autoCapitalize="none" spellCheck={false}
          readOnly={state === "wait"} aria-describedby="premium-test" aria-invalid={state === "test"}
          onChange={()=>{if (state !== "idle") setState("idle");}}/>
      </label>
      {state !== "test" && <p id="premium-test">{t.test}</p>}
      <p>{t.terms} <a href={"/"+lang+"/privacy"}>{t.privacy}</a></p>
      <button type="submit" disabled={state === "wait"}>{state === "wait" ? t.wait : t.action}</button>
    </>}
    <p role="status" id={state === "test" ? "premium-test" : undefined}>
      {state === "idle" || state === "wait" ? "" : t[state]}
    </p>
    <p><a href={contactUrl}>{t.contact} ↗</a></p>
  </form>;
}
