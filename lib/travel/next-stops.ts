import { nearRoute, nearbyKm } from "./near-route.mjs";
import { stopLimit } from "./route-stops.mjs";

// Per-catalogue road distances in metres, from the same paths used to draw
// a trip. Zero is valid when two places share the same vehicle access.
export type RoadOptions = Record<string,Record<string,number>>;

export type RoadTable = {ids:string[]; meters:(number | null)[][]};

export function roadOptions({ids,meters}:RoadTable):RoadOptions {
  const result:RoadOptions = {};
  ids.forEach((from,i) => {
    const row:Record<string,number> = {};
    meters[i].forEach((distance,j) => {
      if (distance !== null) row[ids[j]] = distance;
    });
    result[from] = row;
  });
  return result;
}

type Leg = {from:string; to:string; road?:number[][]};
type Pin = {lat:number; lng:number};

// Plan only the pin the traveller picked. A return visit is intentional.
// The insertion index is also the preceding stop's one-based number.
export function planAddition(ids:readonly string[], id:string, options:RoadOptions,
  point:Pin, segments:Leg[]):{ids:string[]; between?:number} | null {
  const last = ids.at(-1);
  if (!Object.hasOwn(options,id) || id === last || ids.length >= stopLimit) return null;
  const append = {ids:[...ids,id]};
  if (!last || ids.length < 2 || ids.includes(id)) return append;

  const loop = last === ids[0];
  const tail = options[last]?.[id];
  let best = Infinity, between = 0;
  for (let i = 1; i < ids.length; i++) {
    const a = ids[i-1], b = ids[i];
    const before = options[a]?.[b], into = options[a]?.[id], out = options[id][b];
    if (![before,into,out].every(m => Number.isFinite(m) && m >= 0)) continue;
    // Compare directed driving distances. Round off floating-point noise
    // so equal detours keep the first pass through the area.
    const extra = Math.round((into + out - before) * 10) / 10;
    if (extra >= best || (!loop && extra >= tail)) continue;

    // Two roads around a lake can have the same length. Prefer the road
    // actually on screen. Before it loads, allow a short out-and-back.
    const leg = segments[i-1];
    const hasRoad = leg?.from === a && leg.to === b && leg.road && leg.road.length >= 2;
    if (hasRoad ? !nearRoute([[point.lat,point.lng]],[leg]) : extra > 2 * nearbyKm * 1000) continue;
    best = extra;
    between = i;
  }
  if (!between) return append;
  return {ids:[...ids.slice(0,between),id,...ids.slice(between)],between};
}

export function nextStops(ids:readonly string[], options:RoadOptions):string[] {
  const last = ids.at(-1);
  if (!last || ids.length >= stopLimit || !Object.hasOwn(options,last)) return [];
  const visited = new Set(ids);
  const row = options[last];
  return Object.keys(row)
    .filter(id=>!visited.has(id) && Object.hasOwn(options,id) && Number.isFinite(row[id]) && row[id]>=0)
    .sort((a,b)=>row[a]-row[b] || a.localeCompare(b))
    .slice(0,3);
}
