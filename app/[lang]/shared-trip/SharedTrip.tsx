"use client";
import SiteMark from "@/app/[lang]/SiteMark";
import {useEffect,useState,useSyncExternalStore} from "react";
import Image from "next/image";
import EmailLogin from "../my-travel/EmailLogin";
import {sharedSummary} from "./links.mjs";

function subscribe(notify:()=>void) {
  window.addEventListener("hashchange",notify);
  return ()=>window.removeEventListener("hashchange",notify);
}
const readHash=()=>window.location.hash;
const serverHash=():string|null=>null;

type Props={lang:"ru" | "en" | "it" | "fr";mode:"guest"|"active"|"expired"|"unavailable";previewLogin:boolean;plan?:{hash:string;code:string}};

export default function SharedTrip({lang,mode,previewLogin,plan}:Props) {
  const ru=lang==="ru";
  const t=(en:string,russian:string, it: string, fr: string)=>lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  const fragment=useSyncExternalStore(subscribe,readHash,serverHash);
  const hash=plan?.hash ?? fragment;
  const summary=sharedSummary(hash??"");
  function invitePath(target:string) {
    if (plan) return "/"+target+"/r"+(plan.code?"?p="+plan.code:"");
    return "/"+target+"/shared-trip"+(summary?hash:"");
  }
  const [copyNotice,setCopyNotice]=useState("");
  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(window.location.origin+invitePath(lang));
      setCopyNotice(t("Link copied. Paste it in your browser.","Ссылка скопирована. Вставьте её в браузер.","Link copiato. Incollalo nel browser.","Lien copié. Collez-le dans votre navigateur."));
    } catch {
      setCopyNotice(t("Copy the link from the address bar.","Скопируйте ссылку из адресной строки.","Copia il link dalla barra degli indirizzi.","Copiez le lien dans la barre d’adresse."));
    }
  }
  const open=mode==="active"&&!!summary;
  useEffect(()=>{
    if(open&&hash)location.replace("/"+lang+"/map"+hash);
  },[open,hash,lang]);

  return <main className="mt shared-trip">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <div>{(["en","ru","it","fr"] as const).filter(other=>other!==lang).map(other=>
        <a key={other} href={invitePath(other)} lang={other} hrefLang={other}> {other.toUpperCase()} </a>)}</div>
    </header>
    {hash===null||open ? <p role="status">{t("Opening itinerary…","Открываем маршрут…", "Apertura dell’itinerario…", "Ouverture de l’itinéraire…")}</p>
      : !summary ? <section className="mt-title">
        <h1>{t("Incomplete trip link","Ссылка на маршрут неполная", "Link del viaggio incompleto", "Lien de voyage incomplet")}</h1>
        <p role="alert">{t("Open the full link from the original message or ask the sender to share it again.","Откройте ссылку целиком из исходного сообщения или попросите отправителя поделиться маршрутом ещё раз.", "Apri il link completo nel messaggio originale o chiedi di inviarlo di nuovo.", "Ouvrez le lien complet dans le message d’origine ou demandez à l’expéditeur de vous le renvoyer.")}</p>
        <a className="mt-link" href={"/"+lang+"/map"}>{t("Open map","Открыть карту", "Apri mappa", "Ouvrir la carte")} →</a>
      </section>
      : <div className="shared-itinerary">
        <section className="shared-cover">
          <Image loading="eager" src="/journeys/12-days/winding-mountain-road.jpeg" fill
            sizes="(max-width: 800px) 100vw, (max-width: 1200px) 50vw, 580px" alt=""/>
          <div>
            <span>KyrgyzMap</span>
            <h1>{t("Someone shared a trip through Kyrgyzstan with you!","С вами поделились путешествием по Кыргызстану!", "Qualcuno ha condiviso con te un viaggio in Kirghizistan!", "On a partagé avec vous un voyage au Kirghizistan !")}</h1>
            <dl>
              {summary.days!=null&&<div><dt>{t("Days","Дней", "Giorni", "Jours")}</dt><dd>{summary.days}</dd></div>}
              <div><dt>{t("Stops","Остановок", "Tappe", "Étapes")}</dt><dd>{summary.count}</dd></div>
              {summary.km!=null&&<div><dt>{t("Distance","Расстояние", "Distanza", "Distance")}</dt><dd>{summary.km.toLocaleString(ru ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-GB")} {t("km","км", "km", "km")}</dd></div>}
            </dl>
          </div>
        </section>
        <section className="mt-login">
          {mode==="unavailable" ? <>
            <h2>{t("Map access is temporarily unavailable","Пока не удалось проверить доступ к карте", "Accesso alla mappa temporaneamente non disponibile", "Accès à la carte temporairement indisponible")}</h2>
            <p role="alert">{t("Try opening the link again in a few minutes.","Попробуйте открыть ссылку через несколько минут.", "Riprova ad aprire il link tra qualche minuto.", "Réessayez d’ouvrir le lien dans quelques minutes.")}</p>
          </> : mode==="expired" ? <>
            <h2>{t("Your Premium access has ended","Срок доступа к Premium истёк", "L’accesso Premium è terminato", "Votre accès Premium a expiré")}</h2>
            <p>{t("Renew access to the full map, then reopen this link to view the trip.","Чтобы увидеть поездку, продлите доступ к полной карте и откройте эту ссылку снова.", "Rinnova l’accesso alla mappa completa, poi riapri il link per vedere il viaggio.", "Renouvelez votre accès à la carte complète, puis rouvrez ce lien pour consulter le voyage.")}</p>
            <a className="mt-link" href={"/"+lang+"/kyrgyzmap"}>{t("Explore KyrgyzMap Premium","О KyrgyzMap Premium", "Scopri KyrgyzMap Premium", "Découvrir KyrgyzMap Premium")} →</a>
          </> : <>
            <h2>{t("Sign in to open the trip","Войдите, чтобы открыть маршрут", "Accedi per aprire il viaggio", "Connectez-vous pour ouvrir le voyage")}</h2>
            <p>{t("See the stops on the map, save your own copy, estimate costs and download a PDF.",
              "Посмотрите остановки на карте, сохраните свою копию, рассчитайте бюджет и скачайте PDF.", "Vedi le tappe sulla mappa, salva una copia, calcola i costi e scarica il PDF.", "Consultez les étapes sur la carte, enregistrez une copie, estimez les coûts et téléchargez le PDF.")}</p>
            <p>{t("The first time you verify your email you get one free month of Premium. No automatic renewal.",
              "При первом подтверждении почты вы получите месяц Premium бесплатно. Без автопродления.", "Alla prima conferma dell’email ricevi un mese gratuito di Premium. Nessun rinnovo automatico.", "La première confirmation de votre adresse e-mail vous offre un mois de Premium, sans renouvellement automatique.")}</p>
            <EmailLogin key={hash} lang={lang} next={hash} previewLogin={previewLogin}/>
            <details className="invite-help">
              <summary>{t("Opening from WhatsApp or Telegram?", "Открыли из WhatsApp или Telegram?", "Hai aperto il link da WhatsApp o Telegram?", "Lien ouvert dans WhatsApp ou Telegram ?")}</summary>
              <p>{t(
                "If you’re already signed in elsewhere, copy the link and paste it into that browser. Otherwise, enter your email above and confirm sign-in from the email within 15 minutes.",
                "Если уже входили в карту, скопируйте ссылку и откройте её в том же браузере. Если входите впервые, укажите почту выше и подтвердите вход по ссылке из письма в течение 15 минут.",
                "Se hai già effettuato l’accesso, copia il link e aprilo nello stesso browser. Altrimenti inserisci la tua email qui sopra e conferma l’accesso dal messaggio entro 15 minuti.",
                "Si vous avez déjà ouvert une session, copiez le lien dans le même navigateur. Sinon, saisissez votre e-mail ci-dessus et confirmez votre connexion dans les 15 minutes depuis le message reçu."
              )}</p>
              <button type="button" className="mt-link" onClick={copyInvite}>{t("Copy itinerary link","Скопировать ссылку на маршрут","Copia il link dell’itinerario","Copier le lien de l’itinéraire")}</button>
              <p role="status">{copyNotice}</p>
            </details>
          </>}
        </section>
      </div>}
  </main>;
}
