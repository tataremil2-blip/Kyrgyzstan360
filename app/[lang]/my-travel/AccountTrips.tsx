"use client";
import {useEffect,useState,type ReactNode} from "react";
import BudgetLibrary from "./BudgetLibrary";
import {readLocalTrips,subscribeLocal,writeLocalTrips,type Route,type LocalTrips} from "./local-trips";
import {sharedPath} from "../shared-trip/links.mjs";
import "./account-trips.css";

type Change="rename"|"remove"|"restore";
type Copy={ru:string;en:string};
type Guide=Copy&{id:string;days:Copy[];season:Copy};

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
      <p>{ru?"После входа по почте будут видны только остановки и их порядок. После удаления поездки ссылка останется действительной.":"Signed-in travellers can see only the stops and their order. Deleting the trip won’t revoke this link."}</p>
      <input readOnly value={link} onFocus={e=>e.currentTarget.select()} aria-label={ru?"Ссылка для просмотра":"View-only link"}/>
      <button className="mt-primary" onClick={copy}>{ru?"Скопировать ссылку":"Copy link"}</button>
      <a href={link} target="_blank" rel="noopener noreferrer">{ru?"Открыть для просмотра":"Preview link"} ↗</a>
      <p role="status">{notice}</p>
    </div>}
  </>;
}

