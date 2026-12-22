import {AddOnWay,type Insertion} from "./PlaceQuick";
import PlacePreview,{type PreviewData} from "./PlaceGallery";
import GuideAdvice from "./GuideAdvice";
import {stopLimit} from "@/lib/travel/route-stops.mjs";
import {useState,type ReactNode} from "react";
import type {ActiveCatalog} from "./active-catalog";
import {collectionOf,collectionTitle,type Collection} from "./BishkekList";

// Russian starting points take the genitive. Use a neutral label for other landmarks.
const starts:Record<string,string>={
  almaty:"с Алматы",bishkek:"с Бишкека",osh:"с Оша",manas:"с аэропорта Манас",
  karakol:"с Каракола",naryn:"с Нарына",kochkor:"с Кочкора",jyrgalan:"с Жыргалана",
  "cholpon-ata":"с Чолпон-Аты",issyk:"с Иссык-Куля",sonkol:"с Сон-Куля",
  "ala-too":"с площади Ала-Тоо",alaarcha:"с Ала-Арчи",burana:"с башни Бурана",
};
type Props={catalog:ActiveCatalog;id:string;lang:"ru" | "en" | "it" | "fr";description:string;preview:PreviewData;favourite:ReactNode;
  browse:(group:Collection)=>void;insertion?:Insertion;count:number;last?:string;add:()=>void;openPlaces:()=>void};
export default function PlaceCard({catalog,id,lang,browse,description,preview,favourite,count,last,add,openPlaces,insertion}:Props){
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
  const [feedback,setFeedback]=useState("");
  const [mode,transport]=useState(0);
  const {details,points,facts:factData,city}=catalog;
  const data=details[id as keyof typeof details],p=points[id];
  const startLabel=t("Start from "+p.en,starts[id]?"Начать "+starts[id]:"Начать маршрут здесь", "Parti da "+p.it, "Partir de " + p.fr);
  const group=collectionOf(id,city);
  const coords=p.lat+", "+p.lng;
  const fact=factData[id as keyof typeof factData]?.[lang];
  async function copy(){
    try{await navigator.clipboard.writeText(coords);setFeedback(t("Coordinates copied","Координаты скопированы", "Coordinate copiate", "Coordonnées copiées"))}
    catch{setFeedback(coords)}
  }
  return <div className="km-place">
    <PlacePreview id={id} name={p[lang]} lang={lang} series={preview} favourite={favourite}/>
    {insertion ? <AddOnWay lang={lang} add={add} insertion={insertion}/> :
    <button className="km-primary" disabled={count>=stopLimit||last===id} onClick={add}>
      {count===0?startLabel:last===id?t("✓ In your trip","✓ В маршруте", "✓ Nel tuo viaggio", "✓ Déjà ajouté"):count>=stopLimit?t(`${stopLimit} stops added`,`Добавлено ${stopLimit} остановок`, `${stopLimit} tappe aggiunte`, `${stopLimit} étapes ajoutées`):t("+ Add to trip","+ Добавить в маршрут", "+ Aggiungi al viaggio", "+ Ajouter au voyage")}
    </button>}
    <GuideAdvice ids={[id]} lang={lang} place/>
    {data.high[lang]&&<div className="km-high">{data.high[lang]}</div>}
    {id==="bishkek"&&(["sights","bars"] as const).map(key=>
      <button key={key} className="km-soft km-city-entry" onClick={()=>browse(key)}>
        <svg aria-hidden="true" viewBox="0 0 24 24">{key==="sights"?<path d="M3 9h18L12 3 3 9ZM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18"/>:<path d="M3 4h18L12 14 3 4Zm9 10v7m-5 0h10M7 8h10"/>}</svg>
        {collectionTitle[key][lang]}
      </button>)}
    {group&&<button className="km-soft" onClick={()=>browse(group)}>{collectionTitle[group][lang]}</button>}
    <details className="km-more">
      <summary>{t("More about this place","Подробнее о месте", "Scopri di più", "En savoir plus sur ce lieu")}</summary>
      <p>{description}</p>
      {fact&&fact!==description&&<p>{fact}</p>}
    </details>
    <div className="km-geo">
      {t("Map pin","Точка", "Punto sulla mappa", "Sur la carte")} · {data.pin[lang]||coords}
      <div><a href={"https://www.google.com/maps/search/?api=1&query="+p.lat+","+p.lng} target="_blank" rel="noopener noreferrer">{t("Open in Google Maps","Открыть в Google Maps", "Apri in Google Maps", "Ouvrir dans Google Maps")}</a>
        <button onClick={copy}>{t("Copy coordinates","Копировать координаты", "Copia coordinate", "Copier les coordonnées")}</button></div>
      {id==="obshchestvo-bar"&&<a className="km-venue" href="https://2gis.kg/bishkek/firm/70000001089270819" target="_blank" rel="noopener noreferrer">{t("Bar entrance in 2GIS","Бар на карте 2ГИС", "Ingresso del bar su 2GIS", "Entrée du bar sur 2GIS")}</a>}
      <span role="status">{feedback}</span>
    </div>
    <details>
      <summary>{t("Getting there","Как добраться", "Come arrivare", "Comment s’y rendre")}</summary>
      <div className="km-modes">{[t("Car","На авто", "Auto", "Voiture"),t("Bus","Автобус", "Autobus", "Bus"),t("Guide","С гидом", "Guida", "Guide")].map((name,i)=>
        <button key={i} aria-pressed={mode===i} onClick={()=>transport(i)}>{name}</button>)}</div>
      <p>{[t("Check mountain road conditions in advance.","Уточните состояние горных дорог заранее.", "Controlla in anticipo le condizioni delle strade di montagna.", "Vérifiez l’état des routes de montagne à l’avance."),
        data.transfer?t("Allow for a transfer and a local ride.","Предусмотрите пересадку и местный трансфер.", "Prevedi un cambio e un tratto con un mezzo locale.", "Prévoyez une correspondance et un trajet en transport local."):t("Check routes and timetables before departure.","Уточните маршрут и расписание перед выездом.", "Controlla percorsi e orari prima di partire.", "Vérifiez les lignes et les horaires avant de partir."),
        t("Arrange transport and stops with your guide.","Согласуйте транспорт и остановки с гидом.", "Concorda trasporto e tappe con la guida.", "Convenez du transport et des arrêts avec votre guide.")][mode]}</p>
      <button className="km-soft" onClick={openPlaces}>{t("Find another place","Найти другое место", "Cerca un altro luogo", "Chercher un autre lieu")}</button>
    </details>
  </div>
}
