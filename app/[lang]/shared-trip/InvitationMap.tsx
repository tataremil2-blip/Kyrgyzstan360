"use client";
import {useMemo,useState} from "react";
import type {SharedOverview} from "@/lib/travel/shared-overview";
import MapCanvas from "../map/MapCanvas";

const empty:string[]=[];
const noPlaces={};
const noSelection=()=>{};
export default function InvitationMap({view,lang}:{view:SharedOverview;lang:"en"|"ru"|"it"|"fr"}){
  const t=(en:string,ru:string,it:string,fr:string)=>({en,ru,it,fr})[lang];
  const segments=useMemo(()=>view.roads.map(road=>({road,gaps:[]})),[view]);
  const [overview,fit]=useState(0);
  const reset=t("Show the entire route","Показать весь маршрут","Mostra tutto il percorso","Afficher tout le parcours");
  return <>
    <MapCanvas lang={lang} lineOnly guest routeOnly segments={segments} points={noPlaces} ids={empty}
      suggestions={empty} choosing={false} collection={null} selected="" overview={overview} onPlace={noSelection}/>
    {!!segments.length&&<button className="shared-fit" type="button" aria-label={reset} title={reset}
      onClick={()=>fit(n=>n+1)}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5m0 6v5q0 1-1 1h-5m-6 0H4q-1 0-1-1v-5"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    </button>}
    {(!segments.length||view.incomplete)&&<div className="shared-legend" role="status">
      {segments.length?t("Only verified roads are shown","Показаны только подтверждённые участки дороги","Sono visibili solo i tratti di strada verificati","Seuls les tronçons routiers vérifiés sont affichés")
        :t("No driving route to display","Нет автомобильных участков для показа","Nessun tragitto in auto da mostrare","Aucun trajet en voiture à afficher")}
    </div>}
  </>;
}
