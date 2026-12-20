// Only use free screen space for lock symbols. If a crowded area cannot
// accommodate another symbol, count the place in the nearest group.
const offsets = [[0, 0], ...[14, 26, 38, 50].flatMap((radius, index) =>
  Array.from({ length: 8 * (index + 1) }, (_, i) => {
    const angle = Math.PI * i / (4 * (index + 1));
    return [Math.round(radius * Math.cos(angle)), Math.round(radius * Math.sin(angle))];
  }))];

/**
 * @param {[number,number][]} cells
 * @param {(cell:[number,number])=>{x:number,y:number}} project
 * @param {{x:number,y:number,width:number,height:number}[]} reserved
 * @param {number} zoom
 */
export function layoutLockedPins(cells, project, reserved, zoom) {
  // Approximate hints are not intended for navigating the last few kilometres.
  if (zoom >= 10) return [];
  const occupied = [...reserved];
  const shifts = zoom < 7 ? offsets.slice(0, 49) : offsets;
  const pins = [];
  const pending = [];
  for (const cell of cells) {
    const { x, y } = project(cell);
    const free = shifts.find(([dx, dy]) => occupied.every(other =>
      Math.abs(x + dx - other.x) >= other.width / 2 + 12 ||
      Math.abs(y + dy - other.y) >= other.height / 2 + 12));
    if (!free) {
      pending.push({x,y});
      continue;
    }
    const [dx, dy] = free;
    occupied.push({ x: x + dx, y: y + dy, width: 24, height: 24 });
    pins.push({cell, dx, dy, count:1, x:x + dx, y:y + dy});
  }
  // If every cell is under a route badge, put a single group outside it.
  if (!pins.length && pending.length) {
    const {x, y} = pending.pop();
    const dx = Math.ceil(Math.max(...reserved.map(r=>r.x+r.width/2)) - x) + 12;
    pins.push({cell:cells[cells.length-1], dx, dy:0, count:1, x:x+dx, y});
  }
  for (const {x, y} of pending) {
    const distance = pin => (x - pin.x) ** 2 + (y - pin.y) ** 2;
    const nearest = pins.reduce((a,b) => distance(a) <= distance(b) ? a : b);
    nearest.count++;
  }
  return pins;
}
