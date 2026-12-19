import type { NightPlan } from "./types";

// A town between pins belongs to a particular visit, even on a return trip.
// Show only the place and distance, never the planner's internal matching key.
export function stayLabels(
  ids: string[], stays: NightPlan, lang: "en" | "ru", name: (id: string) => string,
) {
  const ru = lang === "ru";
  const kilometers = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
  const via = stays.via.filter(stop => stop.count > 0)
    .map(({ after, label, count, km }) => ({ after, label: label?.[lang] ?? null, count, km }))
    .sort((a, b) => a.after - b.after || a.km - b.km);
  const visits: { label: string; nights: number }[] = [];
  const stopLabels: Record<number, string> = {};
  let next = 0;
  for (const [i, id] of ids.entries()) {
    const nights = stays.stopNights[i];
    const alias = nights ? stays.stopLabels?.[i]?.[lang] : undefined;
    if (alias) stopLabels[i] = alias;
    visits.push({ label: alias ?? name(id), nights });
    while (via[next]?.after === i) {
      const { label, count, km } = via[next++];
      const town = label ?? (ru ? "Место уточняется" : "To be confirmed");
      // Published programmes supply a name without a measured position.
      const parts = [ru ? "По пути" : "On the way", town];
      if (km > 0) parts.push(kilometers.format(km) + (ru ? " км" : " km"));
      const text = label && !km ? label : parts.join(" · ");
      visits.push({ label: text, nights: count });
    }
  }
  return { visits, via, stopLabels: stays.stopLabels ? stopLabels : undefined };
}
