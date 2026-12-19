import { stopLimit } from "./route-stops.mjs";

// Per-catalogue road distances in metres, from the same paths used to draw
// a trip. Zero is valid when two places share the same vehicle access.
export type RoadOptions = Record<string,Record<string,number>>;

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
