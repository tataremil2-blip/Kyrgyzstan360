"use client";
import {mapAction} from "../map/measurement";

import {useCallback, useEffect, useMemo, useState} from "react";
import {nextStops,planAddition,roadOptions,type RoadTable} from "@/lib/travel/next-stops";
import {stopLimit} from "@/lib/travel/route-stops.mjs";
import {nearRoute} from "@/lib/travel/near-route.mjs";
import {useTravelRoads} from "../my-travel/TravelMap";
import MapCanvas from "./MapCanvas";
import MapDock,{RouteStartHint,routesTitle} from "./MapDock";
import MapSheet from "./MapSheet";
import PlaceQuick,{AddOnWay,type PlaceMode} from "./PlaceQuick";
import PlacePreview, {type PreviewData} from "./PlaceGallery";
import GuideAdvice from "./GuideAdvice";
import {MapBrand,MapLocation,PanelHeader} from "./MapControls";
import {NextChoices,TripStop} from "./TripControls";
import ReadyTours,{TripPlanning} from "./ReadyTours";
import tourRoutes from "@/lib/trip-pdf/tour-routes.json";
import type { TourRoute } from "@/lib/trip-pdf/tour-routes";
import {tourStopIds, transitStops} from "@/lib/trip-pdf/tour-program.mjs";
import routes from "@/lib/travel/guest-routes.json";
import "./guest-map.css";

type Props = {
  lockedPins: [number,number][];
  options: RoadTable;
  tourPins: Props["points"];
  tourVia: Record<string,string[]>;
  previews: Record<string, PreviewData>;
  points: Record<string, {ru: string; en: string;it:string; fr:string; lat: number; lng: number}>;
  lang: "ru" | "en" | "it" | "fr";
  destination: string;
  enabled:boolean;
  signedIn:boolean;
  showAccess:boolean;
};

const empty: string[] = [];
type Preset = (typeof routes)[number];
function routeQuery(ids:string[], preset?:Preset) {
  return preset ? "preset=" + preset.id : "stops=" + ids.join(",");
}
type Panel="places"|"trip"|"tours";

function withoutNeighbours(ids: string[]) {
  return ids.filter((id, i) => id !== ids[i - 1]);
}

function GuestRouteTools({lang, route, freeAccess, enabled}: Pick<Props,"lang"|"enabled"> & {route:string;freeAccess:boolean}) {
  const ru = lang === "ru";
  const access = !enabled ? "KyrgyzMap Premium" : freeAccess
    ? (ru ? "Первый месяц бесплатно после входа по почте" : lang === "fr" ? "Premier mois offert avec votre adresse e-mail" : lang === "it" ? "Primo mese gratuito con accesso via email" : "First month free with email sign-in")
    : (ru ? "Срок доступа истёк" : lang === "fr" ? "Votre accès a expiré" : lang === "it" ? "Il tuo accesso è scaduto" : "Your access has expired");
  const tools = [
    {
      id: "pdf",
      title: ru ? "Скачать маршрут в PDF" : lang === "fr" ? "Télécharger l’itinéraire en PDF" : lang === "it" ? "Scarica l’itinerario in PDF" : "Download route PDF",
      detail: ru ? "Все остановки в выбранном порядке" : lang === "fr" ? "Toutes les étapes dans l’ordre choisi" : lang === "it" ? "Tutte le tappe nell’ordine che hai scelto" : "Every stop in the order you chose",
      icon: <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10l-7-7v7h7M12 11v6m-3-3 3 3 3-3"/>,
    },
    {
      id:"budget",
      title:ru?"Рассчитать стоимость поездки":lang === "fr" ? "Estimer le coût du voyage" : lang === "it" ? "Calcola i costi del viaggio" : "Estimate trip costs",
      detail:ru?"Транспорт, питание и ночёвки":lang === "fr" ? "Transport, repas et hébergement" : lang === "it" ? "Trasporti, pasti e pernottamenti" : "Transport, meals and overnight stays",
      icon:<path d="M5 2h14v20H5zM8 6h8M8 10h1m3 0h1m3 0h1M8 14h1m3 0h1m3 0h1M8 18h1m3 0h5"/>,
    },
  ];
  return <div className="guest-tools" role="group" aria-labelledby="guest-tools-access">
    <div id="guest-tools-access">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>
      {access}
    </div>
    {tools.map(tool => <a key={tool.id} aria-describedby="guest-tools-access"
      href={"/" + lang + (freeAccess?"/kyrgyzmap":"/my-travel")+"?next=" + encodeURIComponent(route + "&tool=" + tool.id)}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{tool.icon}</svg>
      <span>{tool.title}<small>{tool.detail}</small></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
    </a>)}
  </div>;
}

