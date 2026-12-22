export const stopLimit = 60;
// Up to 40 characters per place ID, commas, selection name and optional tool.
export const routeParamLimit = stopLimit * 41 + 32;

/** @param {string[]} ids @param {number} index @param {number} step */
export function moveStop(ids, index, step) {
  const target = index + step;
  if (!Number.isInteger(index) || Math.abs(step) !== 1 || index < 0 || index >= ids.length ||
      target < 0 || target >= ids.length) return null;
  const next = [...ids];
  [next[index], next[target]] = [next[target], next[index]];
  // Never merge a return visit without telling the traveller.
  return next.some((id, i) => id === next[i - 1]) ? null : next;
}

/** Group visits by actual location, retaining the original stop numbers.
 * @param {string[]} ids */
export function numberedStops(ids, offset = 0) {
  /** @type {Map<string, number[]>} */
  const visits = new Map();
  ids.forEach((id, index) => {
    const list = visits.get(id);
    const number = offset + index + 1;
    if (list) list.push(number);
    else visits.set(id, [number]);
  });
  return [...visits].map(([id, numbers]) => {
    const label = numbers.length > 2 ? numbers[0]+" +"+(numbers.length-1) : numbers.join("·");
    return {id, numbers, label, width:Math.max(28, 14 + label.length * 7)};
  });
}

/** Move only overlapping badges. Coordinates and the road stay untouched.
 * @param {ReturnType<typeof numberedStops>} stops
 * @param {(id: string) => {x:number,y:number}} project */
export function arrangeStops(stops, project) {
  /** @type {{x:number, y:number, width:number}[]} */
  const occupied = [];
  return stops.map(stop => {
    const {x,y} = project(stop.id);
    const fits = (/** @type {number} */ dx, /** @type {number} */ dy) =>
      occupied.every(p => Math.abs(x + dx - p.x) >= (p.width + stop.width) / 2 + 8 ||
        Math.abs(y + dy - p.y) >= 38);
    let dx = 0, dy = 0;
    for (let radius=40; !fits(dx,dy); radius+=40) {
      const offsets = [[0,radius],[0,-radius],[radius,0],[-radius,0],
        [radius,radius],[-radius,-radius],[-radius,radius],[radius,-radius]];
      const free = offsets.find(([a,b]) => fits(a,b));
      if (free) [dx,dy] = free;
    }
    occupied.push({x:x+dx, y:y+dy, width:stop.width});
    return {...stop,dx,dy};
  });
}
