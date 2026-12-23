"use client";
import SiteMark from "@/app/[lang]/SiteMark";
import {useEffect,useState,useSyncExternalStore} from "react";
import {messengerPlan} from "@/lib/travel/messenger-link.mjs";
import type {SharedOverview} from "@/lib/travel/shared-overview";
import InvitationMap from "./InvitationMap";
import EmailLogin from "../my-travel/EmailLogin";
import {sharedSummary} from "./links.mjs";

function subscribe(notify:()=>void) {
  window.addEventListener("hashchange",notify);
  return ()=>window.removeEventListener("hashchange",notify);
}
const readHash=()=>window.location.hash;
const serverHash=():string|null=>null;

type Props={
  lang:"ru"|"en"|"it"|"fr";
  mode:"guest"|"active"|"expired"|"unavailable";
  previewLogin:boolean;
  code?:string;
  overview:SharedOverview|null;
};

export default function SharedTrip({lang,mode,previewLogin,code,overview}:Props) {
  const fragment=useSyncExternalStore(subscribe,readHash,serverHash);
  const hash=code===undefined ? fragment : messengerPlan(code);
  // A new invitation in the same tab must not inherit a previous plan or form.
  return <InvitationView key={hash} lang={lang} mode={mode} code={code} hash={hash}
    overview={overview} previewLogin={previewLogin}/>;
}

