"use client";

import { useEffect, useMemo, useState } from "react";
import type { RoadPoint, TourRoadSegment, tourPoints } from "@/lib/trip-pdf/tour-routes";
import { drivingPlan } from "@/lib/travel/directions.mjs";
import "./directions.css";

type Leg=TourRoadSegment & {meters?:number;seconds?:number};
const empty: Leg[] = [];
function approaches(segments: TourRoadSegment[], points:typeof tourPoints) {
  const gaps = new Map<string, {metres:number;path:RoadPoint[]}>();
  function check(id: string, [x, y]: RoadPoint) {
    const {lng:lon, lat} = points[id];
    const metres = Math.hypot((x - lon) * Math.cos((lat+y) * Math.PI / 360), y - lat) * 111200;
    if (metres >= 50 && metres > (gaps.get(id)?.metres??0)) gaps.set(id, {metres,path:[[x,y],[lon,lat]]});
  }
  for (const { road, from, to } of segments) {
    if (!road) continue;
    check(from, road[0]);
    check(to, road[road.length - 1]);
  }
  return [...gaps];
}

type Result = { ids: string[]; segments: Leg[]; error?: boolean };
export function useTravelRoads(ids: string[], lang: "ru"|"en", points:typeof tourPoints,
  mode:"guest"|"account", transit:string[]=ids, tour?:{id:string;day:number}) {
  const tourId=tour?.id, day=tour?.day;
  const [result, setResult] = useState<Result>();
  const [attempt, retry] = useState(0);
  const [focus, setFocus] = useState<{ids:string[];id:string}>();
  const ru = lang === "ru";
  const t = (en: string, russian: string) => ru ? russian : en;
  useEffect(() => {
    if (ids.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/travel-preview", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify(tourId ? {action:"tour-roads",lang,tour:tourId,day} : { action: mode==="guest" ? "guest-roads" : "roads", lang, stops: ids }),
          signal: controller.signal,
        });
        if (!response.ok) throw Error();
        const { segments } = await response.json();
        if (!Array.isArray(segments)) throw Error();
        if (!controller.signal.aborted) setResult({ ids, segments });
      } catch {
        if (!controller.signal.aborted) setResult({ ids, segments: empty, error: true });
      }
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [ids, lang, attempt, mode, tourId, day]);

  const active = result?.ids === ids ? result : undefined;
  // Only draw and hand off legs belonging to this exact ordered selection.
  const {plan,segments} = useMemo(() => {
    if (!active || active.error) return {plan:null, segments:empty};
    const plan = drivingPlan(active.ids, active.segments);
    return {plan, segments:plan.legs.map(leg => active.segments[leg.start])};
  }, [active]);
  const gaps = useMemo(()=>approaches(segments,points),[segments,points]);
  const activeGap=focus?.ids===ids?gaps.find(([id])=>id===focus.id):undefined;
  const name = (id: string) => points[id][lang];
  const crossings = ["kegen-border","korday-border","tosor-pass"].filter(id=>transit.includes(id)&&Object.hasOwn(points,id));
  const format = (m: number) => m < 1000
    ? Math.round(m / 10) * 10 + t(" m", " м")
    : (m / 1000).toLocaleString(ru ? "ru-RU" : "en-US", {maximumFractionDigits: 1}) + t(" km", " км");
  const sharedParking=plan?.complete && !plan.meters && segments.every(s=>s.meters===0 && s.seconds===0);
  const status=<div role="status">
      {!sharedParking && segments.some(s => s.road) && <div className="tour-road-legend">
        <span className="tour-road-key"><i />{t("Driving route", "Маршрут по дорогам")}</span>
        <small>OSRM · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">{t("Fix the map", "Исправить карту")}</a></small>
      </div>}
    </div>;
  const visit = (i:number) => (i+1) + ". " + name(ids[i]);
  const range = (start:number,end:number) => visit(start) + " → " + visit(end);
  const links = (items:ReturnType<typeof drivingPlan>["parts"]) => items.map(({start,end,href}) =>
    <a key={start} href={href} target="_blank" rel="noopener noreferrer"
      aria-label={"Google Maps · " + range(start,end)}>
      <span>{range(start,end)}</span><span aria-hidden="true">↗</span>
    </a>);
  const directions = ids.length > 1 && active ? <div className="km-directions">
    {(active.error || !!plan?.missing.length || !!plan?.transfers.length) && <div className="km-road-warning" role="status">
      {active.error && <strong>{t("Could not load roads.", "Не удалось загрузить дороги.")}</strong>}
      {!!plan?.missing.length && <>
        <strong>{t("No route found for these sections", "Не удалось проложить путь")}</strong>
        {plan.missing.map(i=><div key={i}>{range(i,i+1)}</div>)}
      </>}
      {!!plan?.transfers.length && <div>{t("Check the connection between access roads at ", "Проверьте переезд между подъездными дорогами у остановок ")}
        {plan.transfers.map(visit).join(", ")}.</div>}
      <button type="button" className="km-soft" onClick={() => { setResult(undefined); retry(n => n + 1); }}>
        {t("Retry routing", "Рассчитать заново")}
      </button>
    </div>}
    {gaps.length > 0 && <div className="km-gap-list">
      <p className="km-approach">{t("Dashes show the straight-line gap from the road to the pin. It is excluded from driving time and distance.", "Пунктир показывает расстояние по прямой от дороги до метки. Оно не входит в километраж и время в пути.")}</p>
      {gaps.map(([id,{metres}])=><button className="km-soft" key={id} aria-pressed={activeGap?.[0]===id}
        onClick={()=>setFocus(activeGap?.[0]===id?undefined:{ids,id})}>
        {name(id)} ≈ {format(metres)} · {activeGap?.[0]===id?t("Full route","Весь маршрут"):t("Zoom in","Приблизить")}
      </button>)}
    </div>}
    {!sharedParking && !!plan?.parts.length && <nav aria-label={t("Driving directions", "Навигация по маршруту")}>
      {plan.complete && plan.parts.length === 1 ?
        <a className="km-google" href={plan.parts[0].href} target="_blank" rel="noopener noreferrer">
          {t("Open in Google Maps", "Открыть в Google Maps")} <span aria-hidden="true">↗</span>
        </a> :
        <details className="km-route-parts">
          <summary>{t("Google Maps · Route sections", "Google Maps · По участкам")} ({plan.parts.length})</summary>
          <p>{plan.complete
            ? t("Open each section in order. The next starts where the last ends.", "Открывайте части по очереди. Последняя остановка одной части будет первой в следующей.")
            : t("Only the calculated sections are available.", "Доступны только рассчитанные участки.")}</p>
          {links(plan.parts)}
        </details>}
      <small>{t("Google Maps recalculates the drive between access points. Check roads and permits before departure.",
        "Google Maps пересчитает путь между точками подъезда. Уточните проезд и пропуска перед выездом.")}
        {crossings.length > 0 && <> {t("Check the route via ", "Сверьте путь через ")}{crossings.map(name).join(", ")}.</>}
      </small>
      {plan.legs.length > plan.parts.length && <details className="km-leg-links">
        <summary>{t("Directions to each stop", "Отдельно до каждой остановки")}</summary>
        {links(plan.legs)}
      </details>}
    </nav>}
  </div> : null;
  const minutes=plan?.minutes ?? 0;
  const distance=plan?.meters?format(plan.meters):"";
  const summary=ids.length>1&&<div className="km-road-summary" role="status">
    {sharedParking ? t("Shared parking · no driving between stops","Общая парковка · переезд не нужен") : distance ? <>
      {!plan?.complete && <span>{t("Calculated sections", "Рассчитанные участки")} · </span>}
      <strong className="km-distance">{distance}</strong>
      {minutes>0 ? <span className="km-time"> · ≈ {minutes>=60?Math.floor(minutes/60)+t(" hr "," ч "):""}{minutes%60?minutes%60+t(" min"," мин"):""} {t("without stops","без остановок")}</span>
        : <span> · {t("Time unavailable","Время пока неизвестно")}</span>}
    </> : active ? t("Route unavailable", "Путь не найден") : t("Finding roads…","Ищем дорогу…")}
  </div>;
  const last=activeGap??gaps.at(-1);
  const approachButton=last&&<button className="km-gap-zoom" aria-pressed={!!activeGap}
    onClick={()=>setFocus(activeGap?undefined:{ids,id:last[0]})}>
    {activeGap?t("Show full route","Показать весь маршрут")
      :t("From road to pin","От дороги до метки")+" ≈ "+format(last[1].metres)+" · "+t("Zoom in","Приблизить")}
  </button>;
  return {segments,status:active?status:null,directions,summary,complete:plan?.complete ?? false,minutes,distance,
    roadMeters:plan?.complete ? plan.meters : undefined,
    approach:activeGap?.[1].path,approachButton,resetApproach:()=>setFocus(undefined)};
}
