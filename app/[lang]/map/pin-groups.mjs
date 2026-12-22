import {guestOverview} from "../../../lib/travel/place-categories.mjs";

const overviewZoom = 6.75;
const towns = new Set(guestOverview.filter(([,category]) => category === "towns").map(([id]) => String(id)));

// At the guest map's 50 km scale, keep town centres available on the
// full map even when the neighbouring sights still form a group.
/** @param {string[]} ids @param {number} zoom */
export function splitTownPins(ids, zoom) {
  if (zoom < overviewZoom) return {towns: [], rest: ids};
  return {towns: ids.filter(id=>towns.has(id)), rest: ids.filter(id=>!towns.has(id))};
}

/**
 * Merge the nearest overlapping targets first. Use projected bounding-box
 * centres to match Leaflet's getCenter(), including after two groups merge.
 * For the full catalogue this takes fewer than 180k distance comparisons.
 * @param {string[]} ids
 * @param {(id:string)=>{x:number,y:number}} project
 * @param {number} width
 * @param {number} zoom
 * @param {number} count
 * @param {boolean} [guest]
 * @returns {string[][]}
 */
export function groupPins(ids, project, width, zoom, count, guest = false) {
  // In Kyrgyzstan Leaflet's 100px metric scale reaches 50 km around zoom 7.
  if (count <= 10 || width > 760 || zoom >= 16 || (guest && zoom >= overviewZoom)) return ids.map(id => [id]);
  const groups = ids.map(id => {
    const {x,y} = project(id);
    return {ids:[id], x, y, left:x, right:x, top:y, bottom:y};
  });
  while (groups.length > 1) {
    let closest = 44 ** 2, a = -1, b = -1;
    for (let i = 0; i < groups.length; i++) {
      for (let j = i + 1; j < groups.length; j++) {
        const dx = groups[i].x - groups[j].x, dy = groups[i].y - groups[j].y;
        const distance = dx * dx + dy * dy;
        if (distance < closest) {
          closest = distance;
          a = i;
          b = j;
        }
      }
    }
    if (a < 0) break;
    const first = groups[a], second = groups[b];
    first.ids.push(...second.ids);
    first.left = Math.min(first.left, second.left);
    first.right = Math.max(first.right, second.right);
    first.top = Math.min(first.top, second.top);
    first.bottom = Math.max(first.bottom, second.bottom);
    first.x = (first.left + first.right) / 2;
    first.y = (first.top + first.bottom) / 2;
    groups.splice(b, 1);
  }
  return groups.map(group => group.ids);
}

/**
 * Some free pins (Osh and Sulaiman-Too, for example) nearly coincide.
 * Separate their tap targets in world pixels, leaving anchor coordinates
 * untouched for the marker leaders and driving route.
 * @param {string[]} ids
 * @param {(id:string)=>{x:number,y:number}} project
 * @param {{x:number,y:number,width:number,height:number}[]} reserved
 */
export function separatePins(ids, project, reserved) {
  const occupied = [...reserved];
  return ids.map(id => {
    const {x,y} = project(id);
    const fits = (/** @type {number} */ dx, /** @type {number} */ dy) => occupied.every(p =>
      Math.abs(x+dx-p.x) >= p.width/2+14 || Math.abs(y+dy-p.y) >= p.height/2+14);
    let dx = 0, dy = 0;
    if (!fits(0,0)) {
      let best = Infinity;
      for (const p of occupied) {
        for (const sign of [-1,1]) {
          const a = Math.round(p.x-x) + sign*Math.ceil(p.width/2+15);
          const b = Math.round(p.y-y) + sign*Math.ceil(p.height/2+15);
          if (Math.abs(a) < best && fits(a,0)) { dx=a; dy=0; best=Math.abs(a); }
          if (Math.abs(b) < best && fits(0,b)) { dx=0; dy=b; best=Math.abs(b); }
        }
      }
    }
    occupied.push({x:x+dx,y:y+dy,width:26,height:26});
    return {id,dx,dy};
  });
}
