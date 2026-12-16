"use client";
import {useEffect,useState,type ReactNode} from "react";
import catalog from "@/lib/trip-pdf/catalog.json";
import {sharedPath} from "../shared-trip/links.mjs";
import "./account-trips.css";

type Route={ids:string[];guide?:string;name?:string;key?:string};
type Change="rename"|"remove"|"restore";
type Guide=(typeof catalog.guides)[number]&{season:{ru:string;en:string}};

function ShareLink({lang,ids}:{lang:"ru"|"en";ids:string[]}) {
  const ru=lang==="ru";
  const [link,setLink]=useState("");
  const [notice,setNotice]=useState("");
  async function copy(){
    try {
      await navigator.clipboard.writeText(link);
      setNotice(ru?"Ссылка скопирована.":"Link copied.");
    } catch {
      setNotice(ru?"Выделите и скопируйте ссылку вручную.":"Select the link and copy it manually.");
    }
  }
  return <>
    <button aria-expanded={!!link} onClick={()=>{
      setLink(link?"":window.location.origin+sharedPath(lang,ids));
      setNotice("");
    }}>{ru?"Поделиться":"Share"}</button>
    {link&&<div className="mt-trip-share">
      <p>{ru?"По ссылке видны только остановки и их порядок. Удаление поездки не отзывает ссылку.":"Anyone with the link can see the stop order only. Deleting the trip won’t revoke this link."}</p>
      <input readOnly value={link} onFocus={e=>e.currentTarget.select()} aria-label={ru?"Ссылка для просмотра":"View-only link"}/>
      <button className="mt-primary" onClick={copy}>{ru?"Скопировать ссылку":"Copy link"}</button>
      <a href={link} target="_blank" rel="noopener noreferrer">{ru?"Открыть для просмотра":"Preview link"} ↗</a>
      <p role="status">{notice}</p>
    </div>}
  </>;
}

