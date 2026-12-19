import type { BudgetInput } from "./types";

// A tour can have two different overnight locations at the same road pin.
// Its published stays apply only while the original schedule is intact.
export function matchesProgramme(ids: string[], input: BudgetInput, nights: number, days?: {ids: string[]}[]) {
  if (!input.stopNights || input.autoNights || input.viaNights?.some(([, , count]) => count)) return false;
  const defaults = scheduleFor(ids, days);
  return defaults.days === nights + 1 && defaults.stopNights?.join() === input.stopNights.join();
}

// Shared by the map and the PDF. Keep consecutive stays together and
// distinguish separate visits to the same town in a loop.
export function scheduleFor(ids: string[], days?: { ids: string[] }[]): BudgetInput {
  if (!days?.length) {
    if (ids.join() === "bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek")
      return { days: 8, stopNights: [0,0,1,0,0,1,0,1,1,0,0,0] };
    return {};
  }
  let index = -1;
  const stopNights = ids.map(() => 0);
  days.forEach((day, i) => {
    day.ids.forEach(id => { if (ids[index] !== id) index++; });
    if (i < days.length - 1 && index >= 0 && index < ids.length) stopNights[index]++;
  });
  return { days: days.length, stopNights };
}
