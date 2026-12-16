"use client";
import {useEffect,useState} from "react";
import {tourPoints} from "@/lib/trip-pdf/tour-routes";
import catalog from "@/lib/trip-pdf/catalog.json";
import TourStreetMap from "../TourStreetMap";
import "../tour-route-map.css";

const guides=catalog.guides;
type Route={ids:string[],guide?:string};
const initial:Route={ids:["bishkek","burana","issyk","karakol"]};
export default function Workspace({lang,profile}:{lang:"ru"|"en",profile:string}){
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const key="travel-demo:"+profile;
  const [route,set]=useState<Route>(initial);
  const [saved,save]=useState<Route[]>([]);
  const [stars,star]=useState<string[]>([]);
  const [query,search]=useState("");
  const [onlyStars,filter]=useState(false);
  const [busy,loading]=useState(false);
  const [message,notify]=useState("");
  const [ready,start]=useState(false);
  useEffect(()=>{
    try{
      const data=JSON.parse(localStorage.getItem(key)||"null");
      if(data && data.until>Date.now()){
        save(data.saved);star(data.stars);set(data.route);
      }
    }catch{/* Storage may be disabled. */}
    start(true);
  },[key]);
  useEffect(()=>{
    if(!ready)return;
    try{localStorage.setItem(key,JSON.stringify({route,saved,stars,until:Date.now()+7200000}));}
    catch{notify(t("Browser storage unavailable","Браузер не сохраняет изменения"));}
  },[key,ready,route,saved,stars,ru]);
  const ids=route.ids;
  const guide=guides.find(g=>g.id===route.guide);
  const matches=Object.keys(tourPoints).filter(id=>(!onlyStars||stars.includes(id))&&tourPoints[id][lang].toLowerCase().includes(query.trim().toLowerCase()));
  const title=(r:Route)=>guides.find(g=>g.id===r.guide)?.[lang]||r.ids.map(id=>tourPoints[id][lang]).join(" → ");
  async function download(){
    loading(true);notify("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:"download",lang,...(guide?{guide:guide.id}:{stops:ids})})});
      if(!res.ok)throw Error();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap.pdf";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{notify(t("Download failed. Refresh and check your access.","Не удалось скачать PDF. Обновите страницу и проверьте доступ."));}
    finally{loading(false);}
  }
  return <section className="mt-grid">
    <div>
      <h2>{t("My route","Мой маршрут")}</h2>
      <select aria-label={t("Itineraries","Маршруты")} value={route.guide||""} onChange={e=>{
        const g=guides.find(item=>item.id===e.target.value);
        const stops=g?.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1])||[];
        set({ids:stops,guide:g?.id});notify("");
      }}>
        <option value="">{t("Build your own","Свой маршрут")}</option>
        {guides.map(g=><option key={g.id} value={g.id}>{g.days.length} {t("days","дн.")} · {g[lang]}</option>)}
      </select>
      <TourStreetMap ids={ids} fitIds={ids.length?ids:initial.ids} lang={lang} fallback={<p>{t("Loading map…","Загружаем карту…")}</p>}/>
      <p>{t("Dashed lines show connections, not verified roads.","Пунктир обозначает связь между точками. Дорога на этом участке не проверена.")}</p>
      {guide?<details><summary>{t("Day by day","Программа по дням")}</summary>{guide.days.map((day,i)=><p key={i}>{i+1}. {day[lang]}</p>)}</details>:
      <div className="mt-list">{ids.map((id,i)=><button key={i} onClick={()=>set({ids:ids.filter((_,j)=>j!==i)})}>{i+1}. {tourPoints[id][lang]} ×</button>)}</div>}
      <div className="mt-actions">
        <button className="mt-primary" disabled={!ids.length||busy} onClick={download}>{busy?"…":t("Download PDF","Скачать PDF")}</button>
        <button disabled={!ids.length} onClick={()=>{save([route,...saved.filter(r=>title(r)!==title(route))].slice(0,10));notify(t("Saved on this device","Сохранено в этом браузере"));}}>{t("Save route","Сохранить маршрут")}</button>
        <button onClick={()=>{set({ids:[]});notify("");}}>{t("Start over","Начать заново")}</button>
      </div>
      <p role="status">{message}</p>
    </div>
    <aside>
      <h2>{t("Places","Места")}</h2>
      <input type="search" aria-label={t("Place search","Поиск мест")} value={query} onChange={e=>search(e.target.value)} placeholder={t("Search places","Поиск по названию")}/>
      <button aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}>{onlyStars?t("All places","Все места"):t("Favorites","Избранное")+" · "+stars.length}</button>
      <p>{guide?t("Pick a place to start your own route.","Выберите место, чтобы начать свой маршрут."):t("Add stops in travel order, up to 24.","Добавляйте остановки по порядку, до 24 точек.")}</p>
      <div className="mt-places">{matches.map(id=><div key={id}>
        <button disabled={!guide&&(ids.length>=24||ids.at(-1)===id)} onClick={()=>{set({ids:guide?[id]:[...ids,id]});notify("");}}>+ {tourPoints[id][lang]}</button>
        <button aria-pressed={stars.includes(id)} aria-label={t("Favorite","В избранное")+" "+tourPoints[id][lang]} onClick={()=>star(stars.includes(id)?stars.filter(x=>x!==id):[...stars,id])}>{stars.includes(id)?"★":"☆"}</button>
      </div>)}{!matches.length&&<p>{t("No places here yet","Пока нет мест")}</p>}</div>
    </aside>
    <div className="mt-saved"><h2>{t("Saved routes","Мои маршруты")}</h2>
      <p>{t("Up to ten routes in this browser for the demo session.","До десяти маршрутов в этом браузере на время демосессии.")}</p>
      {saved.map((r,i)=><div key={i}><button onClick={()=>{set(r);notify("");document.querySelector(".mt-grid")?.scrollIntoView()}}>{title(r)}</button>
        <button onClick={()=>save(saved.filter((_,j)=>i!==j))}>{t("Remove","Удалить")}</button></div>)}
    </div>
  </section>;
}
