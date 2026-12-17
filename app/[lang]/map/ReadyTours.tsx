import type {ReactNode} from "react";
import {dayHeading,tourRoutes,type TourRoute} from "@/lib/trip-pdf/tour-routes";
import pricing from "@/lib/travel/tour-offers.json";
import "./tours.css";
import MapSheet from "./MapSheet";
import {routesTitle} from "./MapDock";

type Props={lang:"ru"|"en";tour?:TourRoute;day:number;selectDay:(n:number)=>void;
  choose:(id:string)=>void;close:()=>void;custom:()=>void;guidebook:()=>void;pdf:ReactNode;status:ReactNode};
export default function ReadyTours({lang,tour,day,selectDay,choose,close,custom,guidebook,pdf,status}:Props){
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
      <h2 id="km-tour-title">{title}</h2>
      <button className="ready-tours-close" onClick={close} aria-label={t("Close routes","Закрыть маршруты")}>×</button>
    </div>
    <div className="ready-tours-body" key={tour?.id||"all"}>
      {!tour?<><button className="ready-tours-own" aria-haspopup="dialog" onClick={guidebook}>{t("Guidebook routes","Маршруты из гайдбука")} →</button>
        {[false,true].map(s=><section className="ready-tours-group" key={String(s)}>
          <h3>{season(s)}</h3>
          {tourRoutes.filter(r=>summer(r)===s).map(r=><button className="ready-tour-row" key={r.id} onClick={()=>choose(r.id)}>
            <span className="ready-tour-row-name">{r.title[lang]}</span>
            <span className="ready-tour-row-duration">{days(r.days.length)}</span><span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
        </section>)}
        <button className="ready-tours-own" onClick={custom}>{t("Build my own route","Составить свой маршрут")}</button>
      </>:<>
        <button className="ready-tours-back" onClick={()=>choose("")}>{t("All routes","Все маршруты")}</button>
        <h3 className="ready-tour-title">{tour.title[lang]}</h3>
        <p className="ready-tour-meta">{season(summer(tour))} · {days(tour.days.length)}</p>
        <div className="ready-tour-actions">
          <a className="ready-tour-cta" href={"/"+lang+(tour.id==="winter-freeride"?"/winter-freeride":"/tours/"+tour.id)}>{t("Explore this tour","Изучить тур")}</a>
          {pdf}
        </div>
        <div className="ready-tour-days">
          {[-1,...tour.days.map((_,i)=>i)].map(i=><button key={i} aria-pressed={i===day} onClick={()=>selectDay(i)}>{i<0?t("Full route","Весь маршрут"):t("Day ","День ")+(i+1)}</button>)}
        </div>
        {status}
        {tour.days.map((d,i)=>day<0||day===i?<article className="ready-tour-day" key={i}>
          <h4>{t("Day ","День ")+(i+1)} · {dayHeading(d.title[lang])}</h4><p>{d.description[lang]}</p>
        </article>:null)}
        <div className="ready-tour-notes">{tour.notes.map((n,i)=><p key={i}>{n[lang]}</p>)}</div>
      </>}
    </div>
    {offer&&<div className="ready-tour-booking">
      <div className="ready-tour-booking-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
      <a className="ready-tour-booking-cta" href={"/"+lang+"/plan-your-trip?"+book}>{t("Book this tour","Забронировать тур")}</a>
      <p className="ready-tour-booking-note">{t("Dates and final price confirmed on request.","Даты и итоговая цена подтверждаются по запросу.")}</p>
    </div>}
  </MapSheet>
}
