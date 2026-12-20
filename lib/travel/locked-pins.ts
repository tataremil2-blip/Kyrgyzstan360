import "server-only";
import catalog from "../trip-pdf/catalog.json";
import { guestPoints } from "./map-intent";

// A guest only receives centres of roughly 14 × 14 km cells. Sort by cell so
// there is no catalogue index to join to a name. Repeated cells preserve counts.
const cell = (value: number, divisions: number) => (Math.floor(value * divisions) + 0.5) / divisions;
export const lockedPins: [number, number][] = Object.entries(catalog.points)
  .filter(([id]) => !Object.hasOwn(guestPoints, id))
  .map(([, { lat, lng }]): [number, number] => [cell(lat, 8), cell(lng, 6)])
  .sort(([a, b], [c, d]) => a - c || b - d);
