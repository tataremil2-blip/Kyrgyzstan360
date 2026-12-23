import type { RoadTable } from "./next-stops";
import measurements from "./road-metrics.json";
import stored from "./roads.json";
import { pointCoordinates, tourRoad, type RoadPoint, type TourRoadSegment } from "../trip-pdf/tour-routes";

// The network stays server-side. Vertices are known vehicle access points, not
// attraction pins or apparent intersections of two roads on a flat map.
const legs: Record<string, number[][]> = stored.legs;
const metrics: Record<string, number[]> = measurements;
type Drive = {road:RoadPoint[]; meters:number; seconds:number};
const network = new Map<string, Map<string, Drive>>();
const access = new Map<string, RoadPoint>();
const entrance = (id: string) => access.get(id) ?? pointCoordinates(id);
const distance = (a: RoadPoint, b: RoadPoint) =>
  Math.hypot((a[0] - b[0]) * Math.cos((a[1]+b[1])*Math.PI/360), a[1] - b[1]) * 111200;

function register(from:string,to:string) {
  if (network.get(from)?.has(to)) return;
  const key = from + "/" + to, reverse = to + "/" + from;
  const coords = legs[key] ?? legs[reverse]?.slice().reverse() ?? tourRoad(from,to);
  const [meters,seconds] = metrics[key] ?? metrics[reverse] ?? [];
  if (!coords || !Number.isFinite(meters) || !Number.isFinite(seconds)) return;
  const road = coords as RoadPoint[];
  // Two separate attractions can share one car park and have no drive between them.
  if ((meters <= 0 || seconds <= 0) &&
      (meters !== 0 || seconds !== 0 || distance(road[0],road.at(-1)!) !== 0)) return;
  if (!network.has(from)) network.set(from,new Map());
  network.get(from)!.set(to,{road,meters,seconds});
  access.set(from,road[0]);
}
for (const key of Object.keys(metrics)) {
  const [from,to] = key.split("/");
  register(from,to);
  register(to,from);
}

// Join only measured OSRM corridors at shared entrances. Preserve the requested
// stop order, even when the trip returns to an earlier stop. Never add an
// intermediate Kazakhstan crossing to connect two domestic stops.
const acrossBorder = new Set(["almaty","charyn-canyon","lower-kolsai","kaindy","korday-border","kegen-border"]);
type Path = {meters:number;seconds:number;steps:Drive[]};
// One bounded search per origin and border policy. Hold references to existing
// legs, never thousands of materialised polylines or any user itinerary.
const paths = new Map<string, Map<string, Path>>();
function pathsFrom(from:string,domestic:boolean) {
  const key = from + (domestic ? "/domestic" : "/all");
  const cached = paths.get(key);
  if (cached) return cached;
  const result = new Map<string, Path>();
  const queue = new Map([[from,{meters:0,seconds:0,steps:[] as Drive[]}]]);
  const visited = new Set<string>();
  while (queue.size) {
    const [id,path] = [...queue].reduce((a,b)=>a[1].meters<=b[1].meters?a:b);
    queue.delete(id);
    visited.add(id);
    result.set(id,path);
    // Do not take a detour to a car park or the eagle show unless selected.
    if ((id === "ruh-ordo" || id === "eagle-hunting") && from !== id) continue;
    for (const [next,step] of network.get(id)!) {
      if (visited.has(next) || (domestic && acrossBorder.has(next))) continue;
      const meters = path.meters + step.meters;
      if (meters >= (queue.get(next)?.meters ?? Infinity)) continue;
      // Rounding and different snapshots can move a junction by a metre or two.
      const end = path.steps.at(-1)?.road.at(-1);
      if (end && distance(end,step.road[0]) > 3) continue;
      queue.set(next,{meters,seconds:path.seconds + step.seconds,steps:[...path.steps,step]});
    }
  }
  paths.set(key,result);
  return result;
}

function measuredPath(from:string,to:string): Path | undefined {
  if (from === to || !network.has(from) || !network.has(to)) return;
  const direct = network.get(from)?.get(to);
  if (direct) return {steps:[direct],meters:direct.meters,seconds:direct.seconds};
  const domestic = !acrossBorder.has(from) && !acrossBorder.has(to);
  const path = pathsFrom(from,domestic).get(to);
  if (!path) return;
  // Existing plausibility guard for joined roads only. Pin proximity never
  // supplies a driving measurement or determines a recommendation's rank.
  const longest = Math.max(...path.steps.map(step=>step.meters));
  const separation = distance(entrance(from),entrance(to));
  const maxFactor = separation < 50000 ? 4 : 6;
  if (path.meters > separation * maxFactor && path.meters - longest > 10000) return;
  return path;
}

