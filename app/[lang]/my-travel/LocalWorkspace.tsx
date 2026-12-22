"use client";
import {useEffect,useState,type ComponentProps} from "react";
import {tourStopIds} from "@/lib/trip-pdf/tour-program.mjs";
import tours from "@/lib/trip-pdf/tour-routes.json";
import selfDrive from "@/lib/travel/self-drive-loop.json";
import {emptyLocalTrips,readLocalTrips,type LocalTrips,type Route} from "./local-trips";
import Workspace from "./Workspace";
import {sharedRoute} from "../shared-trip/links.mjs";

type Props=Omit<ComponentProps<typeof Workspace>,"initialData"|"source">&{
  owner:string;until:number;requested?:Route & {preset?:string};savedKey?:string;estimateKey?:string;
};

export default function LocalWorkspace({owner,until,requested,savedKey,estimateKey,...props}:Props){
  const [initial,load]=useState<{storage:LocalTrips|null;hash:string}>();
  const ru=props.lang==="ru";
  useEffect(()=>{
    let mounted=true;
    queueMicrotask(()=>{if(mounted)load({storage:readLocalTrips(owner),hash:location.hash})});
    return ()=>{mounted=false};
  },[owner]);
  if(!initial)return <main className="mt"><p role="status">{ru?"Открываем карту…":"Opening map…"}</p></main>;

  const local=initial.storage??emptyLocalTrips();
  const known=(id:string)=>Object.hasOwn(props.catalog.points,id);
  const allGuides=[...props.catalog.guides,...props.emil];
  function matches(route:Route & {tour?:string}){
    if(route.guide&&route.tour)return false;
    if(!route.ids.every(id=>known(id) || (route.tour && Object.hasOwn(props.catalog.tourOnly,id))))return false;
    if(!route.tour && !route.guide)return true;
    const programme=route.tour?tours.find(t=>t.id===route.tour):allGuides.find(g=>g.id===route.guide);
    return !!programme && tourStopIds(programme).join()===route.ids.join();
  }
  const incoming=/^#(?:stops|plan)=/.test(initial.hash);
  const shared=incoming ? sharedRoute(initial.hash,
    [...Object.keys(props.catalog.points),...Object.keys(props.catalog.tourOnly)],allGuides,tours) : null;
  if(incoming && (!shared || !matches(shared))){
    return <main className="mt"><section className="mt-title" role="alert">
      <h1>{ru?"Не удалось открыть маршрут":"Unable to open this itinerary"}</h1>
      <p>{ru?"Ссылка неполная или программа изменилась. Попросите отправителя поделиться маршрутом ещё раз.":"The link is incomplete or the itinerary has changed. Ask the sender for a new link."}</p>
      <a className="mt-link" href={"/"+props.lang+"/map"}>{ru?"Вернуться на карту":"Back to map"} →</a>
    </section></main>;
  }
  const saved=local.saved.filter(matches);
  const chosen=shared??(savedKey===undefined?undefined:/^\d{1,6}$/.test(savedKey)?saved[Number(savedKey)]:saved.find(r=>r.key===savedKey));
  // Before the flagship tour changed, estimates could reference its former
  // eight-day loop. Reopen only that exact sequence as a personal route.
  // This leaves browser storage intact and requires every pin to be editable.
  const estimate=shared||estimateKey===undefined?undefined:local.estimates.find(e=>e.id===estimateKey);
  const candidate:typeof estimate=estimate?.route.tour==="highland-loop" && !estimate.route.guide &&
    estimate.route.ids.join()===tourStopIds(selfDrive).join()
      ? {...estimate,route:{ids:estimate.route.ids}} : estimate;
  const source=candidate && matches(candidate.route)?candidate:undefined;
  if(!shared&&((savedKey!==undefined&&!chosen)||(estimateKey!==undefined&&!source))){
    return <main className="mt"><section className="mt-title" role="alert">
      <h1>{ru?"Запись не найдена в этом браузере":"Not found in this browser"}</h1>
      <p>{ru?"Откройте тот же браузер и устройство, где сохранили маршрут или смету. Проверьте, что вошли с той же почтой и разрешили хранение данных сайта.":"Use the same browser, device and email you used to save this trip. Check that site storage is allowed."}</p>
      <a className="mt-link" href={"/"+props.lang+"/map"}>{ru?"Открыть карту":"Open map"} →</a>
    </section></main>;
  }
  const fromEstimate=source&&!source.route.tour?{ids:source.route.ids,guide:source.route.guide}:undefined;
  const route=fromEstimate??chosen??requested??(matches(local.route)?local.route:{ids:[]});
  return <Workspace {...props} incoming={incoming} initialData={{route,owner,until,saved,stars:local.stars.filter(known),
      revision:local.revision,unavailable:!initial.storage}}
    initialPlace={source||chosen?"":props.initialPlace}
    initialView={source||chosen?"trip":props.initialView}
    initialTour={source?.route.tour??chosen?.tour??(source||chosen?"":props.initialTour)}
    initialTool={source?"budget":chosen?undefined:props.initialTool} source={source}/>;
}
