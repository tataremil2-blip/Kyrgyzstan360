import { filterPlaces } from "../travel/place-categories.mjs";
import details from "../travel/place-details.json";
import selfDrive from "../travel/self-drive-loop.json";
import { recommendedDays, scheduleFor } from "./schedule";
import towns from "./towns.json";
import type { BudgetInput, NightPlan } from "./types";

type Leg = { meters?: number; road?: [number, number][] };
type Via = NightPlan["via"][number];
type Choice = { km: number; stop?: number; via?: Via; penalty: number };
type Town = (typeof towns)[number];

// The final arrival isn't a hotel night. For longer drives, reserve roughly
// one night per 225 km (1,500 km -> 7), leaving a shorter last day.
export function suggestedNights(km: number) {
  return km <= 250 ? 0 : Math.min(364, Math.round(km / 225));
}

// Index public settlements, not traveller itineraries. Project onto the road
// itself; proximity to the straight chord between the two pins is irrelevant.
const cells = new Map<number, Town[]>();
const cell = (x: number, y: number) => x * 10000 + y;
for (const town of towns) {
  const key = cell(Math.floor(town.lng * 10), Math.floor(town.lat * 10));
  if (!cells.has(key)) cells.set(key, []);
  cells.get(key)!.push(town);
}

type Crossing = { town: Town; offset: number; gap: number };
const cache = new WeakMap<NonNullable<Leg["road"]>, Crossing[]>();
function crossings(road: NonNullable<Leg["road"]>) {
  const existing = cache.get(road);
  if (existing) return existing;
  const closest = new Map<string, Crossing>();
  let length = 0;
  for (let i = 1; i < road.length; i++) {
    const [x,y] = road[i-1], [u,v] = road[i];
    const scale = 111.2 * Math.cos((y+v)*Math.PI/360);
    const dx = (u-x)*scale, dy = (v-y)*111.2;
    const squared = dx*dx + dy*dy;
    if (!squared) continue;
    const span = Math.sqrt(squared);
    for (let a = Math.floor((Math.min(x,u)-.045)*10); a <= Math.floor((Math.max(x,u)+.045)*10); a++) {
      for (let b = Math.floor((Math.min(y,v)-.03)*10); b <= Math.floor((Math.max(y,v)+.03)*10); b++) {
        const nearby = cells.get(cell(a,b));
        if (!nearby) continue;
        for (const town of nearby) {
          const tx = (town.lng-x)*scale, ty = (town.lat-y)*111.2;
          const along = Math.max(0, Math.min(1, (tx*dx + ty*dy)/squared));
          const gap = Math.hypot(tx-dx*along, ty-dy*along);
          if (gap > (town.population >= 20000 ? 3 : 1.5)) continue;
          if (gap < (closest.get(town.id)?.gap ?? Infinity))
            closest.set(town.id,{ town, gap, offset: length+span*along });
        }
      }
    }
    length += span;
  }
  // Geometry gives the position within the leg. Only the router supplies km.
  const passed = [...closest.values()].map(c => ({...c, offset:c.offset/length}));
  cache.set(road,passed);
  return passed;
}

function candidates(ids:string[], legs:Leg[], ends:number[]) {
  const selected = new Set(filterPlaces(ids, "towns", details));
  const options: Choice[] = [];
  for (let i = 0; i < legs.length; i++) {
    const road = legs[i].road;
    const start = ends[i], end = ends[i+1];
    if (i && selected.has(ids[i])) options.push({km:start,stop:i,penalty:0});
    if (!road || end === start) continue;
    for (const {town,offset,gap} of crossings(road)) {
      const km = start + offset*(end-start);
      if ((selected.has(ids[i]) && km-start < 8) || (selected.has(ids[i+1]) && end-km < 8)) continue;
      options.push({km,penalty: (town.population >= 10000 ? 12 : 25) + gap*7,
        via:{after:i,key:town.id,count:1,label:{ru:town.ru,en:town.en, it: town.it, fr: town.fr},km:Math.round(km)}});
    }
  }
  return options;
}

