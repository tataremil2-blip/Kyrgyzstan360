"use client";

import {useEffect} from "react";
import {cookieConsentEvent,cookieConsentKey} from "./browser-preferences";
import {trackGuestMapView} from "./travel-metrics";

export default function TravelMetrics({lang}:{lang:"ru"|"en"}){
  useEffect(()=>{
    const view=()=>{trackGuestMapView(lang)};
    const onStorage=(event:StorageEvent)=>{if(event.key===cookieConsentKey)view()};
    window.addEventListener(cookieConsentEvent,view);
    window.addEventListener("storage",onStorage);
    document.addEventListener("visibilitychange",view);
    view();
    return ()=>{
      window.removeEventListener(cookieConsentEvent,view);
      window.removeEventListener("storage",onStorage);
      document.removeEventListener("visibilitychange",view);
    };
  },[lang]);
  return null;
}
