"use client";
import {useState} from "react";
import type {SharedOverview} from "@/lib/travel/shared-overview";
import MapCanvas from "../map/MapCanvas";

const empty:string[]=[];
export default function InvitationMap({view,lang}:{view:SharedOverview;lang:"en"|"ru"|"it"|"fr"}){
  const t=(en:string,ru:string,it:string,fr:string)=>({en,ru,it,fr})[lang];
  const [selected,select]=useState("");
  const [overview,fit]=useState(0);
  const place=view.points[selected];
  const reset=t("Show the entire route","Показать весь маршрут","Mostra tutto il percorso","Afficher tout le parcours");
  return <>
    <MapCanvas lang={lang} {...view} guest routeOnly selected={selected} preserveView={!!selected}
      suggestions={empty} choosing={false} collection={null} overview={overview} onPlace={select}/>
    <button className="shared-fit" type="button" aria-label={reset} title={reset}
      onClick={()=>{select("");fit(n=>n+1)}}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5m0 6v5q0 1-1 1h-5m-6 0H4q-1 0-1-1v-5"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    </button>
    {place&&!place.locked ? <div className="shared-place">
      <a href={"/"+lang+"/map?place="+encodeURIComponent(selected)} target="_blank" rel="noopener noreferrer">
        {place[lang]} <span aria-hidden="true">↗</span>
      </a>
      <button type="button" aria-label={t("Close","Закрыть","Chiudi","Fermer")} onClick={()=>select("")}>×</button>
    </div> : view.segments.some(segment=>segment.approximate)&&
      <div className="shared-legend">
        {t("Dashed lines show an approximate route","Пунктиром показан примерный путь","Il tratteggio indica il percorso approssimativo","Les pointillés indiquent un trajet approximatif")}
      </div>}
  </>;
}
