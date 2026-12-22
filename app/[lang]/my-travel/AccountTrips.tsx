"use client";
import {useEffect,useState,type ReactNode} from "react";
import BudgetLibrary from "./BudgetLibrary";
import {downloadRouteFile} from "./route-file";
import {readLocalTrips,samePlan,subscribeLocal,writeLocalTrips,type Route,type LocalTrips} from "./local-trips";
import ShareLink from "../shared-trip/ShareLink";
import {tourStopIds} from "@/lib/trip-pdf/tour-program.mjs";
import "./account-trips.css";

type Change="rename"|"remove"|"restore";
type Copy={ru:string;en:string;it:string; fr:string};
type Guide=Copy&{id:string;days:(Copy&{ids:string[]})[];season:Copy};

export default function AccountTrips({lang,owner,emil,directory,placeLabels,guideLabels,tourLabels}:{
  lang:"ru" | "en" | "it" | "fr";owner:string;emil:Guide[];directory:ReactNode;
  placeLabels:Record<string,string>;guideLabels:Record<string,string>;tourLabels:Record<string,string>
}){
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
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
  const title=(r:Route)=>r.name||(r.tour&&tourLabels[r.tour])||(r.guide && guideLabels[r.guide])||r.ids.map(name).join(" → ");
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
      "Не удалось сохранить изменения в браузере. Проверьте доступ к данным сайта и повторите попытку.", "Impossibile salvare le modifiche nel browser. Controlla lo spazio disponibile per il sito e riprova.", "Enregistrement impossible dans ce navigateur. Vérifiez le stockage du site et réessayez."),reload:true});
    if(!data)return problem();
    const source=action==="restore"?data.trash:data.saved;
    const item=source.find(r=>r.key===route.key);
    if(!item||!samePlan(item,route)||item.name!==route.name||
      (action==="rename"&&(item.name??"")!==edit?.original)){
      setError({message:t("This route has changed. Refresh the list.","Маршрут изменился. Обновите список.", "L’itinerario è cambiato. Aggiorna l’elenco.", "Itinéraire modifié. Actualisez la liste."),reload:true});
      return;
    }
    if(action==="restore"){
      if(data.saved.length>=30){
        setError({message:t("Remove a saved route to free up space.","Удалите один из сохранённых маршрутов, чтобы освободить место.", "Rimuovi un itinerario salvato per liberare spazio.", "Supprimez un itinéraire pour libérer de l’espace.")});
        return;
      }
      if(data.saved.some(r=>r.key===item.key||samePlan(r,item))){
        setError({message:t("This route is already saved.","Этот маршрут уже сохранён.", "Questo itinerario è già salvato.", "Cet itinéraire est déjà enregistré.")});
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
    setStatus(action==="remove"?t("Trip removed.","Поездка удалена.", "Viaggio rimosso.", "Voyage supprimé."):action==="restore"?t("Trip restored.","Поездка восстановлена.", "Viaggio ripristinato.", "Voyage restauré."):t("Trip name saved.","Название сохранено.", "Nome del viaggio salvato.", "Nom du voyage enregistré."));
  }
  return <section className="mt-library">
    {library===null&&<p role="alert">{t("The browser couldn’t read your saved trips. Check site storage and reload the page.",
      "Не удалось прочитать сохранённые поездки. Проверьте доступ к данным сайта в браузере и обновите страницу.", "Il browser non riesce a leggere i viaggi salvati. Controlla lo spazio disponibile per il sito e ricarica la pagina.", "Impossible de lire vos voyages enregistrés. Vérifiez le stockage du site et actualisez la page.")}</p>}
    {library&&<BudgetLibrary owner={owner} lang={lang} rows={library.estimates}/>}

    <nav className="mt-tools" aria-label={t("My travel library","Мои поездки", "I miei viaggi", "Mes voyages")}>
      {Object.entries({saved:t("Saved","Сохранённые", "Salvati", "Enregistrés")+" · "+saved.length,stars:t("Favourites","Избранное", "Preferiti", "Favoris")+" · "+stars.length,
        emil:t("Emil’s routes","Маршруты Эмиля", "Gli itinerari di Emil", "Itinéraires d’Emil")+" · "+emil.length,contacts:t("Contacts","Контакты", "Contatti", "Contacts")}).map(([key,label])=>
        <button key={key} aria-pressed={tab===key} onClick={()=>select(key)}>{label}</button>)}
    </nav>
    {tab==="contacts"?directory:tab==="emil"?<>
      <h2>{t("Routes by Emil Zakirov","Авторские маршруты Эмиля", "Itinerari di Emil Zakirov", "Itinéraires d’Emil Zakirov")}</h2>
      <div className="mt-cards">{emil.map(g=><article key={g.id}>
        <div className="mt-meta">{g.days.length} {t("d","дн.", "g", "j")} · {g.season[lang]}</div>
        <h3>{g[lang]}</h3>
        <details><summary>{t("Day by day","Программа по дням", "Giorno per giorno", "Jour par jour")}</summary>{g.days.map((d,i)=><p key={i}>{i+1}. {d[lang]}</p>)}</details>
        <div className="mt-guide-actions">
          <a className="mt-link" href={url+"?guide="+g.id}>{t("View on map","На карте", "Vedi sulla mappa", "Voir sur la carte")} →</a>
          <ShareLink lang={lang} ids={tourStopIds(g)} guide={g.id} days={g.days.length}/>
        </div>
      </article>)}</div>
    </>:tab==="stars"?<div className="mt-saved">
      {stars.map(id=><div key={id}><a href={url+"?place="+id}>{name(id)} →</a></div>)}
      {library&&!stars.length&&<p>{t("Tap the star on a place to save it here.","Нажмите звезду в карточке места, чтобы добавить его в избранное.", "Tocca la stella di un luogo per salvarlo qui.", "Touchez l’étoile dans la fiche d’un lieu pour l’enregistrer ici.")}</p>}
    </div>:<div className="mt-trip-list" aria-busy={library===undefined}>
      <h2>{t("Saved routes","Мои маршруты", "Itinerari salvati", "Itinéraires enregistrés")}</h2>
      <div className="mt-trip-feedback">
        <div role="status">{status}
          {undo&&!edit&&trash.some(item=>item.key===undo.key)&&<button onClick={()=>change("restore",undo)}>{t("Undo","Отменить удаление", "Annulla", "Annuler")}</button>}
        </div>
        {error&&<p role="alert">{error.message}
          {error.reload&&<button onClick={()=>window.location.reload()}>{t("Reload","Обновить", "Ricarica", "Actualiser")}</button>}
        </p>}
      </div>
      {library&&!saved.length&&<p>{t("Trips you save on the map will appear here.","Здесь появятся маршруты, которые вы сохраните на карте.", "Qui troverai i viaggi che salvi sulla mappa.", "Les voyages enregistrés sur la carte apparaîtront ici.")}</p>}
      {saved.map((route,index)=>{
        const key=route.key??String(index),label=title(route);
        return <article key={key} className="mt-trip-item">
          <div className="mt-trip-title">
            <h3><a href={url+"?saved="+encodeURIComponent(key)}>{label} →</a></h3>
            {(route.name||route.guide||route.tour)&&<p>{route.ids.map(name).join(" → ")}</p>}
          </div>
          {edit?.key===key?<form onSubmit={e=>{
            e.preventDefault();
            change("rename",route,edit.name.trim());
          }}>
            <label>{t("Trip name","Название поездки", "Nome del viaggio", "Nom du voyage")}
              <input autoFocus maxLength={60} autoComplete="off" value={edit.name}
                placeholder={t("E.g. June by the lake","Например, июнь на озере", "Es. Giugno al lago", "Par exemple, Juin au bord du lac")}
                onChange={e=>setEdit({...edit,name:e.target.value})}/>
            </label>
            <button className="mt-primary" disabled={edit.original===edit.name.trim()}>{edit.name.trim()||!edit.original?t("Save","Сохранить", "Salva", "Enregistrer"):t("Reset name","Сбросить название", "Ripristina nome", "Réinitialiser le nom")}</button>
            <button type="button" onClick={()=>{setEdit(undefined);setError(undefined)}}>{t("Cancel","Отмена", "Annulla", "Annuler")}</button>
          </form>:<div className="mt-trip-actions" role="group" aria-label={label}>
            <button disabled={!!edit} onClick={()=>{
              setEdit({key,name:route.name??"",original:route.name??""});setError(undefined);setStatus("");setUndo(undefined);
            }}>{route.name?t("Rename","Переименовать", "Rinomina", "Renommer"):t("Name trip","Назвать", "Dai un nome al viaggio", "Nommer le voyage")}</button>
            <button type="button" disabled={!!edit} onClick={()=>{
              setError(undefined);
              try{
                downloadRouteFile(route);
                setStatus(t("Open the .json file in My route on the map.", "Откройте файл .json на карте в разделе «Мой маршрут».", "Apri il file .json in «Il mio itinerario» sulla mappa.", "Ouvrez le fichier .json dans Mon itinéraire sur la carte."));
              }catch{
                setError({message:t("Couldn’t download this route.", "Не удалось скачать маршрут.", "Impossibile scaricare questo itinerario.", "Téléchargement impossible.")});
              }
            }}>{t("Download file","Скачать файл", "Scarica file", "Télécharger le fichier")}</button>
            <button disabled={!!edit} onClick={()=>change("remove",route)}>{t("Remove","Удалить", "Rimuovi", "Retirer")}</button>
            <ShareLink lang={lang} ids={route.ids} guide={route.guide} tour={route.tour}
              days={route.days} nights={route.nights} via={route.via}/>
          </div>}
        </article>;
      })}
      {!!trash.length&&<details className="mt-trip-trash">
        <summary>{t("Recently deleted","Недавно удалённые", "Eliminati di recente", "Suppressions récentes")} · {trash.length}</summary>
        <p>{t("You can restore up to 30 recently deleted trips.","Можно восстановить до 30 последних удалённых поездок.", "Puoi recuperare fino a 30 viaggi eliminati di recente.", "Vous pouvez restaurer jusqu’à 30 voyages récemment supprimés.")}</p>
        {trash.map((route,index)=>{
          const exists=saved.some(r=>samePlan(r,route));
          return <div key={route.key??index} className="mt-trip-item">
            <strong>{title(route)}</strong>
            <button disabled={!!edit||exists} onClick={()=>change("restore",route)}>
              {exists?t("Already saved","Уже сохранено", "Già salvato", "Déjà enregistré"):t("Restore","Восстановить", "Ripristina", "Restaurer")}
            </button>
          </div>;
        })}
      </details>}
    </div>}
  </section>;
}
