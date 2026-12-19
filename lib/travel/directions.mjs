// https://developers.google.com/maps/documentation/urls/get-started
// Mobile browsers support three waypoints between the origin and destination.
const maxLegs = 4;

// Keep each response below 4 MB even for the longest catalogue roads.
// Adjacent batches share one stop so no leg is omitted or counted twice.
/** @param {string[]} ids */
export function roadBatches(ids) {
  const batches = [];
  const legs = 20;
  for (let i = 0; i < ids.length - 1; i += legs) batches.push(ids.slice(i, i + legs + 1));
  return batches;
}

/** @typedef {[number, number]} Point GeoJSON longitude, latitude */
/** @typedef {{from:string, to:string, road?:Point[], meters?:number, seconds?:number}} Leg */
/** @typedef {{start:number, end:number, href:string}} Link */

/** @param {Point} point */
function validPoint(point) {
  return Array.isArray(point) && point.length === 2 && point.every(Number.isFinite) &&
    Math.abs(point[0]) <= 180 && Math.abs(point[1]) <= 90;
}

/** @param {Point} a @param {Point} b */
function metres(a, b) {
  return Math.hypot((a[0] - b[0]) * 111200 * Math.cos(a[1] * Math.PI / 180), (a[1] - b[1]) * 111200);
}

/** @param {number} start @param {Point[]} stops @returns {Link} */
function link(start, stops) {
  const coords = stops.map(([lng, lat]) => lat + "," + lng);
  const query = new URLSearchParams({
    api: "1", origin: coords[0], destination: coords[coords.length - 1], travelmode: "driving",
  });
  if (coords.length > 2) query.set("waypoints", coords.slice(1, -1).join("|"));
  return {start, end: start + stops.length - 1, href: "https://www.google.com/maps/dir/?" + query};
}

/**
 * Plan links from the actual road access points, not the attraction pins.
 * Indices refer to visits, so the same place can occur more than once.
 * @param {string[]} ids
 * @param {Leg[]} segments
 */
export function drivingPlan(ids, segments) {
  /** @type {Link[]} */
  const parts = [];
  /** @type {Link[]} */
  const legs = [];
  /** @type {number[]} */
  const missing = [];
  /** @type {number[]} */
  const transfers = [];
  /** @type {Point[]} */
  let stops = [];
  let meters = 0, seconds = 0, timed = true;

  for (let i = 0; i < ids.length - 1; i++) {
    const segment = segments[i];
    const path = segment?.road;
    if (segment?.from !== ids[i] || segment?.to !== ids[i + 1] ||
        !Array.isArray(path) || path.length < 2 || !path.every(validPoint)) {
      if (stops.length > 1) parts.push(link(i + 1 - stops.length, stops));
      stops = [];
      missing.push(i);
      continue;
    }

    const start = path[0], end = path[path.length - 1];
    // If the next leg starts on a different access road, never invent a
    // connection. Keep the same stop number but open the legs separately.
    if (stops.length && metres(stops[stops.length - 1], start) > 50) {
      if (stops.length > 1) parts.push(link(i + 1 - stops.length, stops));
      stops = [];
      transfers.push(i);
    }
    if (!stops.length) stops.push(start);
    legs.push(link(i, [stops[stops.length - 1], end]));
    stops.push(end);
    if (stops.length === maxLegs + 1) {
      parts.push(link(i + 1 - maxLegs, stops));
      stops = [end];
    }

    if (segment.meters && Number.isFinite(segment.meters) && segment.meters > 0) meters += segment.meters;
    else for (let j = 1; j < path.length; j++) meters += metres(path[j - 1], path[j]);
    const shared = segment.meters === 0 && segment.seconds === 0 && path.every(p=>metres(p,start) === 0);
    if (shared) continue;
    if (segment.seconds && Number.isFinite(segment.seconds) && segment.seconds > 0) seconds += segment.seconds;
    else timed = false;
  }
  if (stops.length > 1) parts.push(link(ids.length - stops.length, stops));
  const complete = legs.length > 0 && !missing.length && !transfers.length;
  const minutes = complete && timed ? Math.round(seconds / 60) : 0;
  return {parts, legs, missing, transfers, complete, meters, minutes};
}
