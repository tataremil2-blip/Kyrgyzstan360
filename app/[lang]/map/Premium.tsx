"use client";
import {useEffectEvent,useEffect,useRef,useState} from "react";
import {activate,current,clearPremium,pack,removePack,savePack,request,pending,acknowledge} from "@/public/km/store.mjs";
import {readLocalTrips,writeLocalTrips} from "../my-travel/local-trips";
import "./premium.css";

type Prompt=Event & {prompt:()=>Promise<void>};
type Props={owner:string;lang:"en"|"ru";until:number;ids:string[];tour?:string;day:number;
  saved:{ids:string[]}[];stars:string[];showFavorites:()=>void;visible:boolean};

export function AccountCleanup(){
  useEffect(()=>{
    function logout(event:SubmitEvent){
      if(event.submitter instanceof HTMLButtonElement&&event.submitter.value==="logout")void clearPremium();
    }
    document.addEventListener("submit",logout);
    return ()=>document.removeEventListener("submit",logout);
  },[]);
  return null;
}

export default function Premium({owner,lang,until,ids,tour,day,saved,stars,showFavorites,visible}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const prompt=useRef<Prompt|null>(null);
  const transfer=useRef<AbortController|null>(null);
  const [progress,setProgress]=useState<number|null>(null);
  const [message,say]=useState("");
  const [size,measure]=useState(0);
  const [stored,record]=useState(0);
  const [expired,expire]=useState(false);
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const failure=t("Check your connection, storage and access. Try again.","Проверьте сеть, память и доступ. Повторите попытку.");
  const routes=[...saved.map(r=>r.ids),...(!tour&&ids.length?[ids]:[])];
  useEffect(()=>{
    let stopped=false,busy=false;
    const install=(e:Event)=>{e.preventDefault();prompt.current=e as Prompt};
    window.addEventListener("beforeinstallprompt",install);
    async function sync(){
      if(busy||stopped||document.hidden)return;
      if(Date.now()>=until||current()!==owner){
        if(current()===owner)await clearPremium();
        expire(true);return;
      }
      busy=true;
      try{
        const edits=pending(owner);
        const res=await request(owner,lang,{action:"sync",edits});
        const result=await res.json();
        if(stopped||current()!==owner)return;
        acknowledge(owner,edits);
        const latest=readLocalTrips(owner);
        if(!latest)return;
        const merged=new Set<string>(result.stars);
        for(const [id,on] of Object.entries(pending(owner)))if(on)merged.add(id);else merged.delete(id);
        if(latest.stars.join()!==[...merged].join())writeLocalTrips(owner,{...latest,stars:[...merged]});
        const data=await pack();
        if(data&&current()===owner&&data.stars.join()!==[...merged].join())await savePack({...data,stars:[...merged]});
      }catch{if(current()!==owner)expire(true)}
      finally{busy=false}
    }
    async function start(){
      if("serviceWorker" in navigator)void navigator.serviceWorker.register("/km-sw.js",{scope:"/"+lang+"/map"}).catch(()=>say(failure));
      await activate(owner);
      const local=readLocalTrips(owner);
      const key="km:import:"+owner;
      if(!localStorage.getItem(key)&&local){
        const {enqueue}=await import("@/public/km/store.mjs");
        for(const id of local.stars)if(!(id in pending(owner)))enqueue(owner,id,true);
        localStorage.setItem(key,"1");
      }
      record((await pack())?.until||0);
      await sync();
    }
    void start().catch(()=>say(failure));
    const timer=setInterval(sync,30000);
    window.addEventListener("online",sync);
    window.addEventListener("focus",sync);
    window.addEventListener("km:sync",sync);
    window.addEventListener("storage",sync);
    return ()=>{
      stopped=true;clearInterval(timer);
      window.removeEventListener("beforeinstallprompt",install);
      window.removeEventListener("online",sync);
      window.removeEventListener("focus",sync);
      window.removeEventListener("km:sync",sync);
      window.removeEventListener("storage",sync);
    };
  },[owner,until,lang,failure]);
  const launch=useEffectEvent(()=>void open());
  useEffect(()=>{
    const handler=()=>launch();
    window.addEventListener("km:open",handler);
    return ()=>window.removeEventListener("km:open",handler);
  },[]);
  async function open(){
    dialog.current?.showModal();
    measure(0);say("");
    try{
      record((await pack())?.until||0);
      measure((await (await request(owner,lang,{action:"size",routes})).json()).bytes);
    }catch{say(failure)}
  }
  async function download(){
    const controller=new AbortController();
    transfer.current=controller;
    say("");setProgress(0);
    try{
      if(!("serviceWorker" in navigator))throw Error();
      const registration=await navigator.serviceWorker.getRegistration(location.href);
      if(!registration?.active)throw Error();
      const res=await request(owner,lang,{action:"pack",routes},controller.signal);
      const reader=res.body!.getReader(),decoder=new TextDecoder();
      let text="",bytes=0;
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.length;text+=decoder.decode(value,{stream:true});
        setProgress(Math.min(99,Math.round(bytes/size*100)));
      }
      const data=JSON.parse(text+decoder.decode());
      controller.signal.throwIfAborted();
      if(current()!==owner||data.owner!==owner)throw Error();
      await savePack({...data,stars:readLocalTrips(owner)?.stars??stars});
      record(data.until);
      say(t("Map saved","Карта сохранена"));
    }catch{say(controller.signal.aborted?t("Cancelled","Отменено"):failure)}
    finally{setProgress(null);transfer.current=null}
  }
  async function file(action:string,scope:string,selectedDay=day){
    try{
      if(scope==="favorites"&&Object.keys(pending(owner)).length){
        window.dispatchEvent(new Event("km:sync"));say(t("Sync in progress. Retry shortly.","Синхронизация. Повторите через несколько секунд."));return;
      }
      const res=await request(owner,lang,{action,scope,ids,tour,day:selectedDay});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap-"+scope+"."+action;
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{say(failure)}
  }
  if(expired)return null;
  return <>
    {visible&&<button className="km-premium" onClick={open}>KyrgyzMap Premium ↓</button>}
    <dialog ref={dialog} className="km-tools" aria-label="KyrgyzMap Premium">
      <button style={{float:"right"}} onClick={()=>dialog.current?.close()} aria-label={t("Close","Закрыть")}>×</button>
      <h2>KyrgyzMap Premium</h2>
      <button onClick={()=>{if(prompt.current){void prompt.current.prompt();prompt.current=null}
        else say(t("iOS: Share → Add to Home Screen. Android or desktop: browser menu → Install app.","iOS: Поделиться → На экран Домой. Android и компьютер: меню браузера → Установить приложение."))}}>
        {t("Install KyrgyzMap","Установить KyrgyzMap")}</button>
      <p role="status">{message}</p>
      <button disabled={!size||progress!==null} onClick={download}>
        {stored?t("Update map","Обновить карту"):t("Download offline map","Скачать офлайн-карту Кыргызстана")} {size?Math.ceil(size/1024)+" KB":"…"}</button>
      {progress!==null&&<><progress value={progress} max={100}/><button onClick={()=>transfer.current?.abort()}>{t("Cancel","Отмена")}</button></>}
      {!!stored&&<><p>{t("Available offline until ","Доступно без сети до ")+new Date(stored).toLocaleString(lang)}</p>
        <button disabled={progress!==null} onClick={async()=>{await removePack();record(0);say("")}}>{t("Delete map","Удалить карту")}</button></>}
      <p>{t("Natural Earth overview and saved trips. Refresh after edits. New routing needs internet. iOS may reclaim storage. Reopen the map offline before leaving.","Обзорная карта Natural Earth и сохранённые поездки. Обновляйте после изменений. Новые маршруты требуют сети. iOS может очистить память. Перед поездкой откройте карту без сети.")}</p>
      <button onClick={()=>file("kml","all")}>{t("Export all places to Google Maps","Все локации в Google Maps")} · KML</button>
      <p>{t("On a computer, create a Google My Maps map and import the KML into a layer. On your phone open Google Maps → You → Maps. Internet required.","На компьютере создайте карту в Google My Maps и импортируйте KML в слой. На телефоне откройте Google Maps → Вы → Карты. Нужна сеть.")}</p>
      <button onClick={()=>file("gpx","all")}>{t("All places","Все места")} · GPX</button>
      {!!ids.length&&<button onClick={()=>file("gpx","trip")}>{tour&&day>=0?t("Day ","День ")+(day+1):t("Route","Маршрут")} · GPX</button>}
      {tour&&day>=0&&<button onClick={()=>file("gpx","trip",-1)}>{t("Full tour","Весь тур")} · GPX</button>}
      <button onClick={()=>{dialog.current?.close();showFavorites()}}>★ {t("Favorites","Избранное")} · {stars.length}</button>
      {!!stars.length&&["kml","gpx"].map(ext=><button key={ext} onClick={()=>file(ext,"favorites")}>★ {ext.toUpperCase()}</button>)}
      <p>{t("Only mapped roads are included. Check gaps and off-road sections. Exported files stay with you after access ends.","Только известные дороги. Проверьте разрывы и бездорожье. Экспортированные файлы останутся у вас после окончания доступа.")}</p>
    </dialog>
  </>;
}
