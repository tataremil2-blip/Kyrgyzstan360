"use client";
import {useCallback,useEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {tourPoints,tourRoutes,tourStopIds} from "@/lib/trip-pdf/tour-routes";
import catalog from "@/lib/trip-pdf/catalog.json";
import {useTravelRoads} from "./TravelMap";
import MapCanvas from "../map/MapCanvas";

type AuthorGuide=(typeof catalog.guides)[number]&{season:{ru:string;en:string}};
type Route={ids:string[],guide?:string};
type Panel="menu"|"trip"|"places"|"place"|"book"|"tours"|"contacts"|null;
type Props={lang:"ru"|"en";emil:AuthorGuide[];directory:ReactNode;descriptions:Record<string,string>;
 initialView:"trip"|"places"|null;initialPlace:string;initialData:{route:Route,saved:Route[],stars:string[]}};
const empty:string[]=[];
export default function Workspace({lang,initialData,emil,directory,initialView,initialPlace,descriptions}:Props){
  const guides=[...emil,...catalog.guides];
  const [panel,show]=useState<Panel>(initialPlace?"place":initialView);
  const [selected,pick]=useState(initialPlace);
  const [focus,reset]=useState(0);
  const [tourId,setTour]=useState("");
  const [draw,drawTrip]=useState(initialView==="trip");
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

  const tour=tourRoutes.find(r=>r.id===tourId);
  const ids=useMemo(()=>tour?tourStopIds(tour):route.ids,[tour,route.ids]);
  const visible=draw?ids:empty;
  const guide=!tour?guides.find(g=>g.id===route.guide):undefined;
  const {segments,status:roads}=useTravelRoads(visible,lang);
  const name=(id:string)=>tourPoints[id][lang];
  const place=tourPoints[selected];
  const matches=Object.keys(tourPoints).filter(id=>(!onlyStars||stars.includes(id))&&name(id).toLowerCase().includes(query.trim().toLowerCase()));
  const title=(r:Route)=>guides.find(g=>g.id===r.guide)?.[lang]||r.ids.map(name).join(" → ");
  const account="/"+lang+"/my-travel";
  const onPlace=useCallback((id:string)=>{pick(id);show("place");notify("")},[]);
  function open(next:Panel){
    pick("");show(next);notify("");
    if(next==="trip"){drawTrip(true);reset(n=>n+1)}
    if(next==="tours"){setTour("");drawTrip(false)}
  }
  function overview(){open(null);drawTrip(false);setTour("");reset(n=>n+1)}
  useEffect(()=>{
    const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"){pick("");show(null)}};
    window.addEventListener("keydown",esc);
    return ()=>window.removeEventListener("keydown",esc);
  },[]);
  function edit(next:string[]){
    setTour("");set({ids:next});drawTrip(true);open("trip");
  }
  function selectRoute(next:Route){
    setTour("");setRoute(next);open("trip");
  }
  function choose(id:string){
    const g=guides.find(item=>item.id===id);
    if(g)selectRoute({guide:g.id,ids:g.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1])});
  }
  function move(i:number,step:number){
    const list=ids.slice();
    const [stop]=list.splice(i,1);list.splice(i+step,0,stop);
    edit(list.filter((id,index)=>id!==list[index-1]));
  }
  async function download(){
    loading(true);notify("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:"download",lang,...(tour?{tour:tour.id}:guide?{guide:guide.id}:{stops:ids})})});
      if(!res.ok)throw Error();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap.pdf";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{notify(t("Download failed. Refresh and check your access.","Не удалось скачать PDF. Обновите страницу и проверьте доступ."));}
    finally{loading(false);}
  }

  const dayCount=(n:number)=>new Intl.NumberFormat(ru?"ru":"en",{style:"unit",unit:"day",unitDisplay:"long"}).format(n);
  const labels={menu:t("Menu","Меню"),trip:t("My route","Мой маршрут"),places:t("All places","Все места"),place:t("Selected place","Выбранное место"),book:t("Guidebook","Гайдбук"),tours:t("Ready tours","Готовые туры"),contacts:t("Contacts","Контакты")};
  const favourite=(id:string)=><button className="km-star" aria-label={t("Favourite ","В избранное ")+name(id)} aria-pressed={stars.includes(id)} onClick={()=>change("star",{id,selected:!stars.includes(id)})}>{stars.includes(id)?"★":"☆"}</button>;
  const pdf=<button className="km-primary" disabled={busy||!ids.length} onClick={download}>{busy?t("Preparing…","Готовим…"):t("Download PDF","Скачать PDF")}</button>;
  const placeList=<>
    <input type="search" placeholder={t("Search places","Поиск по названию")} aria-label={t("Search places","Поиск мест")} value={query} onChange={e=>search(e.target.value)}/>
    <button className="km-filter" aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}>{onlyStars?labels.places:t("Favourites","Избранное")+" · "+stars.length}</button>
    {matches.map(id=><div className="km-row" key={id}><button onClick={()=>onPlace(id)}>{name(id)}</button>{favourite(id)}</div>)}
    {!matches.length&&<p>{t("No places found.","Ничего не найдено.")}</p>}
  </>;
  return <main className={"km"+(panel?" km-open":"")}>
    <div className="km-stage">
      <MapCanvas lang={lang} ids={visible} segments={segments} selected={selected} onPlace={onPlace} overview={focus}/>
      <div className="km-brand"><a href={"/"+lang}><svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span></div>
      <button className="km-menu" aria-expanded={panel==="menu"} onClick={()=>open(panel==="menu"?null:"menu")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h12"/></svg>{labels.menu}</button>
      <button className="km-locate" onClick={overview} aria-label={t("Map overview","Вся карта")}>⌖ {t("Overview","Вся карта")}</button>
      {!panel&&<nav className="km-dock" aria-label={t("Plan your trip","Планирование поездки")}>
        <button onClick={()=>open("tours")}><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.4 5.6L8 16l2.4-5.6z"/></svg>{labels.tours}</button>
        <button onClick={()=>open("book")}><svg viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/></svg>{labels.book}</button>
        <button className="km-main" onClick={()=>{setTour("");open("trip")}}><svg viewBox="0 0 24 24"><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M16.5 6H7a3 3 0 0 0 0 6h10a3 3 0 0 1 0 6H8"/></svg>{labels.trip} <b>{route.ids.length}</b></button>
        <button onClick={()=>open("places")}><svg viewBox="0 0 24 24"><path d="M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg>{labels.places} · {Object.keys(tourPoints).length}</button>
      </nav>}
    </div>
    {panel&&<aside className="km-sheet" key={panel+selected} aria-label={labels[panel]}>
      <div className="km-head"><h2>{panel==="trip"&&tour?labels.tours:labels[panel]}</h2><button aria-label={t("Close","Закрыть")} onClick={()=>open(null)}>×</button></div>
      <div className="km-body">
      {panel==="menu"&&<>
        <a className="km-account" href={account}>{t("My account","Личный кабинет")} ↗</a>
        {(["places","trip","tours","book","contacts"] as const).map(k=><button className="km-choice" key={k} onClick={()=>{setTour("");open(k)}}>{labels[k]} →</button>)}
        <a className="km-choice" href={"/"+(ru?"en":"ru")+"/map"}>{ru?"English":"Русский"} →</a>
      </>}
      {panel==="places"&&placeList}
      {panel==="place"&&place&&<>
        <div className="km-row"><h3>{name(selected)}</h3>{favourite(selected)}</div>
        <p>{descriptions[selected]}</p>
        <a href={"https://www.google.com/maps/search/?api=1&query="+place.lat+","+place.lng} target="_blank" rel="noopener noreferrer">Google Maps ↗</a>
        <p>{place.lat.toFixed(5)}, {place.lng.toFixed(5)}</p>
        <button className="km-primary" disabled={route.ids.length>=24||route.ids.at(-1)===selected}
          onClick={()=>edit([...route.ids,selected])}>{t("+ Add to my route","+ Добавить в мой маршрут")}</button>
        <button className="km-choice" onClick={()=>{setTour("");open("trip")}}>{labels.trip} · {route.ids.length} →</button>
        <button className="km-choice" onClick={()=>open("places")}>{labels.places} →</button>
      </>}
      {panel==="contacts"&&<div className="mt">{directory}</div>}
      {panel==="book"&&[emil,catalog.guides].map((group,i)=><section key={i}>
        <h3>{i?t("Guidebook 2027","Из книги 2027"):t("Emil’s routes","Маршруты Эмиля")} · {group.length}</h3>
        {group.map(g=><button className="km-choice" key={g.id} onClick={()=>choose(g.id)}><small>{dayCount(g.days.length)}</small>{g[lang]} →</button>)}
      </section>)}
      {panel==="tours"&&[false,true].map(summer=><section key={String(summer)}>
        <h3>{summer?t("Summer tours","Летние туры"):t("Winter tours","Зимние туры")}</h3>
        {tourRoutes.filter(r=>["individual","group"].includes(r.id)===summer).map(r=><button className="km-choice" key={r.id} onClick={()=>{setTour(r.id);open("trip")}}><small>{dayCount(r.days.length)}</small>{r.title[lang]} →</button>)}
      </section>)}
      {panel==="trip"&&<>
        {(tour||guide)&&<h3>{tour?.title[lang]||guide?.[lang]}</h3>}
        <div className="km-buttons">{pdf}
          {tour?<a href={"/"+lang+(tour.id==="winter-freeride"?"/winter-freeride":"/tours/"+tour.id)}>{t("Explore tour","Изучить тур")} ↗</a>:
            <button disabled={!ids.length} onClick={()=>change("save",{route})}>{t("Save route","Сохранить маршрут")}</button>}
        </div>
        {message&&<p role="alert">{message}</p>}
        {roads}
        {guide&&<details><summary>{t("Day by day","Программа по дням")}</summary>{guide.days.map((d,i)=><p key={i}><b>{i+1}. </b>{d[lang]}</p>)}</details>}
        {tour&&<details><summary>{t("Day by day","Программа по дням")}</summary>{tour.days.map((d,i)=><p key={i}><b>{i+1}. {d.title[lang]} </b>{d.description[lang]}</p>)}</details>}
        {ids.map((id,i)=><div className="km-stop" key={i}>
          <span>{i+1}. {name(id)}</span>
          {!tour&&<><button aria-label={t("Move up ","Поднять ")+name(id)} disabled={!i} onClick={()=>move(i,-1)}>↑</button>
          <button aria-label={t("Remove ","Удалить ")+name(id)} onClick={()=>edit(ids.filter((_,j)=>j!==i).filter((x,j,a)=>x!==a[j-1]))}>×</button></>}
        </div>)}
        {tour?<button className="km-choice" onClick={()=>open("tours")}>← {labels.tours}</button>:<>
          <button className="km-choice" onClick={()=>open("places")}>+ {t("Add a stop","Добавить остановку")} · {ids.length}/24</button>
          {!!ids.length&&<button className="km-choice" onClick={()=>edit([])}>{t("Start over","Начать заново")}</button>}
          {!!saved.length&&<h3>{t("Saved routes","Сохранённые маршруты")}</h3>}
          {saved.map((r,i)=><button key={i} className="km-choice" onClick={()=>selectRoute(r)}>{title(r)} →</button>)}
        </>}
      </>}
      {sync&&<p role="status">{sync}</p>}
      </div>
    </aside>}
  </main>;
}
