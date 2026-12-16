/**
 * Merge the nearest overlapping targets first. Use projected bounding-box
 * centres to match Leaflet's getCenter(), including after two groups merge.
 * For the full catalogue this takes fewer than 180k distance comparisons.
 * @param {string[]} ids
 * @param {(id:string)=>{x:number,y:number}} project
 * @param {number} width
 * @param {number} zoom
 * @param {number} count
 * @returns {string[][]}
 */
export function groupPins(ids, project, width, zoom, count) {
  if (count <= 10 || width > 760 || zoom >= 16) return ids.map(id => [id]);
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
