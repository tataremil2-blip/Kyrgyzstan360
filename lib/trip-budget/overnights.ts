import catalog from "../trip-pdf/catalog.json";
import tours from "../trip-pdf/tour-routes.json";
import { tourStopIds } from "../trip-pdf/tour-program.mjs";
import { scheduleFor } from "./schedule";
import type { BudgetInput, Copy } from "./types";

type Day = { ids: string[]; overnight?: Copy };
const places: Record<string, Copy> = catalog.points;

// One label per charged night, in visit order. The duration can exceed the
// assigned stays. Leave that balance unnamed rather than inventing hotels.
export function overnightNames(
  ids: string[], input: BudgetInput, nights: number, lang: "ru" | "en", days?: Day[],
): (string | null)[] {
  const labels = Array<string | null>(nights).fill(null);
  if (!input.stopNights || !nights) return labels;
  let night = 0;
  for (const [index, id] of ids.entries()) {
    for (let i = 0; i < input.stopNights[index] && night < nights; i++)
      labels[night++] = places[id]?.[lang] ?? null;
  }

  // Published overnights can differ from the day's final road pin. Only use
  // them for an unchanged schedule. The original twelve-pin loop omits
  // Naryn, Kaji-Sai and Karakol, but its eight-day programme names all seven stays.
  const defaults = scheduleFor(ids, days);
  if (defaults.days !== nights + 1 || defaults.stopNights?.join() !== input.stopNights.join()) return labels;
  if (days?.length && tourStopIds({ days }).join() !== ids.join()) return labels;
  const programme = days?.length ? days : tours.find(tour => tour.id === "highland-loop")?.days;
  if (programme?.length === nights + 1) {
    for (let i = 0; i < nights; i++) labels[i] = programme[i].overnight?.[lang] ?? labels[i];
  }
  return labels;
}