// Select the sequence together: the best first stop in isolation can strand
// the next night on a pass. Limit each layer to candidates near that day's target.
function distribute(total:number, nights:number, options:Choice[], ends:number[]) {
  type Chain = { choice:Choice; cost:number; prev?:Chain };
  let last:Chain[] = [{choice:{km:0,penalty:0},cost:0}];
  const step = Math.max(total/(nights+1), Math.min(225, total/(nights+.5)));
  const segmentCost = (km:number) => Math.abs(km-220)*.35 + Math.max(0,200-km)*.7 + Math.max(0,km-250)*3;
  for (let i = 1; i <= nights; i++) {
    const target = step*i;
    const after = ends.findIndex(km => km >= target)-1;
    const choices = options.filter(c => Math.abs(c.km-target) <= step*.64 && c.km > 30 && total-c.km > 30);
    // A budgeted but unconfirmed night is safer than naming a remote landmark.
    choices.push({km:target, penalty:360, via:{after,key:"gap-"+Math.round((target-ends[after])*1000),
      label:null,count:1,km:Math.round(target)}});
    const next:Chain[] = [];
    for (const choice of choices) {
      let best:Chain|undefined;
      for (const prev of last) {
        const gap = choice.km-prev.choice.km;
        if (gap < 50) continue;
        const cost = prev.cost + segmentCost(gap) + Math.abs(choice.km-target)*.35 + choice.penalty;
        if (!best || best.cost > cost) best = {choice,prev,cost};
      }
      if (best) next.push(best);
    }
    last = next;
  }
  const finish = (p:Chain) => p.cost + Math.max(0,total-p.choice.km-250)*3;
  let path = last.reduce((a,b) => finish(a) <= finish(b) ? a : b);
  const result:Choice[] = [];
  while (path.prev) {
    result.push(path.choice);
    path = path.prev;
  }
  return result.reverse();
}

// These three off-pin stays belong to Emil's original twelve-pin self-drive loop.
const loop = selfDrive.days;
function authorStay(after:number) {
  return {after,key:"programme",count:1,km:0,label:loop[after-4].overnight};
}

// A change of town must keep the order of the two adjacent nights. Offer
// only towns the road actually passes on this leg. Never add a driving pin.
function alternatives(plan:NightPlan, options:Choice[], total:number) {
  for (const [i,stay] of plan.via.entries()) {
    if (!stay.km) continue;
    const min = Math.max(10, plan.via[i-1]?.km ?? 0);
    const max = Math.min(total-10, plan.via[i+1]?.km ?? total);
    const towns = options.flatMap(({via}) => via?.label && via.after === stay.after && via.key !== stay.key &&
      via.km > min && via.km < max && Math.abs(via.km-stay.km) <= 100
        ? [{key:via.key,label:via.label,km:via.km}] : []);
    towns.sort((a,b) => Math.abs(a.km-stay.km)-Math.abs(b.km-stay.km));
    if (towns.length) stay.alternatives = towns.slice(0,6).sort((a,b) => a.km-b.km);
  }
}

export function planNights(ids:string[], legs:Leg[], meters:number|null, input:BudgetInput): NightPlan|null {
  const plan: NightPlan = {stopNights:input.stopNights?.slice() ?? ids.map(()=>0),via:[]};
  const published = scheduleFor(ids);
  const fixed = input.start && input.end ? (Date.parse(input.end)-Date.parse(input.start))/86400000 :
    input.days !== undefined ? input.days-1 : 364;
  if (published.stopNights && fixed >= 7) {
    plan.stopLabels = {8:loop[3].overnight};
    if (input.autoNights) return {...plan,programme:true,stopNights:published.stopNights,via:[8,9,10].map(authorStay)};
  }
  if (meters === null) {
    plan.missing = true;
    for (const [after,key,count] of input.viaNights ?? []) {
      if (!towns.some(t => t.id === key) && !/^gap-\d{1,9}$/.test(key) &&
          !(published.stopNights && key === "programme" && after >= 8 && after <= 10)) return null;
      plan.via.push({after,key,count,label:null,km:0});
    }
    plan.via.sort((a,b) => a.after-b.after);
    return plan;
  }
  const total = meters / 1000;
  const nights = input.daysByNights ? (total <= 250 ? 0 : recommendedDays(total)) : Math.min(fixed, suggestedNights(total));
  const ends = [0];
  for (const leg of legs) ends.push(ends[ends.length-1] + leg.meters!/1000);
  if (!published.stopNights) plan.stopKm = ends.map(km => Math.round(km));
  if (input.autoNights && !nights) return plan;
  const options = candidates(ids,legs,ends);
  if (input.autoNights) {
    for (const {stop,via} of distribute(total,nights,options,ends)) {
      if (stop !== undefined) plan.stopNights[stop]++;
      else if (via) plan.via.push(via);
    }
  } else {
    for (const [after,key,count] of input.viaNights ?? []) {
      if (key === "programme" && published.stopNights && after >= 8 && after <= 10) {
        plan.via.push({...authorStay(after),count});
      } else if (/^gap-\d{1,9}$/.test(key)) {
        const offset = Number(key.slice(4));
        if (offset > Math.round(legs[after].meters!)) return null;
        plan.via.push({after,key,label:null,count,km:Math.round(ends[after]+offset/1000)});
      } else {
        const via = options.find(c => c.via?.after === after && c.via.key === key)?.via;
        if (!via) return null;
        plan.via.push({...via,count});
      }
    }
    plan.via.sort((a,b) => a.after-b.after || a.km-b.km);
  }
  alternatives(plan,options,total);
  return plan;
}
