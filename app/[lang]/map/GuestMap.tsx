"use client";

import {useMemo, useState} from "react";
import {createPlaceSearch} from "@/lib/travel/place-search.mjs";
import MapCanvas from "./MapCanvas";
import MapSheet from "./MapSheet";
import GuideAdvice from "./GuideAdvice";
import PlaceFilters from "./PlaceFilters";
import {filterPlaces} from "@/lib/travel/place-categories.mjs";
import {moveStop} from "@/lib/travel/route-stops.mjs";
import "./guest-map.css";

type Props = {
  points: Record<string, {ru: string; en: string; lat: number; lng: number}>;
  lang: "ru" | "en";
  price: string;
  destination: string;
  title: string;
  total: number;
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
const empty: never[] = [];
const stopLimit = 12;

function withoutNeighbours(ids: string[]) {
  return ids.filter((id, i) => id !== ids[i - 1]);
}

export default function GuestMap({lang, price, destination, title, total, points}: Props) {
  const ru = lang === "ru";
  const t = (en: string, russian: string) => ru ? russian : en;
  const other = ru ? "en" : "ru";
  const params = new URLSearchParams(destination);
  const initial = params.get("place") ?? "";
  const [stops, setStops] = useState(() => {
    const ids = params.get("stops")?.split(",") ?? [];
    return ids.length <= stopLimit && ids.every(id => Object.hasOwn(points, id)) ? withoutNeighbours(ids) : [];
  });
  const [review, setReview] = useState(stops.length > 0);
  const [confirmClear, setConfirmClear] = useState(false);
  const [selected, select] = useState(Object.hasOwn(points, initial) ? initial : "");
  const [query, setQuery] = useState("");
  const [overview, reset] = useState(0);
  const search = useMemo(() => createPlaceSearch(points), [points]);
  const [category, setCategory] = useState("all");
  const candidates = useMemo(() => search(query), [query, search]);
  const results = useMemo(() => filterPlaces(candidates, category), [candidates, category]);
  const requested = params.has("stops") ? "" : destination;
  const keepRequest = params.has("guide") || params.has("tour") || params.has("saved") || params.has("itinerary");
  const next = stops.length ? "stops=" + stops.join(",") : selected && !keepRequest ? "place=" + selected : requested;
  const reviewing = review && !selected && stops.length > 0;
  const filtered = !reviewing && !selected && (query.trim() || category !== "all") ? results : undefined;
  const lastVisit = stops.lastIndexOf(selected);
  const full = stops.length >= stopLimit;
  const tripLabel = t("My route", "Мой маршрут");
  const heading = selected ? points[selected][lang] : reviewing ? tripLabel : stops.length
    ? full ? t("12 stops added", "Добавлено 12 остановок") : t("Where next?", "Куда дальше?")
    : requested && title || t("Explore Kyrgyzstan", "Карта Кыргызстана");

  function openPanel(trip: boolean) {
    select("");
    setReview(trip);
    setConfirmClear(false);
    reset(n => n + 1);
  }

  function edit(ids: string[], trip: boolean) {
    const updated = withoutNeighbours(ids);
    setStops(updated);
    const query = updated.length ? "stops=" + updated.join(",") : requested;
    window.history.replaceState(null, "", "/" + lang + "/map" + (query ? "?" + query : ""));
    setQuery("");
    setCategory("all");
    openPanel(trip && updated.length > 0);
  }

  function remove(index: number) {
    edit(stops.filter((_, i) => index !== i), true);
  }

  return <main className="km km-guest">
    <div className="km-stage">
      <MapCanvas lang={lang} points={points} matches={filtered} selected={selected} overview={overview}
        ids={stops} suggestions={empty} segments={empty} choosing={!reviewing && !selected && !!stops.length} collection={null}
        onPlace={select}/>
      <div className="km-brand">
        <a href={"/" + lang}>Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span>
        <a className="km-lang" href={"/" + other + "/map" + (next ? "?" + next : "")}
          hrefLang={other} aria-label={t("Switch to Russian", "Переключить на английский")}>{other.toUpperCase()}</a>
      </div>
      <button className="km-locate" onClick={() => {setCategory("all"); setQuery(""); openPanel(false)}}>{t("Map overview", "Вся карта")}</button>
    </div>
    <MapSheet className="km-sheet" lang={lang} label={heading} key={selected || (reviewing?"trip":"list")}>
      <div className="km-body guest-body" key={selected || (reviewing ? "trip" : "list")}>
        <div aria-live="polite">
          <div className="guest-heading">
            <h1>{heading}</h1>
            {!!stops.length && <button className="km-soft" onClick={() => openPanel(!reviewing)}>
              {reviewing ? t("All places", "Все места") : tripLabel + " · " + stops.length}
            </button>}
          </div>
          {selected ? <>
            <div className="guest-actions">
              {stops.at(-1) !== selected && !full && <button className="km-primary"
                onClick={() => edit([...stops, selected], stops.length + 1 === stopLimit)}>
                {stops.length ? t("Add to route", "Добавить в маршрут") : t("Start here", "Начать маршрут здесь")}
              </button>}
              {lastVisit >= 0 && <button className="km-clear" onClick={() => remove(lastVisit)}>
                {t("Remove stop", "Убрать остановку")} {lastVisit + 1}
              </button>}
            </div>
            {full && <p>{t("Remove a stop to add another. Limit of 12.", "Чтобы добавить место, уберите одну из 12 остановок.")}</p>}
            {highlights[selected] && <p>{highlights[selected][lang]}</p>}
            <GuideAdvice ids={[selected]} lang={lang} place/>
            <button className="km-soft" onClick={() => openPanel(false)}>← {t("Popular places", "Популярные места")}</button>
          </> : !stops.length && requested && title && !Object.hasOwn(points, initial) &&
            <p>{t("Sign in with full access to open your selection.", "Войдите в аккаунт с полным доступом, чтобы открыть выбранное.")}</p>}
        </div>
        {reviewing && <>
          {!full && <button className="km-primary" onClick={() => openPanel(false)}>{t("Add another stop", "Добавить остановку")}</button>}
          <ol className="guest-stops">
            {stops.map((id, index) => <li key={id + index}>
              <button onClick={() => select(id)}>{index + 1}. {points[id][lang]}</button>
              <div className="km-guest-adjust">
                {[-1,1].map(step=>{
                  const next=moveStop(stops,index,step);
                  return <button key={step} disabled={!next} onClick={()=>next&&edit(next,true)}
                    aria-label={points[id][lang]+" · "+(index+1)+" · "+(step<0?t("Move up","Выше"):t("Move down","Ниже"))}>{step<0?"↑":"↓"}</button>;
                })}
                <button className="km-clear" onClick={() => remove(index)} aria-label={t("Remove stop", "Убрать остановку") + " " + (index + 1)}>×</button>
              </div>
            </li>)}
          </ol>
          <GuideAdvice ids={stops} lang={lang}/>
          {new Set(stops).size<stops.length&&<p>{t("You can revisit a place, but identical stops cannot be adjacent.","В одно место можно вернуться, но одинаковые остановки нельзя ставить подряд.")}</p>}
          <p>{t("Full access adds driving routes, saving and PDF export.",
            "С полным доступом можно построить путь по дорогам, сохранить маршрут и скачать PDF.")}</p>
          {confirmClear ? <div role="alert">
            <p>{t("Remove all stops?", "Убрать все остановки?")}</p>
            <div className="guest-actions">
              <button className="km-clear" onClick={() => edit([], false)}>{t("Clear", "Очистить")}</button>
              <button className="km-soft" onClick={() => setConfirmClear(false)}>{t("Cancel", "Отмена")}</button>
            </div>
          </div> : <button className="km-clear" onClick={() => setConfirmClear(true)}>{t("Clear route", "Очистить маршрут")}</button>}
        </>}
        {!selected && !reviewing && <>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)}
            aria-label={t("Search popular places", "Поиск популярных мест")}
            placeholder={t("Search in English or Russian", "Поиск по-русски или по-английски")}/>
          <PlaceFilters lang={lang} ids={candidates} category={category} onChange={setCategory}/>
          <div className="guest-results">
            {results.map(id => <button key={id} className="km-soft" onClick={() => select(id)}>{points[id][lang]}</button>)}
          </div>
          {!results.length && <><p role="status">{t("No matches among popular places.", "Среди популярных мест совпадений нет.")}</p>
            <button className="km-soft" onClick={()=>{setQuery(""); setCategory("all")}}>{t("Reset filters","Сбросить фильтры")}</button></>}
        </>}
        <nav className="guest-tours" aria-label={t("Tour programmes", "Программы туров")}>
          <h2>{t("Tour programmes", "Программы туров")}</h2>
          <a href={"/" + lang + "/tours/group"}>{t("Group tour", "Групповой тур")} →</a>
          <a href={"/" + lang + "/winter-freeride"}>{t("Winter ski expedition", "Горнолыжная экспедиция")} →</a>
        </nav>
      </div>
      <div className="guest-access">
        <strong>{t(`${total} places, guidebook and PDF routes`, `Мест на карте — ${total} · Гайдбук и PDF-маршруты`)}</strong>
        <span>{price} · {t("One year, no auto-renewal", "На год без автопродления")}</span>
        <a href={"/" + lang + "/my-travel?next=" + encodeURIComponent(next || "view=places")}>
          {t("Sign in · Demo, no charge", "Войти · Демо без списаний")} →
        </a>
      </div>
    </MapSheet>
  </main>;
}
