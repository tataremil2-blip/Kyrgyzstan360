"use client";

import {useCallback, useMemo, useState} from "react";
import {nextStops,type RoadOptions} from "@/lib/travel/next-stops";
import {useTravelRoads} from "../my-travel/TravelMap";
import MapCanvas from "./MapCanvas";
import MapDock,{RouteStartHint,routesTitle} from "./MapDock";
import MapSheet from "./MapSheet";
import PlacePreview, {type PreviewData} from "./PlaceGallery";
import {GuestBenefits, GuestUpgrade} from "./GuestBenefits";
import GuideAdvice from "./GuideAdvice";
import {MapBrand,MapLocation,PanelHeader,TripHeader} from "./MapControls";
import {NextChoices,TripStop} from "./TripControls";
import ReadyTours,{TripPlanning} from "./ReadyTours";
import tourRoutes from "@/lib/trip-pdf/tour-routes.json";
import type { TourRoute } from "@/lib/trip-pdf/tour-routes";
import {tourStopIds, transitStops} from "@/lib/trip-pdf/tour-program.mjs";
import routes from "@/lib/travel/guest-routes.json";
import "./guest-map.css";
import {guideBookProduct} from "../guide-book/product";
import RouteBudget,{type BudgetCache} from "./RouteBudget";
import type {SavedBudget} from "@/lib/trip-budget/types";

type Props = {
  options: RoadOptions;
  tourPins: Props["points"];
  tourVia: Record<string,string[]>;
  previews: Record<string, PreviewData>;
  points: Record<string, {ru: string; en: string; lat: number; lng: number}>;
  lang: "ru" | "en";
  price: string;
  destination: string;
  title: string;
  total: number;
  signedIn: boolean;
  owner?:string;
  source?:SavedBudget;
  resume?:boolean;
};

const empty: string[] = [];
const stopLimit = 24;
type Preset = (typeof routes)[number];
function routeQuery(ids:string[], preset?:Preset) {
  return preset ? "preset=" + preset.id : "stops=" + ids.join(",");
}
type Panel="places"|"trip"|"tours";

function withoutNeighbours(ids: string[]) {
  return ids.filter((id, i) => id !== ids[i - 1]);
}

