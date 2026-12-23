import type {RoadOptions} from "@/lib/travel/next-stops";
import type {ReactNode} from "react";
import {moveStop,stopLimit} from "@/lib/travel/route-stops.mjs";
import type {PreviewData} from "./PlaceGallery";

type NextChoicesProps = {
  lang: "ru" | "en" | "it" | "fr";
  ids: string[];
  suggestions: string[];
  options: RoadOptions;
  expanded: boolean;
  toggle: () => void;
  name: (id:string) => string;
  choose: (id:string) => void;
  quickAdd?: (id:string) => void;
  children: ReactNode;
};

export function NextChoices({lang,ids,options,suggestions,expanded,toggle,name,choose,quickAdd,children}:NextChoicesProps){
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
  const full=ids.length>=stopLimit;
  const last=ids.at(-1);
  if(!last)return null;
  const distance=(m:number)=>m===0?t("Same parking","Одна парковка", "Stesso parcheggio", "Même parking"):
    m<1000?Math.max(1,Math.round(m))+t(" m"," м", " m", " m"):
    (m/1000).toLocaleString(lang==="ru" ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US",{maximumFractionDigits:1})+t(" km"," км", " km", " km");
  return <div className="km-continue">
    <button className="km-primary km-next" disabled={full} aria-expanded={expanded&&!full} onClick={toggle}>
      {full?t(`${stopLimit} stops added`,`Добавлено ${stopLimit} остановок`, `${stopLimit} tappe aggiunte`, `${stopLimit} étapes ajoutées`):t("Where next?","Куда дальше?", "Prossima tappa?", "Où aller ensuite ?")}
      {!full&&<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>}
    </button>
    {expanded&&!full&&<div className="km-options">
      <div className="km-origin">{t("By road from","По дороге от точки", "Su strada da", "Par la route depuis")} · <strong>{name(last)}</strong></div>
      {suggestions.map(id=>{
        const option=<button key={id} className="km-option" onClick={()=>choose(id)}>
          <i aria-hidden="true"/><span>{name(id)}</span>
          <small>{distance(options[last][id])}</small>
        </button>;
        return quickAdd?<div className="guest-suggestion" key={id}>
          {option}
          <button className="guest-add" aria-label={t("Add to route","Добавить в маршрут", "Aggiungi all’itinerario", "Ajouter au trajet")+" · "+name(id)}
            onClick={()=>quickAdd(id)}>+</button>
        </div>:option;
      })}
      {children}
    </div>}
  </div>;
}

type TripStopProps = {
  lang: "ru" | "en" | "it" | "fr";
  ids: string[];
  index: number;
  name: string;
  description: string;
  preview: PreviewData;
  open: () => void;
  edit?: (ids:string[]) => void;
};

export function TripStop({lang,ids,index,name,description,preview,open,edit}:TripStopProps){
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
  const up=moveStop(ids,index,-1), down=moveStop(ids,index,1);
  const blocked=(index>0&&!up)||(index<ids.length-1&&!down);
  function remove(){
    const remaining=ids.filter((_,i)=>i!==index);
    edit?.(remaining.filter((id,i)=>id!==remaining[i-1]));
  }
  return <details className="km-stop">
    <summary>
      {(preview.originals?.length||preview.direct>0)&&<img src={preview.originals?.[0]??("/map-photos/"+preview.ids[0]+".jpg")} alt="" width={56} height={48}
        loading="lazy" onError={event=>event.currentTarget.hidden=true}/>}
      <span><small>{t("Stop","Остановка", "Tappa", "Étape")} {index+1}</small>{name}</span>
    </summary>
    <p>{description}</p>
    <div className="km-stop-actions">
      <button className="km-primary" onClick={open}>{t("Open","Открыть", "Apri", "Ouvrir")}</button>
      {edit&&<>
        <button className="km-clear" onClick={remove}>{t("Remove","Убрать", "Rimuovi", "Retirer")}</button>
        <button className="km-soft" disabled={!up} onClick={()=>up&&edit(up)}>{t("Move up","Выше", "Sposta su", "Monter")}</button>
        <button className="km-soft" disabled={!down} onClick={()=>down&&edit(down)}>{t("Move down","Ниже", "Sposta giù", "Descendre")}</button>
      </>}
    </div>
    {edit&&blocked&&<p className="km-visit-note">{t("Identical stops cannot be next to each other.","Одинаковые остановки нельзя ставить подряд.", "Due tappe consecutive devono essere diverse.", "Deux étapes consécutives doivent être différentes.")}</p>}
  </details>;
}
