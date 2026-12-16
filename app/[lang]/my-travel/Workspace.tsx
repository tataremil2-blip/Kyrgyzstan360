"use client";
import {useCallback,useEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {tourPoints,tourRoutes,tourStopIds,withTransit} from "@/lib/trip-pdf/tour-routes";
import GuideAdvice from "../map/GuideAdvice";
import {nextStops} from "@/lib/travel/next-stops";
import {createPlaceSearch} from "@/lib/travel/place-search.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
import {useTravelRoads} from "./TravelMap";
import Guidebook from "../map/Guidebook";
import PlaceCard,{Thumbnail} from "../map/PlaceCard";
import ReadyTours from "../map/ReadyTours";
import BishkekList,{collectionOf,collectionTitle,type Collection} from "../map/BishkekList";
import MapCanvas from "../map/MapCanvas";
import MapSheet from "../map/MapSheet";
import PlaceFilters from "../map/PlaceFilters";
import details from "@/lib/travel/place-details.json";
import {filterPlaces} from "@/lib/travel/place-categories.mjs";
import {moveStop} from "@/lib/travel/route-stops.mjs";
import {useTripSync,type Route,type Snapshot} from "./useTripSync";
import "./trip-sync.css";

type AuthorGuide=(typeof catalog.guides)[number]&{season:{ru:string;en:string}};
type Panel=Collection|"menu"|"trip"|"places"|"place"|"tours"|"contacts"|null;
type Props={lang:"ru"|"en";initialTour:string;emil:AuthorGuide[];directory:ReactNode;descriptions:Record<string,string>;
 initialView:"trip"|"places"|Collection|null;initialPlace:string;initialData:Snapshot};
const empty:string[]=[];
const searchPlaces=createPlaceSearch(tourPoints);
function Favourite({active,label,toggle}:{active:boolean;label:string;toggle:()=>void}){
  return <button className="km-star" aria-label={label} aria-pressed={active} onClick={toggle}>{active?"★":"☆"}</button>;
}
export default function Workspace({lang,initialData,emil,directory,initialView,initialPlace,initialTour,descriptions}:Props){
  const guides=[...emil,...catalog.guides];
  const [panel,show]=useState<Panel>(initialPlace?"place":initialTour?"tours":initialView);
  const [book,readBook]=useState(false);
  const [current,setCurrent]=useState(initialPlace||"bishkek");
  const [day,selectDay]=useState(-1);
  const [clearing,confirmClear]=useState(false);
  const [selected,pick]=useState(initialPlace);
  const [focus,reset]=useState(0);
  const [tourId,setTour]=useState(initialTour);
  const [draw,drawTrip]=useState(initialView==="trip"||!!initialTour);
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const [route,setRoute]=useState<Route>(initialData.route);
  const [expanded,expand]=useState(initialData.route.ids.length===1);
  const [choosing,chooseOnMap]=useState(false);
  const [backStack,setBackStack]=useState<{panel:Panel;place:string;selected:string;scroll:number}[]>([]);
  const body=useRef<HTMLDivElement>(null);
  const {saved,stars,phase,change,flush,discard,recover,preserve,dirty}=useTripSync(initialData);
  const [query,search]=useState("");
  const [onlyStars,filter]=useState(false);
  const [category,setCategory]=useState("all");
  const [busy,loading]=useState(false);
  const [message,notify]=useState("");
  const sync=phase==="pending"?t("Saving…","Сохраняем…"):phase==="saved"?t("Saved to your account","Сохранено в кабинете"):"";
  function set(next:Route){
    setRoute(next);change({action:"draft",route:next});
    // On reload an edited draft must not reopen the original saved trip.
    window.history.replaceState(null,"","/"+lang+"/map?view=trip");
  }

  const tour=tourRoutes.find(r=>r.id===tourId);
  const ids=useMemo(()=>tour?(tour.days[day]?.ids??tourStopIds(tour)):route.ids,[day,tour,route.ids]);
  const collection=panel==="sights"||panel==="bars"?panel:null;
  const visible=draw&&!collection?ids:empty;
  const suggestions=useMemo(()=>panel==="trip"&&expanded?nextStops(route.ids):empty,[panel,expanded,route.ids]);
  const guide=!tour?guides.find(g=>g.id===route.guide):undefined;
  const {segments,status:roads,directions,distance,complete,minutes}=useTravelRoads(visible,lang);
  // A day with an unpinned overnight camp can still cross a pass.
  const adviceIds=[...withTransit(ids),...(tour?.days[day]?.guidanceVia??[])];
  const advice=<GuideAdvice ids={adviceIds} lang={lang}/>;
  const name=(id:string)=>tourPoints[id][lang];

  const candidates=useMemo(()=>searchPlaces(query).filter(id=>!onlyStars||stars.includes(id)),[query,onlyStars,stars]);
  const matches=useMemo(()=>filterPlaces(candidates,category,details),[candidates,category]);
  const filtered=panel==="places"&&(query.trim()||onlyStars||category!=="all")?matches:undefined;
  const title=(r:Route)=>r.name||guides.find(g=>g.id===r.guide)?.[lang]||r.ids.map(name).join(" — ");
  const account="/"+lang+"/my-travel";
  const onPlace=useCallback((id:string)=>{
    if(selected===id&&panel==="place")return;
    const previous={panel,place:current,selected,scroll:body.current?.scrollTop??0};
    setBackStack(stack=>[...stack,previous]);
    setCurrent(id);pick(id);show("place");notify("");confirmClear(false);
  },[panel,current,selected]);
  function back(){
    const previous=backStack.at(-1);
    if(!previous){open("trip");return}
    setBackStack(stack=>stack.slice(0,-1));
    setCurrent(previous.place);pick(previous.selected);show(previous.panel);notify("");confirmClear(false);
    if(previous.scroll)requestAnimationFrame(()=>body.current?.scrollTo(0,previous.scroll));
  }
  function open(next:Panel){
    setBackStack([]);chooseOnMap(false);
    pick("");show(next);notify("");confirmClear(false);setTour("");selectDay(-1);
    if(next==="sights"||next==="bars")setCurrent("bishkek");
    if(next==="trip"){drawTrip(true);expand(route.ids.length===1);reset(n=>n+1)}
    else if(next==="tours"||tour)drawTrip(false);
  }
  function browseMap(){
    open(null);chooseOnMap(true);drawTrip(true);reset(n=>n+1);
  }
  function browsePlaces(){
    open("places");search("");filter(false);setCategory("all");
    setBackStack([{panel:"trip",place:current,selected:"",scroll:body.current?.scrollTop??0}]);
  }
  function overview(){open(null);drawTrip(false);setTour("");reset(n=>n+1)}
  useEffect(()=>{
    const esc=(event:KeyboardEvent)=>{if(!book&&event.key==="Escape"){pick("");show(null);setTour("");chooseOnMap(false);setBackStack([]);confirmClear(false)}};
    window.addEventListener("keydown",esc);
    return ()=>window.removeEventListener("keydown",esc);
  },[book]);
  function edit(next:string[]){
    const added=next.length>route.ids.length;
    set({ids:next});open("trip");expand(added||next.length===1);
    if(added)setCurrent(next[next.length-1]);
  }
  function selectRoute(next:Route){
    const index=saved.indexOf(next);
    if(index>=0)window.history.replaceState(null,"","/"+lang+"/map?saved="+(next.key??index));
    setRoute(next);open("trip");expand(next.ids.length===1);
  }
  function choose(g:(typeof catalog.guides)[number]){
    const next={guide:g.id,ids:g.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1])};
    if(route.ids.length&&route.ids.join()!==next.ids.join()&&!window.confirm(t(
      "Replace all stops in My trip with this route?","Заменить все остановки в «Моём маршруте» выбранным маршрутом?")))return;
    readBook(false);set(next);open("trip");expand(false);
  }
  async function switchLanguage(){
    await flush();
    if(dirty())return;
    const url=new URL(location.href);
    url.pathname=ru?"/en/map":"/ru/map";
    url.searchParams.delete("place");
    url.searchParams.delete("view");
    url.searchParams.delete("tour");
    if(tour)url.searchParams.set("tour",tour.id);
    if(panel==="place")url.searchParams.set("place",selected);
    if(collection||panel==="trip"||panel==="places"||(!panel&&draw))url.searchParams.set("view",panel||"trip");
    location.replace(url);
  }
  function move(i:number,step:number){
    const next=moveStop(ids,i,step);
    if(next)edit(next);
  }
  async function download(guideId?:string){
    loading(true);notify("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:"download",lang,...(guideId?{guide:guideId}:tour?{tour:tour.id}:guide?{guide:guide.id}:{stops:ids})})});
      if(!res.ok)throw Error();
      const a=document.createElement("a");
      const slug=guideId||tour?.id||guide?.id||ids.slice(0,3).join("-")||"trip";
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap-"+slug+"-"+lang+".pdf";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{notify(t("Download failed. Refresh and check your access.","Не удалось скачать PDF. Обновите страницу и проверьте доступ."));}
    finally{loading(false);}
  }

  const labels={sights:collectionTitle.sights[lang],bars:collectionTitle.bars[lang],menu:t("Menu","Меню"),trip:t("My route","Мой маршрут"),places:t("All places","Все места"),place:t("Selected place","Выбранное место"),book:t("Guidebook","Гайдбук"),tours:t("Ready tours","Готовые туры"),contacts:t("Contacts","Контакты")};
  const toggleFavourite=(id:string)=>change({action:"star",id,selected:!stars.includes(id)});
  const starLabel=(id:string)=>t("Favourite ","В избранное ")+name(id);
  const pdf=(guideId?:string)=><button className="km-primary km-pdf" disabled={busy||(!guideId&&!tour&&!ids.length)} onClick={()=>download(guideId)}>{busy?t("Preparing…","Готовим…"):t("Download PDF","Скачать PDF")}</button>;
  const count=new Intl.PluralRules(lang).select(ids.length);
  const stops=ru?(count==="one"?"место":count==="few"?"места":"мест"):(ids.length===1?"stop":"stops");
  const floating=panel==="menu"||panel==="place";
  const brand=<svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>;
  const backButton=<button className="km-back" onClick={back}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>{t("Back","Назад")}
  </button>;
  const tripButton=<button className="km-mini-trip" onClick={()=>open("trip")}>{labels.trip} <b>{route.ids.length}</b></button>;
  const placeList=<>
    <div className="km-search-row">
      <input type="search" placeholder={t("Search places","Поиск по названию")} aria-label={t("Search places","Поиск мест")} value={query} onChange={e=>search(e.target.value)}/>
      <button className="km-filter" aria-label={t("Favourites","Избранное")+" · "+stars.length} title={t("Favourites","Избранное")}
        aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}><span aria-hidden="true">★</span> {stars.length}</button>
    </div>
    <PlaceFilters lang={lang} ids={candidates} category={category} onChange={setCategory} details={details}/>
    {matches.map(id=><div className="km-row" key={id}><button onClick={()=>onPlace(id)}>{name(id)}</button>
      <Favourite active={stars.includes(id)} label={starLabel(id)} toggle={()=>toggleFavourite(id)}/></div>)}
    {!matches.length&&<><p role="status">{t("No places found.","Ничего не найдено.")}</p>
      <button className="km-soft" onClick={()=>{setCategory("all");filter(false);search("")}}>{t("Reset filters","Сбросить фильтры")}</button></>}
  </>;
  if(phase==="expired")return <main className="mt"><section className="mt-title" role="alert">
    <h1>{t("Check your access","Проверьте доступ")}</h1>
    <p>{t("Your session or map access has ended. Sign in again with the same email.","Сессия или доступ к карте истекли. Войдите снова с той же почтой.")}</p>
    <a className="mt-link" href={account}>{t("My account","Личный кабинет")} →</a>
  </section></main>;
  const blocked=phase==="conflict"||phase==="recover";
  return <main className={"km"+(panel?" km-open km-"+panel+"-open":"")}>
    {(blocked||phase==="error")&&<div className={blocked?"km-sync-block":"km-sync-warning"}>
      <div role="alert">
        {phase==="error"?<>
          <p>{t("Changes not saved. Check your connection and retry.","Изменения не сохранены. Проверьте связь и повторите попытку.")}</p>
          <button onClick={flush}>{t("Retry","Повторить")}</button>
        </>:<>
          <p>{phase==="conflict"?t("Another device changed this draft. Keep your stops as a separate route or load the newer draft.","На другом устройстве изменили черновик. Сохраните свои остановки отдельно или загрузите новую версию."):
            t("This tab has unsaved changes. Try to save them now?","В этой вкладке остались несохранённые изменения. Попробовать сохранить их сейчас?")}</p>
          <button onClick={phase==="conflict"?preserve:recover}>{phase==="conflict"?t("Keep my stops separately","Сохранить остановки отдельно"):t("Restore","Восстановить")}</button>
          <button onClick={discard}>{t("Discard local edits","Отменить местные изменения")}</button>
        </>}
      </div>
    </div>}
    <div className="km-sync-content" inert={blocked}>
    <div className="km-stage">
      <MapCanvas points={tourPoints} matches={filtered} suggestions={suggestions} choosing={choosing} collection={collection} lang={lang} ids={visible} segments={segments} selected={selected} onPlace={onPlace} overview={focus}/>
      <div className="km-brand">
        <a href={"/"+lang}>{brand}Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span>
        <button className="km-lang" title={ru?"English":"Русский"} aria-label={t("Switch to Russian","Переключить на английский")} onClick={switchLanguage}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12H21"/></svg>{ru?"EN":"RU"}
        </button>
      </div>
      {!panel&&!choosing&&<button className="km-menu" onClick={()=>{if(collectionOf(current))setCurrent("bishkek");open("menu")}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h12"/></svg>{labels.menu}</button>}
      {choosing&&!panel?<div className="km-locate km-picking">
        <button className="km-back" onClick={()=>open("trip")}>{t("Back","Назад")}</button>
        <span>{route.ids.length?t("Choose the next stop","Выберите следующую точку"):t("Choose a starting point","Выберите точку старта")}</span>
      </div>:panel!=="trip"&&<button className="km-locate" onClick={overview} title={t("Map overview","Вся карта")} aria-label={t("Map overview","Вся карта")}><i/><span>{t("Now","Сейчас")}</span> {name(collectionOf(current)?"bishkek":current)}</button>}
      {((!panel&&!choosing)||panel==="menu")&&<nav inert={panel==="menu"} className="km-dock" aria-label={t("Plan your trip","Планирование поездки")}>
        <button onClick={()=>open("tours")}><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="m16 8-2.4 5.6L8 16l2.4-5.6z"/></svg>{labels.tours}</button>
        <button aria-haspopup="dialog" aria-label={t("Guidebook routes","Маршруты из гайдбука")} onClick={()=>{open(null);readBook(true)}}><svg viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/></svg>{labels.book}</button>
        <button className="km-main" onClick={()=>{setTour("");open("trip")}}><svg viewBox="0 0 24 24"><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M16.5 6H7a3 3 0 0 0 0 6h10a3 3 0 0 1 0 6H8"/></svg>{labels.trip} <b>{route.ids.length}</b></button>
      </nav>}
    </div>

    {book&&<Guidebook lang={lang} emil={emil} current={route.guide} onClose={()=>readBook(false)} select={choose} pdf={pdf} message={message}/>}
    {panel==="tours"&&<ReadyTours lang={lang} tour={tour} day={day} selectDay={selectDay}
      choose={id=>{setTour(id);selectDay(-1);drawTrip(!!id);notify("")}} close={overview} custom={()=>open("trip")}
      pdf={pdf()} status={<>{tour&&advice}{directions}{roads}{message&&<p role="alert">{message}</p>}</>}/>}
    {panel==="menu"&&<div className="km-shade" onClick={()=>open(null)}/>}
    {panel&&panel!=="tours"&&<MapSheet lang={lang} movable={panel!=="menu"} className={"km-sheet"+(floating?" km-floating":"")}
      key={panel+selected+(panel==="trip"&&!ids.length?"-start":"")} label={panel==="place"?name(current):labels[panel]}>
      {panel==="trip"?<div className="km-trip-head">
        <a href={account}>{brand}{t("My account","Личный кабинет")}</a>
        <button className="km-soft" onClick={()=>open(null)}>{t("← Map","← На карту")}</button>
      </div>:<div className="km-head">
        {(panel==="place"||(panel==="places"&&backStack.length>0))&&backButton}
        {floating?tripButton:<h2>{labels[panel]}</h2>}
        <button className="km-close" aria-label={t("Close panel","Закрыть панель")} onClick={()=>open(null)}>×</button>
      </div>}
      <div ref={body} className="km-body">
        {floating&&<>
          {panel==="menu"&&<nav className="km-actions" aria-label={t("Map navigation","Навигация по карте")}>
            <a className="km-soft" href={account}>{t("My account","Личный кабинет")}</a>
            <button className="km-soft" onClick={()=>open("places")}>{labels.places}</button>
            <button className="km-soft" onClick={()=>open("contacts")}>{labels.contacts}</button>
          </nav>}
          <PlaceCard browse={open} key={current} id={current} lang={lang} description={descriptions[current]}
            favourite={<Favourite active={stars.includes(current)} label={starLabel(current)} toggle={()=>toggleFavourite(current)}/>}
            last={route.ids.at(-1)} count={route.ids.length} add={()=>edit([...route.ids,current])} openPlaces={()=>open("places")} pick={onPlace}/>
        </>}
        {collection&&<BishkekList lang={lang} group={collection} choose={onPlace} switchTo={open}/>}
        {panel==="places"&&placeList}
        {panel==="contacts"&&<div className="mt">{directory}</div>}
        {panel==="trip"&&<>
          {!ids.length?<div className="km-start">
            <h2>{labels.trip}</h2>
            <p>{t("Choose where you’d like to start your trip.","Выберите место, откуда хотите начать маршрут.")}</p>
            <div className="km-start-places">
              {["bishkek","almaty","osh","manas"].map(id=>
                <button className="km-soft" key={id} onClick={()=>onPlace(id)}>{name(id)}</button>)}
            </div>
            <button className="km-primary" onClick={browsePlaces}>
              {t("Choose another place","Выбрать другое место")}
            </button>
            <button className="km-start-map" onClick={browseMap}>{t("Choose on the map","Выбрать на карте")}</button>
          </div>:<>
            <div className="km-continue">
              <button className="km-primary km-next" disabled={ids.length>=24} aria-expanded={expanded&&ids.length<24}
                onClick={()=>expand(value=>!value)}>
                {ids.length>=24?t("24 stops added","Добавлено 24 остановки"):t("Where next?","Куда дальше?")}
                {ids.length<24&&<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>}
              </button>
              {suggestions.length>0&&<div className="km-options">
                <div className="km-origin">{t("Current stop","Текущая точка")} · <strong>{name(ids[ids.length-1])}</strong></div>
                {suggestions.map(id=><button className="km-option" key={id} onClick={()=>onPlace(id)}>
                  <i aria-hidden="true"/>{name(id)}
                </button>)}
                <div className="km-other">
                  <button className="km-soft" onClick={browseMap}>{t("Choose on the map","Выбрать на карте")}</button>
                  <button className="km-soft" onClick={browsePlaces}>{labels.places}</button>
                </div>
              </div>}
            </div>
            <h2>{route.name||labels.trip}</h2>
            {guide&&<h3>{guide[lang]}</h3>}
            <p><b>{ids.length}</b> {stops} {t("in your trip","в маршруте")}</p>
            {distance&&<strong className="km-distance">{complete?t("Trip distance","Длина маршрута"):t("Calculated sections","Рассчитанные участки")} · {distance}</strong>}
            {minutes>0&&<div className="km-time">≈ {minutes>=60?Math.floor(minutes/60)+t(" hr "," ч "):""}{minutes%60?minutes%60+t(" min"," мин"):""} {t("without stops","без остановок")}</div>}
            <div className="km-save-info">{sync||t("You can save this trip in your account.","Маршрут можно сохранить в личном кабинете.")}</div>
            {pdf()}
            {advice}
            {directions}
            {!clearing?<div className="km-buttons">
              <button className="km-clear" onClick={()=>confirmClear(true)}>{t("Clear map","Очистить карту")}</button>
              <button className="km-soft" disabled={phase==="pending"} onClick={()=>change({action:"save",route})}>{t("Save route","Сохранить маршрут")}</button>
            </div>:<div className="km-confirm" role="alert">
              <p>{t("Remove all stops? Saved routes and favourites will stay in your account.","Убрать все остановки? Сохранённые маршруты и избранное останутся в кабинете.")}</p>
              <div className="km-buttons">
                <button className="km-clear" onClick={()=>edit([])}>{t("Clear","Очистить")}</button>
                <button className="km-soft" onClick={()=>confirmClear(false)}>{t("Cancel","Отмена")}</button>
              </div>
            </div>}
            {message&&<p role="alert">{message}</p>}
            {roads}
            {guide&&<details><summary>{t("Day by day","Программа по дням")}</summary>{guide.days.map((d,i)=><p key={i}><b>{i+1}. </b>{d[lang]}</p>)}</details>}
            {ids.map((id,i)=><details className="km-stop" key={id+"-"+i}>
              <summary><Thumbnail id={id}/><span><small>{t("Stop","Остановка")} {i+1}</small>{name(id)}</span></summary>
              <p>{descriptions[id]}</p>
              <div className="km-stop-actions">
                <button className="km-primary" onClick={()=>onPlace(id)}>{t("Open","Открыть")}</button>
                <button className="km-clear" onClick={()=>edit(ids.filter((_,j)=>j!==i).filter((x,j,a)=>x!==a[j-1]))}>{t("Remove","Убрать")}</button>
                <button className="km-soft" disabled={!moveStop(ids,i,-1)} onClick={()=>move(i,-1)}>{t("Move up","Выше")}</button>
                <button className="km-soft" disabled={!moveStop(ids,i,1)} onClick={()=>move(i,1)}>{t("Move down","Ниже")}</button>
              </div>
              {((i>0&&!moveStop(ids,i,-1))||(i<ids.length-1&&!moveStop(ids,i,1)))&&
                <p className="km-visit-note">{t("Identical stops cannot be next to each other.","Одинаковые остановки нельзя ставить подряд.")}</p>}
            </details>)}
          </>}
          {!!saved.length&&<h3>{t("Saved routes","Сохранённые маршруты")}</h3>}
          {saved.map((r,i)=><button key={i} className="km-choice" onClick={()=>selectRoute(r)}>{title(r)}</button>)}
        </>}
        {sync&&(!ids.length||panel!=="trip")&&<p role="status">{sync}</p>}
      </div>
    </MapSheet>}
    </div>
  </main>;
}
