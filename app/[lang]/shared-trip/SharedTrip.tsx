"use client";
import SiteMark from "@/app/[lang]/SiteMark";
import {useEffect,useSyncExternalStore} from "react";
import Image from "next/image";
import EmailLogin from "../my-travel/EmailLogin";
import {sharedSummary} from "./links.mjs";

function subscribe(notify:()=>void) {
  window.addEventListener("hashchange",notify);
  return ()=>window.removeEventListener("hashchange",notify);
}
const readHash=()=>window.location.hash;
const serverHash=():string|null=>null;

type Props={lang:"ru" | "en" | "it" | "fr";mode:"guest"|"active"|"expired"|"unavailable";previewLogin:boolean};

export default function SharedTrip({lang,mode,previewLogin}:Props) {
  const ru=lang==="ru";
  const t=(en:string,russian:string, it: string, fr: string)=>lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  const hash=useSyncExternalStore(subscribe,readHash,serverHash);
  const summary=sharedSummary(hash??"");
  const open=mode==="active"&&!!summary;
  useEffect(()=>{
    if(open&&hash)location.replace("/"+lang+"/map"+hash);
  },[open,hash,lang]);

  return <main className="mt shared-trip">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <div>{(["en","ru","it","fr"] as const).filter(other=>other!==lang).map(other=>
        <a key={other} href={"/"+other+"/shared-trip"+(summary?hash:"")} lang={other} hrefLang={other}> {other.toUpperCase()} </a>)}</div>
    </header>
    {hash===null||open ? <p role="status">{t("Opening itinerary…","Открываем маршрут…", "Apertura dell’itinerario…", "Ouverture de l’itinéraire…")}</p>
      : !summary ? <section className="mt-title">
        <h1>{t("Incomplete trip link","Ссылка на маршрут неполная", "Link del viaggio incompleto", "Lien de voyage incomplet")}</h1>
        <p role="alert">{t("Ask the sender to copy and send the link again.","Попросите отправителя скопировать и отправить ссылку ещё раз.", "Chiedi a chi ti ha inviato il link di copiarlo e mandartelo di nuovo.", "Demandez à l’expéditeur de copier le lien et de vous le renvoyer.")}</p>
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
          </>}
        </section>
      </div>}
  </main>;
}
