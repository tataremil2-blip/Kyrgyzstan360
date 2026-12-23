import { compactPlan, expandPlan } from "./compact-plan.mjs";

// A final letter keeps chat apps from treating a trailing '-' or '_' as punctuation.
// Query data is kept out of route names, page titles and the map's saved trips.
export function messengerPath(lang, hash) {
  const code = compactPlan(hash);
  return code ? "/" + lang + "/r?p=" + code + "x" : "";
}

export function messengerPlan(value) {
  if (typeof value !== "string" || !value.endsWith("x")) return "";
  return expandPlan(value.slice(0, -1));
}

export function messengerLinks(url, message) {
  return {
    whatsapp: "https://wa.me/?text=" + encodeURIComponent(message + "\n" + url),
    telegram: "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(message),
  };
}
