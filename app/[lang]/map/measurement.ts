import {mapTransport} from "../analytics";
import {cookieConsentEvent,cookieConsentKey} from "../browser-preferences";

export type MapAccess="guest"|"signed_in"|"premium";
export type RouteKind="custom"|"tour"|"guide"|"preset";
type Action="map_planner_open"|"map_route_edit"|"map_budget_start"|"map_budget_success"|"map_budget_saved"|"map_budget_partial"|"map_budget_error"|"map_budget_view"|"map_open"|"map_active"|"map_place_select"|"map_favorite_add"|"map_favorite_remove"|
  "map_stop_add"|"map_route_built"|"map_route_saved"|"map_export"|"map_install"|
  "map_offline_download"|"map_request_click"|"map_premium_click";
type Detail={category?:string;kind?:RouteKind;count?:number;meters?:number;format?:string;scope?:string};
const groups=["nature","settlement","culture","services","other"];
function parameters(d:Detail){
  const p:Record<string,string|number>={};
  if(d.category)p.place_group=groups.includes(d.category)?d.category:"other";
  if(d.kind&&["custom","tour","guide","preset"].includes(d.kind))p.route_kind=d.kind;
  if(d.count && Number.isSafeInteger(d.count)&&d.count>0)
    p.stop_band=d.count===1?"1":d.count<=3?"2-3":d.count<=7?"4-7":d.count<=15?"8-15":"16+";
  if(typeof d.meters==="number"&&Number.isFinite(d.meters)&&d.meters>=0)
    p.distance_band=d.meters<50000?"lt50":d.meters<200000?"50-199":d.meters<500000?"200-499":"500plus";
  if(d.format&&["gpx","kml"].includes(d.format))p.export_format=d.format;
  if(d.scope&&["all","trip","favorites"].includes(d.scope))p.export_scope=d.scope;
  return p;
}
function allowed(){
  try{
    const v=localStorage.getItem(cookieConsentKey);
    return (v==="accepted"||v==="accepted-attribution")&&navigator.onLine;
  }catch{return false}
}

// A view lives in memory only. Query edits are planner state, not navigation.
let view:ReturnType<typeof createView>|undefined;
function createView(path:string,access:MapAccess){
  // A sign-in page never loads the tag. Consume the confirmation once,
  // without keeping it for a later opt-in, account or offline session.
  let registration=false;
  try{
    const at=Number(sessionStorage.getItem("km-verified-at"));
    sessionStorage.removeItem("km-verified-at");
    registration=access==="premium"&&allowed()&&at>0&&Date.now()>=at&&Date.now()-at<60000;
  }catch{/* Disabled storage. */}
  let send:ReturnType<typeof mapTransport>,opened=false,installed=false;
  let plannerVisible=false;
  let lastAction="",lastAt=-Infinity,lastRoute="",lastSave="";
  let since:number|undefined,deadline=0,elapsed=0;
  function open(){
    if(!allowed()||document.hidden||location.pathname!==path)return;
    send??=mapTransport();
    if(send&&!opened){
      opened=send("map_open",{map_access:access,map_surface:"interactive"});
      if(opened&&registration)send("sign_up",{map_access:access,map_surface:"interactive"});
      registration=false;
    }
  }
  function reset(){since=undefined;deadline=0;elapsed=0}
  function sample(now:number){
    if(since!==undefined){
      elapsed+=Math.max(0,Math.min(deadline,now)-since);
      since=now<deadline?now:undefined;
    }
  }
  function flush(pause=true){
    if(!allowed()){reset();return}
    sample(performance.now());
    if(pause)since=undefined;
    const seconds=Math.floor(elapsed/1000);
    elapsed-=seconds*1000;
    if(seconds&&opened)send?.("map_active",{map_access:access,map_surface:"interactive",map_seconds:seconds});
  }
  function interact(){
    if(!allowed()||document.hidden){reset();return}
    open();
    if(!opened)return;
    const now=performance.now();
    sample(now);
    since=now;
    deadline=now+30000;
  }
  function action(name:Action,detail:Detail={},key=""){
    if(!allowed()||document.hidden||location.pathname!==path)return;
    open();
    if(!opened)return;
    const now=performance.now();
    // Keys are compared locally only. They never enter storage or the event.
    const signature=name+":"+key;
    if(!name.startsWith("map_budget_")&&lastAction===signature&&now-lastAt<900)return;
    if(name==="map_install"&&installed)return;
    if(name==="map_install")installed=true;
    if(name==="map_route_built"){
      if(key===lastRoute)return;
      lastRoute=key;
    }
    if(name==="map_route_saved"){
      if(key===lastSave)return;
      lastSave=key;
    }
    lastAction=signature;lastAt=now;
    send?.(name,{map_access:access,map_surface:"interactive",...parameters(detail)});
  }
  function consent(){
    reset();send=undefined;
    if(allowed())open();
    else{registration=false;lastAction=lastRoute=lastSave=""}
  }
  function restore(){opened=false;lastAction=lastRoute=lastSave="";reset();open()}
  function planner(visible:boolean){
    if(visible&&!plannerVisible)action("map_planner_open");
    plannerVisible=visible;
  }
  return {path,access,action,open,interact,flush,reset,consent,restore,planner};
}

