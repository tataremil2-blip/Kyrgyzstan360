"use client";
import {mapAction} from "../map/measurement";
import {useCallback,useEffect,useMemo,useRef,useState,type ReactNode} from "react";
import {useRouter} from "next/navigation";
import tourRoutes from "@/lib/trip-pdf/tour-routes.json";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import {tourStopIds,transitStops} from "@/lib/trip-pdf/tour-program.mjs";
import GuideAdvice from "../map/GuideAdvice";
import {nextStops,planAddition,roadOptions,type RoadTable} from "@/lib/travel/next-stops";
import {matchStops,scheduleFor} from "@/lib/trip-budget/schedule";
import {stopLimit} from "@/lib/travel/route-stops.mjs";
import {createPlaceSearch} from "@/lib/travel/place-search.mjs";
import type {ActiveCatalog} from "../map/active-catalog";
import {useTravelRoads} from "./TravelMap";
import Itinerary from "./Itinerary";
import RouteFiles from "./RouteFiles";
import {samePlan} from "./local-trips";
import {itineraryDays} from "@/lib/travel/itinerary-days.mjs";
import PlaceCard from "../map/PlaceCard";
import PlaceQuick,{type PlaceMode} from "../map/PlaceQuick";
import {MapBrand,MapLocation,PanelHeader,TripHeader} from "../map/MapControls";
import {NextChoices,TripStop} from "../map/TripControls";
import RouteBudget,{type BudgetCache} from "../map/RouteBudget";
import ShareLink from "../shared-trip/ShareLink";
import {sharedPath} from "../shared-trip/links.mjs";
import {planDraft,sharedSchedule,selectedSchedule} from "../shared-trip/schedule";
import type {Estimate,EstimateSnapshot,SavedBudget} from "@/lib/trip-budget/types";
import type {PreviewData} from "../map/PlaceGallery";
import ReadyTours,{TripPlanning} from "../map/ReadyTours";
import BishkekList,{collectionOf,collectionTitle,type Collection} from "../map/BishkekList";
import MapCanvas from "../map/MapCanvas";
import MapDock,{RouteStartHint} from "../map/MapDock";
import MapSheet from "../map/MapSheet";
import {useTripSync,type Route,type Snapshot} from "./useTripSync";
import Premium,{InstallMap} from "../map/Premium";
import {enqueue} from "@/public/km/store.mjs";
import "./trip-sync.css";

type AuthorGuide=ActiveCatalog["guides"][number]&{season:{ru:string;en:string;it:string; fr:string}};
type MapRoute=Route & {preset?:string};
type Panel=Collection|"menu"|"trip"|"places"|"place"|"tours"|"contacts"|null;
type Props={incoming?:boolean;fromFile:boolean;loadFile:(route:Route)=>boolean;premiumUntil:number;catalog:ActiveCatalog;lang:"ru" | "en" | "it" | "fr";initialTour:string;emil:AuthorGuide[];directory:ReactNode;descriptions:Record<string,string>;
 previews:Record<string,PreviewData>;options:RoadTable;initialTool?:"pdf"|"budget";source?:SavedBudget;
 initialView:"trip"|"places"|"tours"|Collection|null;initialPlace:string;initialData:Snapshot & {route:MapRoute}};
