"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { TourRoadSegment, tourPoints } from "@/lib/trip-pdf/tour-routes";
import { drivingPlan, roadBatches } from "@/lib/travel/directions.mjs";
import "./directions.css";

type Leg=TourRoadSegment & {meters?:number;seconds?:number};
const empty: Leg[] = [];
const emptyStarts: number[] = [];

type Result = { ids: string[]; segments: Leg[]; error?: boolean };
export function useTravelRoads(ids: string[], lang: "ru" | "en" | "it" | "fr", points:typeof tourPoints,
  mode:"guest"|"account", transit:string[]=ids, selection?:{id?:string;day:number;clearHighlight:()=>void}) {
  const tourId=selection?.id, day=selection?.day;
  const [result, setResult] = useState<Result>();
  const previous = useRef(new Map<string, Leg[]>());
  const [attempt, retry] = useState(0);
  const [focus, setFocus] = useState<string[]>();
  const resetApproach = useCallback(()=>setFocus(undefined),[]);
  const ru = lang === "ru";
  const t = (en: string, russian: string, it: string, fr: string) => lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
  useEffect(() => {
    if (ids.length < 2) { previous.current.clear(); return; }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const batches = tourId ? [ids] : roadBatches(ids);
        const next = new Map<string, Leg[]>();
        const parts = await Promise.all(batches.map(async (stops): Promise<Leg[]> => {
          const body = JSON.stringify(tourId ? {action:"tour-roads",lang,tour:tourId,day} :
            {action:mode==="guest" ? "guest-roads" : "roads",lang,stops});
          // Adding a stop normally changes only the last batch. Cache only
          // complete roads belonging to this selection and access mode.
          const cached = previous.current.get(body);
          if (cached) { next.set(body, cached); return cached; }
          const response = await fetch(tourId || mode==="guest" ? "/api/map-roads" : "/api/travel", {
            method:"POST", headers:{"Content-Type":"application/json"}, body, signal:controller.signal,
          });
          if (!response.ok) throw Error();
          const {segments} = await response.json();
          if (!Array.isArray(segments) || segments.length !== stops.length - 1) throw Error();
          if (!tourId && segments.every(s => s.road?.length)) next.set(body, segments);
          return segments;
        }));
        if (!controller.signal.aborted) {
          previous.current = next;
          setResult({ids, segments:parts.flat()});
        }
      } catch {
        if (!controller.signal.aborted) setResult({ ids, segments: empty, error: true });
      }
    }, 250);
    return () => { clearTimeout(timer); controller.abort(); };
  }, [ids, lang, attempt, mode, tourId, day]);

  const active = result?.ids === ids ? result : undefined;
  // Only draw and hand off legs belonging to this exact ordered selection.
  const {plan,segments,segmentStarts} = useMemo(() => {
    if (!active || active.error) return {plan:null, segments:empty, segmentStarts:emptyStarts};
    const plan = drivingPlan(active.ids, active.segments);
    // Missing legs leave gaps in the original stop indices.
    const segmentStarts = plan.legs.map(leg => leg.start);
    return {plan, segmentStarts, segments:segmentStarts.map(start => active.segments[start])};
  }, [active]);
  // Use the same dashed segments as MapCanvas, including the return leg.
  const gap = segments.flatMap(s => s.road && s.road.length >= 2 ? s.gaps ?? [] : [])
    .filter(path => path.length === 2).at(-1);
  const zoomed = focus === ids;
  const gapLabel = t("Dashed line — off-road", "Пунктир — бездорожье", "Linea tratteggiata · fuoristrada", "Pointillés — hors piste");
  const zoomLabel = zoomed ? t("Show full route","Показать весь маршрут", "Mostra tutto l’itinerario", "Voir tout l’itinéraire")
    : t("Zoom in on the last dashed section","Приблизить последний пунктирный участок", "Ingrandisci l’ultimo tratto tratteggiato", "Agrandir le dernier tronçon en pointillés");
  const name = (id: string) => points[id][lang];
  const crossings = ["kegen-border","korday-border","tosor-pass"].filter(id=>transit.includes(id)&&Object.hasOwn(points,id));
  const format = (m: number) => m < 1000
    ? Math.round(m / 10) * 10 + t(" m", " м", " m", " m")
    : (m / 1000).toLocaleString(ru ? "ru-RU" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US", {maximumFractionDigits: 1}) + t(" km", " км", " km", " km");
  const sharedParking=plan?.complete && !plan.meters && segments.every(s=>s.meters===0 && s.seconds===0);
  const status=<div role="status">
      {!sharedParking && segments.some(s => s.road) && <div className="tour-road-legend">
        <span className="tour-road-key"><i />{t("Driving route", "Маршрут по дорогам", "Itinerario in auto", "Itinéraire en voiture")}</span>
        <small>OSRM · <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener noreferrer">{t("Fix the map", "Исправить карту", "Correggi la mappa", "Signaler une erreur sur la carte")}</a></small>
      </div>}
    </div>;
  const visit = (i:number) => (i+1) + ". " + name(ids[i]);
  const range = (start:number,end:number) => visit(start) + " → " + visit(end);
  const links = (items:ReturnType<typeof drivingPlan>["parts"]) => items.map(({start,end,href}) =>
    <a key={start} href={href} target="_blank" rel="noopener noreferrer"
      aria-label={"Google Maps · " + range(start,end)}>
      <span>{range(start,end)}</span><span aria-hidden="true">↗</span>
    </a>);
  const showDirections = ids.length > 1 && !!active;
  const warning = active && (active.error || plan?.missing.length || plan?.transfers.length)
    ? <div className="km-road-warning" role="status">
      {active.error && <strong>{t("Could not load roads.", "Не удалось загрузить дороги.", "Impossibile caricare le strade.", "Chargement des routes impossible.")}</strong>}
      {!!plan?.missing.length && <>
        <strong>{t("No route found for these sections", "Не удалось проложить путь", "Nessun percorso trovato per questi tratti", "Aucun trajet trouvé sur ces tronçons")}</strong>
        {plan.missing.map(i=><div key={i}>{range(i,i+1)}</div>)}
      </>}
      {!!plan?.transfers.length && <div>{t("Check the connection between access roads at ", "Проверьте переезд между подъездными дорогами у остановок ", "Verifica il raccordo tra le strade di accesso a ", "Vérifiez la liaison entre les voies d’accès à ")}
        {plan.transfers.map(visit).join(", ")}.</div>}
      <button type="button" className="km-soft" onClick={() => { setResult(undefined); retry(n => n + 1); }}>
        {t("Retry routing", "Рассчитать заново", "Ricalcola percorso", "Relancer le calcul")}
      </button>
    </div> : null;
  const gapControl = gap ? <button type="button" className="km-gap-zoom" aria-pressed={zoomed}
      title={zoomLabel} aria-label={gapLabel+" · "+zoomLabel} onClick={()=>{
        selection?.clearHighlight();
        setFocus(zoomed?undefined:ids);
      }}>
      {gapLabel}
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/>{!zoomed&&<path d="M10 7v6"/>}
      </svg>
    </button> : null;
  const roadNotes = showDirections && (warning || gapControl)
    ? <div className="km-directions">{warning}{gapControl}</div> : null;
  const googleLinks = showDirections && !sharedParking && plan?.parts.length
    ? <nav aria-label={t("Driving directions", "Навигация по маршруту", "Indicazioni stradali", "Itinéraire routier")}>
        {(!plan.complete || plan.parts.length > 1) && <p>{plan.complete
          ? t("Open each section in order. The next starts where the last ends.", "Открывайте участки по очереди. Каждый следующий начинается там, где закончился предыдущий.", "Apri i tratti in ordine. Ogni tratto inizia dove finisce quello precedente.", "Ouvrez les tronçons dans l’ordre. Chacun commence là où le précédent se termine.")
          : t("Only the calculated sections are available.", "Доступны только рассчитанные участки.", "Sono disponibili solo i tratti calcolati.", "Seuls les tronçons calculés sont disponibles.")}</p>}
        {links(plan.parts)}
        <small>{t("Google Maps recalculates the drive between access points. Check roads and permits before departure.",
          "Google Maps пересчитает путь между точками подъезда. Уточните проезд и пропуска перед выездом.", "Google Maps ricalcola il percorso tra i punti di accesso. Controlla strade e permessi prima di partire.", "Google Maps recalcule le trajet entre les points d’accès. Vérifiez les routes et les permis avant de partir.")}
          {crossings.length > 0 && <> {t("Check the route via ", "Сверьте путь через ", "Controlla il percorso via ", "Vérifier le trajet via ")}{crossings.map(name).join(", ")}.</>}
        </small>
        {plan.legs.length > plan.parts.length && <div className="km-leg-links">
          <strong>{t("Directions to each stop", "Отдельно до каждой остановки", "Indicazioni per ogni tappa", "Trajet vers chaque étape")}</strong>
          {links(plan.legs)}
        </div>}
      </nav> : null;
  const directions = showDirections ? <div className="km-directions">
    {warning}{gapControl}
    {googleLinks && <details className="km-route-parts">
      <summary>{t("Open in Google Maps", "Открыть в Google Maps", "Apri in Google Maps", "Ouvrir dans Google Maps")}</summary>
      {googleLinks}
    </details>}
  </div> : null;
  const minutes=plan?.minutes ?? 0;
  const distance=plan?.meters?format(plan.meters):"";
  const summary=ids.length>1&&<div className="km-road-summary" role="status">
    {sharedParking ? t("Shared parking · no driving between stops","Общая парковка · переезд не нужен", "Stesso parcheggio · nessuno spostamento in auto tra le tappe", "Parking commun · aucun trajet en voiture entre ces étapes") : distance ? <>
      {!plan?.complete && <span>{t("Calculated sections", "Рассчитанные участки", "Tratti calcolati", "Tronçons calculés")} · </span>}
      <strong className="km-distance">{distance}</strong>
      {minutes>0 ? <span className="km-time"> · ≈ {minutes>=60?Math.floor(minutes/60)+t(" hr "," ч ", " h ", " h "):""}{minutes%60?minutes%60+t(" min"," мин", " min", " min"):""} {t("without stops","без остановок", "senza soste", "sans arrêt")}</span>
        : <span> · {t("Time unavailable","Время пока неизвестно", "Tempo non disponibile", "Durée indisponible")}</span>}
    </> : active ? t("Route unavailable", "Путь не найден", "Percorso non disponibile", "Itinéraire indisponible") : t("Finding roads…","Ищем дорогу…", "Ricerca delle strade…", "Recherche de routes…")}
  </div>;
  return {segments,segmentStarts,status:active?status:null,directions,roadNotes,googleLinks,summary,complete:plan?.complete ?? false,minutes,distance,
    roadMeters:plan?.complete ? plan.meters : undefined,
    approach:zoomed?gap:undefined,resetApproach};
}