function saved(from:string,to:string):Drive | undefined {
  const path = measuredPath(from,to);
  if (!path) return;
  if (path.steps.length === 1) return path.steps[0];
  return {road:path.steps.flatMap(step=>step.road),meters:path.meters,seconds:path.seconds};
}

// A new stop can split any leg, even one outside the 61 nearest destinations.
// Send each permitted ID once, followed by directed distances in that order.
// Road geometry and the rest of the network stay on the server.
const choices = new WeakMap<object,RoadTable>();
export function roadTable(points:object):RoadTable {
  const cached = choices.get(points);
  if (cached) return cached;
  const ids = Object.keys(points);
  const meters = ids.map(from => ids.map(to => {
    const path = measuredPath(from,to);
    return path ? Math.round(path.meters * 10) / 10 : null;
  }));
  const table = {ids,meters};
  choices.set(points,table);
  return table;
}

type Step = {geometry: {type: string; coordinates: RoadPoint[]}};
const recent = new Map<string, Drive>();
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
      if (!Number.isFinite(leg.distance) || leg.distance<=0 || !Number.isFinite(leg.duration) || leg.duration<=0) return;
      if (!Array.isArray(leg.steps) || leg.steps.some(s => s.geometry?.type !== "LineString")) return;
      const road = leg.steps.flatMap(s => s.geometry.coordinates);
      if (road.length < 2 || !road.every(p => Array.isArray(p) && p.length === 2 &&
        p.every(Number.isFinite) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90)) return;
      const from = ids[i], to = ids[i + 1];
      if (distance(road[0], entrance(from)) > (access.has(from)?51:10100) ||
          distance(road.at(-1)!, entrance(to)) > (access.has(to)?51:10100)) return;
      if (recent.size >= 80) recent.delete(recent.keys().next().value!);
      recent.set(from + "/" + to, {road,meters:leg.distance,seconds:leg.duration});
    });
  };
  const pending = run().catch(() => undefined).finally(() => inflight.delete(path));
  inflight.set(path, pending);
  return pending;
}

// Request the same side of Kyrchyn in external directions as on the map.
// These road junctions guide the drive without adding visits or walking gaps.
function kyrchynVia(from:string, to:string, road:RoadPoint[]) {
  if (from !== "kyrchyn-gorge" && to !== "kyrchyn-gorge") return [];
  const gates = ["semenovka-gorge","grigorievskoe-gorge","chon-ak-suu-gorge"]
    .filter(id => id !== from && id !== to).map(entrance);
  const via:RoadPoint[] = [];
  for (const [x,y] of road) {
    const gate = gates.find(([lng,lat]) => x === lng && y === lat);
    if (gate && !via.includes(gate)) via.push(gate);
  }
  return via;
}

export async function travelRoads(ids: string[], requestMissing=true): Promise<(TourRoadSegment & Partial<Drive> & {drivingVia?:RoadPoint[]})[]> {
  const pairs = ids.slice(1).map((to, i) => {
    const from = ids[i];
    return {from, to, drive: saved(from, to) ?? recent.get(from + "/" + to)};
  });
  // A single ordered request covers edits and repeated stops. Never optimize stop order.
  const missing = pairs.map((p, i) => p.drive ? -1 : i).filter(i => i >= 0);
  if (requestMissing && missing.length) await requestRoads(ids.slice(missing[0], missing.at(-1)! + 2));
  return pairs.map(({from, to, drive}) => {
    const route = drive ?? recent.get(from + "/" + to);
    const gaps: RoadPoint[][] = [];
    if (!route) return {from,to,gaps};
    // Only the approaches are dashed. They are not roads or part of driving time.
    const a = pointCoordinates(from), b = pointCoordinates(to);
    const start = route.road[0], end = route.road.at(-1)!;
    if (distance(a,start) >= 50) gaps.push([a,start]);
    if (distance(end,b) >= 50) gaps.push([end,b]);
    const drivingVia = kyrchynVia(from,to,route.road);
    return {from,to,...route,gaps,...(drivingVia.length ? {drivingVia} : {})};
  });
}