function GuestRouteTools({lang, route}: {lang: Props["lang"]; route: string}) {
  const ru = lang === "ru";
  const access = (ru ? "Купить полную версию" : "Buy full access") + " · " + guideBookProduct.usd;
  const tools = [
    {
      id: "pdf",
      title: ru ? "Скачать маршрут в PDF" : "Download route PDF",
      detail: ru ? "Все остановки в выбранном порядке" : "Every stop in the order you chose",
      icon: <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7v7h7M12 11v6m-3-3 3 3 3-3"/>,
    },
  ];
  return <div className="guest-tools" role="group" aria-labelledby="guest-tools-price">
    <div id="guest-tools-price">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>
      {access}
    </div>
    {tools.map(tool => <a key={tool.id} aria-describedby="guest-tools-price"
      href={"/" + lang + "/my-travel?next=" + encodeURIComponent(route + "&tool=" + tool.id)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{tool.icon}</svg>
      <span>{tool.title}<small>{tool.detail}</small></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
    </a>)}
  </div>;
}

export default function GuestMap({lang, options, price, destination, title, total, points, tourPins, tourVia, signedIn, owner, source, resume, previews}: Props) {
  const [drafts,setDrafts]=useState<BudgetCache>({});
  const ru = lang === "ru";
  const t = (en: string, russian: string) => ru ? russian : en;
  const name = (id:string) => points[id][lang];
  const other = ru ? "en" : "ru";
  const params = new URLSearchParams(destination);
  const initial = params.get("place") ?? "";
  const [{ids:stops, preset}, setTrip] = useState<{ids:string[];preset?:Preset}>(() => {
    const preset = routes.find(route => route.id === params.get("preset"));
    if (preset) return {ids:preset.ids, preset};
    const ids = params.get("stops")?.split(",") ?? [];
    return {ids:ids.length <= stopLimit && ids.every(id => Object.hasOwn(points, id)) ? withoutNeighbours(ids) : []};
  });
  // Looking at a commercial route never replaces the visitor's own stops.
  const [tourId,setTourId] = useState(params.get("tour")??"");
  const tour: TourRoute | undefined = tourRoutes.find(route=>route.id===tourId);
  const [day,setDay] = useState(-1);
  const [highlight,highlightPin] = useState("");
  const visible = useMemo(()=>tour ? (tour.days[day]?.ids ?? tourStopIds(tour)) : stops,[tour,day,stops]);
  const mapPoints = useMemo(()=>tour ? {...points,...tourPins} : points,[tour,points,tourPins]);
  const transit = tour ? transitStops(visible,tourVia) : visible;
  const [panel, setPanel] = useState<Panel>(tour || params.get("view")==="tours" ? "tours" :
    stops.length || params.get("view")==="trip" ? "trip" : "places");
  const [confirmClear, setConfirmClear] = useState(false);
  const [selected, select] = useState(Object.hasOwn(points, initial) ? initial : "");
  const [accessOpen, setAccessOpen] = useState(false);
  const [overview, reset] = useState(0);
  const [wide, setWide] = useState(false);
  const [expanded, expand] = useState(!preset);
  const requested = params.has("stops") || params.has("preset") || params.has("tour") ? "" : destination;
  const keepRequest = params.has("guide") || params.has("saved") || params.has("itinerary");
  const next = tour ? "tour="+tour.id : stops.length ? routeQuery(stops,preset) : selected && !keepRequest ? "place=" + selected : requested;
  const reviewing = panel==="trip" && !selected;
  const browsing = panel==="places" && !selected;
  const isOverview = browsing && (!keepRequest || wide || stops.length>0) && !accessOpen;
  const lastVisit = stops.lastIndexOf(selected);
  const full = stops.length >= stopLimit;
  const suggestions = useMemo(()=>reviewing && expanded ? nextStops(stops,options) : empty,[reviewing, expanded, stops, options]);
  const {segments,summary,status,directions,approach,resetApproach} = useTravelRoads(
    visible,lang,mapPoints,"guest",transit,tour?{id:tour.id,day,clearHighlight:()=>highlightPin("")}:undefined
  );
  const labels = {
    trip:t("My route","Мой маршрут"), places:t("Explore Kyrgyzstan","Карта Кыргызстана"),
    tours:routesTitle[lang], access:t("Full access","Полный доступ"),
  };
  const heading = selected ? name(selected) : reviewing && preset ? preset[lang] : browsing && !stops.length && requested && title ? title : labels[panel];
  const accountUrl = "/" + lang + "/my-travel?next=" + encodeURIComponent(next || "view=places");
  const calculator=visible.length>1 && (!tour || day===-1) && <RouteBudget key={tour?.id??"custom"} lang={lang}
    owner={owner} route={{ids:visible,tour:tour?.id}} name={id=>mapPoints[id][lang]} days={tour?.days}
    source={source} login={next} resume={resume && next===destination} drafts={drafts}
    remember={(key,draft)=>setDrafts(prev=>({...prev,[key]:draft}))}/>;
  const choosePlace = useCallback((id:string) => {
    setAccessOpen(false);
    select(id);
  }, []);

  const focusTourPin = useCallback((id:string)=>{
    resetApproach();
    highlightPin(prev=>prev===id?"":id);
    setAccessOpen(false);
  },[highlightPin,resetApproach]);

  function chooseDay(index:number){
    setDay(index);
    highlightPin("");
    resetApproach();
  }

  function chooseTour(id:string){
    chooseDay(-1);
    setTourId(id);
    const query = id ? "tour="+id : stops.length ? routeQuery(stops,preset) : requested;
    window.history.replaceState(null,"","/"+lang+"/map"+(query?"?"+query:""));
  }

  function openPanel(target:Panel, overviewMap=false) {
    if(tour)chooseTour("");
    setAccessOpen(false);
    resetApproach();
    select("");
    setPanel(target);
    setWide(overviewMap);
    setConfirmClear(false);
    reset(n => n + 1);
  }

  function edit(ids: string[], source?:Preset) {
    const updated = withoutNeighbours(ids);
    if(source || !updated.length)setDrafts(prev=>({...prev,custom:{ids:updated,input:{}}}));
    setTrip({ids:updated,preset:source});
    const query = updated.length ? routeQuery(updated,source) : requested;
    expand(!source);
    openPanel(updated.length ? "trip" : "places");
    window.history.replaceState(null, "", "/" + lang + "/map" + (query ? "?" + query : ""));
  }

  function remove(index: number) {
    edit(stops.filter((_, i) => index !== i));
  }

  function applyRoute(route:Preset) {
    if(stops.length && stops.join()!==route.ids.join() && !window.confirm(t(
      "Replace your current stops with this route?","Заменить текущие остановки выбранным маршрутом?")))return;
    edit(route.ids,route);
  }

  const offer = <strong className="guest-offer">
    {t("Get full access to all our unique places, routes and the guidebook for just",
      "Получи полный доступ ко всем уникальным местам, маршрутам и гайдбуку всего за")}{" "}
    <span>{price} ({guideBookProduct.usd}).</span>
  </strong>;
  const overviewMap=()=>openPanel("places",true);
  const showTrip=()=>openPanel("trip");
  const view = accessOpen ? "access" : selected ? "place" : isOverview ? "" : panel==="places" ? "locked" : panel;
  const accountLabel=signedIn?t("My account","Личный кабинет"):t("Sign in","Войти");
  return <main className={"km km-guest"+(view?" km-open km-"+view+"-open":" km-overview")} aria-label={labels.places}>
    <h1 className="sr-only">{t("Map of Kyrgyzstan","Карта Кыргызстана")}</h1>
    <div className="km-stage">
      <MapCanvas guest routeOnly={!!tour || (!!preset && panel!=="places")} lang={lang} points={mapPoints} selected={tour?highlight:selected} overview={overview} approach={approach}
        ids={visible} suggestions={suggestions} segments={segments} choosing={browsing} collection={null}
        showOverview={wide && browsing} onPlace={tour?focusTourPin:choosePlace}/>
      <MapBrand lang={lang} href={"/"+other+"/map"+(source?.id&&next===destination?"?estimate="+source.id:next?"?"+next:"")}/>
      {isOverview && <a className="km-menu guest-account" href={accountUrl} aria-label={accountLabel} title={accountLabel}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
        {signedIn?t("Account","Кабинет"):accountLabel}
      </a>}
      {view!=="trip"&&<MapLocation lang={lang} current={tour&&highlight?tourPins[highlight][lang]:selected?name(selected):undefined} overview={overviewMap}/>}
    </div>
    {accessOpen ? <MapSheet className="km-sheet km-access" lang={lang} label={labels.access} key="access">
      <PanelHeader lang={lang} title={labels.access} back={selected?()=>setAccessOpen(false):undefined}
        close={()=>setAccessOpen(false)}/>
      <div className="km-body guest-body">
        <GuestBenefits lang={lang} total={total}>{offer}</GuestBenefits>
        <div className="guest-access">
          <strong>{t("One year of access, no auto-renewal.","Доступ на год без автопродления.")}</strong>
          <span>{t("Bank transfer · Preview only, no payment.","Банковский перевод · Предпросмотр без оплаты.")}</span>
          <a href={accountUrl}>{t("Request full access","Оформить полный доступ")} →</a>
        </div>
      </div>
    </MapSheet> : selected ? <MapSheet className="km-sheet km-floating" lang={lang} label={heading} key={selected}>
      <PanelHeader lang={lang} title={heading} count={stops.length} trip={showTrip} back={()=>select("")} close={overviewMap}/>
      <div className="km-body guest-body">
        <div className="km-place">
          <PlacePreview id={selected} name={heading} lang={lang} series={previews[selected]}/>
          <div className="guest-actions">
            {stops.at(-1) !== selected && !full && <button className="km-primary" onClick={()=>edit([...stops,selected])}>
              {stops.length?t("+ Add to trip","+ Добавить в маршрут"):t("Start here","Начать маршрут здесь")}
            </button>}
            {lastVisit>=0&&<button className="km-clear" onClick={()=>remove(lastVisit)}>
              {t("Remove stop","Убрать остановку")} {lastVisit+1}
            </button>}
          </div>
          {full&&<p>{t("Remove a stop to add another. Limit of 24.","Чтобы добавить место, уберите одну из 24 остановок.")}</p>}
          <GuideAdvice ids={[selected]} lang={lang} place/>
          <GuestUpgrade id={selected} lang={lang} open={()=>setAccessOpen(true)}/>
        </div>
      </div>
    </MapSheet> : panel==="tours" ? <ReadyTours lang={lang} tour={tour} day={day} selectDay={chooseDay}
      choose={chooseTour} close={overviewMap} custom={showTrip} name={name} applyPreset={applyRoute}
      status={<>{summary}{calculator}<GuideAdvice ids={[...transit,...(tour?.days[day]?.guidanceVia??[])]} lang={lang}/></>}
      navigation={<>{directions}{status}</>}/> : reviewing ? <MapSheet className={"km-sheet"+(!stops.length?" km-empty-trip":"")} lang={lang} label={heading} key={"trip"+overview}>
      <TripHeader lang={lang} account={accountUrl} signedIn={signedIn} close={overviewMap}/>
      <div className="km-body guest-body">
        {!stops.length ? <div className="km-start">
          <h2>{labels.trip}</h2>
          <RouteStartHint lang={lang}/>
          <button className="km-primary" onClick={overviewMap}>{t("Choose on the map","Выбрать на карте")}</button>
          <div className="guest-access">{offer}</div>
        </div> : <>
          {calculator}
          {stops.length > 1 && <GuestRouteTools lang={lang} route={next}/>}
          {summary}
          <TripPlanning ids={stops} lang={lang} name={id=>tourPins[id][lang]}/>
          <NextChoices lang={lang} options={options} ids={stops} expanded={expanded} toggle={()=>expand(value=>!value)}
            suggestions={suggestions} name={name} choose={choosePlace} quickAdd={id=>edit([...stops,id])}>
            <button className="km-soft" onClick={overviewMap}>{t("Choose on the map","Выбрать на карте")}</button>
          </NextChoices>
          <h2>{heading}</h2>
          {stops.length>1&&<a className="guest-quote" href={"/"+lang+"/plan-your-trip?trip="+encodeURIComponent(
            t("Please quote this route for me. ","Прошу рассчитать поездку по маршруту. ")+stops.map(name).join(" → ")
          )}>{t("Ask Emil for a quote","Узнать стоимость у Эмиля")} →</a>}
          {new Set(stops).size<stops.length&&<p>{t("You can revisit a place, but identical stops cannot be adjacent.","В одно место можно вернуться, но одинаковые остановки нельзя ставить подряд.")}</p>}
          <GuideAdvice ids={stops} lang={lang}/>
          {directions}
          {confirmClear ? <div className="km-confirm" role="alert">
            <p>{t("Remove all stops?", "Убрать все остановки?")}</p>
            <div className="km-buttons">
              <button className="km-clear" onClick={()=>edit([])}>{t("Clear","Очистить")}</button>
              <button className="km-soft" onClick={()=>setConfirmClear(false)}>{t("Cancel","Отмена")}</button>
            </div>
          </div> : <div className="km-buttons">
            <button className="km-clear" onClick={()=>setConfirmClear(true)}>{t("Clear route","Очистить маршрут")}</button>
          </div>}
          {status}
          {stops.map((id,i)=><TripStop key={id+"-"+i} lang={lang} ids={stops} index={i} name={name(id)}
            description={previews[id].intro} preview={previews[id]} open={()=>choosePlace(id)} edit={edit}/>)}
        </>}
      </div>
    </MapSheet> : !isOverview && <MapSheet className="km-sheet km-overview-sheet" lang={lang} label={heading} key="locked">
      <PanelHeader lang={lang} title={heading} close={overviewMap}/>
      <div className="km-body guest-body">
        <p>{t("Sign in with full access to open your selection.", "Войдите в аккаунт с полным доступом, чтобы открыть выбранное.")}</p>
        <a className="km-soft" href={accountUrl}>{accountLabel}</a>
      </div>
    </MapSheet>}
    <MapDock lang={lang} active={view||null} count={stops.length}
      open={openPanel} onPurchase={()=>setAccessOpen(value=>!value)}/>
  </main>;
}
