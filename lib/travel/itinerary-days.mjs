/**
 * @typedef {object} ItineraryDay
 * @property {number} start Inclusive map range in the original route.
 * @property {number} end Inclusive map range in the original route.
 * @property {number[]} stops Newly reached stop indices, in route order.
 * @property {true} [startsEnRoute] The first leg includes the previous overnight stay.
 * @property {true} [endsEnRoute] The last leg includes tonight's stay before its far pin.
 */

/**
 * Match published days to tourStopIds, or split a custom trip at known nights.
 * An empty result means the route has no reliable day-by-day breakdown.
 * @param {string[]} ids
 * @param {{ids:string[]}[]} [programme]
 * @param {{days?:number,nights?:number[],via?:[number,string,number][]}} [schedule]
 * @returns {ItineraryDay[]}
 */
export function itineraryDays(ids, programme, schedule) {
  if (!ids.length) return [];
  /** @type {ItineraryDay[]} */
  const days = [];
  let previous = -1;
  let startsEnRoute = false;

  // The map includes yesterday's endpoint. A stay between pins can identify
  // only the leg, so both map ranges include it, without adding a list stop.
  /** @param {number} reached @param {boolean} [endsEnRoute] */
  function finish(reached, endsEnRoute = false) {
    days.push({
      start: Math.max(previous, 0),
      end: reached + (endsEnRoute ? 1 : 0),
      stops: Array.from({length: reached - previous}, (_, offset) => previous + offset + 1),
      ...(startsEnRoute && {startsEnRoute: true}),
      ...(endsEnRoute && {endsEnRoute: true}),
    });
    previous = reached;
    startsEnRoute = endsEnRoute;
  }

  if (programme?.length) {
    let reached = -1;
    for (const day of programme) {
      for (const id of day.ids) {
        if (ids[reached] === id) continue;
        if (ids[++reached] !== id) return [];
      }
      if (reached < 0) return [];
      finish(reached);
    }
    return reached === ids.length - 1 ? days : [];
  }

  if (!schedule) return [];
  const {nights = ids.map(() => 0), via = []} = schedule;
  const validCount = (/** @type {number} */ n) => Number.isInteger(n) && n >= 0 && n <= 364;
  if (nights.length !== ids.length || !Array.from(nights).every(validCount)) return [];
  const between = ids.map(() => 0);
  const seen = new Set();
  for (const [after, key, count] of via) {
    const stay = after + ":" + key;
    if (!Number.isInteger(after) || after < 0 || after >= ids.length - 1 ||
        !validCount(count) || seen.has(stay)) return [];
    seen.add(stay);
    between[after] += count;
  }
  // Duration alone cannot tell us which nights are missing or where to put them.
  const total = nights.reduce((sum, n, i) => sum + n + between[i], 0);
  const duration = schedule.days ?? total + 1;
  if (total > 364 || (!total && schedule.days !== 1) ||
      (duration !== total && duration !== total + 1)) return [];

  // Manual plans can end with an overnight. Keep the final leg and any
  // remaining pins on the last selected day instead of adding a return day.
  for (let i = 0; i < ids.length; i++) {
    for (let n = 0; n < nights[i] && days.length < duration - 1; n++) finish(i);
    for (let n = 0; n < between[i] && days.length < duration - 1; n++) finish(i, true);
  }
  finish(ids.length - 1);
  return days;
}
