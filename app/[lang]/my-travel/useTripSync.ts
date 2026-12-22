"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import {samePlan,localTripId,readLocalTrips,subscribeLocal,writeLocalTrips,type Route} from "./local-trips";
export type {Route} from "./local-trips";

export type Snapshot={route:Route;saved:Route[];stars:string[];owner:string;revision:number;until:number;unavailable?:boolean};
type Change={action:"star";id:string;selected:boolean}|{action:"draft"|"save"|"copy";route:Route};
type Phase="idle"|"error"|"conflict"|"saved"|"expired"|"full";

// Only session validity goes to the server. Always merge with the latest
// browser data so another tab's library edits and budgets are preserved.
export function useTripSync(initial:Snapshot,points:Record<string,unknown>){
  const [saved,save]=useState(initial.saved);
  const [stars,star]=useState(initial.stars);
  const [phase,setPhase]=useState<Phase>(initial.unavailable?"error":"idle");
  const revision=useRef(initial.revision);
  const pending=useRef<Change|undefined>(undefined);
  const locked=useRef(false);
  const expire=useCallback(()=>{locked.current=true;setPhase("expired")},[]);
  const {owner,until}=initial;
  useEffect(()=>subscribeLocal(owner,()=>{
    const state=readLocalTrips(owner);
    if(!state||locked.current)return;
    const known=(id:string)=>Object.hasOwn(points,id);
    save(state.saved.filter(r=>r.tour || r.ids.every(known)));
    star(state.stars.filter(known));
  }),[owner,points]);
  useEffect(()=>{
    let timer:number;
    const checkExpiry=()=>{
      const ms=until-Date.now();
      if(ms<=0){expire();return}
      timer=window.setTimeout(checkExpiry,Math.min(ms,2147483000));
    };
    const verify=async()=>{
      if(document.hidden)return;
      try{
        const r=await fetch("/api/travel",{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({action:"session",owner})});
        if(r.status===401||r.status===403)expire();
      }catch{/* Local edits stay available until the session expires. */}
    };
    checkExpiry();
    document.addEventListener("visibilitychange",verify);
    window.addEventListener("pageshow",verify);
    return ()=>{clearTimeout(timer);document.removeEventListener("visibilitychange",verify);window.removeEventListener("pageshow",verify)};
  },[owner,until,expire]);
  function change(edit:Change){
    if(locked.current||Date.now()>=until){expire();return;}
    const local=readLocalTrips(owner);
    pending.current=edit;
    if(!local){setPhase("error");return;}
    if(edit.action==="draft"){
      if(local.revision!==revision.current){setPhase("conflict");return;}
      local.route=edit.route;
      local.revision++;
    }else if(edit.action==="star"){
      local.stars=local.stars.filter(id=>id!==edit.id);
      if(edit.selected)local.stars.push(edit.id);
    }else{
      if(!edit.route.ids.length){setPhase("idle");pending.current=undefined;return;}
      const row=edit.action==="copy" ? undefined :
        local.saved.find(r=>edit.route.key ? r.key===edit.route.key : samePlan(r,edit.route));
      if(!row&&local.saved.length>=30){setPhase("full");return;}
      const route={...edit.route,key:row?.key??localTripId(),name:row?.name??edit.route.name};
      local.saved=[route,...local.saved.filter(r=>r.key!==route.key)];
    }
    if(!writeLocalTrips(owner,local)){setPhase("error");return;}
    if(edit.action==="draft")revision.current=local.revision;
    pending.current=undefined;
    setPhase("saved");
    return true;
  }
  function flush(){
    if(pending.current)change(pending.current);
    else if(readLocalTrips(owner))setPhase("idle");
  }
  function preserve(){
    const edit=pending.current;
    if(edit?.action==="draft"&&edit.route.ids.length){
      change({action:"save",route:{...edit.route,key:undefined}});
      if(pending.current)return;
    }
    location.reload();
  }
  function dismiss(){pending.current=undefined;setPhase("idle")}
  return {saved,stars,phase,change,flush,dismiss,discard:()=>location.reload(),preserve,dirty:()=>!!pending.current};
}
