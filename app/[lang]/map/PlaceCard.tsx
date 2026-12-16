import PlaceGallery from "./PlaceGallery";
import GuideAdvice from "./GuideAdvice";
import {useState,type ReactNode} from "react";
import {tourPoints} from "@/lib/trip-pdf/tour-routes";
import factData from "@/lib/travel/place-facts.json";
import {collectionOf,collectionTitle,type Collection} from "./BishkekList";
import metadata from "@/lib/travel/place-details.json";

const source="https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/";
const details:Record<string,(typeof metadata)["bishkek"]>=metadata;
export function Thumbnail({id}:{id:string}){
  return details[id]?.image?<img alt="" src={source+"previews/"+id+".webp"} loading="lazy"
    referrerPolicy="no-referrer" onError={e=>e.currentTarget.hidden=true}/>:null;
}

// Russian starting points take the genitive. Use a neutral label for other landmarks.
const starts:Record<string,string>={
  almaty:"с Алматы",bishkek:"с Бишкека",osh:"с Оша",manas:"с аэропорта Манас",
  karakol:"с Каракола",naryn:"с Нарына",kochkor:"с Кочкора",jyrgalan:"с Жыргалана",
  "cholpon-ata":"с Чолпон-Аты",issyk:"с Иссык-Куля",sonkol:"с Сон-Куля",
  "ala-too":"с площади Ала-Тоо",alaarcha:"с Ала-Арчи",burana:"с башни Бурана",
};
type Props={id:string;lang:"ru"|"en";description:string;favourite:ReactNode;
  browse:(group:Collection)=>void;count:number;last?:string;add:()=>void;openPlaces:()=>void;pick:(id:string)=>void};
export default function PlaceCard({id,lang,browse,description,favourite,count,last,add,openPlaces,pick}:Props){
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const [feedback,setFeedback]=useState("");
  const [mode,transport]=useState(0);
  const data=details[id],p=tourPoints[id];
  const startLabel=t("Start from "+p.en,starts[id]?"Начать "+starts[id]:"Начать маршрут здесь");
  const group=collectionOf(id);
  const coords=p.lat+", "+p.lng;
  const fact=factData[id as keyof typeof factData]?.[lang];
  const scene=data.scene.startsWith("#")?source+"?lang="+lang+data.scene:source+data.scene+"?lang="+lang;
  async function copy(){
    try{await navigator.clipboard.writeText(coords);setFeedback(t("Coordinates copied","Координаты скопированы"))}
    catch{setFeedback(coords)}
  }
  return <div className="km-place">
    <PlaceGallery id={id} name={p[lang]} lang={lang}/>
    <small>{data.kind[lang]}</small>
    <div className="km-name"><h3>{p[lang]}</h3>{favourite}</div>
    <p>{description}</p>
    {data.high[lang]&&<div className="km-high">{data.high[lang]}</div>}
    {id==="bishkek"&&(["sights","bars"] as const).map(key=>
      <button key={key} className="km-soft km-city-entry" onClick={()=>browse(key)}>
        <svg aria-hidden="true" viewBox="0 0 24 24">{key==="sights"?<path d="M3 9h18L12 3 3 9ZM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18"/>:<path d="M3 4h18L12 14 3 4Zm9 10v7m-5 0h10M7 8h10"/>}</svg>
        {collectionTitle[key][lang]}
      </button>)}
    {group&&<button className="km-soft" onClick={()=>browse(group)}>{collectionTitle[group][lang]}</button>}
    {data.scene&&<a className="km-soft" href={scene} target="_blank" rel="noopener noreferrer">{t("What to see","Что здесь посмотреть")}</a>}
    {fact&&<details className="km-more"><summary>{t("Place guide","Карточка места")}</summary><p>{fact}</p></details>}
    <button className="km-primary" disabled={count>=24||last===id} onClick={add}>
      {count===0?startLabel:last===id?t("✓ In your trip","✓ В маршруте"):count>=24?t("24 stops added","Добавлено 24 остановки"):t("+ Add to trip","+ Добавить в маршрут")}
    </button>
    <GuideAdvice ids={[id]} lang={lang} place/>
    <div className="km-geo">
      {t("Map pin","Точка")} · {data.pin[lang]||coords}
      <div><a href={"https://www.google.com/maps/search/?api=1&query="+p.lat+","+p.lng} target="_blank" rel="noopener noreferrer">{t("Open in Google Maps","Открыть в Google Maps")}</a>
        <button onClick={copy}>{t("Copy coordinates","Копировать координаты")}</button></div>
      {id==="obshchestvo-bar"&&<a className="km-venue" href="https://2gis.kg/bishkek/firm/70000001089270819" target="_blank" rel="noopener noreferrer">{t("Bar entrance in 2GIS","Бар на карте 2ГИС")}</a>}
      <span role="status">{feedback}</span>
    </div>
    <details>
      <summary>{t("Getting there and other places","Как добраться и другие места")}</summary>
      <select aria-label={t("Destination","Место назначения")} value={id} onChange={e=>pick(e.target.value)}>
        {Object.entries(tourPoints).map(([key,value])=><option key={key} value={key}>{value[lang]}</option>)}
      </select>
      <div className="km-modes">{[t("Car","На авто"),t("Bus","Автобус"),t("Guide","С гидом")].map((name,i)=>
        <button key={i} aria-pressed={mode===i} onClick={()=>transport(i)}>{name}</button>)}</div>
      <p>{[t("Check mountain road conditions in advance.","Уточните состояние горных дорог заранее."),
        data.transfer?t("Allow for a transfer and a local ride.","Предусмотрите пересадку и местный трансфер."):t("Check routes and timetables before departure.","Уточните маршрут и расписание перед выездом."),
        t("Arrange transport and stops with your guide.","Согласуйте транспорт и остановки с гидом.")][mode]}</p>
      <button className="km-soft" onClick={openPlaces}>{t("All places","Все места")}</button>
    </details>
  </div>
}
