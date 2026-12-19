"use client";
import SiteMark from "@/app/[lang]/SiteMark";
import {useSyncExternalStore} from "react";
import Image from "next/image";
import {sharedPath,sharedStops} from "./links.mjs";

function subscribe(notify:()=>void) {
  window.addEventListener("hashchange",notify);
  return ()=>window.removeEventListener("hashchange",notify);
}
const readHash=()=>window.location.hash;
const serverHash=():string|null=>null;

export default function SharedTrip({lang,labels}:{lang:"ru"|"en";labels:Record<string,string>}) {
  const ru=lang==="ru", other=ru?"en":"ru";
  const hash=useSyncExternalStore(subscribe,readHash,serverHash);
  const ids=sharedStops(hash??"",labels);
  return <main className="mt shared-trip">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <a href={sharedPath(other,ids)} lang={other} hrefLang={other} aria-label={ru?"English":"Русский"}>{other.toUpperCase()}</a>
    </header>
    <div className="mt-title">
      <p className="mt-kicker">KyrgyzMap · {ru?"Только просмотр":"View only"}</p>
      <h1>{ru?"Маршрут поездки":"Shared itinerary"}</h1>
    </div>
    {hash===null ? <p role="status">{ru?"Открываем маршрут…":"Loading itinerary…"}</p>
      : !ids.length ? <p role="alert">{ru?"В ссылке не хватает данных о поездке. Попросите отправителя скопировать ссылку ещё раз.":"This link is incomplete. Ask the sender to copy the trip link again."}</p>
      : <div className="shared-itinerary">
        <Image loading="eager" src="/journeys/12-days/winding-mountain-road.jpeg" width={560} height={460}
          sizes="(max-width: 720px) 100vw, 50vw" alt=""/>
        <section>
          <h2>{ru?"Остановки":"Stops"} · {ids.length}</h2>
          <p>{ru?"Здесь виден только порядок остановок на момент отправки ссылки.":"This list shows the stop order when the link was created."}</p>
          <ol role="list">{ids.map((id,index)=><li key={index}>
            <span aria-hidden="true">{index+1}</span>{labels[id]}
          </li>)}</ol>
        </section>
      </div>}
  </main>;
}
