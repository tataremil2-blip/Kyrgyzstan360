export const nearbyKm = 15;

// Compare pins [latitude, longitude] with actual driving geometry
// [longitude, latitude]. Do not count gaps, missing legs or return legs twice.
/** @param {number[][]} pins @param {{road?:number[][]}[]} segments */
export function nearRoute(pins, segments) {
  if (!segments.length || !segments.every(leg => leg.road && leg.road.length >= 2)) return 0;
  const remaining = new Set(pins);
  for (const { road = [] } of segments) {
    for (let i = 1; i < road.length && remaining.size; i++) {
      const [x, y] = road[i - 1], [x2, y2] = road[i];
      const scale = 111.32 * Math.cos(y * Math.PI / 180);
      const dx = (x2 - x) * scale, dy = (y2 - y) * 111.32;
      const length2 = dx * dx + dy * dy;
      for (const pin of remaining) {
        const a = (pin[1] - x) * scale, b = (pin[0] - y) * 111.32;
        if (Math.abs(a) > Math.abs(dx) + nearbyKm || Math.abs(b) > Math.abs(dy) + nearbyKm) continue;
        const t = length2 ? Math.max(0, Math.min(1, (a * dx + b * dy) / length2)) : 0;
        if ((a - t * dx) ** 2 + (b - t * dy) ** 2 <= nearbyKm ** 2) remaining.delete(pin);
      }
    }
  }
  return pins.length - remaining.size;
}
