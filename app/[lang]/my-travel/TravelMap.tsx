"use client";

import { useEffect, useState } from "react";
import { pointCoordinates, tourPoints, type RoadPoint, type TourRoadSegment } from "@/lib/trip-pdf/tour-routes";


type Leg=TourRoadSegment & {meters?:number;seconds?:number};
const empty: Leg[] = [];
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
        if (!controller.signal.aborted) setResult({ ids, segments });
      } catch {
        if (!controller.signal.aborted) setResult({ ids, segments: empty, error: true });
      }
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [ids, lang, attempt]);

  const active = result?.ids === ids ? result : undefined;
  const segments = active?.segments ?? empty;
  const missing = segments.filter(s => !s.road);
  const gaps = approaches(segments);
  const name = (id: string) => tourPoints[id][lang];
  const format = (m: number) => m < 1000
    ? Math.round(m / 10) * 10 + t(" m", " м")
    : (m / 1000).toLocaleString(ru ? "ru-RU" : "en-US", {maximumFractionDigits: 1}) + t(" km", " км");
  const status=<div role="status">
      {ids.length > 1 && !active && <p>{t("Finding roads…", "Прокладываем маршрут по дорогам…")}</p>}
      {segments.some(s => s.road) && <div className="tour-road-legend">
        <span className="tour-road-key"><i />{t("Driving route", "Маршрут по дорогам")}</span>
        <small>OSRM · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">{t("Fix the map", "Исправить карту")}</a></small>
      </div>}
      {gaps.length > 0 && <p>{t("From road to marker in a straight line", "От дороги до метки по прямой")} — {gaps.map(([id, m]) => name(id) + " ≈ " + format(m)).join(", ")}.</p>}
      {(active?.error || missing.length > 0) && <p>
        {active?.error ? t("Could not load roads.", "Не удалось загрузить дороги.") :
          t("No road found for ", "Не удалось проложить путь для участков ") +
          missing.map(s => name(s.from) + " → " + name(s.to)).join(", ")}{" "}
        <button type="button" onClick={() => { setResult(undefined); retry(n => n + 1); }}>{t("Retry", "Повторить")}</button>
      </p>}
    </div>;
  const complete = segments.length>0 && !missing.length;
  const meters = segments.reduce((sum,leg)=>{
    if(leg.meters)return sum+leg.meters;
    const path=leg.road;
    if(!path)return sum;
    for(let i=1;i<path.length;i++){
      const [x,y]=path[i], [a,b]=path[i-1];
      sum+=Math.hypot((x-a)*111200*Math.cos(y*Math.PI/180),(y-b)*111200);
    }
    return sum;
  },0);
  const minutes=complete && segments.every(s=>s.seconds)
    ? Math.round(segments.reduce((sum,s)=>sum+(s.seconds||0),0)/60) : 0;
  return {segments,status,complete,minutes,distance:meters?format(meters):""};
}
