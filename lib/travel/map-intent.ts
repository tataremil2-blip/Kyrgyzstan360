import catalog from "../trip-pdf/catalog.json";
import tours from "../trip-pdf/tour-routes.json";
import emil from "./emil.json";

const popular = ["bishkek","issyk","alaarcha","sonkol","karakol","kel-suu","osh","sarychelek","burana","sary-mogol"] as const;
export const guestPoints = Object.fromEntries(popular.map(id => [id,catalog.points[id]]));
export const guides = [...emil,...catalog.guides];

// Keep a single validated map selection. Never carry a URL, login token, or
// arbitrary query parameters into a sign-in email or a redirect.
export function mapIntent(input: unknown): string {
  if (typeof input !== "string" || input.length > 1024) return "";
  const match = /^(guide|tour|place|saved|view|stops|itinerary)=([a-z0-9,-]+)$/.exec(input);
  if (!match) return "";
  const [,key,value] = match;
  switch (key) {
    case "guide": return guides.some(g => g.id === value) ? input : "";
    case "tour": return tours.some(t => t.id === value) ? input : "";
    case "place": return Object.hasOwn(catalog.points,value) ? input : "";
    case "view": return ["trip","places","sights","bars"].includes(value) ? input : "";
    case "saved": return /^(?:\d{1,6}|[a-f0-9]{32})$/.test(value) ? input : "";
    case "itinerary": {
      const ids=value.split(",");
      return ids.length<=24&&ids.every((id,i)=>Object.hasOwn(catalog.points,id)&&id!==ids[i-1])?input:"";
    }
    case "stops": {
      const ids = value.split(",");
      return ids.length <= 12 && ids.every((id,i) => Object.hasOwn(guestPoints,id) && id !== ids[i-1]) ? input : "";
    }
    default: return "";
  }
}

export function selection(query: Record<string,string | string[] | undefined>) {
  for (const key of ["guide","tour","itinerary","stops","saved","place","view"]) {
    const value = query[key];
    const intent = typeof value === "string" && mapIntent(key+"="+value);
    if (intent) return intent;
  }
  return "";
}

export function selectionTitle(intent:string,lang:"ru"|"en") {
  const [key,value] = intent.split("=");
  switch (key) {
    case "guide": return guides.find(g => g.id===value)?.[lang] ?? "";
    case "tour": return tours.find(t => t.id===value)?.title[lang] ?? "";
    case "place": return catalog.points[value as keyof typeof catalog.points]?.[lang] ?? "";
    case "stops": return value.split(",").map(id => guestPoints[id][lang]).join(" → ");
    case "saved": return lang==="ru"?"Сохранённый маршрут":"Saved route";
    case "itinerary": return lang==="ru"?"Маршрут из PDF":"Trip from your PDF";
    case "view": return lang==="ru"?"Моя карта":"My map";
    default: return "";
  }
}

export function accountPath(lang:"ru"|"en",next:unknown) {
  const intent = mapIntent(next);
  return "/"+lang+"/my-travel"+(intent?"?next="+encodeURIComponent(intent):"");
}
