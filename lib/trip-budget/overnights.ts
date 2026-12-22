import catalog from "../trip-pdf/catalog.json";
import selfDrive from "../travel/self-drive-loop.json";
import { tourStopIds } from "../trip-pdf/tour-program.mjs";
import { matchesProgramme } from "./schedule";
import { bookingSearch } from "./booking";
import type { BudgetInput, Copy, OvernightStop, StayDay } from "./types";

const places: Record<string, Copy> = {...catalog.points, ...catalog.tourOnly};

// One destination per night, in visit order. The duration can exceed the
// assigned stays. Leave that balance unnamed rather than inventing hotels.
export function overnightStops(
  ids: string[], input: BudgetInput, nights: number, lang: "ru" | "en" | "it" | "fr", days?: StayDay[],
) {
  const stops = Array<OvernightStop | null>(nights).fill(null);
  if (!input.stopNights || !nights) return stops;
  let night = 0;
  for (const [index, id] of ids.entries()) {
    const label = places[id]?.[lang];
    for (let i = 0; i < input.stopNights[index] && night < nights; i++)
      stops[night++] = label ? { label, booking: bookingSearch(id, places[id].en) } : null;
  }

  // Published overnights can differ from the day's final road pin. Only use
  // them for an unchanged schedule. The original twelve-pin loop omits
  // Naryn, Kaji-Sai and Karakol, but its eight-day programme names all seven stays.
  const programme = days?.length ? days : selfDrive.days;
  const fullSequence = tourStopIds({ days: programme }).join() === ids.join();
  if (days?.length && !fullSequence) return stops;
  // A saved self-drive estimate can also contain all seventeen stops.
  if (!matchesProgramme(ids, input, nights, fullSequence ? programme : undefined)) return stops;
  if (programme.length === nights + 1) {
    for (let i = 0; i < nights; i++) {
      const { overnight, booking } = programme[i];
      if (overnight) stops[i] = { label: overnight[lang], booking };
    }
  }
  return stops;
}