const empty:string[]=[];
function Favourite({active,label,toggle}:{active:boolean;label:string;toggle:()=>void}){
  return <button className="km-star" aria-label={label} aria-pressed={active} onClick={toggle}>{active?"★":"☆"}</button>;
}
export default function Workspace({incoming,fromFile,loadFile,premiumUntil,catalog,lang,options:table,initialData,emil,directory,initialView,initialPlace,initialTour,initialTool,descriptions,previews,source}:Props){
  const router=useRouter();
  const {city,points,tourOnly,via}=catalog;
  const options=useMemo(()=>roadOptions(table),[table]);
  const searchPlaces=useMemo(()=>createPlaceSearch(points),[points]);
  const [drafts,setDrafts]=useState<BudgetCache>(()=>planDraft(initialData.route));
  const [copied,setCopied]=useState("");
  const guides=useMemo(()=>[...emil,...catalog.guides],[emil,catalog.guides]);
  const [panel,show]=useState<Panel>(initialPlace?"place":initialTour?"tours":initialView);
  const [current,setCurrent]=useState(initialPlace||"bishkek");
  const [day,selectDay]=useState(-1);
  const [clearing,confirmClear]=useState(false);
  const [selected,pick]=useState(initialPlace);
  const [placeMode,setPlaceMode]=useState<PlaceMode>("details");
  const quick=placeMode==="quick";
  const [focus,reset]=useState(0);
  const [programmeId,setProgramme]=useState(initialTour);
  const [draw,drawTrip]=useState(initialView==="trip"||!!initialTour);
  const ru=lang==="ru";
  const t=(en:string,russian:string, it: string, fr: string)=>lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  const [route,setRoute]=useState<MapRoute>(initialData.route.tour?{ids:[]}:initialData.route);
  const [expanded,expand]=useState(!initialTool&&!route.guide&&!route.preset);
  const [choosing,chooseOnMap]=useState(false);
  const [backStack,setBackStack]=useState<{panel:Panel;place:string;selected:string;scroll:number}[]>([]);
  const body=useRef<HTMLDivElement>(null);
  // Resume the guest's choice once. File downloads still require a click.
  useEffect(()=>{
    if(!initialTool || !body.current)return;
    const budget=body.current.querySelector<HTMLDetailsElement>(".km-budget");
    if(initialTool==="budget" && budget)budget.open=true;
    const control=body.current.querySelector<HTMLElement>(initialTool==="budget"?".trip-budget":".km-pdf");
    control?.focus({preventScroll:true});
    control?.scrollIntoView({block:initialTool==="budget"?"start":"center"});
  },[initialTool]);
  const {saved,stars,phase,change,flush,discard,dismiss,preserve,dirty}=useTripSync(initialData,points);
  const [query,search]=useState("");
  const [onlyStars,filter]=useState(false);
  const [busy,loading]=useState(false);
  const [message,notify]=useState("");
  const sync=phase==="saved"?t("Saved in this browser","Сохранено в этом браузере", "Salvato in questo browser", "Enregistré dans ce navigateur"):"";
  function set(next:Route){
    setRoute(next);
    if(incoming){
      // Editing an incoming copy is local to this tab. Keep the recipient's
      // existing draft intact, even after adding a place or clearing the map.
      setCopied("");
      if(fromFile)return;
      const hash=sharedPath(lang,next.ids,next).split("#")[1];
      window.history.replaceState(null,"","/"+lang+"/map"+(hash?"#"+hash:"?view=trip"));
      return;
    }
    change({action:"draft",route:next});
    // On reload an edited draft must not reopen the original saved trip.
    window.history.replaceState(null,"","/"+lang+"/map?view=trip");
  }

  const tour:TourRoute|undefined=tourRoutes.find(r=>r.id===programmeId);
  const tourPoints=useMemo<typeof points>(()=>tour?{...points,...tourOnly}:points,[points,tourOnly,tour]);
  // Preview a published route without replacing the traveller’s editable draft.
  const {preview,ids}=useMemo(()=>{
    const preview=guides.find(g=>g.id===programmeId);
    const ids=tour?tourStopIds(tour):preview?tourStopIds(preview):route.ids;
    return {preview,ids};
  },[tour,guides,programmeId,route.ids]);
  const collection=panel==="sights"||panel==="bars"?panel:null;
  const visible=draw&&!collection?ids:empty;
  const exploring=choosing||panel==="places"||backStack.some(entry=>entry.panel==="places")||!!selected&&!ids.includes(selected);
  const routeOnly=!!tour||!!preview||!!(visible.length&&(route.guide||route.preset)&&!exploring);
  const suggestions=useMemo(()=>((panel==="trip"&&expanded)||choosing)&&!tour?nextStops(route.ids,options):empty,[panel,expanded,choosing,tour,route.ids,options]);
  const guide=preview??(!tour?guides.find(g=>g.id===route.guide):undefined);
  const budgetKey=tour?"tour:"+tour.id:guide?"guide:"+guide.id:ids.join();
  const [exportState,setExportState]=useState<{key:string;budget?:EstimateSnapshot|null;plan?:ReturnType<typeof sharedSchedule>}>();
  const onExport=useCallback((budget:EstimateSnapshot|null|undefined,estimate?:Estimate)=>{
    const plan=budget && estimate ? sharedSchedule(budget.input,estimate) : undefined;
    setExportState({key:budgetKey,budget,plan});
  },[budgetKey]);
  const {segments,segmentStarts,status:roads,googleLinks,roadNotes,summary,approach,resetApproach,roadMeters}=
    useTravelRoads(visible,lang,tourPoints,"account",transitStops(visible,via),{
      id:tour?.id,day:-1,clearHighlight:()=>{pick("");selectDay(-1)}
    });
  // A day with an unpinned overnight camp can still cross a pass.
  const adviceIds=[...transitStops(ids,via),...(tour?.days[day]?.guidanceVia??[])];
  const advice=<GuideAdvice ids={adviceIds} lang={lang}/>;
  const name=(id:string)=>tourPoints[id][lang];

  const filtered=useMemo(()=>{
    if(panel!=="places"||(!query.trim()&&!onlyStars))return undefined;
    const matches=searchPlaces(query);
    return onlyStars?matches.filter(id=>stars.includes(id)):matches;
  },[panel,query,onlyStars,stars,searchPlaces]);
  const title=(r:Route)=>r.name||tourRoutes.find(t=>t.id===r.tour)?.title[lang]||guides.find(g=>g.id===r.guide)?.[lang]||r.ids.map(name).join(" — ");
  const account="/"+lang+"/my-travel";
  const onPlace=useCallback((id:string,compact=false)=>{
    // A waypoint belongs to the programme. It has no personal place card.
    if(tour && Object.hasOwn(tourOnly,id)){
      setPlaceMode("details");
      resetApproach();
      pick(previous=>previous===id?"":id);
      setBackStack([]);
      show("tours");
      return;
    }
    setPlaceMode(compact?"quick":"details");
    if(selected===id&&panel==="place")return;
    const previous={panel,place:current,selected,scroll:body.current?.scrollTop??0};
    if(!quick)setBackStack(stack=>[...stack,previous]);
    mapAction("map_place_select",{category:previews[id]?.group},id);
    setCurrent(id);pick(id);show("place");notify("");confirmClear(false);
  },[panel,current,selected,tour,tourOnly,resetApproach,quick,previews]);
  function back(){
    const previous=backStack.at(-1);
    if(!previous){open("trip");return}
    setBackStack(stack=>stack.slice(0,-1));
    setCurrent(previous.place);pick(previous.selected);show(previous.panel);notify("");confirmClear(false);
    if(previous.scroll)requestAnimationFrame(()=>body.current?.scrollTo(0,previous.scroll));
  }
  function open(next:Panel){
    if(next==="trip"&&panel!==next)mapAction("map_planner_open");
    setPlaceMode("details");
    resetApproach();
    setBackStack([]);chooseOnMap(false);
    pick("");show(next);notify("");confirmClear(false);setProgramme("");selectDay(-1);
    if(next==="sights"||next==="bars")setCurrent("bishkek");
    if(next==="trip"){drawTrip(true);expand(!route.guide&&!route.preset);reset(n=>n+1)}
    else if(next==="tours"||tour||preview)drawTrip(false);
  }
  function browseMap(){
    open(null);chooseOnMap(true);drawTrip(true);reset(n=>n+1);
  }
  function browsePlaces(){
    open("places");search("");filter(false);
    setBackStack([{panel:"trip",place:current,selected:"",scroll:body.current?.scrollTop??0}]);
  }
  function overview(){open(null);drawTrip(false);setProgramme("");reset(n=>n+1)}
  useEffect(()=>{
    const esc=(event:KeyboardEvent)=>{if(event.key==="Escape"&&!document.querySelector("dialog[open]")){setPlaceMode("details");pick("");show(null);selectDay(-1);setProgramme("");chooseOnMap(false);setBackStack([]);confirmClear(false)}};
    window.addEventListener("keydown",esc);
    return ()=>window.removeEventListener("keydown",esc);
  },[]);
  function edit(next:string[],stayOnMap=false){
    if(next.length>stopLimit)return;
    if(next.length===route.ids.length+1)mapAction("map_stop_add",{kind:"custom",count:next.length},next.join(","));
    else if(next.join()!==route.ids.join())mapAction("map_route_edit",{kind:"custom",count:next.length},next.join());
    // A quick add can close the sheet without mounting the calculator.
    // Remap selected nights now, before persisting or sharing the new order.
    const original=route.guide?guides.find(g=>g.id===route.guide):undefined;
    const draft=original ? drafts["guide-"+original.id] ?? {ids:route.ids,input:scheduleFor(route.ids,original.days)}
      : drafts.custom;
    if(!next.length)setDrafts(prev=>({...prev,custom:{ids:[],input:{}}}));
    const input=next.length && draft ? matchStops(draft,next) : undefined;
    if(input)setDrafts(prev=>({...prev,custom:{...draft,ids:next,input}}));
    set({ids:next,...(input && selectedSchedule(input))});
    if(stayOnMap){open(null);drawTrip(true);setPlaceMode("browse")}
    else open("trip");
    expand(true);
  }
  const addition=useMemo(()=>panel==="place"||panel==="menu"
    ? planAddition(route.ids,current,options,points[current],segments) : null,
    [panel,route.ids,current,options,points,segments]);
  const add=()=>{if(addition)edit(addition.ids,quick)};
  const insertion=addition?.between ? {between:addition.between,
    append:()=>edit([...route.ids,current],quick)} : undefined;
  function selectRoute(next:Route){
    const index=saved.indexOf(next);
    if(incoming||next.tour||next.days||next.nights||next.via){
      router.push("/"+lang+"/map?saved="+(next.key??index));
      return;
    }
    if(!next.guide)setDrafts(prev=>({...prev,custom:{ids:next.ids,input:{}}}));
    if(index>=0)window.history.replaceState(null,"","/"+lang+"/map?saved="+(next.key??index));
    setRoute(next);open("trip");expand(!next.guide);
  }
  function choose(g:ActiveCatalog["guides"][number]){
    const next={guide:g.id,ids:tourStopIds(g)};
    if(route.ids.length&&route.ids.join()!==next.ids.join()&&!window.confirm(t(
      "Replace all stops in My trip with this route?","Заменить все остановки в «Моём маршруте» выбранным маршрутом?", "Vuoi sostituire tutte le tappe del tuo viaggio con questo itinerario?", "Remplacer toutes les étapes de mon voyage par cet itinéraire ?")))return;
    set(next);open("trip");expand(false);
  }
  async function switchLanguage(next:Props["lang"]){
    await flush();
    if(dirty())return;
    const url=new URL(location.href);
    url.pathname="/"+next+"/map";
    url.searchParams.delete("place");
    url.searchParams.delete("view");
    url.searchParams.delete("tour");
    url.searchParams.delete("guide");
    if(preview){
      url.searchParams.set("guide",preview.id);
      url.searchParams.set("view","tours");
    }else if(tour)url.searchParams.set("tour",tour.id);
    else if(route.guide && panel==="trip")url.searchParams.set("guide",route.guide);
    else if(panel==="tours")url.searchParams.set("view","tours");
    if(panel==="place")url.searchParams.set("place",selected);
    if(collection||panel==="trip"||panel==="places"||(!panel&&draw))url.searchParams.set("view",panel||"trip");
    location.replace(url);
  }
  async function download(budget?:EstimateSnapshot|null){
    loading(true);notify("");
    try{
      const res=await fetch("/api/travel",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:"download",lang,...(budget?{owner:initialData.owner,budget}:{}),
          ...(tour?{tour:tour.id}:guide?{guide:guide.id}:{stops:ids})})});
      if(res.status===412){
        notify(t("The estimate changed. Recalculate in the budget panel, then download again.",
          "Сумма или тарифы изменились. Нажми «Пересчитать» в калькуляторе и скачай PDF ещё раз.", "La stima è cambiata. Ricalcola i costi nel pannello del budget, poi ripeti il download.", "Le budget a changé. Recalculez-le dans le volet Budget, puis relancez le téléchargement."));
        return;
      }
      if(!res.ok)throw Error();
      const a=document.createElement("a");
      const slug=tour?.id||guide?.id||ids.slice(0,3).join("-")||"trip";
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap-"+slug+"-"+lang+".pdf";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{notify(t("Download failed. Refresh and check your access.","Не удалось скачать PDF. Обновите страницу и проверьте доступ.", "Download non riuscito. Ricarica la pagina e controlla l’accesso.", "Échec du téléchargement. Actualisez la page et vérifiez votre accès."));}
    finally{loading(false);}
  }

  const calculator=(panel==="trip" || (panel==="tours" && (tour||preview))) && ids.length>1 &&
    <RouteBudget key={tour?.id??guide?.id??route.preset??route.key??"custom"} lang={lang} owner={initialData.owner} name={(id,locale)=>tourPoints[id][locale]}
      roadKm={roadMeters===undefined?undefined:roadMeters/1000}
      route={{ids,tour:tour?.id,guide:guide?.id}} days={tour?.days??guide?.days} source={source}
      bookTitle={guide?.days.length===3 && catalog.guides.some(g=>g.id===guide.id)?guide[lang]:undefined}
      resume={initialTool==="budget" && !!tour} drafts={drafts} onExport={onExport} busy={busy} download={download}
      remember={(key,draft)=>setDrafts(prev=>({...prev,[key]:draft}))}/>;

  const transportNote=guide?.id==="capital-foothills"&&<p className="km-guide-fare">{t(
    "Bus and park entry on day 2 cost 330 KGS per adult. The calculator estimates the alternative by car.",
    "Автобус и вход в парк во второй день — 330 сомов за взрослого. Калькулятор считает вариант поездки на машине.", "Il secondo giorno l’autobus e l’ingresso al parco costano 330 KGS per adulto. Il calcolatore stima l’alternativa in auto.", "Le deuxième jour, le bus et l’entrée au parc coûtent 330 KGS par adulte. Le calculateur estime la variante en voiture."
  )}</p>;
  const labels={sights:collectionTitle.sights[lang],bars:collectionTitle.bars[lang],menu:t("Menu","Меню", "Menu", "Menu"),trip:t("My route","Мой маршрут", "Il mio itinerario", "Mon itinéraire"),places:t("Search places","Поиск мест", "Cerca luoghi", "Rechercher un lieu"),place:t("Selected place","Выбранное место", "Luogo selezionato", "Lieu sélectionné"),contacts:t("Contacts","Контакты", "Contatti", "Contacts")};
  const toggleFavourite=(id:string)=>{
    const selected=!stars.includes(id);
    if(change({action:"star",id,selected})){
      mapAction(selected?"map_favorite_add":"map_favorite_remove",{category:previews[id]?.group},id);
    }
    if(premiumUntil>Date.now()){
      enqueue(initialData.owner,id,selected);
      window.dispatchEvent(new Event("km:sync"));
    }
  };
  const premiumButton=!!premiumUntil&&<InstallMap lang={lang}/>;
  const starLabel=(id:string)=>t("Favourite ","В избранное ", "Preferito ", "Favori ")+name(id);
  const pdf=()=>{
    const budget=budgetKey===exportState?.key ? exportState.budget : undefined;
    const calculating=!!calculator && budget===undefined;
    const label=budget ? budget.amount===null ? t("PDF with partial costs","PDF с неполной сметой", "PDF con costi parziali", "PDF avec budget partiel") :
      t("Download PDF with costs","Скачать PDF со сметой", "Scarica PDF con i costi", "Télécharger le PDF avec budget") : calculator ?
      t("PDF without costs","PDF без сметы", "PDF senza costi", "PDF sans budget") : t("Download PDF","Скачать PDF", "Scarica PDF", "Télécharger le PDF");
    return <button className="km-primary km-pdf" disabled={busy||calculating||(!tour&&!ids.length)}
      onClick={()=>download(budget)}>{busy?t("Preparing…","Готовим…", "Preparazione…", "Préparation…"):calculating?t("Calculating…","Считаем…", "Calcolo…", "Calcul en cours…"):label}</button>;
  };
  // The map can be saved immediately, before the first estimate arrives.
  const original=tour?initialData.route:route;
  const fallback=original.tour===tour?.id && original.guide===guide?.id &&
    original.ids.join()===ids.join() && (original.days||original.nights||original.via)
    ? {days:original.days,nights:original.nights,via:original.via}:undefined;
  // Sharing and saving a manual selection must not wait for a new price quote.
  const selectedPlan=!tour && !guide && drafts.custom?.ids.join()===budgetKey
    ? selectedSchedule(drafts.custom.input) : undefined;
  const schedule=selectedPlan??(exportState?.key===budgetKey?exportState.plan:undefined)??fallback;
  const plan={ids,tour:tour?.id,guide:guide?.id,...schedule,days:schedule?.days??tour?.days.length??guide?.days.length};
  const receiving=incoming && (tour?tour.id===initialData.route.tour:!preview);
  const share=!!ids.length && <ShareLink lang={lang} {...plan}
    km={roadMeters===undefined?undefined:roadMeters/1000}/>;
  const count=new Intl.PluralRules(lang).select(ids.length);
  const stops=ru?(count==="one"?"место":count==="few"?"места":"мест"):lang === "fr" ? (ids.length===1 ? "étape" : "étapes") : lang === "it" ? (ids.length===1?"tappa":"tappe") : (ids.length===1?"stop":"stops");
  // Only the map is cropped to a day. The estimate, PDF, Google Maps and
  // shared snapshot all retain the full sequence, including return visits.
  const days=itineraryDays(ids,tour?.days??guide?.days,schedule);
  const span=days[day];
  const start=span?.start,end=span?.end;
  const frame=useMemo(()=>{
    if(start===undefined||end===undefined||!visible.length)return {ids:visible,segments};
    return {ids:visible.slice(start,end+1),segments:segments.filter((_,i)=>
      segmentStarts[i]>=start && segmentStarts[i]<end)};
  },[visible,segments,segmentStarts,start,end]);
  function showDay(index:number){
    resetApproach();
    pick("");
    selectDay(index);
    reset(n=>n+1);
  }
  function startEditing(){
    if(tour){
      const editable=ids.filter(id=>Object.hasOwn(points,id)).filter((id,i,list)=>i===0||id!==list[i-1]);
      if(editable.length!==ids.length&&!window.confirm(t(
        "Some waypoints are only available on the guided tour. Create an editable copy using the regular map stops? The original link will still open the full tour.",
        "На маршруте есть служебные точки тура. Создать копию только с доступными для редактирования остановками? По исходной ссылке останется полный тур.", "Alcune tappe intermedie sono disponibili solo nel tour con guida. Vuoi creare una copia modificabile con le tappe della mappa standard? Il link originale continuerà ad aprire il tour completo.", "Certaines étapes sont réservées au circuit avec guide. Créer une copie modifiable avec les lieux disponibles sur la carte ? Le lien d’origine ouvrira toujours le circuit complet.")))return;
      const copy={ids:editable,days:plan.days,...(ids.length===editable.length && schedule)};
      setDrafts(prev=>({...prev,...planDraft(copy)}));
      set(copy);open("trip");
    }
    expand(true);
    if(!tour && day<0 && days.length)showDay(0);
    requestAnimationFrame(()=>{
      const root=body.current;
      (root?.querySelector(".km-itinerary-day button[aria-expanded=true]")??root?.querySelector(".km-itinerary"))
        ?.scrollIntoView({block:"start"});
    });
  }
  const personal=!preview && (!tour || original.tour===tour.id);
  const portable:Route={...plan,...(personal && original.name && {name:original.name})};
  const planKey=JSON.stringify(portable);
  const isSaved=copied===planKey && saved.some(item=>samePlan(item,portable));
  const files=<RouteFiles key={budgetKey} lang={lang} account={account} route={ids.length?portable:undefined}
    saved={isSaved} fromFile={fromFile && receiving} load={loadFile} save={()=>{
      const data=personal && !receiving && original.key ? {...portable,key:original.key} : portable;
      if(change({action:receiving && !fromFile?"copy":"save",route:data})){
        setCopied(planKey);
        mapAction("map_route_saved",{kind:tour?"tour":guide?"guide":"custom",count:data.ids.length,meters:roadMeters},planKey);
      }
    }}/>;
  const invite=receiving && !!ids.length && (!fromFile || tour) && <section className="km-received">
    {!fromFile&&<h2>{t("Shared itinerary","Маршрут по ссылке", "Itinerario condiviso", "Itinéraire partagé")}</h2>}
    {!fromFile&&!isSaved&&<p>{t("Your draft is untouched. Save this copy to keep it in this browser.",
      "Ваш черновик остался на месте. Сохраните копию, чтобы вернуться к ней в этом браузере.", "La bozza resta invariata. Salva questa copia per conservarla nel browser.", "Votre brouillon reste inchangé. Enregistrez cette copie pour la conserver dans ce navigateur.")}</p>}
    <button className="km-soft" onClick={startEditing}>{t("Edit route","Изменить маршрут", "Modifica itinerario", "Modifier l’itinéraire")}</button>
  </section>;
  const confirmation=clearing&&<div className="km-confirm" role="alert">
    <p>{tour||preview?t("Close this programme? Your draft will stay unchanged.","Закрыть программу? Ваш черновик останется на месте.", "Vuoi chiudere questo programma? La bozza resterà invariata.", "Fermer ce programme ? Votre brouillon reste inchangé."):
      t("Remove all stops? Saved routes and favourites will stay in this browser.","Убрать все остановки? Сохранённые маршруты и избранное останутся в этом браузере.", "Vuoi rimuovere tutte le tappe? Gli itinerari salvati e i preferiti resteranno in questo browser.", "Supprimer toutes les étapes ? Vos favoris et vos itinéraires enregistrés resteront dans ce navigateur.")}</p>
    <div className="km-buttons">
      <button className="km-clear" onClick={()=>{
        if(!tour&&!preview){edit([]);return}
        if(receiving)window.history.replaceState(null,"","/"+lang+"/map");
        overview();
      }}>{t("Clear","Очистить", "Cancella", "Effacer")}</button>
      <button className="km-soft" onClick={()=>confirmClear(false)}>{t("Cancel","Отмена", "Annulla", "Annuler")}</button>
    </div>
  </div>;
  const planFirst=!guide && !tour && (!receiving || fromFile);
  const planning=<>{summary}{calculator}</>;
  const itinerary=!!ids.length&&<Itinerary key={budgetKey} lang={lang}
    title={(personal&&original.name)||tour?.title[lang]||guide?.[lang]||""}
    fromFile={fromFile && receiving} planner={planFirst&&<>{planning}{files}</>}
    count={ids.length+" "+stops+" "+t("in your trip","в маршруте", "nel tuo viaggio", "dans votre voyage")} ids={ids} name={name}
    guide={guide} tour={tour} days={days} selected={span?day:-1} select={showDay}
    pdf={pdf()} google={googleLinks} clear={()=>confirmClear(true)} confirmation={confirmation} message={message}
    stop={i=>{
      const id=ids[i];
      return Object.hasOwn(tourOnly,id)?
        <button type="button" className="km-waypoint" key={i} onClick={()=>onPlace(id)} aria-pressed={selected===id}>
          <small>{t("Stop","Остановка", "Tappa", "Étape")} {i+1}</small>{name(id)}
        </button>:
        <TripStop key={i} lang={lang} ids={ids} index={i} name={name(id)}
          description={descriptions[id]} preview={previews[id]} open={()=>onPlace(id)} edit={tour||preview?undefined:edit}/>;
    }}/>;
  const tripDetails=<>
    {!planFirst&&planning}
    {transportNote}
    {invite}
    {!planFirst&&files}
    {share}
    {advice}
    {roadNotes}
    {roads}
  </>;
  const floating=panel==="menu"||panel==="place";
  const placeList=<>
    <div className="km-search-row">
      <input type="search" placeholder={t("Search places","Поиск по названию", "Cerca luoghi", "Rechercher un lieu")} aria-label={t("Search places","Поиск мест", "Cerca luoghi", "Rechercher un lieu")} value={query} onChange={e=>search(e.target.value)}/>
      <button className="km-filter" aria-label={t("Favourites","Избранное", "Preferiti", "Favoris")+" · "+stars.length} title={t("Favourites","Избранное", "Preferiti", "Favoris")}
        aria-pressed={onlyStars} onClick={()=>filter(!onlyStars)}><span aria-hidden="true">★</span> {stars.length}</button>
    </div>
    {filtered?.map(id=><div className="km-row" key={id}><button onClick={()=>onPlace(id)}>{name(id)}</button>
      <Favourite active={stars.includes(id)} label={starLabel(id)} toggle={()=>toggleFavourite(id)}/></div>)}
    {filtered?.length===0&&<><p role="status">{onlyStars&&!stars.length?t("No favourites yet.","В избранном пока нет мест.", "Nessun preferito per ora.", "Aucun favori pour le moment."):t("No places found.","Ничего не найдено.", "Nessun luogo trovato.", "Aucun lieu trouvé.")}</p>
      <button className="km-soft" onClick={()=>{filter(false);search("")}}>{t("Clear search","Очистить поиск", "Cancella ricerca", "Effacer la recherche")}</button></>}
  </>;
  if(phase==="expired")return <main className="mt"><section className="mt-title" role="alert">
    <h1>{t("Check your access","Проверьте доступ", "Controlla l’accesso", "Vérifier votre accès")}</h1>
    <p>{t("Your session or map access has ended. Sign in again with the same email.","Сессия или доступ к карте истекли. Войдите снова с той же почтой.", "La sessione o l’accesso alla mappa è scaduto. Accedi di nuovo con la stessa email.", "Votre session ou votre accès à la carte a expiré. Reconnectez-vous avec la même adresse e-mail.")}</p>
    <a className="mt-link" href={account}>{t("My account","Личный кабинет", "Il mio account", "Mon compte")} →</a>
  </section></main>;
  const blocked=phase==="conflict";
  return <main className={"km"+(panel?" km-open km-"+panel+"-open":"")}>
    {!!premiumUntil&&<Premium owner={initialData.owner} until={premiumUntil} lang={lang} ids={ids}
      tour={tour?.id} day={day} saved={saved.filter(r=>!r.tour)} stars={stars}
      showFavorites={()=>{open("places");search("");filter(true)}}/>}
    <h1 className="sr-only">{t("Map of Kyrgyzstan","Карта Кыргызстана", "Mappa del Kirghizistan", "Carte du Kirghizistan")}</h1>
    {(blocked||phase==="error"||phase==="full")&&<div className={blocked?"km-sync-block":"km-sync-warning"}>
      <div role="alert">
        {blocked?<><p>{t("Another tab changed this draft. Save your stops separately or load the newer draft.",
          "Черновик изменён в другой вкладке. Сохраните свои остановки отдельно или откройте новую версию.", "La bozza è stata modificata in un’altra scheda. Salva le tue tappe a parte o carica la bozza più recente.", "Ce brouillon a changé dans un autre onglet. Enregistrez vos étapes séparément ou chargez la dernière version.")}</p>
          <button onClick={preserve}>{t("Save separately","Сохранить отдельно", "Salva a parte", "Enregistrer séparément")}</button>
          <button onClick={discard}>{t("Reload draft","Загрузить черновик", "Ricarica bozza", "Recharger le brouillon")}</button>
        </>:<>
          <p>{phase==="full"?t("30 routes saved. Remove one in My account to save another.","Сохранено 30 маршрутов. Чтобы добавить новый, удалите один в кабинете.", "Hai salvato 30 itinerari. Eliminane uno da «Il mio account» per salvarne un altro.", "Vous avez enregistré 30 itinéraires. Supprimez-en un dans Mon compte pour en ajouter un autre."):
            t("Browser storage is unavailable. Changes won’t be saved. Allow site storage or download your route file.",
              "Хранилище браузера недоступно. Изменения не сохранятся. Разрешите хранение данных сайта или скачайте файл маршрута.", "Il browser non può salvare le modifiche. Consenti al sito di memorizzare dati o scarica il file dell’itinerario.", "Stockage indisponible. Les modifications ne seront pas enregistrées. Autorisez le stockage du site ou téléchargez le fichier de votre itinéraire.")}</p>
          {phase==="error"&&<button onClick={flush}>{t("Retry","Повторить", "Riprova", "Réessayer")}</button>}
          <button onClick={dismiss}>{t("Continue without saving","Продолжить без сохранения", "Continua senza salvare", "Continuer sans enregistrer")}</button>
        </>}
      </div>
    </div>}
    <div className="km-sync-content" inert={blocked}>
    <div className="km-stage">
      <MapCanvas access={premiumUntil?"premium":"signed_in"}
        built={{ids:visible,meters:roadMeters,kind:tour?"tour":guide?"guide":route.preset?"preset":"custom"}} preserveView={placeMode!=="details"} city={city} routeOnly={routeOnly||!!span} stopOffset={start} points={tourPoints} matches={filtered} suggestions={suggestions} choosing={choosing} collection={collection} lang={lang} ids={frame.ids} segments={frame.segments} selected={selected} onPlace={onPlace} overview={focus} approach={panel==="trip"||panel==="tours"?approach:undefined}/>
      <MapBrand lang={lang} switchLanguage={switchLanguage}/>
      {!panel&&!choosing&&<button className="km-menu" onClick={()=>{if(collectionOf(current,city))setCurrent("bishkek");open("menu")}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h12"/></svg>{labels.menu}</button>}
      {choosing&&!panel?<div className="km-locate km-picking">
        <button className="km-back" onClick={()=>open("trip")}>{t("Back","Назад", "Indietro", "Retour")}</button>
        <span>{route.ids.length?t("Choose the next stop","Выберите следующую точку", "Scegli la prossima tappa", "Choisir la prochaine étape"):t("Choose a starting point","Выберите точку старта", "Scegli il punto di partenza", "Choisir le départ")}</span>
      </div>:!quick&&panel!=="trip"&&<MapLocation lang={lang} current={tour&&selected?name(selected):name(collectionOf(current,city)?"bishkek":current)} overview={overview}/>}
    </div>

    {panel==="tours"&&<ReadyTours lang={lang} tour={tour} day={day} selectDay={index=>{pick("");selectDay(index)}}
      choose={id=>{pick("");confirmClear(false);setProgramme(id);selectDay(-1);drawTrip(!!id);notify("")}} close={overview} custom={()=>open("trip")}
      name={name} applyPreset={preset=>{
        if(route.ids.length&&route.ids.join()!==preset.ids.join()&&!window.confirm(t(
          "Replace your current stops with this route?","Заменить текущие остановки выбранным маршрутом?", "Vuoi sostituire le tappe attuali con questo itinerario?", "Remplacer vos étapes actuelles par cet itinéraire ?")))return;
        window.history.replaceState(null,"","/"+lang+"/map?preset="+preset.id);
        setDrafts(prev=>({...prev,custom:{ids:preset.ids,input:{}}}));
        setRoute({ids:preset.ids,preset:preset.id});open("trip");expand(false);
      }}
      guidebook={{published:catalog.guides,emil,preview:preview?{
        route:preview,show:()=>choose(preview)
      }:undefined}}
      itinerary={tour||preview?itinerary:undefined} pdf={pdf()} status={<>{(tour||preview)&&tripDetails}{premiumButton}</>}/>}
    {panel==="menu"&&<div className="km-shade" onClick={()=>open(null)}/>}
    {quick&&<PlaceQuick lang={lang} name={name(current)} count={route.ids.length} last={route.ids.at(-1)===current}
      add={add} insertion={insertion} explore={()=>setPlaceMode("details")}
      close={()=>{open(null);chooseOnMap(choosing);setPlaceMode("browse")}}/>}
    {!quick&&panel&&panel!=="tours"&&<MapSheet lang={lang} movable={panel!=="menu"} className={"km-sheet"+(floating?" km-floating":panel==="places"?" km-lookup":panel==="trip"&&!ids.length?" km-empty-trip":"")}
      key={panel+selected+(panel==="trip"&&!ids.length?"-start":"")} label={panel==="place"?name(current):labels[panel]}>
      {panel==="trip"?<TripHeader lang={lang} account={account} close={()=>open(null)}/>:
        <PanelHeader lang={lang} title={labels[panel]} count={route.ids.length} close={()=>open(null)}
          back={panel==="place"||(panel==="places"&&backStack.length>0)?back:undefined}
          trip={floating?()=>open("trip"):undefined}/>}
      <div ref={body} className="km-body">
        {floating&&<>
          {panel==="menu"&&premiumButton}
          {panel==="menu"&&<nav className="km-actions" aria-label={t("Map navigation","Навигация по карте", "Navigazione sulla mappa", "Navigation sur la carte")}>
            <a className="km-soft" href={account}>{t("My account","Личный кабинет", "Il mio account", "Mon compte")}</a>
            <button className="km-soft" onClick={()=>open("places")}>{labels.places}</button>
            <button className="km-soft" onClick={()=>open("contacts")}>{labels.contacts}</button>
          </nav>}
          <PlaceCard catalog={catalog} browse={open} key={current} id={current} lang={lang} description={descriptions[current]} preview={previews[current]}
            favourite={<Favourite active={stars.includes(current)} label={starLabel(current)} toggle={()=>toggleFavourite(current)}/>}
            last={route.ids.at(-1)} count={route.ids.length} add={add} insertion={insertion} openPlaces={()=>open("places")}/>
        </>}
        {collection&&<BishkekList catalog={catalog} lang={lang} group={collection} choose={onPlace} switchTo={open}/>}
        {panel==="places"&&placeList}
        {panel==="contacts"&&<div className="mt">{directory}</div>}
        {panel==="trip"&&<>
          {!ids.length?<div className="km-start">
            <h2>{labels.trip}</h2>
            <RouteStartHint lang={lang}/>
            <button className="km-primary" onClick={browseMap}>{t("Choose on the map","Выбрать на карте", "Scegli sulla mappa", "Choisir sur la carte")}</button>
            <button className="km-soft" onClick={browsePlaces}>{labels.places}</button>
            {files}
          </div>:<>
            {itinerary}
            {tripDetails}
            <TripPlanning ids={ids} lang={lang} name={name}/>
            <NextChoices lang={lang} options={options} ids={ids} expanded={expanded} toggle={()=>expand(value=>!value)}
              suggestions={suggestions} name={name} choose={onPlace}>
              <div className="km-other">
                <button className="km-soft" onClick={browseMap}>{t("Choose on the map","Выбрать на карте", "Scegli sulla mappa", "Choisir sur la carte")}</button>
                <button className="km-soft" onClick={browsePlaces}>{labels.places}</button>
              </div>
            </NextChoices>
            <div className="km-save-info">{sync||(premiumUntil
              ? t("Favourites sync across devices. Routes and estimates stay in this browser.","Избранное синхронизируется между устройствами. Маршруты и сметы остаются в этом браузере.", "I preferiti si sincronizzano tra dispositivi. Itinerari e stime restano in questo browser.", "Les favoris sont synchronisés entre vos appareils. Les itinéraires et les budgets restent dans ce navigateur.")
              : t("Routes and favourites stay in this browser only. Download a PDF before clearing site data.","Маршруты и избранное хранятся только в этом браузере. Скачайте PDF до очистки данных сайта.", "Itinerari e preferiti restano solo in questo browser. Scarica un PDF prima di cancellare i dati del sito.", "Les itinéraires et les favoris restent dans ce navigateur. Téléchargez un PDF avant d’effacer les données du site."))}</div>
          </>}
          {premiumButton}
          {!!saved.length&&<h3>{t("Saved routes","Сохранённые маршруты", "Itinerari salvati", "Itinéraires enregistrés")}</h3>}
          {saved.map((r,i)=><button key={i} className="km-choice" onClick={()=>selectRoute(r)}>{title(r)}</button>)}
        </>}
        {sync&&(!ids.length||panel!=="trip")&&<p role="status">{sync}</p>}
      </div>
    </MapSheet>}
    {!quick && panel!=="menu" && !choosing && <MapDock lang={lang} active={panel} open={open} count={route.ids.length}/>}
    </div>
  </main>;
}
