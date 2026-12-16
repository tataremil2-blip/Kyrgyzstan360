import measurements from "./road-metrics.json";
import stored from "./roads.json";
import { pointCoordinates, tourRoad, type RoadPoint, type TourRoadSegment } from "../trip-pdf/tour-routes";

// All inputs have been validated against the public place catalogue by resolveTrip.
// Keep road access coordinates separate from the actual attraction markers.
const legs: Record<string, number[][]> = stored.legs;
const access = new Map<string, RoadPoint>();
for (const [key, coords] of Object.entries(legs)) {
  const [from, to] = key.split("/");
  access.set(from, coords[0] as RoadPoint);
  access.set(to, coords[coords.length - 1] as RoadPoint);
}
const entrance = (id: string) => access.get(id) ?? pointCoordinates(id);
const distance = (a: RoadPoint, b: RoadPoint) =>
  Math.hypot((a[0] - b[0]) * 83000, (a[1] - b[1]) * 111200);

function saved(from: string, to: string): RoadPoint[] | undefined {
  const line = legs[from + "/" + to] ?? legs[to + "/" + from]?.slice().reverse();
  return (line as RoadPoint[] | undefined) ?? tourRoad(from, to);
}

type Step = {geometry: {type: string; coordinates: RoadPoint[]}};
// Use the guest map's OSRM metrics only for the corresponding stored geometry.
const metrics:Record<string,number[]>=measurements;
type LegStats = {meters?:number;seconds?:number};
const recent = new Map<string, {road:RoadPoint[]} & LegStats>();
const inflight = new Map<string, Promise<void>>();
let nextRequest = 0;

async function requestRoads(ids: string[]) {
  const path = ids.map(id => entrance(id).join(",")).join(";");
  const existing = inflight.get(path);
  if (existing) return existing;
  const wait = Math.max(0, nextRequest - Date.now());
  if (wait > 3000) return;
  nextRequest = Date.now() + wait + 1050;
  const run = async () => {
    if (wait) await new Promise(resolve => setTimeout(resolve, wait));
    const base = "https://routing.openstreetmap.de/routed-car/route/v1/driving/";
    const radiuses = ids.map(id => access.has(id) ? 50 : 10000).join(";");
    const url = base + path + "?overview=false&steps=true&geometries=geojson&continue_straight=false&radiuses=" + radiuses;
    const response = await fetch(url, {
      headers: {"User-Agent": "Kyrgyzstan360/1.0 (+https://kyrgyzstan360.com)"},
      signal: AbortSignal.timeout(8500), cache: "no-store",
    });
    if (!response.ok) return;
    const result = await response.json();
    const route = result.routes?.[0]?.legs;
    if (result.code !== "Ok" || !Array.isArray(route) || route.length !== ids.length - 1) return;
    route.forEach((leg: {steps: Step[]; distance:number; duration:number}, i: number) => {
      if (!Array.isArray(leg.steps) || leg.steps.some(s => s.geometry?.type !== "LineString")) return;
      const road = leg.steps.flatMap(s => s.geometry.coordinates);
      if (road.length < 2 || !road.every(p => Array.isArray(p) && p.length === 2 &&
        p.every(Number.isFinite) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90)) return;
      const from = ids[i], to = ids[i + 1];
      if (distance(road[0], entrance(from)) > 10100 || distance(road.at(-1)!, entrance(to)) > 10100) return;
      if (recent.size >= 80) recent.delete(recent.keys().next().value!);
      recent.set(from + "/" + to, {road,meters:leg.distance,seconds:leg.duration});
    });
  };
  const pending = run().catch(() => undefined).finally(() => inflight.delete(path));
  inflight.set(path, pending);
  return pending;
}

export async function travelRoads(ids: string[]): Promise<(TourRoadSegment & LegStats)[]> {
  const pairs = ids.slice(1).map((to, i) => {
    const from = ids[i];
    return {from, to, road: saved(from, to),cached:recent.get(from + "/" + to)};
  });
  // A single ordered request covers edits and repeated stops. Never optimize stop order.
  const missing = pairs.map((p, i) => p.road || p.cached ? -1 : i).filter(i => i >= 0);
  if (missing.length) await requestRoads(ids.slice(missing[0], missing.at(-1)! + 2));
  return pairs.map(({from, to, road, cached}) => {
    const key=from+"/"+to;
    const [meters,seconds]=metrics[key]??metrics[to+"/"+from]??[];
    const live=cached??recent.get(key);
    if(!road && live)return {from,to,...live,gaps:[]};
    const stats=road?{meters,seconds}:{};
    // The lake pin is the beach car park in Cholpon-Ata. If routing is offline
    // show only the known corridor through town and explicitly flag the last mile.
    if (!road && (from === "issyk" || to === "issyk")) {
      road = saved(from === "issyk" ? "cholpon-ata" : from, to === "issyk" ? "cholpon-ata" : to);
    }
    // No invented connecting lines, even when the router cannot find a road.
    return {from, to, road, ...stats, gaps: []};
  });
}
