import "server-only";
import { randomUUID } from "node:crypto";
import { change, limit, read, Reject } from "../travel/cloud";
import { guestStops, guides, mapIntent, publicTourStops } from "../travel/map-intent";
import { travelRoads } from "../travel/roads";
import catalog from "../trip-pdf/catalog.json";
import { tourStopIds } from "../trip-pdf/tour-program.mjs";
import { calculateBudget, partySize, validBudget } from "./engine";
import { loadRates } from "./rates";
import { planNights } from "./night-plan";
import type { BudgetInput, BudgetRoute, BudgetSummary, Rates, SavedBudget, ViaNight } from "./types";

type Shared = Pick<SavedBudget,"route"|"snapshot"|"updated"> & {until:number};
const key = () => randomUUID().replaceAll("-", "");
const validKey = (id: unknown): id is string => typeof id === "string" && /^[0-9a-f]{32}$/.test(id);
const library = (owner:string) => "trip-budgets/" + owner + ".json";
const link = (token:string) => "trip-shares/" + token + ".json";
const list = async (owner:string) => (await read<SavedBudget[]>(library(owner)))?.value ?? [];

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
  if (!input.autoNights && !input.viaNights?.length) return calculateBudget(ids,meters,input,rates);
  const stays=planNights(ids,legs,meters,input);
  if (!stays) throw new Reject(400);
  const viaNights=stays.via.map(({after,key,count}):ViaNight=>[after,key,count]);
  const effective={...input, autoNights:false, stopNights:stays.stopNights, viaNights};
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

export async function getBudget(owner:string,id:string,active:boolean,shared=false):Promise<SavedBudget|null> {
  if (!validKey(id)) return null;
  let item:SavedBudget|undefined;
  if (shared) {
    const copy = (await read<Shared>(link(id)))?.value;
    if (copy && copy.until>Date.now()) item = {id:"",revision:0,route:copy.route,snapshot:copy.snapshot,updated:copy.updated};
  } else item = (await list(owner)).find(row=>row.id===id);
  if (!item || !parseRoute(item.route,active) || !validBudget(item.snapshot.input,item.route.ids)) return null;
  return item;
}

export async function reviewBudget(owner:string,id:string,active:boolean) {
  const item = await getBudget(owner,id,active);
  if (!item) return null;
  const {route,snapshot:{input,version,amount}} = item;
  // A saved intermediate town can disappear when the driving corridor changes.
  // Require a fresh plan instead of issuing an enquiry for an unrelated stay.
  const estimate = await quote(route,input).catch(error=>{
    if (error instanceof Reject && error.status === 400) return null;
    throw error;
  });
  if (!estimate) return null;
  if (version!==estimate.rates.version || amount!==(input.mode==="guided"?estimate.guided:estimate.budget)) return null;
  return {route,input,estimate};
}

async function summaries(owner:string,active:boolean):Promise<BudgetSummary[]> {
  const rows = await list(owner);
  if(!rows.length) return [];
  const {version} = await loadRates();
  return rows.flatMap(({id,route,revision,snapshot,updated})=>{
    if(!parseRoute(route,active))return [];
    const title = (lang:"en"|"ru") => route.ids.map(p=>catalog.points[p as keyof typeof catalog.points][lang]).join(" → ");
    return [{id,revision,updated,title:{ru:title("ru"),en:title("en")},amount:snapshot.amount,
      start:snapshot.input.start,travelers:partySize(snapshot.input),guided:snapshot.input.mode==="guided",stale:snapshot.version!==version}];
  });
}

export async function budgetAction(owner:string,active:boolean,body:Record<string,unknown>) {
  const {action,id,revision,input} = body;
  if (action==="budget-list") return summaries(owner,active);
  if (action==="budget-delete") {
    if (!validKey(id)) throw new Reject(400);
    await change<SavedBudget[]>(library(owner),(rows=[])=>{
      if (!rows.some(row=>row.id===id && row.revision===revision)) throw new Reject(409);
      return rows.filter(row=>row.id!==id);
    });
    return {ok:true};
  }
  if (action!=="budget" && action!=="budget-save" && action!=="budget-share") throw new Reject(400);
  const route = parseRoute(body.route,active);
  if (!route || !validBudget(input,route.ids)) throw new Reject(400);
  const estimate = await quote(route,input);
  if (action==="budget") return estimate;
  const amount = input.mode==="guided" ? estimate.guided : estimate.budget;
  const version = estimate.rates.version;
  if (body.version!==version || body.amount!==amount) throw new Reject(412);
  const updated = Date.now();
  if (action==="budget-share") {
    await limit("budget-share:"+owner,3600000,30);
    const token = key();
    // A read-only copy contains no account identifier, notes or unrelated stops.
    const activities = Object.fromEntries(estimate.items.map(item=>[item.id,{enabled:item.enabled,count:item.count,place:item.place}]));
    await change<Shared>(link(token),()=>({route,snapshot:{input:{...input,activities},amount,version},
      updated,until:updated+30*86400000}),30);
    return {token};
  }
  if (id!==undefined && !validKey(id)) throw new Reject(400);
  const saveId = id ?? key();
  const [saved] = await change<SavedBudget[]>(library(owner),(rows=[])=>{
    const last = rows.find(row=>row.id===saveId);
    if (id!==undefined && (!last || last.revision!==revision)) throw new Reject(409);
    if (!last && rows.length>=30) throw new Reject(422);
    return [{id:saveId,route,snapshot:{input,version,amount},revision:(last?.revision??0)+1,updated},
      ...rows.filter(row=>row.id!==saveId)];
  });
  return saved;
}
