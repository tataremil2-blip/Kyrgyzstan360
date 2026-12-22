"use client";
import {useEffect} from "react";
import {useRouter} from "next/navigation";
import {trackBookPurchase} from "../../analytics";
import {cookieConsentEvent} from "../../browser-preferences";

export default function PaymentStatus({state,transaction,lang}:{state:string;transaction:string|null;lang:"en"|"ru" | "it" | "fr"}){
  const router=useRouter();
  useEffect(()=>{
    if(transaction){
      const track=()=>trackBookPurchase(transaction,lang);
      track();window.addEventListener(cookieConsentEvent,track);
      return ()=>window.removeEventListener(cookieConsentEvent,track);
    }
    if(state!=="pending")return;
    let n=0;
    const timer=setInterval(()=>{router.refresh();if(++n===10)clearInterval(timer);},6000);
    return ()=>clearInterval(timer);
  },[state,transaction,lang,router]);
  return state==="pending"||state==="unknown"?<button className="trip-submit" onClick={()=>router.refresh()}>{lang === "fr" ? "Vérifier l’état" : lang === "it" ? "Verifica lo stato" : lang==="ru"?"Проверить статус":"Check status"}</button>:null;
}
