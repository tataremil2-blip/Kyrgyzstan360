import {isLocalRoute, type Route} from "./local-trips";

// Enough for 60 long place IDs, 364 intermediate stays and a Unicode title.
export const maxRouteFileBytes = 32 * 1024;
const fields = new Set(["ids", "name", "guide", "tour", "days", "nights", "via"]);
const viaKey = /^(?:[0-9]{1,12}|gap-[0-9]{1,9}|programme)$/;

function portable(value: unknown): value is Route {
  return isLocalRoute(value) && value.ids.length > 0 && !(value.guide && value.tour) &&
    Object.keys(value).every(key => fields.has(key)) &&
    (!value.via || value.via.every(([, key]) => viaKey.test(key)));
}

export function encodeRouteFile(route: Route): string {
  // Explicitly project the public itinerary. A saved record can also carry
  // a browser-specific key, an estimate or other private account fields.
  const {ids, name, guide, tour, days, nights, via} = route;
  const plan = {ids, name, guide, tour, days, nights, via};
  if (!portable(plan)) throw new Error("Invalid KyrgyzMap itinerary");
  return JSON.stringify({format:"KyrgyzMap", version:1, route:plan});
}

// The authenticated map must also match the stops to its current catalogue
// and check the full sequence of a tour or guide route before opening it.
export function decodeRouteFile(text: string): Route | null {
  if (typeof text !== "string" || text.length > maxRouteFileBytes ||
      new TextEncoder().encode(text).byteLength > maxRouteFileBytes) return null;
  try {
    const file = JSON.parse(text.trim());
    if (file?.format !== "KyrgyzMap" || file.version !== 1 ||
        Object.keys(file).length !== 3 || !portable(file.route)) return null;
    return file.route;
  } catch {
    return null;
  }
}

export function downloadRouteFile(route: Route): void {
  const blob = new Blob([encodeRouteFile(route)], {type:"application/json;charset=utf-8"});
  const link = document.createElement("a");
  const date = new Date().toISOString().slice(0,10);
  link.download = "KyrgyzMap-" + date + "-" + crypto.getRandomValues(new Uint32Array(1))[0].toString(36) + ".kyrgyzmap.json";
  link.hidden = true;
  const url = URL.createObjectURL(blob);
  try {
    link.href = url;
    document.body.append(link);
    link.click();
  } finally {
    link.remove();
    // Safari may still be copying the blob when the click handler returns.
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}