export default function GuestMap({lang, enabled, signedIn, showAccess, options:table, destination, points, tourPins, tourVia, previews,lockedPins}: Props) {
  useEffect(()=>{
    if(enabled && /^#(?:plan|stops)=/.test(location.hash))
      location.replace("/"+lang+"/shared-trip"+location.hash);
  },[lang,enabled]);
  const ru = lang === "ru";
  const t = (en: string, russian: string, it: string, fr: string) => lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  const name = (id:string) => points[id][lang];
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
  const [placeMode,setPlaceMode]=useState<PlaceMode>("details");
  const [accessOpen,setAccessOpen]=useState(enabled && showAccess);
  const [overview, reset] = useState(0);
  const [wide, setWide] = useState(false);
  const [expanded, expand] = useState(!preset);
  const requested = panel==="tours" ? "view=tours" : panel==="trip" ? "view=trip" : "";
  const next = accessOpen && params.has("guide") ? destination : tour ? "tour="+tour.id : stops.length ? routeQuery(stops,preset) : selected ? "place="+selected : requested;
  const reviewing = panel==="trip" && !selected && !accessOpen;
  const browsing = panel==="places" && !selected;
  const lastVisit = stops.lastIndexOf(selected);
  const full = stops.length >= stopLimit;
  const options = useMemo(()=>roadOptions(table),[table]);
  const suggestions = useMemo(()=>reviewing && expanded ? nextStops(stops,options) : empty,[reviewing, expanded, stops, options]);
  const {segments,summary,status,directions,approach,resetApproach,roadMeters} = useTravelRoads(
    visible,lang,mapPoints,"guest",transit,tour?{id:tour.id,day,clearHighlight:()=>highlightPin("")}:undefined
  );
  const labels = {
    trip:t("My route","Мой маршрут", "Il mio itinerario", "Mon itinéraire"), places:t("Explore Kyrgyzstan","Карта Кыргызстана", "Esplora il Kirghizistan", "Découvrir le Kirghizistan"),
    tours:routesTitle[lang],
  };
  const heading = selected ? name(selected) : reviewing && preset ? preset[lang] : labels[panel];
  const choosePlace = useCallback((id:string, compact=false) => {
    setPlaceMode(compact?"quick":"details");
    setAccessOpen(false);
    if(id!==selected&&previews[id])mapAction("map_place_select",{category:previews[id].group},id);
    select(id);
  }, [previews,selected]);

  const focusTourPin = useCallback((id:string)=>{
    setAccessOpen(false);
    resetApproach();
    highlightPin(prev=>prev===id?"":id);
  },[highlightPin,resetApproach]);

  function chooseDay(index:number){
    setDay(index);
    highlightPin("");
    resetApproach();
  }

  function chooseTour(id:string){
    chooseDay(-1);
    setTourId(id);
    const query = id ? "tour="+id : stops.length ? routeQuery(stops,preset) : "view=tours";
    window.history.replaceState(null,"","/"+lang+"/map"+(query?"?"+query:""));
  }

  function openPanel(target:Panel, overviewMap=false, query=stops.length ? routeQuery(stops,preset) : target==="places" ? "" : "view="+target) {
    if(tour){
      chooseDay(-1);
      setTourId("");
    }
    window.history.replaceState(null,"","/"+lang+"/map"+(query?"?"+query:""));
    resetApproach();
    select("");
    setPlaceMode("details");
    if(target==="trip"&&panel!==target)mapAction("map_planner_open");
    setPanel(target);
    setAccessOpen(false);
    setWide(overviewMap);
    setConfirmClear(false);
    reset(n => n + 1);
  }

  function edit(ids: string[], source?:Preset, stayOnMap=false) {
    const updated = withoutNeighbours(ids);
    if(updated.length>stopLimit)return;
    setTrip({ids:updated,preset:source});
    if(!source&&updated.length===stops.length+1)mapAction("map_stop_add",{kind:"custom",count:updated.length},updated.join(","));
    else if(updated.join()!==stops.join())mapAction("map_route_edit",{kind:"custom",count:updated.length},updated.join());
    const query = updated.length ? routeQuery(updated,source) : "";
    expand(!source);
    openPanel(updated.length && !stayOnMap ? "trip" : "places",false,query);
    if(stayOnMap)setPlaceMode("browse");
  }

  const addition = useMemo(()=>selected ? planAddition(stops,selected,options,points[selected],segments) : null,
    [stops,selected,options,points,segments]);
  function add(stayOnMap=false) {
    if (addition) edit(addition.ids,undefined,stayOnMap);
  }
  const insertion = addition?.between ? {between:addition.between,
    append:()=>edit([...stops,selected],undefined,placeMode==="quick")} : undefined;

  function remove(index: number) {
    edit(stops.filter((_, i) => index !== i));
  }

  function applyRoute(route:Preset) {
    if(stops.length && stops.join()!==route.ids.join() && !window.confirm(t(
      "Replace your current stops with this route?","Заменить текущие остановки выбранным маршрутом?", "Vuoi sostituire le tappe attuali con questo itinerario?", "Remplacer vos étapes actuelles par cet itinéraire ?")))return;
    edit(route.ids,route);
  }

  const overviewMap=()=>openPanel("places",true);
  const showTrip=()=>openPanel("trip");
  const accountUrl="/"+lang+"/my-travel?next="+encodeURIComponent(next||"view=places");
  const offer=!signedIn;
  const unlockHref=offer?"/"+lang+"/kyrgyzmap?next="+encodeURIComponent(next||"view=places"):accountUrl;
  const open=Object.keys(points).length, total=open+lockedPins.length;
  const nearbyCount=useMemo(()=>reviewing && !preset && stops.length>1
    ? nearRoute(lockedPins,segments):0,[reviewing,preset,stops,lockedPins,segments]);
  const accountLabel=signedIn?t("My account","Личный кабинет", "Il mio account", "Mon compte"):t("Sign in","Войти", "Accedi", "Se connecter");
  const accessLabel=t("Full map","Полная карта", "Mappa completa", "Carte complète");
  const terms=!enabled?"KyrgyzMap Premium":offer
    ? t("Verify your email to try KyrgyzMap free for one month. Your own trip PDF is included. The guidebook comes with paid access.","Подтвердите почту и пользуйтесь KyrgyzMap бесплатно один месяц. PDF вашего маршрута входит в пробный период. Гайдбук получат в подарок покупатели полной карты.", "Conferma la tua email per provare KyrgyzMap gratis per un mese. Puoi anche scaricare il PDF del tuo itinerario. La guida è inclusa con l’accesso a pagamento.", "Confirmez votre adresse e-mail pour essayer KyrgyzMap gratuitement pendant un mois. Le PDF de votre itinéraire est inclus. Le guide est offert avec l’accès payant.")
    : t("Your free access has ended. Your trips are still in this browser.","Бесплатный доступ закончился. Ваши маршруты остались в этом браузере.", "Il periodo gratuito è terminato. I tuoi viaggi sono ancora salvati in questo browser.", "Votre essai gratuit est terminé. Vos itinéraires sont toujours dans ce navigateur.");
  const view = accessOpen ? "access" : selected ? "place" : browsing ? "" : panel;
  return <main className={"km km-guest km-with-access"+(view?" km-open km-"+view+"-open":" km-overview")} aria-label={labels.places}>
    <h1 className="sr-only">{t("Map of Kyrgyzstan","Карта Кыргызстана", "Mappa del Kirghizistan", "Carte du Kirghizistan")}</h1>
    <div className="km-stage">
      <MapCanvas guest access={signedIn?"signed_in":"guest"}
        built={{ids:visible,meters:roadMeters,kind:tour?"tour":preset?"preset":"custom"}} preserveView={placeMode!=="details"} routeOnly={!!tour || (!!preset && panel!=="places")} lang={lang} points={mapPoints} selected={tour?highlight:selected} overview={overview} approach={approach}
        lockedPins={offer?lockedPins:undefined}
        ids={visible} suggestions={suggestions} segments={segments} choosing={browsing} collection={null}
        showOverview={wide && browsing} onPlace={tour?focusTourPin:choosePlace}/>
      <MapBrand lang={lang} query={next}/>
      {enabled && !view && <a className="km-menu guest-account" href={accountUrl} aria-label={accountLabel} title={accountLabel}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>
        {signedIn?t("Account","Кабинет", "Account", "Compte"):accountLabel}
      </a>}
      {view!=="trip"&&placeMode!=="quick"&&<MapLocation lang={lang} current={tour&&highlight?tourPins[highlight][lang]:selected?name(selected):undefined} overview={overviewMap}/>}
      {!view && !tour && offer && lockedPins.length>0 && <a className="guest-progress" href={unlockHref}>
        <strong>{ru?"Открыто "+open+" из "+total+" мест":lang === "fr" ? open + " lieux accessibles sur " + total : lang === "it" ? open+" luoghi sbloccati su "+total : open+" of "+total+" places unlocked"}</strong>
        <span aria-hidden="true"><i style={{width:open/total*100+"%"}}/></span>
        <small>{ru?"Открыть ещё "+lockedPins.length:lang === "fr" ? "Débloquer " + lockedPins.length + " lieux de plus" : lang === "it" ? "Sblocca altri "+lockedPins.length+" luoghi" : "Unlock "+lockedPins.length+" more"} →</small>
      </a>}
    </div>
    {accessOpen ? <MapSheet className="km-sheet km-access" lang={lang} label={accessLabel} key="access">
      <PanelHeader lang={lang} title={accessLabel} close={()=>setAccessOpen(false)}/>
      <div className="km-body guest-body">
        <div className="guest-benefits">
          <p>{terms}</p>
          <dl>
            <div><dt>{t("More places and local tips","Больше мест и советов", "Altri luoghi e consigli locali", "Plus de lieux et de conseils locaux")}</dt>
              <dd>{t("Explore Emil’s routes, city walks and contacts for mountain transport.","Маршруты Эмиля, прогулки по городу и контакты горных такси.", "Scopri gli itinerari di Emil, le passeggiate in città e i contatti per i trasporti in montagna.", "Découvrez les itinéraires d’Emil, ses balades en ville et ses contacts pour les transferts en montagne.")}</dd></div>
            <div><dt>{t("Trip calculator","Калькулятор поездки", "Calcolatore di viaggio", "Budget du voyage")}</dt>
              <dd>{t("Compare self-drive and guided trips. Adjust your group size, days and overnight stops.","Сравнивайте самостоятельную поездку и джип-тур. Меняйте число гостей, дни и места ночёвок.", "Confronta i costi del viaggio in autonomia e con guida. Modifica il numero di persone, i giorni e i pernottamenti.", "Comparez le voyage en autonomie et le circuit avec guide. Ajustez le nombre de voyageurs, la durée et les nuitées.")}</dd></div>
            <div><dt>{t("Your route in PDF","Ваш маршрут в PDF", "Il tuo itinerario in PDF", "Votre itinéraire en PDF")}</dt>
              <dd>{t("Stops and estimates stay in this browser on this device. Download a PDF for the road.","Маршруты и сметы сохраняются в этом браузере на этом устройстве. Скачайте PDF в дорогу.", "Tappe e stime dei costi rimangono in questo browser su questo dispositivo. Scarica il PDF da portare con te.", "Les étapes et les estimations restent dans ce navigateur sur cet appareil. Téléchargez un PDF pour la route.")}</dd></div>
          </dl>
        </div>
        <div className="guest-access"><a href={unlockHref}>{offer?t("Explore the full map","О полной карте", "Esplora la mappa completa", "Découvrir la carte complète"):accountLabel} →</a></div>
      </div>
    </MapSheet> : placeMode==="quick" ? <PlaceQuick lang={lang} name={heading} count={stops.length} last={stops.at(-1)===selected}
      insertion={insertion} add={()=>add(true)} explore={()=>setPlaceMode("details")}
      close={()=>{openPanel("places");setPlaceMode("browse")}}/> : selected ? <MapSheet className="km-sheet km-floating" lang={lang} label={heading} key={selected}>
      <PanelHeader lang={lang} title={heading} count={stops.length} trip={showTrip} back={()=>select("")} close={overviewMap}/>
      <div className="km-body guest-body">
        <div className="km-place">
          <PlacePreview id={selected} name={heading} lang={lang} series={previews[selected]}/>
          <div className="guest-actions">
            {insertion ? <AddOnWay lang={lang} add={()=>add()} insertion={insertion}/> :
            addition && <button className="km-primary" onClick={()=>add()}>
              {stops.length?t("+ Add to trip","+ Добавить в маршрут", "+ Aggiungi al viaggio", "+ Ajouter au voyage"):t("Start here","Начать маршрут здесь", "Parti da qui", "Partir d’ici")}
            </button>}
            {lastVisit>=0&&<button className="km-clear" onClick={()=>remove(lastVisit)}>
              {t("Remove stop","Убрать остановку", "Rimuovi tappa", "Retirer cette étape")} {lastVisit+1}
            </button>}
          </div>
          {full&&<p>{t(`Remove a stop to add another. Limit of ${stopLimit}.`,`Чтобы добавить место, уберите одну из ${stopLimit} остановок.`, `Rimuovi una tappa per aggiungerne un’altra. Massimo ${stopLimit} tappe.`, `Supprimez une étape pour en ajouter une autre. Limite de ${stopLimit} étapes.`)}</p>}
          <GuideAdvice ids={[selected]} lang={lang} place/>
          {offer&&<a className="guest-quote" href={unlockHref}>{t("See the full map features","Что есть на полной карте", "Scopri le funzioni della mappa completa", "Découvrir les fonctions de la carte complète")} →</a>}
        </div>
      </div>
    </MapSheet> : panel==="tours" ? <ReadyTours lang={lang} tour={tour} day={day} selectDay={chooseDay}
      choose={chooseTour} close={overviewMap} custom={showTrip} name={name} applyPreset={applyRoute}
      status={<>{summary}{tour && day===-1 && <GuestRouteTools enabled={enabled} lang={lang} route={next} freeAccess={offer}/>}<GuideAdvice ids={[...transit,...(tour?.days[day]?.guidanceVia??[])]} lang={lang}/></>}
      navigation={<>{directions}{status}</>}/> : reviewing ? <MapSheet className={"km-sheet"+(!stops.length?" km-empty-trip":"")} lang={lang} label={heading} key={"trip"+overview}>
      <PanelHeader lang={lang} title={heading} close={overviewMap}/>
      <div className="km-body guest-body">
        {!stops.length ? <div className="km-start">
          <RouteStartHint lang={lang}/>
          <button className="km-primary" onClick={overviewMap}>{t("Choose on the map","Выбрать на карте", "Scegli sulla mappa", "Choisir sur la carte")}</button>
        </div> : <>
          {stops.length>1&&<GuestRouteTools enabled={enabled} lang={lang} route={next} freeAccess={offer}/>}
          {summary}
          {offer && nearbyCount>0 && <a className="guest-nearby" href={unlockHref}>
            <strong>{t("More places near your drive","Ещё места вдоль маршрута", "Altri luoghi lungo il percorso", "À découvrir près de votre itinéraire")} · ≈ {nearbyCount}</strong>
            <span>{t("Within about 15 km of the road. Explore the full map","В пределах 15 км от дороги. О полной карте", "Entro circa 15 km dalla strada. Esplora la mappa completa", "À environ 15 km de la route au maximum. Voir la carte complète")} →</span>
          </a>}
          {stops.length>1&&<a className="guest-quote" href={"/"+lang+"/plan-your-trip?stops="+stops.join(",")}>
            {t("Ask Emil for a quote","Узнать стоимость у Эмиля", "Chiedi un preventivo a Emil", "Demander un devis à Emil")} →</a>}
          <TripPlanning ids={stops} lang={lang} name={id=>tourPins[id][lang]}/>
          <NextChoices lang={lang} options={options} ids={stops} expanded={expanded} toggle={()=>expand(value=>!value)}
            suggestions={suggestions} name={name} choose={choosePlace} quickAdd={id=>{
              const next = planAddition(stops,id,options,points[id],segments);
              if(next)edit(next.ids);
            }}>
            <button className="km-soft" onClick={overviewMap}>{t("Choose on the map","Выбрать на карте", "Scegli sulla mappa", "Choisir sur la carte")}</button>
          </NextChoices>
          {new Set(stops).size<stops.length&&<p>{t("You can revisit a place, but identical stops cannot be adjacent.","В одно место можно вернуться, но одинаковые остановки нельзя ставить подряд.", "Puoi tornare nello stesso luogo, ma due tappe consecutive devono essere diverse.", "Vous pouvez revenir au même endroit, mais deux étapes consécutives doivent être différentes.")}</p>}
          <GuideAdvice ids={stops} lang={lang}/>
          {directions}
          {confirmClear ? <div className="km-confirm" role="alert">
            <p>{t("Remove all stops?", "Убрать все остановки?", "Vuoi rimuovere tutte le tappe?", "Supprimer toutes les étapes ?")}</p>
            <div className="km-buttons">
              <button className="km-clear" onClick={()=>edit([])}>{t("Clear","Очистить", "Cancella", "Effacer")}</button>
              <button className="km-soft" onClick={()=>setConfirmClear(false)}>{t("Cancel","Отмена", "Annulla", "Annuler")}</button>
            </div>
          </div> : <div className="km-buttons">
            <button className="km-clear" onClick={()=>setConfirmClear(true)}>{t("Clear route","Очистить маршрут", "Cancella itinerario", "Effacer l’itinéraire")}</button>
          </div>}
          {status}
          {stops.map((id,i)=><TripStop key={id+"-"+i} lang={lang} ids={stops} index={i} name={name(id)}
            description={previews[id].intro} preview={previews[id]} open={()=>choosePlace(id)} edit={edit}/>)}
        </>}
      </div>
    </MapSheet> : null}
    {placeMode!=="quick"&&<MapDock onAccess={()=>{if(offer)mapAction("map_premium_click");window.location.assign(unlockHref)}} lang={lang} active={view||null} count={stops.length} open={openPanel}/>}
  </main>;
}
