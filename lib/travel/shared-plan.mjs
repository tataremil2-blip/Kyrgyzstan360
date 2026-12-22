import {routeParamLimit, stopLimit} from "./route-stops.mjs";

// Compact stable references, not credentials. Only an active workspace gets
// the catalogue needed to resolve them. Never put a user, trip key, dates,
// title or prices into a link, or use a link to grant access to the map.
/** @param {string} id */
function reference(id) {
  let n = 2166136261;
  for (const c of id) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return (n >>> 0).toString(36);
}

/** @typedef {[number,string,number]} Via */
/** @typedef {{guide?:string,tour?:string,days?:number,km?:number,nights?:number[],via?:Via[]}} Options */
/** @typedef {{refs:string[], programme:string, legacy:boolean, days?:number, km?:number, nights?:number[], via?:Via[]}} Plan */
const identifier = id => typeof id === "string" && /^[a-z0-9-]{1,64}$/.test(id);
const bounded = (n,max) => Number.isInteger(n) && n >= 0 && n <= max;
const stepList = (list,check) => Array.isArray(list) && list.length > 0 && list.length <= stopLimit &&
  list.every((v,i) => check(v) && v !== list[i-1]);

/** @param {string} hash @returns {Plan|null} */
function parse(hash) {
  if (typeof hash !== "string" || hash.length > routeParamLimit) return null;
  if (hash.startsWith("#stops=")) {
    const refs = hash.slice(7).split(",");
    return stepList(refs,identifier) ? {refs,programme:"",legacy:true} : null;
  }
  if (!/^#plan=[A-Za-z0-9_-]+$/.test(hash)) return null;
  try {
    const values = JSON.parse(atob(hash.slice(6).replaceAll("-","+").replaceAll("_","/")));
    if (!Array.isArray(values) || values.length !== 7) return null;
    const [version,refs,programme,days,km,nights,via] = values;
    if (version !== 1 || !stepList(refs, v=>typeof v==="string" && /^[a-z0-9]{1,7}$/.test(v)) ||
        typeof programme !== "string" || !/^(?:[tg][a-z0-9]{1,7})?$/.test(programme) ||
        !bounded(days,365) || !bounded(km,1000000)) return null;
    if (nights !== null && (!Array.isArray(nights) || nights.length !== refs.length ||
        nights.some(n=>!bounded(n,364)))) return null;
    let assigned = nights?.reduce((a,b)=>a+b,0) ?? 0;
    const seen = new Set();
    if (!Array.isArray(via) || via.length > 364) return null;
    for (const row of via) {
      if (!Array.isArray(row) || row.length !== 3) return null;
      const [after,key,count] = row;
      if (!bounded(after,refs.length-2) || typeof key !== "string" ||
          !/^(?:[0-9]{1,12}|gap-[0-9]{1,9}|programme)$/.test(key) ||
          !bounded(count,364) || seen.has(after+":"+key)) return null;
      seen.add(after+":"+key);
      assigned += count;
    }
    // A custom trip may use one travel day per selected night. Published
    // programmes still reserve their last day for the return.
    if (assigned > 364 || (days && (assigned > days || (programme && assigned === days)))) return null;
    return {refs,programme,legacy:false,days:days || undefined,km:km || undefined,
      nights:nights ?? undefined,via:via.length ? via : undefined};
  } catch { return null; }
}

/** @param {"ru" | "en" | "it" | "fr"} lang @param {string[]} ids @param {Options} options */
export function sharedPath(lang, ids, options={}) {
  const {tour,guide,days,km,nights,via} = options;
  if (!stepList(ids,identifier) || (tour && guide) || (tour && !identifier(tour)) || (guide && !identifier(guide))) return "";
  const programme = tour ? "t"+reference(tour) : guide ? "g"+reference(guide) : "";
  const payload = JSON.stringify([1,ids.map(reference),programme,days ?? 0,Math.round(km ?? 0),
    nights ?? null,via?.map(([i,key,n])=>[i,key,n]) ?? []]);
  const hash = "#plan="+btoa(payload).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
  return parse(hash) ? "/"+lang+"/shared-trip"+hash : "";
}

/** @param {string} hash */
export function sharedSummary(hash) {
  const plan = parse(hash);
  if (!plan) return null;
  const nights = (plan.nights?.reduce((sum,n)=>sum+n,0) ?? 0) +
    (plan.via?.reduce((sum,[,,n])=>sum+n,0) ?? 0);
  return {count:plan.refs.length,days:plan.days ?? (nights ? nights+1 : undefined),km:plan.km};
}

/** @param {string} hash @param {string[]} places @param {{id:string}[]} guides @param {{id:string}[]} tours
 * @returns {({ids:string[]} & Options)|null} */
export function sharedRoute(hash,places,guides,tours) {
  const plan = parse(hash);
  if (!plan) return null;
  const {programme,days,nights,via} = plan;
  const codes = new Map();
  for (const id of places) {
    const key = plan.legacy ? id : reference(id);
    codes.set(key, codes.has(key) ? null : id);
  }
  const ids = plan.refs.map(ref=>codes.get(ref));
  if (ids.some(id=>!id)) return null;
  const isTour = programme.startsWith("t");
  const programmes = (isTour ? tours : guides).filter(p=>reference(p.id) === programme.slice(1));
  if (programme && programmes.length !== 1) return null;
  const source = !programme ? {} : isTour ? {tour:programmes[0].id} : {guide:programmes[0].id};
  return {ids,...source,days,nights,via};
}
