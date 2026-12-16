"use client";
import {useState,type ReactNode} from "react";
import catalog from "@/lib/trip-pdf/catalog.json";

type Route={ids:string[];guide?:string};
type Guide=(typeof catalog.guides)[number]&{season:{ru:string;en:string}};
export default function AccountTrips({lang,emil,savedTrips,stars,directory}:{
  lang:"ru"|"en";emil:Guide[];savedTrips:Route[];stars:string[];directory:ReactNode
}){
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const [tab,select]=useState("saved");
  const [saved,setSaved]=useState(savedTrips);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState(false);
  const url="/"+lang+"/map";
  const name=(id:string)=>catalog.points[id as keyof typeof catalog.points][lang];
  async function remove(route:Route){
    setBusy(true);setError(false);
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"remove",route})});
      if(!res.ok)throw Error();
      setSaved((await res.json()).saved);
    }catch{setError(true)}finally{setBusy(false)}
  }
  return <section style={{marginTop:20}}>
    <nav className="mt-tools">
      {Object.entries({saved:t("Saved","Сохранённые")+" · "+saved.length,stars:t("Favourites","Избранное")+" · "+stars.length,
        emil:t("Emil’s routes","Маршруты Эмиля")+" · "+emil.length,contacts:t("Contacts","Контакты")}).map(([key,label])=>
        <button key={key} aria-pressed={tab===key} onClick={()=>select(key)}>{label}</button>)}
    </nav>
    {tab==="contacts"?directory:tab==="emil"?<>
      <h2>{t("10 routes by Emil Zakirov","10 авторских маршрутов от Эмиля")}</h2>
      <div className="mt-cards">{emil.map(g=><article key={g.id}>
        <div className="mt-meta">{g.days.length} {t("d","дн.")} · {g.season[lang]}</div>
        <h3>{g[lang]}</h3>
        <details><summary>{t("Day by day","Программа по дням")}</summary>{g.days.map((d,i)=><p key={i}>{i+1}. {d[lang]}</p>)}</details>
        <a className="mt-link" href={url+"?guide="+g.id}>{t("View on map","На карте")} →</a>
      </article>)}</div>
    </>:tab==="stars"?<div className="mt-saved">
      {stars.map(id=><div key={id}><a href={url+"?place="+id}>{name(id)} →</a></div>)}
      {!stars.length&&<p>{t("Tap the star on a place to save it here.","Нажмите звезду в карточке места, чтобы добавить его в избранное.")}</p>}
    </div>:<div className="mt-saved">
      <h2>{t("Saved routes","Мои маршруты")}</h2>
      {!saved.length&&<p>{t("Trips you save on the map will appear here.","Здесь появятся маршруты, которые вы сохраните на карте.")}</p>}
      {saved.map((r,i)=><div key={i}><a href={url+"?saved="+i}>{[...emil,...catalog.guides].find(g=>g.id===r.guide)?.[lang]||r.ids.map(name).join(" → ")}</a>
        <button disabled={busy} onClick={()=>remove(r)}>{t("Remove","Удалить")}</button></div>)}
      {error&&<p role="alert">{t("Please try again.","Не удалось удалить маршрут. Попробуйте ещё раз.")}</p>}
    </div>}
  </section>;
}