export default function AccountTrips({lang,owner,emil,savedTrips,trashTrips=[],stars,directory}:{
  lang:"ru"|"en";owner:string;emil:Guide[];savedTrips:Route[];trashTrips?:Route[];stars:string[];directory:ReactNode
}){
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const [tab,select]=useState("saved");
  const [saved,setSaved]=useState(savedTrips);
  const [trash,setTrash]=useState(trashTrips);
  const [edit,setEdit]=useState<{key:string;name:string;original:string}>();
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState<{message:string;reload?:boolean}>();
  const [status,setStatus]=useState("");
  const [undo,setUndo]=useState<Route>();
  const url="/"+lang+"/map";
  const name=(id:string)=>catalog.points[id as keyof typeof catalog.points][lang];
  const title=(r:Route)=>r.name||[...emil,...catalog.guides].find(g=>g.id===r.guide)?.[lang]||r.ids.map(name).join(" → ");
  const dirty=busy||edit?.name!==edit?.original;
  useEffect(()=>{
    if(!dirty)return;
    const warn=(event:BeforeUnloadEvent)=>event.preventDefault();
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[dirty]);

  async function change(action:Change,route:Route,newName?:string){
    if(busy)return;
    setBusy(true);setError(undefined);setStatus("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action,owner,route,name:newName})});
      if(res.status===401||res.status===403){
        setError({message:t("Check your sign-in and map access, then try again.","Проверьте вход в кабинет и доступ к карте, затем попробуйте ещё раз."),reload:true});return;
      }
      if(res.status===409||res.status===404){
        setError({message:action==="restore"
          ? t("This trip may already be saved. Reload to check your list.","Возможно, эта поездка уже есть в сохранённых. Обновите список.")
          : t("The trip changed on another device. Reload to see the latest version.","Поездка изменилась на другом устройстве. Обновите страницу, чтобы увидеть последнюю версию."),reload:true});return;
      }
      if(!res.ok)throw Error();
      const result=await res.json();
      if(!Array.isArray(result.saved)||!Array.isArray(result.trash))throw Error();
      setSaved(result.saved);setTrash(result.trash);setEdit(undefined);
      setUndo(action==="remove"?route:undefined);
      setStatus(action==="remove"?t("Trip removed.","Поездка удалена."):action==="restore"?t("Trip restored.","Поездка восстановлена."):t("Trip name saved.","Название сохранено."));
    }catch{setError({message:t("Couldn’t confirm the change. Check your connection and try again.","Не удалось подтвердить изменение. Проверьте соединение и попробуйте ещё раз.")})}finally{setBusy(false)}
  }
  return <section className="mt-library">
    <nav className="mt-tools" aria-label={t("My travel library","Мои поездки")}>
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
    </div>:<div className="mt-trip-list" aria-busy={busy}>
      <h2>{t("Saved routes","Мои маршруты")}</h2>
      <div className="mt-trip-feedback">
        <div role="status">{busy?t("Saving…","Сохраняем…"):status}
          {!busy&&undo&&!edit&&<button onClick={()=>change("restore",undo)}>{t("Undo","Отменить удаление")}</button>}
        </div>
        {error&&<p role="alert">{error.message}
          {error.reload&&<button onClick={()=>window.location.reload()}>{t("Reload","Обновить")}</button>}
        </p>}
      </div>
      {!saved.length&&<p>{t("Trips you save on the map will appear here.","Здесь появятся маршруты, которые вы сохраните на карте.")}</p>}
      {saved.map((route,index)=>{
        const key=route.key??String(index),label=title(route);
        return <article key={key} className="mt-trip-item">
          <div className="mt-trip-title">
            <h3><a href={url+"?saved="+encodeURIComponent(key)}>{label} →</a></h3>
            {(route.name||route.guide)&&<p>{route.ids.map(name).join(" → ")}</p>}
          </div>
          {edit?.key===key?<form onSubmit={e=>{
            e.preventDefault();
            void change("rename",route,edit.name.trim());
          }}>
            <label>{t("Trip name","Название поездки")}
              <input autoFocus maxLength={60} autoComplete="off" value={edit.name} disabled={busy}
                placeholder={t("E.g. June by the lake","Например, июнь на озере")}
                onChange={e=>setEdit({...edit,name:e.target.value})}/>
            </label>
            <button className="mt-primary" disabled={busy||edit.original===edit.name.trim()}>{edit.name.trim()||!edit.original?t("Save","Сохранить"):t("Reset name","Сбросить название")}</button>
            <button type="button" disabled={busy} onClick={()=>{setEdit(undefined);setError(undefined)}}>{t("Cancel","Отмена")}</button>
          </form>:<div className="mt-trip-actions" role="group" aria-label={label}>
            <button disabled={busy||!!edit} onClick={()=>{
              setEdit({key,name:route.name??"",original:route.name??""});setError(undefined);setStatus("");setUndo(undefined);
            }}>{route.name?t("Rename","Переименовать"):t("Name trip","Назвать")}</button>
            <button disabled={busy||!!edit} onClick={()=>change("remove",route)}>{t("Remove","Удалить")}</button>
            <ShareLink lang={lang} ids={route.ids}/>
          </div>}
        </article>;
      })}
      {!!trash.length&&<details className="mt-trip-trash">
        <summary>{t("Recently deleted","Недавно удалённые")} · {trash.length}</summary>
        <p>{t("You can restore up to 10 recently deleted trips.","Можно восстановить до 10 последних удалённых поездок.")}</p>
        {trash.map((route,index)=>{
          const exists=saved.some(r=>r.guide===route.guide&&r.ids.join()===route.ids.join());
          return <div key={route.key??index} className="mt-trip-item">
            <strong>{title(route)}</strong>
            <button disabled={busy||!!edit||exists} onClick={()=>change("restore",route)}>
              {exists?t("Already saved","Уже сохранено"):t("Restore","Восстановить")}
            </button>
          </div>;
        })}
      </details>}
    </div>}
  </section>;
}
