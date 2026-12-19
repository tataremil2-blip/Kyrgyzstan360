"use client";

import {useEffect,useRef} from "react";
import {routeParamLimit} from "@/lib/travel/route-stops.mjs";
import {hasTravelConsent,trackConfirmedPurchase} from "../travel-metrics";

type Language="en"|"ru";
const intentKey="km:checkout-selection";

function clearSelection(){
  try{sessionStorage.removeItem(intentKey)}catch{/* Storage is optional. */}
}

export function SignOut({lang}:{lang:Language}){
  return <form action="/api/travel-preview" method="post" onSubmit={clearSelection}>
    <input type="hidden" name="lang" value={lang}/>
    <button className="mt-secondary" name="action" value="logout">{lang==="ru"?"Выйти":"Sign out"}</button>
  </form>;
}

export function CheckoutForm({lang,owner,next,price,resume=false}:{lang:Language;owner:string;next:string;price:string;resume?:boolean}){
  function rememberSelection(){
    if(!next)return;
    clearSelection();
    // Keep the validated selection in this tab only. It never goes to checkout.
    try{sessionStorage.setItem(intentKey,JSON.stringify({next,owner,until:Date.now()+3600000}))}catch{/* Optional. */}
  }
  return <form action="/api/freedompay/init" method="post" onSubmit={rememberSelection}>
    <input type="hidden" name="lang" value={lang}/>
    {resume?<button className="mt-secondary">{lang==="ru"?"Продолжить тестовую оплату":"Resume test checkout"}</button>:
      <button className="mt-primary">{lang==="ru"?"Тестовая оплата через Freedom Pay":"Test checkout with Freedom Pay"} · {price}</button>}
  </form>;
}

// Mounted only for a server-verified, active test purchase. The account route
// validates the selection again before returning to the map or itinerary.
export function PaidMapLink({lang,owner}:{lang:Language;owner:string}){
  const link=useRef<HTMLAnchorElement>(null);
  useEffect(()=>{
    try{
      const stored=sessionStorage.getItem(intentKey);
      if(!stored)return;
      clearSelection();
      const {next,owner:buyer,until}=JSON.parse(stored);
      const expedition=next==="expedition=guide"||next==="kg12=guide";
      if(link.current&&buyer===owner&&Number.isSafeInteger(until)&&until>Date.now()&&
          typeof next==="string"&&next.length<=routeParamLimit&&(expedition||/^(guide|tour|preset|place|saved|view|stops|itinerary)=[a-z0-9,-]+$/.test(next))){
        link.current.href="/"+lang+"/my-travel?next="+encodeURIComponent(next);
        if(expedition)link.current.textContent=lang==="ru"?"К программе экспедиции →":"Back to the expedition →";
      }
    }catch{/* Keep the direct map link. */}
  },[lang,owner]);
  return <a className="mt-link" ref={link} href={"/"+lang+"/map"}>{lang==="ru"?"Открыть карту":"Open the map"} →</a>;
}

export function PaymentReceipt({lang}:{lang:Language}){
  const requested=useRef(false);
  useEffect(()=>{
    if(requested.current||!hasTravelConsent())return;
    try{
      const nav=window.performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
      if(nav?.type!=="navigate")return;
    }catch{return}
    requested.current=true;
    void fetch("/api/freedompay/receipt",{
      method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({consent:true}),
      redirect:"error",credentials:"same-origin",cache:"no-store",referrerPolicy:"no-referrer"
    }).then(async response=>{
      if(response.status===200&&!response.redirected)trackConfirmedPurchase(lang,response.status,await response.json());
    }).catch(()=>{/* A receipt is optional and never controls access. */});
  },[lang]);
  return null;
}