function InvitationView({lang,mode,code,overview,previewLogin,hash}:Props & {hash:string|null}) {
  const t=(en:string,ru:string,it:string,fr:string)=>({en,ru,it,fr})[lang];
  const summary=sharedSummary(hash??"");
  const open=mode==="active"&&!!summary;
  const [view,setView]=useState(overview);
  const [failed,showError]=useState(false);
  const [login,showLogin]=useState(false);
  const [expanded,expand]=useState(false);
  const legacy=code===undefined;
  const valid=!!summary;
  useEffect(()=>{
    if(!hash||!valid)return;
    if(open){
      location.replace("/"+lang+"/map"+hash);
      return;
    }
    if(!legacy)return;
    const controller=new AbortController();
    const timer=window.setTimeout(()=>{controller.abort();showError(true)},15000);
    fetch("/api/shared-overview",{method:"POST",body:hash,cache:"no-store",referrerPolicy:"no-referrer",
      headers:{"Content-Type":"text/plain;charset=UTF-8"},signal:controller.signal})
      .then(res=>res.ok&&!res.redirected?res.json():Promise.reject())
      .then(data=>{if(!controller.signal.aborted)setView(data)})
      .catch(()=>{if(!controller.signal.aborted)showError(true)})
      .finally(()=>window.clearTimeout(timer));
    return ()=>{window.clearTimeout(timer);controller.abort()};
  },[open,hash,lang,valid,legacy]);

  function invitePath(target:string) {
    if (!legacy) return "/"+target+"/r"+(code?"?p="+code:"");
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

  const header=<header className="shared-bar">
    <a href={"/"+lang}><SiteMark/></a>
    <div>{(["en","ru","it","fr"] as const).filter(other=>other!==lang).map(other=>
      <a key={other} href={invitePath(other)} lang={other} hrefLang={other}>{other.toUpperCase()}</a>)}</div>
  </header>;
  if(hash===null||open||(legacy&&summary&&!view&&!failed))return <main className="mt shared-trip">{header}
    <p role="status">{t("Opening itinerary…","Открываем маршрут…","Apertura dell’itinerario…","Ouverture de l’itinéraire…")}</p>
  </main>;
  if(!summary||!view)return <main className="mt shared-trip">{header}
    <section className="mt-title">
      <h1>{t("Unable to open this itinerary","Не удалось открыть маршрут","Impossibile aprire questo itinerario","Impossible d’ouvrir cet itinéraire")}</h1>
      <p role="alert">{t("Try the full link from the original message or ask for a new one.","Откройте ссылку целиком из исходного сообщения или попросите отправителя поделиться маршрутом ещё раз.","Apri il link completo dal messaggio originale o chiedi un nuovo link.","Ouvrez le lien complet du message d’origine ou demandez un nouveau lien.")}</p>
      <a className="mt-link" href={"/"+lang+"/map"}>{t("Open map","Открыть карту","Apri mappa","Ouvrir la carte")} →</a>
    </section>
  </main>;

  const features=[
    t("Day-by-day itinerary","Программа по дням","Programma giorno per giorno","Programme jour par jour"),
    t("Overnight stops and Booking.com links","Ночёвки и ссылки на Booking.com","Pernottamenti e link a Booking.com","Nuitées et liens Booking.com"),
    t("All stops and their exact locations","Все остановки и точные координаты","Tutte le tappe e le coordinate esatte","Toutes les étapes et leurs coordonnées"),
    t("Trip cost calculator","Калькулятор поездки","Calcolatore delle spese","Calcul du budget du voyage"),
    t("Itinerary and cost estimate in PDF","Маршрут и смета в PDF","Itinerario e preventivo in PDF","Itinéraire et budget en PDF")
  ];
  const offer=t("First month free. No card required.","Первый месяц бесплатно. Без банковской карты.","Primo mese gratuito, senza carta di credito.","Premier mois gratuit, sans carte bancaire.");
  return <main className="km shared-trip">
    <div className="km-stage shared-stage">
      {header}
      <InvitationMap view={view} lang={lang}/>
    </div>
    <section className="mt shared-itinerary" aria-label={t("Shared trip","Маршрут по ссылке","Itinerario condiviso","Itinéraire partagé")}>
      {login ? <div className="mt-login shared-body" key="login">
        <button className="shared-back" onClick={()=>showLogin(false)}>← {t("Back to the route","К обзору маршрута","Torna all’itinerario","Retour à l’itinéraire")}</button>
        <h1>{t("Open the full itinerary","Открыть полный маршрут","Apri l’itinerario completo","Accéder à l’itinéraire complet")}</h1>
        <p>{t("Enter your email and confirm sign-in from the email. This trip will open automatically.","Укажите почту и подтвердите вход по ссылке из письма. Этот маршрут откроется автоматически.","Inserisci la tua email e conferma l’accesso dal messaggio. Questo itinerario si aprirà automaticamente.","Saisissez votre e-mail et confirmez votre connexion depuis le message reçu. Cet itinéraire s’ouvrira automatiquement.")}</p>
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

      </div> : <div className="shared-body" key="summary">
        <div className="shared-kicker"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="5" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="M8 5h10a3.5 3.5 0 0 1 0 7H6a3.5 3.5 0 0 0 0 7h10"/></svg>KyrgyzMap</div>
        <h1>{t("Someone shared a trip with you","С вами поделились маршрутом","Hanno condiviso un itinerario con te","On a partagé un itinéraire avec vous")}</h1>
        <dl>
          {summary.days!=null&&<div><dt>{t("Days","Дней", "Giorni", "Jours")}</dt><dd>{summary.days}</dd></div>}
          <div><dt>{t("Stops","Остановок", "Tappe", "Étapes")}</dt><dd>{summary.count}</dd></div>
          {summary.km!=null&&<div><dt>{t("Distance","Расстояние", "Distanza", "Distance")}</dt><dd>{summary.km.toLocaleString(lang)} {t("km","км", "km", "km")}</dd></div>}
        </dl>
        <button className="shared-toggle" aria-expanded={expanded} aria-controls="shared-features" onClick={()=>expand(!expanded)}>
          {t("What’s in the full itinerary","Что входит в полный маршрут","Cosa include l’itinerario completo","Contenu de l’itinéraire complet")}
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 6 5 5 5-5"/></svg>
        </button>
        <ul id="shared-features">{features.map(label=><li key={label}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>
          </svg>
          {label}
        </li>)}</ul>
      </div>}
      {!login&&<div className="shared-actions">
        {mode==="unavailable" ? <>
          <h2>{t("Map access is temporarily unavailable","Пока не удалось проверить доступ к карте", "Accesso alla mappa temporaneamente non disponibile", "Accès à la carte temporairement indisponible")}</h2>
          <p role="alert">{t("Try opening the link again in a few minutes.","Попробуйте открыть ссылку через несколько минут.", "Riprova ad aprire il link tra qualche minuto.", "Réessayez d’ouvrir le lien dans quelques minutes.")}</p>
        </> : mode==="expired" ? <>
          <h2>{t("Your Premium access has ended","Срок доступа к Premium истёк", "L’accesso Premium è terminato", "Votre accès Premium a expiré")}</h2>
          <p>{t("Renew access to the full map, then reopen this link to view the trip.","Чтобы увидеть поездку, продлите доступ к полной карте и откройте эту ссылку снова.", "Rinnova l’accesso alla mappa completa, poi riapri il link per vedere il viaggio.", "Renouvelez votre accès à la carte complète, puis rouvrez ce lien pour consulter le voyage.")}</p>
          <a className="mt-link" href={"/"+lang+"/kyrgyzmap"}>{t("Explore KyrgyzMap Premium","О KyrgyzMap Premium", "Scopri KyrgyzMap Premium", "Découvrir KyrgyzMap Premium")} →</a>
        </> : <>
          <button className="mt-primary" onClick={()=>showLogin(true)}>
            {t("Open the full itinerary for free","Открыть полный маршрут бесплатно","Apri gratis l’itinerario completo","Voir l’itinéraire complet gratuitement")} <span aria-hidden="true">→</span>
          </button>
          <p>{offer}</p>
        </>}
      </div>}
    </section>
  </main>;
}
