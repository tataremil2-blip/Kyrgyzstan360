import "server-only";
import { Reject } from "../travel/cloud";
import { guestStops, guides, mapIntent, publicTourStops } from "../travel/map-intent";
import { travelRoads } from "../travel/roads";
import { tourStopIds } from "../trip-pdf/tour-program.mjs";
import { calculateBudget, validBudget } from "./engine";
import { loadRates } from "./rates";
import { planNights } from "./night-plan";
import type { BudgetInput, BudgetRoute, Rates, ViaNight } from "./types";

// A public programme grants exactly its published sequence. It does not unlock
// arbitrary combinations of its stops, the guidebook or personal map layers.
function parseRoute(raw: unknown, active: boolean): BudgetRoute | null {
  if (!raw || typeof raw !== "object" || Object.keys(raw).some(k=>!["ids","guide","tour"].includes(k))) return null;
  const {ids, guide, tour} = raw as BudgetRoute;
  if (!Array.isArray(ids) || ids.length < 2 || !ids.every(id=>typeof id==="string" && /^[a-z0-9-]+$/.test(id))) return null;
  if (tour !== undefined) {
    const published = publicTourStops(tour,-1);
    return guide === undefined && published && published.join()===ids.join() ? {ids,tour} : null;
  }
  if (guide !== undefined) {
    const match = active && guides.find(g=>g.id===guide);
    return match && tourStopIds(match).join()===ids.join() ? {ids,guide} : null;
  }
  return (active ? mapIntent("itinerary="+ids.join()) : guestStops(ids)) ? {ids} : null;
}

type Legs = Awaited<ReturnType<typeof travelRoads>>;
function measuredDistance(ids:string[],legs:Legs) {
  // travelRoads reports only drivable sections. Its gaps are never billed.
  const complete = legs.length === ids.length-1 &&
    legs.every(s=>s.road?.length && typeof s.meters==="number" && s.meters>=0 && Number.isFinite(s.meters));
  return complete ? legs.reduce((sum,s)=>sum+s.meters!,0) : null;
}

function pricedTrip(ids:string[],legs:Legs,input:BudgetInput,rates:Rates) {
  const meters=measuredDistance(ids,legs);
  // Published schedules and saved estimates predating automatic stays keep
  // their own dates and stop counts. Map and PDF use identical road evidence.
  if (!input.autoNights && !input.daysByNights && !input.viaNights?.length) return calculateBudget(ids,meters,input,rates);
  const stays=planNights(ids,legs,meters,input);
  if (!stays) throw new Reject(400);
  const viaNights=stays.via.map(({after,key,count}):ViaNight=>[after,key,count]);
  const effective={...input, daysByNights:!stays.programme && !!input.daysByNights, autoNights:false, stopNights:stays.stopNights, viaNights};
  return {...calculateBudget(ids,meters,effective,rates),stays};
}

async function quote(route:BudgetRoute,input:BudgetInput) {
  const [legs,rates] = await Promise.all([travelRoads(route.ids),loadRates()]);
  return pricedTrip(route.ids,legs,input,rates);
}

// Reprice the current (possibly unsaved) selection against the roads that
// will actually be printed. Never accept line items or rates from the browser.
export async function pdfEstimate(ids:string[],legs:Legs,raw:unknown) {
  if (ids.length<2 || !raw || typeof raw!=="object" ||
      Object.keys(raw).some(key=>!["input","version","amount"].includes(key)) ||
      !("input" in raw) || !("version" in raw) || !("amount" in raw) ||
      !validBudget(raw.input,ids)) throw new Reject(400);
  const {input,version,amount}=raw;
  const estimate=pricedTrip(ids,legs,input,await loadRates());
  if(version!==estimate.rates.version || amount!==(input.mode==="guided"?estimate.guided:estimate.budget))
    throw new Reject(412);
  return {input,estimate};
}

// A quote is recalculated on demand. Only the browser persists trips and budgets.
export async function budgetAction(owner:string,active:boolean,body:Record<string,unknown>) {
  if (!owner || (body.owner !== undefined && owner !== body.owner)) throw new Reject(403);
  if (body.action !== "budget") throw new Reject(400);
  const route = parseRoute(body.route,active);
  if (!route || !validBudget(body.input,route.ids)) throw new Reject(400);
  return quote(route,body.input);
}
