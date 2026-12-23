import "server-only";
import catalog from "../trip-pdf/catalog.json";
import { guestPoints } from "./map-intent";

// A guest only receives centres of roughly 14 × 14 km cells. Sort by cell so
// there is no catalogue index to join to a name. Repeated cells preserve counts.
const cell = (value: number, divisions: number) => (Math.floor(value * divisions) + 0.5) / divisions;
export function lockedCell({lat,lng}:{lat:number;lng:number}):[number,number] {
  return [cell(lat,8),cell(lng,6)];
}
export const lockedPins: [number, number][] = Object.entries(catalog.points)
  .filter(([id]) => !Object.hasOwn(guestPoints, id))
  .map(([, point]) => lockedCell(point))
  .sort(([a, b], [c, d]) => a - c || b - d);
