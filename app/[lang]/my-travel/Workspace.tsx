"use client";
import {useRef,useState} from "react";
import {tourPoints} from "@/lib/trip-pdf/tour-routes";
import catalog from "@/lib/trip-pdf/catalog.json";
import TourStreetMap from "../TourStreetMap";
import "../tour-route-map.css";

const guides=catalog.guides;
type Route={ids:string[],guide?:string};
const initial:Route={ids:["bishkek","burana","issyk","karakol"]};
export default function Workspace({lang,initialData}:{lang:"ru"|"en",initialData:{route:Route,saved:Route[],stars:string[]}}){
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const [route,setRoute]=useState<Route>(initialData.route);
  const [saved,save]=useState<Route[]>(initialData.saved);
  const [stars,star]=useState<string[]>(initialData.stars);
  const [query,search]=useState("");
  const [onlyStars,filter]=useState(false);
  const [busy,loading]=useState(false);
  const [message,notify]=useState("");
  const queue=useRef(Promise.resolve());
  const [sync,status]=useState("");
  function change(action:string,values:object){
    status(t("Saving…","Сохраняем…"));
    queue.current=queue.current.then(async()=>{
      const res=await fetch("/api/travel-preview",{method:"POST",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({action,...values})});
      if([401,403].includes(res.status)){location.reload();return}
      if(!res.ok)throw Error();
      const data=await res.json();
      save(data.saved);star(data.stars);
      status(t("Saved to your account","Сохранено в кабинете"));
    }).catch(()=>status(t("Could not save. Retry your change.","Не удалось сохранить. Повторите изменение.")));
  }
  function set(next:Route){setRoute(next);change("draft",{route:next});}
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
        <button disabled={!ids.length} onClick={()=>change("save",{route})}>{t("Save route","Сохранить маршрут")}</button>
        <button onClick={()=>{set({ids:[]});notify("");}}>{t("Start over","Начать заново")}</button>
      </div>
      <p role="status">{message||sync}</p>
    </div>
    <aside>
      <h2>{t("Places","Места")}</h2>
      <input type="search" aria-label={t("Place search","Поиск мест")} value={query} onChange={e=>search(e.target.value)} placeholder={t("Search places","Поиск по названию")}/>
      <button aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}>{onlyStars?t("All places","Все места"):t("Favorites","Избранное")+" · "+stars.length}</button>
      <p>{guide?t("Pick a place to start your own route.","Выберите место, чтобы начать свой маршрут."):t("Add stops in travel order, up to 24.","Добавляйте остановки по порядку, до 24 точек.")}</p>
      <div className="mt-places">{matches.map(id=><div key={id}>
        <button disabled={!guide&&(ids.length>=24||ids.at(-1)===id)} onClick={()=>{set({ids:guide?[id]:[...ids,id]});notify("");}}>+ {tourPoints[id][lang]}</button>
        <button aria-pressed={stars.includes(id)} aria-label={t("Favorite","В избранное")+" "+tourPoints[id][lang]} onClick={()=>change("star",{id,selected:!stars.includes(id)})}>{stars.includes(id)?"★":"☆"}</button>
      </div>)}{!matches.length&&<p>{t("No places here yet","Пока нет мест")}</p>}</div>
    </aside>
    <div className="mt-saved"><h2>{t("Saved routes","Мои маршруты")}</h2>
      <p>{t("Your saved routes are available on all your devices.","Сохранённые маршруты доступны на всех ваших устройствах.")}</p>
      {saved.map((r,i)=><div key={i}><button onClick={()=>{set(r);notify("");document.querySelector(".mt-grid")?.scrollIntoView()}}>{title(r)}</button>
        <button onClick={()=>change("remove",{route:r})}>{t("Remove","Удалить")}</button></div>)}
    </div>
  </section>;
}
