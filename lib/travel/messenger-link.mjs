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

// A protected deployment URL would ask the recipient for a Vercel login.
// Its private test address must stay separate from every share action.
// Public /shared-trip is also supported before the compact reader is released.
export function shareTargets(origin, lang, original) {
  if (!original) return { url: "", testUrl: "" };
  const short = messengerPath(lang, original.slice(original.indexOf("#")));
  const preview = new URL(origin).hostname.endsWith(".vercel.app");
  return {
    url: preview ? "https://www.kyrgyzstan360.com" + original : origin + (short || original),
    testUrl: preview && short ? origin + short : "",
  };
}
