"use client";
import {useRef,useState,type ReactNode} from "react";
import {tourPoints} from "@/lib/trip-pdf/tour-routes";
import catalog from "@/lib/trip-pdf/catalog.json";
import TourStreetMap from "../TourStreetMap";
import TravelMap from "./TravelMap";
import "../tour-route-map.css";

type AuthorGuide=(typeof catalog.guides)[number]&{season:{ru:string;en:string}};
type Route={ids:string[],guide?:string};
const initial:Route={ids:["bishkek","burana","issyk","karakol"]};
export default function Workspace({lang,initialData,emil,directory}:{emil:AuthorGuide[];directory:ReactNode;lang:"ru"|"en",initialData:{route:Route,saved:Route[],stars:string[]}}){
  const guides=[...emil,...catalog.guides];
  const [view,show]=useState<"trip"|"places"|"author"|"contacts">("trip");
  const [selected,pick]=useState("");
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
  const place=matches.includes(selected)?tourPoints[selected]:undefined;
  const blocked=(id:string)=>!guide&&(ids.length>=24||ids.at(-1)===id);
  function add(id:string){
    if(!blocked(id)){set({ids:guide?[id]:[...ids,id]});notify("");}
  }
  function choose(id:string){
    const g=guides.find(item=>item.id===id);
    const stops=g?.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1])||[];
    set({ids:stops,guide:g?.id});notify("");show("trip");
    document.getElementById("mt-tools")?.scrollIntoView({block:"start"});
  }
  const days=(n:number)=>n+" "+t(n===1?"day":"days",n===1||n===21?"день":n<5?"дня":"дней");
  return <>
  <nav className="mt-tools" id="mt-tools" aria-label={t("Travel tools","Планирование поездки")}>
    {([["trip",t("My route","Мой маршрут")],["places",t("All places","Все места")+" · "+Object.keys(tourPoints).length],
       ["author",t("Emil’s routes","Маршруты Эмиля")+" · "+emil.length],["contacts",t("Local contacts","Контакты")]] as const).map(([key,label])=>
      <button key={key} aria-pressed={view===key} onClick={()=>show(key)}>{label}</button>)}
  </nav>
  {view==="contacts"?directory:view==="author"?<section>
    <h2>{t("10 routes by Emil Zakirov","10 авторских маршрутов от Эмиля")}</h2>
    <p>{t("Open a programme to see its daily stops. Selecting it replaces the draft. Saved trips stay in your account.","Раскройте программу, чтобы посмотреть план по дням. Выбранный маршрут заменит черновик. Сохранённые поездки останутся в кабинете.")}</p>
    <div className="mt-cards">{emil.map((g,i)=><article key={g.id}>
      <div className="mt-meta"><span>{String(i+1).padStart(2,"0")} / 10</span><span>{days(g.days.length)} · {g.season[lang]}</span></div>
      <h3>{g[lang]}</h3>
      <p>{g.days.flatMap(d=>d.ids).filter((id,j,a)=>id!==a[j-1]).map(id=>tourPoints[id][lang]).join(" → ")}</p>
      <details><summary>{t("Day by day","Программа по дням")}</summary>{g.days.map((day,j)=><p key={j}><strong>{t("Day ","День ")}{j+1}. </strong>{day[lang]}</p>)}</details>
      <button className="mt-primary" onClick={()=>choose(g.id)}>{t("Use this route","Выбрать маршрут")} →</button>
    </article>)}</div>
  </section>:<section className="mt-grid">
    {view==="places"?<div>
      <h2>{t("Map of places","Карта мест")} · {matches.length}</h2>
      <p>{t("Select a pin or a name to see the place.","Нажмите на метку или название в списке.")}</p>
      <TourStreetMap ids={matches} fitIds={matches} lang={lang} explore={{selected,pick}} fallback={<p>{t("Loading map…","Загружаем карту…")}</p>}/>
      {place&&<div className="mt-place"><strong>{place[lang]}</strong>
        <p>{place.lat.toFixed(5)}, {place.lng.toFixed(5)} · <a href={"https://www.google.com/maps/search/?api=1&query="+place.lat+","+place.lng} target="_blank" rel="noopener noreferrer">Google Maps ↗</a></p>
        <button className="mt-primary" disabled={blocked(selected)} onClick={()=>add(selected)}>{guide?t("Start a new route here","Начать свой маршрут отсюда"):t("Add to route","Добавить в маршрут")}</button>
      </div>}
      <div className="mt-actions"><button onClick={()=>{pick("");search("");filter(false)}}>{t("Show all places","Показать все места")}</button>
        <button onClick={()=>show("trip")}>{t("My route","Мой маршрут")} · {ids.length} →</button></div>
      <p role="status">{sync}</p>
    </div>:<>
    <div>
      <h2>{t("My route","Мой маршрут")}</h2>
      <select aria-label={t("Itineraries","Маршруты")} value={route.guide||""} onChange={e=>choose(e.target.value)}>
        <option value="">{t("Build your own","Свой маршрут")}</option>
        <optgroup label={t("Emil’s routes","Маршруты Эмиля")}>{emil.map(g=><option key={g.id} value={g.id}>{days(g.days.length)} · {g[lang]}</option>)}</optgroup>
        <optgroup label={t("From the book","Из гайдбука")}>{catalog.guides.map(g=><option key={g.id} value={g.id}>{days(g.days.length)} · {g[lang]}</option>)}</optgroup>
      </select>
      <TravelMap ids={ids} initial={initial.ids} lang={lang}/>
      {guide?<details><summary>{t("Day by day","Программа по дням")}</summary>{guide.days.map((day,i)=><p key={i}>{i+1}. {day[lang]}</p>)}</details>:
      <div className="mt-list">{ids.map((id,i)=><button key={i} onClick={()=>set({ids:ids.filter((_,j)=>j!==i)})}>{i+1}. {tourPoints[id][lang]} ×</button>)}</div>}
      <div className="mt-actions">
        <button className="mt-primary" disabled={!ids.length||busy} onClick={download}>{busy?"…":t("Download PDF","Скачать PDF")}</button>
        <button disabled={!ids.length} onClick={()=>change("save",{route})}>{t("Save route","Сохранить маршрут")}</button>
        <button onClick={()=>{set({ids:[]});notify("");}}>{t("Start over","Начать заново")}</button>
      </div>
      <p role="status">{message||sync}</p>
    </div>
    </>}
    <aside>
      <h2>{t("Places","Места")}</h2>
      <input type="search" aria-label={t("Place search","Поиск мест")} value={query} onChange={e=>{pick("");search(e.target.value)}} placeholder={t("Search places","Поиск по названию")}/>
      <button aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}>{onlyStars?t("All places","Все места"):t("Favorites","Избранное")+" · "+stars.length}</button>
      <p>{guide?t("Adding a place starts a new route.","Добавление места начнёт новый маршрут."):t("Add stops in travel order, up to 24.","Добавляйте остановки по порядку, до 24 точек.")}</p>
      <div className="mt-places">{matches.map(id=><div key={id}>
        {view==="places"?<button aria-pressed={selected===id} onClick={()=>{pick(id);document.getElementById("mt-tools")?.scrollIntoView()}}>{tourPoints[id][lang]}</button>:
        <button disabled={blocked(id)} onClick={()=>add(id)}>+ {tourPoints[id][lang]}</button>}
        <button aria-pressed={stars.includes(id)} aria-label={t("Favorite","В избранное")+" "+tourPoints[id][lang]} onClick={()=>change("star",{id,selected:!stars.includes(id)})}>{stars.includes(id)?"★":"☆"}</button>
      </div>)}{!matches.length&&<p>{t("No places here yet","Пока нет мест")}</p>}</div>
    </aside>
    <div className="mt-saved"><h2>{t("Saved routes","Мои маршруты")}</h2>
      <p>{t("Your saved routes are available on all your devices.","Сохранённые маршруты доступны на всех ваших устройствах.")}</p>
      {saved.map((r,i)=><div key={i}><button onClick={()=>{show("trip");set(r);notify("");document.querySelector(".mt-grid")?.scrollIntoView()}}>{title(r)}</button>
        <button onClick={()=>change("remove",{route:r})}>{t("Remove","Удалить")}</button></div>)}
    </div>
  </section>}
  </>;
}
