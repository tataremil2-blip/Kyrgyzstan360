"use client";

import { useMemo } from "react";
import type { Locale } from "@/lib/i18n";
import type { RoadPoint, TourRoadSegment } from "@/lib/trip-pdf/tour-routes";
import TourStreetMap from "../../TourStreetMap";
import "../../tour-route-map.css";

// Only the expedition's public road lines are bundled with this map. They are a
// planning snapshot, not a GPS trace or a source for the guide's daily distances.
type Lines = Record<string, number[][]>;
type RouteData = {
  points: Record<string, { lng: number; lat: number; ru: string; en: string; fr: string; it: string }>;
  roads: Lines; tracks?: Lines; walks?: Lines; days: string[][];
};

function section({points, roads, walks, tracks}: RouteData, ids: string[]) {
  const location = (id: string): RoadPoint => [points[id].lng, points[id].lat];
  const seen = new Set<string>();
  const segments: (TourRoadSegment & {surface?: "walk" | "track"})[] = [];
  for (let i = 1; i < ids.length; i++) {
    const from = ids[i - 1], to = ids[i];
    const key = from + "/" + to, reverse = to + "/" + from;
    // The outward and return lines share the same road and dash pattern.
    if (from === to || seen.has(key) || seen.has(reverse)) continue;
    seen.add(key);
    const line = (set?: Lines) => (set?.[key] || set?.[reverse]?.slice().reverse()) as RoadPoint[] | undefined;
    const road = line(roads), walk = line(walks), track = line(tracks);
    const gaps: RoadPoint[][] = [];
    const path = road ?? walk ?? track;
    if (path) {
      for (const [pin, end] of [[location(from), path[0]], [location(to), path[path.length - 1]]]) {
        const metres = 111200 * Math.hypot((pin[0] - end[0]) * Math.cos(pin[1] * Math.PI / 180), pin[1] - end[1]);
        if (metres > 50) gaps.push([pin, end]);
      }
      if (!road) {
        segments.push({ from, to, surface: walk ? "walk" : "track", gaps: [path] });
        if (!gaps.length) continue;
      }
    } else if (key === "camp/kel-suu" || reverse === "camp/kel-suu") {
      gaps.push([location(from), location(to)]);
    }
    segments.push({ from, to, road, gaps });
  }
  return { ids: [...new Set(ids)], segments };
}

export type MapProps = { lang: Locale; start: number; end: number; summerAsia?: boolean };
export default function ExpeditionMap({ lang, start, end, route, summerAsia }: MapProps & {route: RouteData}) {
  // Hotel names belong to the family's autumn journal. Summer lodging is agreed per group.
  const points = useMemo<RouteData["points"]>(() => {
    if (!summerAsia) return route.points;
    return {
      ...route.points,
      "city-line": {
        ...route.points["city-line"], en: "Tashkent · hotel area",
        fr: "Tachkent · quartier de l’hôtel", it: "Tashkent · zona dell’hotel",
      },
      fann: {
        ...route.points.fann, en: "Fann Mountains · guesthouse area",
        fr: "Monts Fan · secteur de la maison d’hôtes", it: "Monti Fann · zona della pensione",
      },
    };
  }, [summerAsia, route]);
  const { ids, segments } = useMemo(() => section(route, route.days.slice(start - 1, end).flat()), [route, start, end]);
  const overview = useMemo((): Record<string, string> | undefined => {
    if (start === end) return undefined;
    if (start === 1 && end === route.days.length) {
      return Object.fromEntries([ids[0], ids[ids.length - 1]].map(id => [id, points[id][lang]]));
    }
    return {};
  }, [lang, start, end, ids, points, route]);
  const ru = lang === "ru";
  return <>
    <TourStreetMap lang={lang} points={points} ids={ids} fitIds={ids} roads={segments}
      spreadPins={start === end} overviewLabels={overview} fallback={<div className="exp-loading">{lang === "fr" ? "Chargement de la carte..." : lang === "it" ? "Caricamento della mappa..." : ru ? "Загружаем карту…" : "Loading map…"}</div>} />
    {start === end && <ol className="exp-stops">
      {ids.map(id => <li key={id}>{points[id][lang]}</li>)}
    </ol>}
    {segments.length > 0 && <div className="tour-road-legend">
      {segments.some(s => s.road) && <span className="tour-road-key"><i />{lang === "fr" ? "Par la route" : lang === "it" ? "Su strada" : ru ? "На машине" : "By road"}</span>}
      {segments.some(s => s.surface === "walk") && <span className="tour-road-key"><i className="is-walk" />{lang === "fr" ? "Sentier" : lang === "it" ? "Sentiero" : ru ? "Тропа" : "Trail"}</span>}
      {segments.some(s => s.surface === "track") && <span className="tour-road-key"><i className="is-track" />{lang === "fr" ? "Piste en terre" : lang === "it" ? "Strada sterrata" : ru ? "Грунтовая дорога" : "Dirt track"}</span>}
      {segments.some(s => !s.surface && s.gaps.length) && <span className="tour-road-key"><i className="is-gap" />
        {start === 15 && end === 15
          ? (lang === "fr" ? "À pied · 5 km à l’aller et 5 km au retour" : lang === "it" ? "A piedi · 5 km all’andata e 5 km al ritorno" : ru ? "Пешком · 5 км в одну сторону" : "On foot · 5 km each way")
          : (lang === "fr" ? "Raccordement approximatif" : lang === "it" ? "Collegamento approssimativo" : ru ? "Путь показан условно" : "Approximate connection")}
      </span>}
    </div>}
  </>;
}
