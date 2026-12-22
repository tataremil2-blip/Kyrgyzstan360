import type {SavedBudget,ViaNight} from "@/lib/trip-budget/types";
import {assigned,validBudget} from "@/lib/trip-budget/engine";
import {stopLimit} from "@/lib/travel/route-stops.mjs";

export type Route={ids:string[];guide?:string;tour?:string;key?:string;name?:string;
  days?:number;nights?:number[];via?:ViaNight[]};
export function samePlan(a:Route,b:Route){
  return a.guide===b.guide && a.tour===b.tour && a.ids.join()===b.ids.join() &&
    a.days===b.days && a.nights?.join()===b.nights?.join() && JSON.stringify(a.via)===JSON.stringify(b.via);
}
export type LocalEstimate=SavedBudget & {title:{ru:string;en:string;it?:string; fr?:string};travelers:number};
export type LocalTrips={
  route:Route;saved:Route[];trash:Route[];stars:string[];revision:number;estimates:LocalEstimate[];
};
export const emptyLocalTrips=():LocalTrips=>({route:{ids:[]},saved:[],trash:[],stars:[],revision:0,estimates:[]});
export const localTripsKey=(owner:string)=>"k360:local-trips:v1:"+owner;
const changeEvent="k360:local-trips";
export const localTripId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),
  byte=>byte.toString(16).padStart(2,"0")).join("");

const object=(v:unknown):v is Record<string,unknown>=>!!v && typeof v==="object" && !Array.isArray(v);
const id=(v:unknown):v is string=>typeof v==="string" && /^[a-z0-9-]{1,64}$/.test(v) && !Object.hasOwn(Object.prototype,v);
const key=(v:unknown)=>typeof v==="string" && /^[a-f0-9]{32}$/.test(v);
const revision=(v:unknown)=>Number.isSafeInteger(v) && Number(v)>=0;
function validSchedule(v:Record<string,unknown>,ids:string[]){
  const stays={...(v.nights!==undefined&&{stopNights:v.nights}),...(v.via!==undefined&&{viaNights:v.via})};
  if(validBudget({...stays,...(v.days!==undefined&&{days:v.days})},ids))return true;
  return !v.guide&&!v.tour&&typeof v.days==="number"&&v.days>0&&
    validBudget(stays,ids)&&v.days===assigned(stays);
}
export function isLocalRoute(v:unknown):v is Route{
  return object(v) && Array.isArray(v.ids) && v.ids.length<=stopLimit &&
    v.ids.every((p,i,ids)=>id(p) && (!i||p!==ids[i-1])) &&
    (v.guide===undefined||id(v.guide)) && (v.tour===undefined||id(v.tour)) &&
    validSchedule(v,v.ids) && (v.key===undefined||key(v.key)) &&
    (v.name===undefined||(typeof v.name==="string"&&v.name.length<=160));
}
function estimate(v:unknown):v is LocalEstimate{
  if(!object(v)||!key(v.id)||!isLocalRoute(v.route)||v.route.ids.length<2||
    !object(v.snapshot)||!object(v.title)||typeof v.title.en!=="string"||typeof v.title.ru!=="string"||
    (v.title.fr!==undefined&&typeof v.title.fr!=="string")||
    (v.title.it!==undefined&&typeof v.title.it!=="string"))return false;
  const tour="tour" in v.route?v.route.tour:undefined;
  return (tour===undefined||id(tour)) && revision(v.updated)&&revision(v.revision)&&
    Number.isInteger(v.travelers)&&Number(v.travelers)>=1&&Number(v.travelers)<=100&&
    typeof v.snapshot.version==="string" && (v.snapshot.amount===null||Number.isFinite(v.snapshot.amount)) &&
    validBudget(v.snapshot.input,v.route.ids);
}
function valid(v:unknown):v is LocalTrips{
  const list=(value:unknown)=>Array.isArray(value)&&value.length<=30&&
    value.every(r=>isLocalRoute(r)&&key(r.key)&&r.ids.length>0);
  return object(v)&&isLocalRoute(v.route)&&revision(v.revision)&&list(v.saved)&&list(v.trash)&&
    Array.isArray(v.stars)&&v.stars.every(id)&&Array.isArray(v.estimates)&&
    v.estimates.length<=30&&v.estimates.every(estimate);
}

const archivedGuideStops=new Map([
  ["capital-foothills","bishkek,ala-too,alaarcha,bishkek"],
  ["silk-road-valley","bishkek,burana,chong-kemin,bishkek"],
]);

// Only the opaque account ID scopes this browser's data. No email addresses,
// session tokens, map catalogue, supplier contacts or server writes.
export function readLocalTrips(owner:string):LocalTrips|null{
  try{
    if(!owner)return null;
    const raw=localStorage.getItem(localTripsKey(owner));
    if(raw===null)return emptyLocalTrips();
    const data:unknown=JSON.parse(raw);
    if(!valid(data))return null;
    // Reopen only exact archived itineraries as personal trips, including
    // after a restore or tab sync. Keep all saved stops and budget inputs.
    // Only change the parsed copy so reading never writes to browser storage.
    for(const trip of [data.route,...data.saved,...data.trash,...data.estimates.map(e=>e.route)]){
      if(trip.guide && !("tour" in trip) && archivedGuideStops.get(trip.guide)===trip.ids.join())delete trip.guide;
    }
    return data;
  }catch{return null;}
}
export function writeLocalTrips(owner:string,data:LocalTrips):boolean{
  try{
    if(!owner)return false;
    const raw=JSON.stringify(data);
    if(!valid(JSON.parse(raw)))return false;
    localStorage.setItem(localTripsKey(owner),raw);
    window.dispatchEvent(new CustomEvent(changeEvent,{detail:localTripsKey(owner)}));
    return true;
  }catch{return false;}
}
export function subscribeLocal(owner:string,callback:()=>void){
  const key=localTripsKey(owner);
  const current=(e:Event)=>{if((e as CustomEvent).detail===key)callback()};
  const other=(e:StorageEvent)=>{if(e.key===key||e.key===null)callback()};
  window.addEventListener(changeEvent,current);
  window.addEventListener("storage",other);
  return ()=>{
    window.removeEventListener(changeEvent,current);
    window.removeEventListener("storage",other);
  };
}
