import {useId, useState, type ReactNode} from "react";
import type {itineraryDays} from "@/lib/travel/itinerary-days.mjs";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import {dayHeading} from "@/lib/trip-pdf/tour-program.mjs";
import type {ActiveCatalog} from "../map/active-catalog";
import {Overnight} from "../map/ReadyTours";
import Guidebook from "../map/Guidebook";
import "./itinerary.css";

type Props = {
  lang:"ru" | "en" | "it" | "fr"; title:string; count:string; ids:string[]; name:(id:string)=>string;
  guide?:ActiveCatalog["guides"][number]; tour?:TourRoute;
  days:ReturnType<typeof itineraryDays>; selected:number; select:(index:number)=>void;
  pdf:ReactNode; google:ReactNode; clear:()=>void; confirmation:ReactNode;
  message:string; fromFile?:boolean; planner?:ReactNode; stop:(index:number)=>ReactNode;
};

export default function Itinerary({lang,title,count,ids,name,guide,tour,days,selected,select,
  pdf,google,clear,confirmation,message,fromFile,planner,stop}:Props) {
  const ru=lang==="ru";
  const uid=useId();
  const [showLinks,toggleLinks]=useState(false);
  const openLinks=!!google&&showLinks;
  const myRoute=fromFile?(ru?"Маршрут из файла":lang === "fr" ? "Itinéraire importé" : lang === "it" ? "Itinerario da file" : "Route from file"):(ru?"Мой маршрут":lang === "fr" ? "Mon itinéraire" : lang === "it" ? "Il mio itinerario" : "My route");
  return <section className="km-itinerary" aria-label={myRoute}>
    <div className="km-itinerary-title">
      {title&&<small>{myRoute}</small>}
      <h2>{title||myRoute}</h2>
      <span>{count}</span>
    </div>
    <div className="km-itinerary-actions">
      {pdf}
      <button type="button" className="km-soft" disabled={!google} aria-expanded={openLinks}
        aria-controls={uid+"-google"} onClick={()=>toggleLinks(!openLinks)}>
        {ru?"Открыть в":lang === "fr" ? "Ouvrir dans" : lang === "it" ? "Apri in" : "Open in"} <span>Google Maps</span>
      </button>
      <button type="button" className="km-clear" onClick={()=>{toggleLinks(false);clear()}}>
        {ru?"Очистить карту":lang === "fr" ? "Vider la carte" : lang === "it" ? "Svuota mappa" : "Clear map"}
      </button>
    </div>
    <div id={uid+"-google"} hidden={!openLinks} className="km-directions">
      <div className="km-route-parts">{google}</div>
    </div>
    {confirmation}
    {message&&<p role="alert">{message}</p>}
    {planner}
    {days.length?<div className="km-itinerary-days">
      <div className="km-programme-head">
        <h3>{ru?"Программа по дням":lang === "fr" ? "Jour par jour" : lang === "it" ? "Giorno per giorno" : "Day by day"}</h3>
        {selected>=0&&<button type="button" onClick={event=>{
          const list=event.currentTarget.closest(".km-itinerary-days");
          select(-1);
          requestAnimationFrame(()=>list?.scrollIntoView({block:"start"}));
        }}>{ru?"Весь маршрут":lang === "fr" ? "Itinéraire complet" : lang === "it" ? "Itinerario completo" : "Full route"}</button>}
      </div>
      {days.map((span,i)=>{
        const open=selected===i;
        const entry=guide?.days[i];
        const travel=tour?.days[i];
        const heading=travel?dayHeading(travel.title[lang]):span.stops.map(index=>name(ids[index])).join(" → ")
          || (span.startsEnRoute||span.endsEnRoute?(ru?"В пути":lang === "fr" ? "En route" : lang === "it" ? "In viaggio" : "On the road"):name(ids[span.start]));
        const id=uid+"-day-"+i;
        return <section className="km-itinerary-day" key={i}>
          <h4>
            <button type="button" id={id} aria-controls={id+"-body"} aria-expanded={open}
              onClick={event=>{
                const button=event.currentTarget;
                select(open?-1:i);
                // Collapsing a long previous day can move the new header off screen.
                requestAnimationFrame(()=>button.scrollIntoView({block:"start",inline:"nearest"}));
              }}>
              <span>{ru?"День ":lang === "fr" ? "Jour " : lang === "it" ? "Giorno " : "Day "}{i+1}</span>
              <strong>{heading}</strong>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="m5 8 5 5 5-5"/>
              </svg>
            </button>
          </h4>
          <div hidden={!open} id={id+"-body"} aria-labelledby={id} className="km-day-body">
            {entry&&<Guidebook day={entry} lang={lang}/>}
            {travel&&<>
              <p>{travel.description[lang]}</p>
              {(travel.booking||tour?.id==="highland-loop")&&<Overnight day={travel} lang={lang}/>}
            </>}
            {(span.startsEnRoute||span.endsEnRoute)&&<p>{ru?
              "Ночёвка в пути. На карте показан весь участок между соседними остановками.":
              lang === "fr" ? "Nuit en chemin. La carte montre le trajet complet entre les deux étapes." : lang === "it" ? "Pernottamento lungo il percorso. La mappa mostra l’intero tratto fra le due tappe." : "Overnight on the road. The map shows the whole leg between the two stops."}</p>}
            {span.stops.length>0?<div className="km-day-stops">
              <h5>{ru?"Остановки":lang === "fr" ? "Étapes" : lang === "it" ? "Tappe" : "Stops"}</h5>
              {span.stops.map(stop)}
            </div>:!entry&&!travel&&<p>{ru?"В этот день нет новых остановок.":lang === "fr" ? "Aucune nouvelle étape ce jour-là." : lang === "it" ? "Nessuna nuova tappa in questa giornata." : "No new stops on this day."}</p>}
          </div>
        </section>;
      })}
    </div>:<div className="km-ungrouped">{ids.map((_,i)=>stop(i))}</div>}
  </section>;
}
