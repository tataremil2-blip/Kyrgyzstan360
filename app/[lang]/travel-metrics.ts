"use client";

import {cookieConsentKey} from "./browser-preferences";

type Language="en"|"ru";
type Metric="map_viewed"|"map_login_confirmed"|"map_purchase_confirmed";
const observed=new Set<Metric>();

export function hasTravelConsent(){
  try{
    const choice=window.localStorage.getItem(cookieConsentKey);
    return choice==="accepted"||choice==="accepted-attribution";
  }catch{return false}
}

// Preview QA only. Nothing is queued, persisted or sent to a tag or service.
// Only these literals may appear in the event, even if the API returns more.
function observe(event:Metric,language:Language){
  if((language!=="en"&&language!=="ru")||!hasTravelConsent()||observed.has(event))return false;
  try{
    observed.add(event);
    window.dispatchEvent(new CustomEvent("k360:travel-preview",{detail:Object.freeze({event,language})}));
    return true;
  }catch{return false}
}

export function trackGuestMapView(lang:Language){
  try{
    if(document.visibilityState!=="visible"||!hasTravelConsent())return false;
    const nav=window.performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
    return nav?.type==="navigate"&&observe("map_viewed",lang);
  }catch{return false}
}

// Called only by the single-use email confirmation POST, never a session read.
export async function trackConfirmedLogin(lang:Language,response:Response){
  if(!hasTravelConsent()||response.status!==200||response.redirected)return false;
  try{
    const result=await response.json();
    return result?.ok===true&&result.replayed!==true&&observe("map_login_confirmed",lang);
  }catch{return false}
}

// The server atomically claims the metric once for the signed-in order owner.
// A return URL, a demo purchase, and an existing entitlement are not claims.
export function trackConfirmedPurchase(lang:Language,status:number,result:unknown){
  if(status!==200||!result||typeof result!=="object")return false;
  const claim=result as Record<string,unknown>;
  return claim.ok===true&&claim.mode==="test"&&claim.status==="captured"&&claim.replayed===false&&
    observe("map_purchase_confirmed",lang);
}
