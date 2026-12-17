"use client";

import {useCallback, useMemo, useState} from "react";
import {nextStops} from "@/lib/travel/next-stops";
import {useTravelRoads} from "../my-travel/TravelMap";
import MapCanvas from "./MapCanvas";
import MapDock,{RouteStartHint,routesTitle} from "./MapDock";
import MapSheet from "./MapSheet";
import GuideAdvice from "./GuideAdvice";
import {moveStop} from "@/lib/travel/route-stops.mjs";
import routes from "@/lib/travel/guest-routes.json";
import "./guest-map.css";

type Props = {
  points: Record<string, {ru: string; en: string; lat: number; lng: number}>;
  lang: "ru" | "en";
  price: string;
  destination: string;
  title: string;
  total: number;
  signedIn: boolean;
};

const highlights: Record<string, {ru: string; en: string}> = {
  bishkek: {ru: "Начните с площади Ала-Тоо и загляните на Ошский рынок.", en: "Start at Ala-Too Square and explore Osh Bazaar."},
  issyk: {ru: "Встретьте рассвет у воды с видом на снежные вершины.", en: "Catch the sunrise over the lake and its snow-capped peaks."},
  alaarcha: {ru: "Пройдите вдоль горной реки под тянь-шаньскими елями.", en: "Follow the mountain river beneath Tian Shan spruce trees."},
  sonkol: {ru: "Летом у озера стоят юрты, а на пастбищах пасутся лошади.", en: "In summer, horses graze near the yurts on the lakeshore."},
  karakol: {ru: "Посмотрите деревянные дома и попробуйте местный ашлян-фу.", en: "Explore the wooden houses and try the local ashlyan-fu."},
  "kel-suu": {ru: "С тропы открывается вид на озеро среди отвесных скал.", en: "The trail overlooks a mountain lake framed by steep cliffs."},
  osh: {ru: "Поднимитесь на Сулайман-Тоо и прогуляйтесь по базару.", en: "Climb Sulaiman-Too and wander through the bazaar."},
  sarychelek: {ru: "Горное озеро среди лесистых склонов на западе Кыргызстана.", en: "A mountain lake tucked between forested slopes in western Kyrgyzstan."},
  burana: {ru: "Минарет древнего Баласагуна в Чуйской долине.", en: "A minaret from the Silk Road city of Balasagun in the Chuy Valley."},
  "sary-mogol": {ru: "Село в Алайской долине с видом на пик Ленина.", en: "A village in the Alai Valley with views of Lenin Peak."},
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

export default function GuestMap({lang, price, destination, title, total, points, signedIn}: Props) {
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
  const [panel, setPanel] = useState<Panel>(stops.length || params.get("view")==="trip" ? "trip" : "places");
  const [confirmClear, setConfirmClear] = useState(false);
  const [selected, select] = useState(Object.hasOwn(points, initial) ? initial : "");
  const [accessOpen, setAccessOpen] = useState(false);
  const [overview, reset] = useState(0);
  const [wide, setWide] = useState(false);
  const [expanded, expand] = useState(!preset);
  const requested = params.has("stops") || params.has("preset") ? "" : destination;
  const keepRequest = params.has("guide") || params.has("tour") || params.has("saved") || params.has("itinerary");
  const next = stops.length ? routeQuery(stops,preset) : selected && !keepRequest ? "place=" + selected : requested;
  const reviewing = panel==="trip" && !selected;
  const browsing = panel==="places" && !selected;
  const isOverview = browsing && !stops.length && !keepRequest && !accessOpen;
  const lastVisit = stops.lastIndexOf(selected);
  const full = stops.length >= stopLimit;
  const suggestions = useMemo(()=>reviewing && expanded ? nextStops(stops,points) : empty,[reviewing, expanded, stops, points]);
  const {segments,summary,status,directions,approach,approachButton,resetApproach} = useTravelRoads(stops,lang,points,"guest");
  const labels = {
    trip:t("My route","Мой маршрут"), places:t("Explore Kyrgyzstan","Карта Кыргызстана"),
    tours:routesTitle[lang], access:t("Full access","Полный доступ"),
  };
  const heading = selected ? name(selected) : reviewing && preset ? preset[lang] : browsing && !stops.length && requested && title ? title : labels[panel];
  const accountUrl = "/" + lang + "/my-travel?next=" + encodeURIComponent(next || "view=places");
  const choosePlace = useCallback((id:string) => {
    setAccessOpen(false);
    select(id);
  }, []);

  function openPanel(target:Panel, overviewMap=false) {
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
    setTrip({ids:updated,preset:source});
    const query = updated.length ? routeQuery(updated,source) : requested;
    window.history.replaceState(null, "", "/" + lang + "/map" + (query ? "?" + query : ""));
    expand(!source);
    openPanel(updated.length ? "trip" : "places");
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
    <span>{price} ({t("14.99","14,99")} USD).</span>
  </strong>;
  return <main className={"km km-guest"+(isOverview?" km-overview":"")} aria-label={labels.places}>
    <div className="km-stage">
      <MapCanvas guest routeOnly={!!preset && panel!=="places"} lang={lang} points={points} selected={selected} overview={overview} approach={approach}
        ids={stops} suggestions={suggestions} segments={segments} choosing={browsing} collection={null}
        showOverview={wide && browsing} onPlace={choosePlace}/>
      <div className="km-brand">
        <a href={"/" + lang}>Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span>
        <a className="km-lang" href={"/" + other + "/map" + (next ? "?" + next : "")}
          hrefLang={other} aria-label={t("Switch to Russian", "Переключить на английский")}>{other.toUpperCase()}</a>
        {isOverview && <a className="guest-account" href={accountUrl}>
          {signedIn ? t("Account","Кабинет") : t("Sign in","Войти")}
        </a>}
      </div>
      <button className="km-locate" onClick={() => openPanel("places",true)}>{t("Map overview", "Вся карта")}</button>
    </div>
    {accessOpen ? <MapSheet className="km-sheet km-access" lang={lang} label={labels.access} key="access">
      <div className="km-body guest-body">
        <div className="guest-heading">
          <h1>{labels.access}</h1>
          <button className="km-soft" onClick={()=>setAccessOpen(false)}>{t("Back","Назад")}</button>
        </div>
        {offer}
        <p>{t(`Explore ${total} places, save routes across devices and download them as PDFs.`,
          `На карте — ${total} мест. Сохраняй маршруты в кабинете и скачивай их в PDF.`)}</p>
        <div className="guest-access">
          <strong>{t("One year of access, no auto-renewal.","Доступ на год без автопродления.")}</strong>
          <span>{t("Demo only. No charge.","Демо без списаний.")}</span>
          <a href={accountUrl}>{signedIn ? t("Continue to checkout","Перейти к оформлению") : t("Sign in to continue","Войти для покупки")} →</a>
        </div>
      </div>
    </MapSheet> : !isOverview && <MapSheet className={"km-sheet"+(browsing?" km-overview-sheet":"")+(reviewing&&!stops.length?" km-empty-trip":"")} lang={lang} label={heading} key={selected || panel+overview}>
      <div className="km-body guest-body">
        <div className="guest-heading">
          <h1>{heading}</h1>
          {selected && <button className="km-soft" onClick={()=>select("")}>{t("Back","Назад")}</button>}
          {browsing && <a className="km-soft" href={accountUrl}>{signedIn ? t("My account","Личный кабинет") : t("Sign in","Войти")}</a>}
        </div>
        {selected ? <>
          <div className="guest-actions">
            {stops.at(-1) !== selected && !full && <button className="km-primary"
              onClick={() => edit([...stops, selected])}>
              {stops.length ? t("Add to route", "Добавить в маршрут") : t("Start here", "Начать маршрут здесь")}
            </button>}
            {lastVisit >= 0 && <button className="km-clear" onClick={() => remove(lastVisit)}>
              {t("Remove stop", "Убрать остановку")} {lastVisit + 1}
            </button>}
          </div>
          {full && <p>{t("Remove a stop to add another. Limit of 24.", "Чтобы добавить место, уберите одну из 24 остановок.")}</p>}
          {highlights[selected] && <p>{highlights[selected][lang]}</p>}
          <GuideAdvice ids={[selected]} lang={lang} place/>
        </> : <>
          {!stops.length && requested && title && !Object.hasOwn(points, initial) && keepRequest &&
            <p>{t("Sign in with full access to open your selection.", "Войдите в аккаунт с полным доступом, чтобы открыть выбранное.")}</p>}
          {(reviewing || browsing) && summary}
          {reviewing && approachButton}
          {reviewing && (!stops.length ? <>
            <RouteStartHint lang={lang}/>
            <button className="km-soft" onClick={()=>openPanel("places",true)}>{t("Choose on map","Выбрать на карте")}</button>
            <div className="guest-access">{offer}</div>
          </> : <>
            {!full && <div className="km-continue">
              <button className="km-primary km-next" aria-expanded={expanded} onClick={()=>expand(value=>!value)}>
                {t("Where next?","Куда дальше?")}
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              {expanded && <div className="km-options">
                <div className="km-origin">{t("Nearest on the map", "Ближайшие на карте")} · <strong>{name(stops.at(-1)!)}</strong></div>
                {suggestions.map(id=><button className="km-option" key={id} onClick={()=>edit([...stops,id])}
                  aria-label={t("Add to route","Добавить в маршрут")+" · "+name(id)}>
                  <i aria-hidden="true"/>{name(id)}<span aria-hidden="true">+</span>
                </button>)}
                <button className="km-soft" onClick={()=>openPanel("places",true)}>{t("Choose another stop","Выбрать другую точку")}</button>
              </div>}
            </div>}
            <ol className="guest-stops">
              {stops.map((id, index) => <li key={id + index}>
                <button onClick={() => select(id)}>{index + 1}. {name(id)}</button>
                <div className="km-guest-adjust">
                  {[-1,1].map(step=>{
                    const next=moveStop(stops,index,step);
                    return <button key={step} disabled={!next} onClick={()=>next&&edit(next)}
                      aria-label={name(id)+" · "+(index+1)+" · "+(step<0?t("Move up","Выше"):t("Move down","Ниже"))}>{step<0?"↑":"↓"}</button>;
                  })}
                  <button className="km-clear" onClick={() => remove(index)} aria-label={t("Remove stop", "Убрать остановку") + " " + (index + 1)}>×</button>
                </div>
              </li>)}
            </ol>
            {new Set(stops).size<stops.length&&<p>{t("You can revisit a place, but identical stops cannot be adjacent.","В одно место можно вернуться, но одинаковые остановки нельзя ставить подряд.")}</p>}
            {status}
            {directions}
            <GuideAdvice ids={stops} lang={lang}/>
            {confirmClear ? <div role="alert">
              <p>{t("Remove all stops?", "Убрать все остановки?")}</p>
              <div className="guest-actions">
                <button className="km-clear" onClick={() => edit([])}>{t("Clear", "Очистить")}</button>
                <button className="km-soft" onClick={() => setConfirmClear(false)}>{t("Cancel", "Отмена")}</button>
              </div>
            </div> : <button className="km-clear" onClick={() => setConfirmClear(true)}>{t("Clear route", "Очистить маршрут")}</button>}
          </>)}
          {panel==="tours" && <>
            <p>{t("Open a route on the map, then add or rearrange the stops.","Откройте маршрут на карте. Остановки можно менять и добавлять.")}</p>
            {routes.map(route=><button key={route.id} className="km-choice" onClick={()=>applyRoute(route)}>
              {route[lang]}<small>{route.ids.map(name).join(" → ")}</small>
            </button>)}
          </>}
        </>}
      </div>
    </MapSheet>}
    <MapDock lang={lang} active={accessOpen?"access":selected?null:panel} count={stops.length}
      open={openPanel} onPurchase={()=>setAccessOpen(value=>!value)}/>
  </main>;
}