export default function AccountTrips({lang,owner,emil,directory,placeLabels,guideLabels}:{
  lang:"ru"|"en";owner:string;emil:Guide[];directory:ReactNode;
  placeLabels:Record<string,string>;guideLabels:Record<string,string>
}){
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const [tab,select]=useState("saved");
  const [library,setLibrary]=useState<LocalTrips|null>();
  const saved=library?.saved??[];
  const trash=library?.trash??[];
  const stars=library?.stars??[];
  const [edit,setEdit]=useState<{key:string;name:string;original:string}>();
  const [error,setError]=useState<{message:string;reload?:boolean}>();
  const [status,setStatus]=useState("");
  const [undo,setUndo]=useState<Route>();
  const url="/"+lang+"/map";
  const name=(id:string)=>placeLabels[id] ?? id;
  const title=(r:Route)=>r.name||(r.guide && guideLabels[r.guide])||r.ids.map(name).join(" → ");
  useEffect(()=>{
    const refresh=()=>{
      const data=readLocalTrips(owner);
      setLibrary(data);
      setEdit(current=>current&&data?.saved.some(item=>item.key===current.key)?current:undefined);
    };
    const unsubscribe=subscribeLocal(owner,refresh);
    window.addEventListener("pageshow",refresh);
    refresh();
    return ()=>{unsubscribe();window.removeEventListener("pageshow",refresh)};
  },[owner]);

  const dirty=edit?.name!==edit?.original;
  useEffect(()=>{
    if(!dirty)return;
    const warn=(event:BeforeUnloadEvent)=>event.preventDefault();
    window.addEventListener("beforeunload",warn);
    return ()=>window.removeEventListener("beforeunload",warn);
  },[dirty]);

  function change(action:Change,route:Route,newName?:string){
    setError(undefined);
    setStatus("");
    // Read the latest copy immediately before editing. Preserve the draft,
    // estimates and favourites even if another tab has just updated them.
    const data=readLocalTrips(owner);
    const problem=()=>setError({message:t("Couldn’t save changes in this browser. Check site storage and try again.",
      "Не удалось сохранить изменения в браузере. Проверьте доступ к данным сайта и повторите попытку."),reload:true});
    if(!data)return problem();
    const source=action==="restore"?data.trash:data.saved;
    const item=source.find(r=>r.key===route.key);
    if(!item||item.ids.join()!==route.ids.join()||item.guide!==route.guide||item.name!==route.name||
      (action==="rename"&&(item.name??"")!==edit?.original)){
      setError({message:t("This route has changed. Refresh the list.","Маршрут изменился. Обновите список."),reload:true});
      return;
    }
    if(action==="restore"){
      if(data.saved.length>=30){
        setError({message:t("Remove a saved route to free up space.","Удалите один из сохранённых маршрутов, чтобы освободить место.")});
        return;
      }
      if(data.saved.some(r=>r.key===item.key||(r.guide===item.guide&&r.ids.join()===item.ids.join()))){
        setError({message:t("This route is already saved.","Этот маршрут уже сохранён.")});
        return;
      }
      data.trash=data.trash.filter(r=>r!==item);
      data.saved.unshift(item);
    }else if(action==="remove"){
      data.saved=data.saved.filter(r=>r!==item);
      data.trash=[item,...data.trash].slice(0,30);
    }else item.name=newName||undefined;
    if(!writeLocalTrips(owner,data))return problem();
    setEdit(undefined);
    setUndo(action==="remove"?item:undefined);
    setStatus(action==="remove"?t("Trip removed.","Поездка удалена."):action==="restore"?t("Trip restored.","Поездка восстановлена."):t("Trip name saved.","Название сохранено."));
  }
  return <section className="mt-library">
    {library===null&&<p role="alert">{t("The browser couldn’t read your saved trips. Check site storage and reload the page.",
      "Не удалось прочитать сохранённые поездки. Проверьте доступ к данным сайта в браузере и обновите страницу.")}</p>}
    {library&&<BudgetLibrary owner={owner} lang={lang} rows={library.estimates}/>}

    <nav className="mt-tools" aria-label={t("My travel library","Мои поездки")}>
      {Object.entries({saved:t("Saved","Сохранённые")+" · "+saved.length,stars:t("Favourites","Избранное")+" · "+stars.length,
        emil:t("Emil’s routes","Маршруты Эмиля")+" · "+emil.length,contacts:t("Contacts","Контакты")}).map(([key,label])=>
        <button key={key} aria-pressed={tab===key} onClick={()=>select(key)}>{label}</button>)}
    </nav>
    {tab==="contacts"?directory:tab==="emil"?<>
      <h2>{t("Routes by Emil Zakirov","Авторские маршруты Эмиля")}</h2>
      <div className="mt-cards">{emil.map(g=><article key={g.id}>
        <div className="mt-meta">{g.days.length} {t("d","дн.")} · {g.season[lang]}</div>
        <h3>{g[lang]}</h3>
        <details><summary>{t("Day by day","Программа по дням")}</summary>{g.days.map((d,i)=><p key={i}>{i+1}. {d[lang]}</p>)}</details>
        <a className="mt-link" href={url+"?guide="+g.id}>{t("View on map","На карте")} →</a>
      </article>)}</div>
    </>:tab==="stars"?<div className="mt-saved">
      {stars.map(id=><div key={id}><a href={url+"?place="+id}>{name(id)} →</a></div>)}
      {library&&!stars.length&&<p>{t("Tap the star on a place to save it here.","Нажмите звезду в карточке места, чтобы добавить его в избранное.")}</p>}
    </div>:<div className="mt-trip-list" aria-busy={library===undefined}>
      <h2>{t("Saved routes","Мои маршруты")}</h2>
      <div className="mt-trip-feedback">
        <div role="status">{status}
          {undo&&!edit&&trash.some(item=>item.key===undo.key)&&<button onClick={()=>change("restore",undo)}>{t("Undo","Отменить удаление")}</button>}
        </div>
        {error&&<p role="alert">{error.message}
          {error.reload&&<button onClick={()=>window.location.reload()}>{t("Reload","Обновить")}</button>}
        </p>}
      </div>
      {library&&!saved.length&&<p>{t("Trips you save on the map will appear here.","Здесь появятся маршруты, которые вы сохраните на карте.")}</p>}
      {saved.map((route,index)=>{
        const key=route.key??String(index),label=title(route);
        return <article key={key} className="mt-trip-item">
          <div className="mt-trip-title">
            <h3><a href={url+"?saved="+encodeURIComponent(key)}>{label} →</a></h3>
            {(route.name||route.guide)&&<p>{route.ids.map(name).join(" → ")}</p>}
          </div>
          {edit?.key===key?<form onSubmit={e=>{
            e.preventDefault();
            change("rename",route,edit.name.trim());
          }}>
            <label>{t("Trip name","Название поездки")}
              <input autoFocus maxLength={60} autoComplete="off" value={edit.name}
                placeholder={t("E.g. June by the lake","Например, июнь на озере")}
                onChange={e=>setEdit({...edit,name:e.target.value})}/>
            </label>
            <button className="mt-primary" disabled={edit.original===edit.name.trim()}>{edit.name.trim()||!edit.original?t("Save","Сохранить"):t("Reset name","Сбросить название")}</button>
            <button type="button" onClick={()=>{setEdit(undefined);setError(undefined)}}>{t("Cancel","Отмена")}</button>
          </form>:<div className="mt-trip-actions" role="group" aria-label={label}>
            <button disabled={!!edit} onClick={()=>{
              setEdit({key,name:route.name??"",original:route.name??""});setError(undefined);setStatus("");setUndo(undefined);
            }}>{route.name?t("Rename","Переименовать"):t("Name trip","Назвать")}</button>
            <button disabled={!!edit} onClick={()=>change("remove",route)}>{t("Remove","Удалить")}</button>
            <ShareLink lang={lang} ids={route.ids}/>
          </div>}
        </article>;
      })}
      {!!trash.length&&<details className="mt-trip-trash">
        <summary>{t("Recently deleted","Недавно удалённые")} · {trash.length}</summary>
        <p>{t("You can restore up to 30 recently deleted trips.","Можно восстановить до 30 последних удалённых поездок.")}</p>
        {trash.map((route,index)=>{
          const exists=saved.some(r=>r.guide===route.guide&&r.ids.join()===route.ids.join());
          return <div key={route.key??index} className="mt-trip-item">
            <strong>{title(route)}</strong>
            <button disabled={!!edit||exists} onClick={()=>change("restore",route)}>
              {exists?t("Already saved","Уже сохранено"):t("Restore","Восстановить")}
            </button>
          </div>;
        })}
      </details>}
    </div>}
  </section>;
}
