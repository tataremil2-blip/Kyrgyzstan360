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

type Props={lang:"ru"|"en";mode:"guest"|"active"|"expired"|"unavailable";previewLogin:boolean};

export default function SharedTrip({lang,mode,previewLogin}:Props) {
  const ru=lang==="ru", other=ru?"en":"ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const hash=useSyncExternalStore(subscribe,readHash,serverHash);
  const summary=sharedSummary(hash??"");
  const open=mode==="active"&&!!summary;
  useEffect(()=>{
    if(open&&hash)location.replace("/"+lang+"/map"+hash);
  },[open,hash,lang]);

  return <main className="mt shared-trip">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <a href={"/"+other+"/shared-trip"+(summary?hash:"")} lang={other} hrefLang={other}
        aria-label={ru?"English":"Русский"}>{other.toUpperCase()}</a>
    </header>
    {hash===null||open ? <p role="status">{t("Opening itinerary…","Открываем маршрут…")}</p>
      : !summary ? <section className="mt-title">
        <h1>{t("Incomplete trip link","Ссылка на маршрут неполная")}</h1>
        <p role="alert">{t("Ask the sender to copy and send the link again.","Попросите отправителя скопировать и отправить ссылку ещё раз.")}</p>
        <a className="mt-link" href={"/"+lang+"/map"}>{t("Open map","Открыть карту")} →</a>
      </section>
      : <div className="shared-itinerary">
        <section className="shared-cover">
          <Image loading="eager" src="/journeys/12-days/winding-mountain-road.jpeg" fill
            sizes="(max-width: 800px) 100vw, (max-width: 1200px) 50vw, 580px" alt=""/>
          <div>
            <span>KyrgyzMap</span>
            <h1>{t("Someone shared a trip through Kyrgyzstan with you!","С вами поделились путешествием по Кыргызстану!")}</h1>
            <dl>
              {summary.days!=null&&<div><dt>{t("Days","Дней")}</dt><dd>{summary.days}</dd></div>}
              <div><dt>{t("Stops","Остановок")}</dt><dd>{summary.count}</dd></div>
              {summary.km!=null&&<div><dt>{t("Distance","Расстояние")}</dt><dd>{summary.km.toLocaleString(ru?"ru-RU":"en-GB")} {t("km","км")}</dd></div>}
            </dl>
          </div>
        </section>
        <section className="mt-login">
          {mode==="unavailable" ? <>
            <h2>{t("Map access is temporarily unavailable","Пока не удалось проверить доступ к карте")}</h2>
            <p role="alert">{t("Try opening the link again in a few minutes.","Попробуйте открыть ссылку через несколько минут.")}</p>
          </> : mode==="expired" ? <>
            <h2>{t("Your Premium access has ended","Срок доступа к Premium истёк")}</h2>
            <p>{t("Renew access to the full map, then reopen this link to view the trip.","Чтобы увидеть поездку, продлите доступ к полной карте и откройте эту ссылку снова.")}</p>
            <a className="mt-link" href={"/"+lang+"/kyrgyzmap"}>{t("Explore KyrgyzMap Premium","О KyrgyzMap Premium")} →</a>
          </> : <>
            <h2>{t("Sign in to open the trip","Войдите, чтобы открыть маршрут")}</h2>
            <p>{t("See the stops on the map, save your own copy, estimate costs and download a PDF.",
              "Посмотрите остановки на карте, сохраните свою копию, рассчитайте бюджет и скачайте PDF.")}</p>
            <p>{t("The first time you verify your email you get one free month of Premium. No automatic renewal.",
              "При первом подтверждении почты вы получите месяц Premium бесплатно. Без автопродления.")}</p>
            <EmailLogin key={hash} ru={ru} next={hash} previewLogin={previewLogin}/>
          </>}
        </section>
      </div>}
  </main>;
}