export function mapAction(name:Action,detail:Detail={},key=""){
  try{
    if(view)view.action(name,detail,key);
    // A deep link can render Workspace's quote editor before Leaflet loads.
    // Record the actual request at that time, without manufacturing a map_open.
    else if(name.startsWith("map_budget_")&&allowed()&&!document.hidden&&/^\/(en|ru|fr|it)\/map\/?$/.test(location.pathname)){
      mapTransport()?.(name,{map_access:"premium",map_surface:"interactive",...parameters(detail)});
    }
  }catch{/* Never block the map or an export. */}
}
export function mapPlanner(visible:boolean){view?.planner(visible)}
export function mapReady(root:HTMLElement,access:MapAccess){
  const path=location.pathname;
  if(!/^\/(en|ru|fr|it)\/map\/?$/.test(path))return;
  if(!view||view.path!==path||view.access!==access)view=createView(path,access);
  const current=view;
  current.open();
  const controller=new AbortController();
  const options={capture:true,passive:true,signal:controller.signal};
  const visible=()=>{if(document.hidden)current.flush();else current.open()};
  const activity=(e:Event)=>{if(e.isTrusted)current.interact()};
  for(const name of ["pointerdown","keydown","wheel","touchstart","input","scroll"])root.addEventListener(name,activity,options);
  root.addEventListener("pointermove",e=>{if(e.buttons)activity(e)},options);
  root.addEventListener("click",e=>{
    if(!(e.target instanceof Element)||e.button!==0)return;
    const link=e.target.closest<HTMLAnchorElement>("a[href]");
    if(!link||link.origin!==location.origin)return;
    if(/^\/(en|ru|fr|it)\/plan-your-trip\/?$/.test(link.pathname))mapAction("map_request_click");
    if(/^\/(en|ru|fr|it)\/kyrgyzmap\/?$/.test(link.pathname))mapAction("map_premium_click");
    if(link.pathname!==path)current.flush();
  },options);
  window.addEventListener("appinstalled",()=>mapAction("map_install"),options);
  document.addEventListener("visibilitychange",visible,options);
  window.addEventListener("pagehide",()=>current.flush(),options);
  window.addEventListener("pageshow",e=>{if(e.persisted)current.restore()},options);
  window.addEventListener("offline",current.reset,options);
  window.addEventListener("online",()=>{current.reset();current.open()},options);
  window.addEventListener(cookieConsentEvent,current.consent,options);
  window.addEventListener("storage",e=>{if(!e.key||e.key===cookieConsentKey)current.consent()},options);
  const timer=window.setInterval(()=>current.flush(document.hidden),15000);
  return ()=>{
    controller.abort();clearInterval(timer);current.flush();
    // StrictMode and workspace changes can recreate Leaflet on the same URL.
    if(view===current&&location.pathname!==path)view=undefined;
  };
}
export function leaveMap(){
  if(view&&view.path!==location.pathname){view.flush();view=undefined}
}
