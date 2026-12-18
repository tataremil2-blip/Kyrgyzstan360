import type {ReactNode, SyntheticEvent} from "react";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import {dayHeading} from "@/lib/trip-pdf/tour-program.mjs";
import tourRoutes from "@/lib/trip-pdf/tour-routes.json";
import presets from "@/lib/travel/guest-routes.json";
import pricing from "@/lib/travel/tour-offers.json";
import "./tours.css";
import MapSheet from "./MapSheet";
import {routesTitle} from "./MapDock";

// Compact card titles. Tour details and booking keep the full published names.
const labels:Record<string,{ru:string;en:string}>={
  "ski-weekend-bishkek":{ru:"Горнолыжные выходные из Бишкека",en:"Ski weekend from Bishkek"},
  "ski-weekend-almaty":{ru:"Горнолыжные выходные из Алматы",en:"Ski weekend from Almaty"},
  "kel-suu-winter-expedition":{ru:"Зимняя экспедиция на Кель-Суу",en:"Frozen Lake Kel-Suu"},
  "enilchek-winter-expedition":{ru:"Энильчек и горячие источники",en:"Enilchek and the hot springs"},
  individual:{ru:"Горы и озёра · индивидуальный тур",en:"Mountains and lakes · private tour"},
  group:{ru:"Групповая экспедиция 4×4",en:"Group 4×4 expedition"}
};
// On short screens the last heading can sit at the very bottom of the sheet.
function revealPrograms({currentTarget}:SyntheticEvent<HTMLDetailsElement>){
  if(currentTarget.open)currentTarget.scrollIntoView({block:"nearest",inline:"nearest"});
}

type Props={lang:"ru"|"en";tour?:TourRoute;day:number;selectDay:(n:number)=>void;
  choose:(id:string)=>void;close:()=>void;custom:()=>void;guidebook?:()=>void;pdf?:ReactNode;status:ReactNode;navigation?:ReactNode;
  applyPreset:(route:(typeof presets)[number])=>void;name:(id:string)=>string};
export default function ReadyTours({lang,tour,day,selectDay,choose,close,custom,guidebook,pdf,status,navigation,applyPreset,name}:Props){
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const season=(summer:boolean)=>summer?t("Summer tours","Летние туры"):t("Winter tours","Зимние туры");
  const summer=(r:TourRoute)=>["individual","group"].includes(r.id);
  const days=(n:number)=>new Intl.NumberFormat(lang,{style:"unit",unit:"day",unitDisplay:"long"}).format(n);
  const offer=tour?pricing[tour.id as keyof typeof pricing]?.[lang]:null;
  const book=new URLSearchParams({trip:tour?.title[lang]||"",duration:String(tour?.days.length||0)});
  if(offer&&"source" in offer&&typeof offer.source==="string")book.set("source",offer.source);
  const title=routesTitle[lang];
  return <MapSheet className="ready-tours" lang={lang} label={tour?.title[lang]||title}>
    <div className="ready-tours-header">
      {tour?<button className="ready-tours-back" onClick={()=>choose("")}>
        <span aria-hidden="true">‹</span> {t("All routes","Все маршруты")}
      </button>:<h2 id="km-tour-title">{title}</h2>}
      <button className="ready-tours-close" onClick={close} aria-label={t("Close routes","Закрыть маршруты")}>×</button>
    </div>
    <div className="ready-tours-body" key={tour?.id||"all"}>
      {!tour?<>
        {[true,false].map(s=><details className="ready-tours-group" onToggle={revealPrograms} key={String(s)}>
          <summary><h3>{season(s)}</h3></summary>
          {tourRoutes.filter(r=>summer(r)===s).map(r=><button className="ready-tour-row ready-commercial" key={r.id} onClick={()=>choose(r.id)}>
            <span className="ready-tour-row-name">{labels[r.id]?.[lang]??r.title[lang]}</span>
            <span className="ready-tour-row-duration">{days(r.days.length)}</span><span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
        </details>)}
        <details className="ready-tours-group" onToggle={revealPrograms}>
          <summary><h3>{t("Our self-drive picks","Рекомендуем для самостоятельной поездки")}</h3></summary>
          {presets.filter(route=>route.recommended).map(route=><button key={route.id} className="ready-tour-row km-choice" onClick={()=>applyPreset(route)}>
            <span className="ready-tour-row-name">{route[lang]}</span>
            <span className="ready-tour-row-duration">{route.ids.map(name).join(" → ")}</span>
            <span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
        </details>
        {guidebook&&<button className="ready-tours-own" aria-haspopup="dialog" onClick={guidebook}>{t("Guidebook routes","Маршруты из гайдбука")} →</button>}
        <button className="ready-tours-own" onClick={custom}>{t("Build my own route","Составить свой маршрут")}</button>
      </>:<>
        <h3 className="ready-tour-title">{tour.title[lang].replace(/ · \d+ (дней|days)$/u,"")}</h3>
        <p className="ready-tour-meta">{season(summer(tour))} · {days(tour.days.length)}</p>
        <div className="ready-tour-actions">
          <a className="ready-tour-cta" href={"/"+lang+(tour.id==="winter-freeride"?"/winter-freeride":"/tours/"+tour.id)}>{t("Itinerary and prices","Программа и цены")}</a>
          {pdf ?? <a className="ready-tour-cta ready-request" href={"/"+lang+"/plan-your-trip?"+book}>{t("Request a booking","Оставить заявку")}</a>}
        </div>
        <div className="ready-tour-days">
          {[-1,...tour.days.map((_,i)=>i)].map(i=><button key={i} aria-pressed={i===day} onClick={()=>selectDay(i)}>{i<0?t("Full route","Весь маршрут"):t("Day ","День ")+(i+1)}</button>)}
        </div>
        {status}
        {tour.days.map((d,i)=>day<0||day===i?<article className="ready-tour-day" key={i}>
          <h4>{t("Day ","День ")+(i+1)} · {dayHeading(d.title[lang])}</h4><p>{d.description[lang]}</p>
        </article>:null)}
        {navigation}
        <div className="ready-tour-notes">{tour.notes.map((n,i)=><p key={i}>{n[lang]}</p>)}</div>
      </>}
    </div>
    {pdf&&offer&&<div className="ready-tour-booking">
      <div className="ready-tour-booking-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
      <a className="ready-tour-booking-cta" href={"/"+lang+"/plan-your-trip?"+book}>{t("Book this tour","Забронировать тур")}</a>
      <p className="ready-tour-booking-note">{t("Dates and final price confirmed on request.","Даты и итоговая цена подтверждаются по запросу.")}</p>
    </div>}
  </MapSheet>
}
