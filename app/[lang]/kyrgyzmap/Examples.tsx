"use client";

import Image from "next/image";
import {useRef, useState} from "react";

type Language = "ru" | "en" | "it" | "fr";
const path = (lang:Language,id:string)=>"/kyrgyzmap-tour/"+(lang==="ru"?"ru":"en")+"-"+id+".jpg";

export function CompareMaps({lang,open,total}:{lang:Language;open:number;total:number}) {
  const [split,change]=useState(45);
  const mapName = {en:"Travel map of Kyrgyzstan",fr:"Carte du Kirghizistan",it:"Mappa del Kirghizistan",ru:"Карта Кыргызстана"}[lang];
  const ru=lang==="ru";
  const before=(ru?"Без входа":lang === "fr" ? "Invité" : lang === "it" ? "Ospite" : "Guest")+" · "+open;
  const after=(ru?"После входа":lang === "fr" ? "Connecté" : lang === "it" ? "Accesso effettuato" : "Signed in")+" · "+total;
  return <figure className="ky-compare">
    <div className="ky-compare-map">
      <Image src={path(lang,"full")} alt={mapName+" · "+after} fill sizes="(max-width:760px) 100vw, 680px" preload/>
      <Image src={path(lang,"guest")} alt={mapName+" · "+before} fill sizes="(max-width:760px) 100vw, 680px" preload
        style={{clipPath:"inset(0 "+(100-split)+"% 0 0)"}}/>
      <span aria-hidden="true" className="ky-divider" style={{left:split+"%"}}>
        <svg viewBox="0 0 36 36"><path d="m14 13-5 5 5 5m8-10 5 5-5 5"/></svg>
      </span>
      <input type="range" min="0" max="100" value={split}
        onChange={e=>change(e.target.valueAsNumber)}
        aria-label={ru?"Сравнить гостевую и полную карту":lang === "fr" ? "Comparer la carte publique et la carte complète" : lang === "it" ? "Confronta la mappa per gli ospiti e quella completa" : "Compare guest and full maps"}
        aria-valuetext={(ru?"Гостевая карта ":lang === "fr" ? "Carte publique " : lang === "it" ? "Mappa per gli ospiti " : "Guest map ")+split+"%"}/>
    </div>
    <figcaption>
      <div><button type="button" onClick={()=>change(100)}>{before}</button>
        <span>{ru?"Сдвиньте ползунок":lang === "fr" ? "Faites glisser pour comparer" : lang === "it" ? "Scorri per confrontare" : "Slide to compare"}</span>
        <button type="button" onClick={()=>change(0)}>{after}</button></div>
    </figcaption>
  </figure>;
}

const dimensions={
  place:[780,980],trip:[1110,760],self:[1136,1580],jeep:[1036,1440],
  stays:[964,1328],"pdf-route":[1190,1480],"pdf-costs":[1190,1480],
};
type Shot=keyof typeof dimensions;

export function Example({lang,id,alt}:{lang:Language;id:Shot;alt:string}) {
  const ref=useRef<HTMLDialogElement>(null);
  const [width,height]=dimensions[id];
  const src=path(lang,id);
  const ru=lang==="ru";
  return <>
    <button className={"ky-shot ky-"+id} type="button" aria-haspopup="dialog"
      aria-label={(ru?"Увеличить снимок. ":lang === "fr" ? "Agrandir la capture d’écran. " : lang === "it" ? "Ingrandisci immagine. " : "Enlarge screenshot. ")+alt} onClick={()=>ref.current?.showModal()}>
      <Image src={src} alt={alt} width={width} height={height} sizes={id==="trip"?"(max-width:760px) 94vw, 685px":"(max-width:520px) 84vw, 355px"}/>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
    </button>
    <dialog ref={ref} className="ky-lightbox" aria-label={alt}
      onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
      <div><a href={src} target="_blank" rel="noopener noreferrer">{ru?"Оригинал":lang === "fr" ? "Taille originale" : lang === "it" ? "Dimensioni originali" : "Original size"} ↗</a>
        <button type="button" aria-label={ru?"Закрыть":lang === "fr" ? "Fermer" : lang === "it" ? "Chiudi" : "Close"} onClick={()=>ref.current?.close()}>×</button></div>
      <Image src={src} alt={alt} width={width} height={height} unoptimized/>
    </dialog>
  </>;
}

export function Costs({lang}:{lang:Language}) {
  const [guided,set]=useState(false);
  const ru=lang==="ru";
  const labels=ru?["Самостоятельно","Джип-тур с гидом"]:lang === "fr" ? [
      "En autonomie",
      "Circuit en 4×4 avec guide"
    ] : lang === "it" ? ["In autonomia","Tour in fuoristrada con guida"] : ["Self-drive","Guided jeep tour"];
  return <div className="ky-costs">
    <div role="group" aria-label={ru?"Вариант поездки":lang === "fr" ? "Style de voyage" : lang === "it" ? "Stile di viaggio" : "Travel style"}>
      {labels.map((label,i)=><button type="button" key={label} aria-pressed={guided===!!i}
        onClick={()=>set(!!i)}>{label}</button>)}
    </div>
    <Example lang={lang} id={guided?"jeep":"self"} alt={labels[Number(guided)]}/>
  </div>;
}
