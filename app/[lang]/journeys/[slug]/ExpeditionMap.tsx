"use client";

import { useMemo } from "react";
import type { Locale } from "@/lib/i18n";
import type { ExpeditionNote } from "@/lib/travel/expedition-materials";
import type { RoadPoint, TourRoadSegment } from "@/lib/trip-pdf/tour-routes";
import route from "@/lib/central-asia-route.json";
import TourStreetMap from "../../TourStreetMap";
import "../../tour-route-map.css";

// Only the expedition's public road lines are bundled with this map. They are a
// planning snapshot, not a GPS trace or a source for the guide's daily distances.
const points: Record<string, { lng: number; lat: number; ru: string; en: string }> = route.points;
const roads: Record<string, number[][]> = route.roads;
const location = (id: string): RoadPoint => [points[id].lng, points[id].lat];

function section(ids: string[]) {
  const seen = new Set<string>();
  const segments: TourRoadSegment[] = [];
  for (let i = 1; i < ids.length; i++) {
    const from = ids[i - 1], to = ids[i];
    const key = from + "/" + to, reverse = to + "/" + from;
    // The outward and return lines share the same road and dash pattern.
    if (from === to || seen.has(key) || seen.has(reverse)) continue;
    seen.add(key);
    const road = (roads[key] || roads[reverse]?.slice().reverse()) as RoadPoint[] | undefined;
    const gaps: RoadPoint[][] = [];
    if (road) {
      for (const [pin, end] of [[location(from), road[0]], [location(to), road[road.length - 1]]]) {
        const metres = 111200 * Math.hypot((pin[0] - end[0]) * Math.cos(pin[1] * Math.PI / 180), pin[1] - end[1]);
        if (metres > 50) gaps.push([pin, end]);
      }
    } else if (key === "camp/kel-suu" || reverse === "camp/kel-suu") {
      gaps.push([location(from), location(to)]);
    }
    segments.push({ from, to, road, gaps });
  }
  return { ids: [...new Set(ids)], segments };
}

type Props = { lang: Locale; start: number; end: number; spot?: ExpeditionNote };
export default function ExpeditionMap({ lang, start, end, spot }: Props) {
  const detour = useMemo(() => spot?.coords && spot.mapUrl
    ? {...spot.coords, title: spot.title, href: spot.mapUrl} : undefined, [spot]);
  const { ids, segments } = useMemo(() => section(route.days.slice(start - 1, end).flat()), [start, end]);
  const overview = useMemo((): Record<string, string> | undefined => {
    if (start === end) return undefined;
    if (start === 1 && end === route.days.length) {
      return { tas: points.tashkent[lang], ala: points.almaty[lang] };
    }
    return {};
  }, [lang, start, end]);
  const ru = lang === "ru";
  return <>
    <TourStreetMap lang={lang} points={points} ids={ids} fitIds={ids} roads={segments} detour={detour}
      spreadPins={start === end} overviewLabels={overview} fallback={<div className="exp-loading">{ru ? "Загружаем карту…" : "Loading map…"}</div>} />
    {start === end && <ol className="exp-stops">
      {ids.map(id => <li key={id}>{points[id][lang]}</li>)}
    </ol>}
    {segments.length > 0 && <div className="tour-road-legend">
      <span className="tour-road-key"><i />{ru ? "На машине" : "By road"}</span>
      {detour && <span className="tour-road-key"><i className="is-detour" />
        {detour.title} · {ru ? "отдельный заезд" : "optional detour"}
      </span>}
      {segments.some(s => s.gaps.length) && <span className="tour-road-key"><i className="is-gap" />
        {start === 15 && end === 15
          ? (ru ? "Пешком · 5 км в одну сторону" : "On foot · 5 km each way")
          : (ru ? "Путь показан условно" : "Approximate connection")}
      </span>}
    </div>}
  </>;
}
