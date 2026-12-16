"use client";

import { useEffect, useMemo, useState } from "react";
import { pointCoordinates, tourPoints, type RoadPoint, type TourRoadSegment } from "@/lib/trip-pdf/tour-routes";
import commercialRoads from "@/lib/trip-pdf/commercial-roads.json";
import { drivingPlan } from "@/lib/travel/directions.mjs";
import "./directions.css";

type Leg=TourRoadSegment & {meters?:number;seconds?:number};
const empty: Leg[] = [];
const corridors: Record<string,{via:string[]}> = commercialRoads.legs;
function approaches(segments: TourRoadSegment[]) {
  const gaps = new Map<string, number>();
  function check(id: string, [x, y]: RoadPoint) {
    const [lon, lat] = pointCoordinates(id);
    const metres = Math.hypot((x - lon) * 111200 * Math.cos(lat * Math.PI / 180), (y - lat) * 111200);
    if (metres >= 100) gaps.set(id, Math.max(gaps.get(id) ?? 0, metres));
  }
  for (const { road, from, to } of segments) {
    if (!road) continue;
    check(from, road[0]);
    check(to, road[road.length - 1]);
  }
  return [...gaps];
}

type Result = { ids: string[]; segments: Leg[]; error?: boolean };
export function useTravelRoads(ids: string[], lang: "ru"|"en") {
  const [result, setResult] = useState<Result>();
  const [attempt, retry] = useState(0);
  const ru = lang === "ru";
  const t = (en: string, russian: string) => ru ? russian : en;
  useEffect(() => {
    if (ids.length < 2) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/travel-preview", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "roads", lang, stops: ids }),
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
  }, [ids, lang, attempt]);

  const active = result?.ids === ids ? result : undefined;
  // Only draw and hand off legs belonging to this exact ordered selection.
  const {plan,segments} = useMemo(() => {
    if (!active || active.error) return {plan:null, segments:empty};
    const plan = drivingPlan(active.ids, active.segments);
    return {plan, segments:plan.legs.map(leg => active.segments[leg.start])};
  }, [active]);
  const gaps = approaches(segments);
  const name = (id: string) => tourPoints[id][lang];
  const via = new Set(segments.flatMap(({from,to}) =>
    (corridors[from+"/"+to] ?? corridors[to+"/"+from])?.via ?? []));
  const crossings = ["kegen-border","korday-border","tosor-pass"].filter(id=>via.has(id)||ids.includes(id));
  const format = (m: number) => m < 1000
    ? Math.round(m / 10) * 10 + t(" m", " м")
    : (m / 1000).toLocaleString(ru ? "ru-RU" : "en-US", {maximumFractionDigits: 1}) + t(" km", " км");
  const status=<div role="status">
      {ids.length > 1 && !active && <p>{t("Finding roads…", "Прокладываем маршрут по дорогам…")}</p>}
      {segments.some(s => s.road) && <div className="tour-road-legend">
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
    {gaps.length > 0 && <p>{t("Straight-line distance from road to pin", "От дороги до метки по прямой")} — {gaps.map(([id, m]) => name(id) + " ≈ " + format(m)).join(", ")}.</p>}
    {!!plan?.parts.length && <nav aria-label={t("Driving directions", "Навигация по маршруту")}>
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
  return {segments,status,directions,complete:plan?.complete ?? false,minutes:plan?.minutes ?? 0,distance:plan?.meters?format(plan.meters):""};
}
