import catalog from "../trip-pdf/catalog.json";
import tours from "../trip-pdf/tour-routes.json";
import {tourStopIds} from "../trip-pdf/tour-program.mjs";
import emil from "./emil.json";
import presets from "./guest-routes.json";
import {guestOverview} from "./place-categories.mjs";
import {routeParamLimit, stopLimit} from "./route-stops.mjs";

export {stopLimit};

export const guestPoints = Object.fromEntries(guestOverview.map(([id]) => [id,catalog.points[id]]));
// Stops already shown on the public tour pages. Never merge these into the
// editable guest catalogue, its suggestions or the personal place previews.
const publishedIds = new Set(tours.flatMap(tour => tourStopIds(tour)));
const routePoints = {...catalog.points, ...catalog.tourOnly};
export const tourPins = Object.fromEntries(Array.from(publishedIds, id => [id, routePoints[id as keyof typeof routePoints]]));

export function publicTourStops(id: unknown, day: unknown): string[] | undefined {
  const tour = tours.find(route => route.id === id);
  if (!tour || typeof day !== "number" || !Number.isInteger(day)) return;
  if (day === -1) return tourStopIds(tour);
  if (day >= 0 && day < tour.days.length) return tour.days[day].ids;
}

export const guestPreset = (id:unknown) => presets.find(route => route.id===id && guestStops(route.ids));
export const guides = [...emil,...catalog.guides];

function validStops(stops: unknown, points: object, minimum: number): stops is string[] {
  return Array.isArray(stops) && stops.length >= minimum && stops.length <= stopLimit &&
    Array.from(stops).every((id,i) => typeof id === "string" && Object.hasOwn(points,id) && id !== stops[i-1]);
}

// A route request requires a leg. A URL may also represent just its starting pin.
export function guestStops(stops: unknown): stops is string[] {
  return validStops(stops, guestPoints, 2);
}

// Keep a single validated map selection. Never carry a URL, login token, or
// arbitrary query parameters into a sign-in email or a redirect.
export function mapIntent(input: unknown): string {
  if (typeof input !== "string" || input.length > routeParamLimit) return "";
  const match = /^(guide|tour|preset|place|saved|view|stops|itinerary)=([a-z0-9,-]+)$/.exec(input);
  if (!match) return "";
  const [,key,value] = match;
  switch (key) {
    case "guide": return guides.some(g => g.id === value) ? input : "";
    case "tour": return tours.some(t => t.id === value) ? input : "";
    case "preset": return guestPreset(value) ? input : "";
    case "place": return Object.hasOwn(catalog.points,value) ? input : "";
    case "view": return ["trip","places","sights","bars","tours"].includes(value) ? input : "";
    case "saved": return /^(?:\d{1,6}|[a-f0-9]{32})$/.test(value) ? input : "";
    case "itinerary": return validStops(value.split(","), catalog.points, 1) ? input : "";
    case "stops": return validStops(value.split(","), guestPoints, 1) ? input : "";
    default: return "";
  }
}

export function selection(query: Record<string,string | string[] | undefined>) {
  for (const key of ["guide","tour","preset","itinerary","stops","saved","place","view"]) {
    const value = query[key];
    const intent = typeof value === "string" && mapIntent(key+"="+value);
    if (intent) return intent;
  }
  return "";
}

export function selectionTitle(intent:string,lang:"ru" | "en" | "it" | "fr") {
  const [key,value] = intent.split("=");
  switch (key) {
    case "guide": return guides.find(g => g.id===value)?.[lang] ?? "";
    case "tour": return tours.find(t => t.id===value)?.title[lang] ?? "";
    case "preset": return guestPreset(value)?.[lang] ?? "";
    case "place": return catalog.points[value as keyof typeof catalog.points]?.[lang] ?? "";
    case "stops": return value.split(",").map(id => guestPoints[id][lang]).join(" → ");
    case "saved": return lang==="ru"?"Сохранённый маршрут":lang === "fr" ? "Itinéraire enregistré" : lang === "it" ? "Itinerario salvato" : "Saved route";
    case "itinerary": return lang==="ru"?"Маршрут из PDF":lang === "fr" ? "Voyage depuis votre PDF" : lang === "it" ? "Viaggio dal tuo PDF" : "Trip from your PDF";
    case "view":
      if(value==="tours")return lang==="ru"?"Готовые маршруты":lang === "fr" ? "Itinéraires proposés" : lang === "it" ? "Itinerari consigliati" : "Curated routes";
      return lang==="ru"?"Моя карта":lang === "fr" ? "Ma carte" : lang === "it" ? "La mia mappa" : "My map";
    default: return "";
  }
}

// Only fixed expedition actions can return outside the map.
export function accountIntent(next:unknown): string {
  if(typeof next==="string" && /^estimate=[a-f0-9]{32}$/.test(next))return next;
  if(typeof next==="string" && /^tour=[a-z0-9-]+&tool=(pdf|budget)$/.test(next) && mapIntent(next.split("&")[0]))return next;
  if (typeof next === "string" && /^(expedition|kg12)=(pdf|guide)$/.test(next)) return next;
  // A tool can only accompany a complete, public route. Keep the general
  // map selection and every other sign-in destination single-purpose.
  if (typeof next === "string" && next.length <= routeParamLimit) {
    const tool = /^(stops|preset)=([a-z0-9,-]+)&tool=(pdf|budget)$/.exec(next);
    if (tool && (tool[1] === "preset" ? guestPreset(tool[2]) : guestStops(tool[2].split(",")))) return next;
  }
  return mapIntent(next);
}

export function accountPath(lang:"ru" | "en" | "it" | "fr",next:unknown) {
  const intent = accountIntent(next);
  return "/"+lang+"/my-travel"+(intent?"?next="+encodeURIComponent(intent):"");
}
