"use client";
import {useCallback,useEffect,useRef,useState} from "react";

export type Route={ids:string[];guide?:string;key?:string;name?:string};
export type Snapshot={route:Route;saved:Route[];stars:string[];owner:string;revision:number;until:number};
type Change={action:"star";id:string;selected:boolean}|{action:"draft"|"save";route:Route};
type Phase="idle"|"pending"|"error"|"conflict"|"saved"|"expired"|"recover";

// Never persist a login token, coordinates, email or the contents of the account.
// A tab's unacknowledged edits are only replayed for the same signed-in owner.
export function useTripSync(initial:Snapshot){
  const [saved,save]=useState(initial.saved);
  const [stars,star]=useState(initial.stars);
  const [phase,setPhase]=useState<Phase>("idle");
  const revision=useRef(initial.revision);
  const pending=useRef<Change[]>([]);
  const busy=useRef(false);
  const locked=useRef(false);
  const restoring=useRef(false);
  const expire=useCallback(()=>{locked.current=true;setPhase("expired")},[]);
  const key="km:edits:"+initial.owner;
  const persist=useCallback(()=>{
    try{
      if(!pending.current.length)sessionStorage.removeItem(key);
      else sessionStorage.setItem(key,JSON.stringify({revision:revision.current,pending:pending.current}));
    }catch{/* beforeunload still guards the in-memory edits */}
  },[key]);
  const flush=useCallback(async()=>{
    if(locked.current||busy.current||!pending.current.length)return;
    busy.current=true;
    setPhase("pending");
    try{
      while(pending.current.length){
        const edit=pending.current[0];
        const res=await fetch("/api/travel-preview",{method:"POST",keepalive:true,signal:AbortSignal.timeout(20000),
          headers:{"Content-Type":"application/json"},body:JSON.stringify({...edit,owner:initial.owner,revision:revision.current})});
        if(locked.current||[401,403].includes(res.status)){expire();return}
        if(res.status===409&&edit.action==="draft"){setPhase("conflict");return}
        if(!res.ok)throw Error();
        const data=await res.json();
        if(locked.current)return;
        // A favourite or library action does not acknowledge a newer remote draft.
        if(edit.action==="draft")revision.current=data.revision;
        save(data.saved);star(data.stars);
        pending.current.shift();persist();
      }
      setPhase("saved");
      if(restoring.current)location.reload();
    }catch{if(!locked.current)setPhase("error")}finally{busy.current=false}
  },[initial.owner,persist,expire]);
  useEffect(()=>{
    try{
      const raw=sessionStorage.getItem(key);
      if(raw){
        const data=JSON.parse(raw);
        if(Number.isSafeInteger(data.revision)&&Array.isArray(data.pending)&&data.pending.length&&
          data.pending.every((e:Change)=>["star","draft","save"].includes(e?.action))){
          pending.current=data.pending;revision.current=data.revision;
          queueMicrotask(()=>{if(!locked.current)setPhase("recover")});
        }
      }
    }catch{/* Storage may be disabled. */}
    const warn=(e:BeforeUnloadEvent)=>{if(pending.current.length){e.preventDefault();e.returnValue=true}};
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[key]);
  useEffect(()=>{
    if(phase!=="error")return;
    window.addEventListener("online",flush);
    return ()=>window.removeEventListener("online",flush);
  },[phase,flush]);
  useEffect(()=>{
    let timer:number;
    const checkExpiry=()=>{
      const ms=initial.until-Date.now();
      if(ms<=0){expire();return}
      timer=window.setTimeout(checkExpiry,Math.min(ms,2147483000));
    };
    const verify=async()=>{
      if(document.hidden)return;
      try{
        const r=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({action:"session",owner:initial.owner})});
        if(r.status===401||r.status===403)expire();
      }catch{/* Offline drafts remain editable until the local expiry time. */}
    };
    checkExpiry();
    document.addEventListener("visibilitychange",verify);
    window.addEventListener("pageshow",verify);
    return ()=>{clearTimeout(timer);document.removeEventListener("visibilitychange",verify);window.removeEventListener("pageshow",verify)};
  },[initial.owner,initial.until,expire]);
  function change(edit:Change){
    if(locked.current||phase==="recover"||phase==="conflict")return;
    const queue=pending.current;
    // Never replace the request currently in flight.
    if(edit.action==="draft"&&queue.length>(busy.current?1:0)&&queue.at(-1)?.action==="draft")queue.pop();
    queue.push(edit);persist();void flush();
  }
  function discard(){
    pending.current=[];persist();location.reload();
  }
  async function recover(){
    if(!pending.current.length){location.reload();return}
    restoring.current=true;
    await flush();
  }
  async function preserve(){
    const last=pending.current.filter(e=>e.action==="draft").at(-1);
    pending.current=pending.current.filter(e=>e.action!=="draft");
    if(last&&"route" in last&&last.route.ids.length)pending.current.push({action:"save",route:last.route});
    persist();await recover();
  }
  return {saved,stars,phase,change,flush,discard,recover,preserve,dirty:()=>!!pending.current.length};
}
