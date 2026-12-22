import type { NightPlan } from "./types";

// A town between pins belongs to a particular visit, even on a return trip.
// Show only the place and distance, never the planner's internal matching key.
export function stayLabels(
  ids: string[], stays: NightPlan, lang: "en" | "ru" | "it" | "fr", name: (id: string) => string,
  format: "itinerary" | "table" = "itinerary",
) {
  const ru = lang === "ru";
  const kilometers = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
  const between = stays.via.filter(stop => stop.count > 0)
    .sort((a, b) => a.after - b.after || a.km - b.km);
  const via = between.map(({ after, label, count, km }) => ({ after, label: label?.[lang] ?? null, count, km }));
  const visits: { label: string; nights: number; key: string; town?: string }[] = [];
  const stopLabels: Record<number, string> = {};
  let next = 0;
  for (const [i, id] of ids.entries()) {
    const nights = stays.stopNights[i];
    const alias = nights ? stays.stopLabels?.[i]?.[lang] : undefined;
    if (alias) stopLabels[i] = alias;
    visits.push({ label: alias ?? name(id), nights, key: id });
    while (via[next]?.after === i) {
      const stop = between[next];
      const { label, count, km } = via[next++];
      const town = label ?? (lang === "fr" ? "À confirmer" : lang === "it" ? "Da confermare" : ru ? "Место уточняется" : "To be confirmed");
      // Published programmes supply a name without a measured position.
      const parts = label && format === "table" ? [town] : [lang === "fr" ? "En chemin" : lang === "it" ? "Sulla strada" : ru ? "По пути" : "On the way", town];
      if (km > 0) parts.push(kilometers.format(km) + (ru ? " км" : " km"));
      const text = label && !km ? label : parts.join(" · ");
      visits.push({ label: text, nights: count, key: stop.key, town: stop.label?.en });
    }
  }
  return { visits, via, stopLabels: stays.stopLabels ? stopLabels : undefined };
}
