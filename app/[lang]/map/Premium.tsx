"use client";
import {mapAction} from "../map/measurement";
import {useEffectEvent,useEffect,useRef,useState,useSyncExternalStore} from "react";
import {activate,current,clearPremium,pack,removePack,savePack,request,pending,acknowledge,enqueue,updatePackStars} from "@/public/km/store.mjs";
import {readLocalTrips,writeLocalTrips} from "../my-travel/local-trips";
import "./premium.css";

type Prompt=Event & {prompt:()=>Promise<void>};
type Props={owner:string;lang:"ru" | "en" | "it" | "fr";until:number;ids:string[];tour?:string;day:number;
  saved:{ids:string[]}[];stars:string[];showFavorites:()=>void};

// The appinstalled event applies only to this tab. A later visit in a normal
// browser should still offer installation if the user uninstalled the app.
let installedInTab=false;
function watchInstall(notify:()=>void){
  const installed=()=>{installedInTab=true;notify()};
  window.addEventListener("appinstalled",installed);
  return ()=>window.removeEventListener("appinstalled",installed);
}
function useInstalled(){
  return useSyncExternalStore(watchInstall,()=>installedInTab ||
    window.matchMedia("(display-mode: standalone)").matches ||
    !!(navigator as Navigator & {standalone?:boolean}).standalone,()=>false);
}

export function InstallMap({lang}:{lang:"ru" | "en" | "it" | "fr"}){
  const installed=useInstalled();
  const ru=lang==="ru";
  return <button type="button" className="km-premium" aria-haspopup="dialog"
    onClick={()=>window.dispatchEvent(new Event("km:open"))}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>
    </svg>
    <span>{installed?(ru?"Офлайн-карта и экспорт":lang === "fr" ? "Carte hors ligne et export" : lang === "it" ? "Mappa offline ed esportazione" : "Offline map and export"):
      ru?"Установить KyrgyzMap на рабочий стол":lang === "fr" ? "Ajouter KyrgyzMap à l’écran d’accueil" : lang === "it" ? "Aggiungi KyrgyzMap alla schermata Home" : "Add KyrgyzMap to your home screen"}</span>
  </button>;
}

export function AccountCleanup(){
  useEffect(()=>{
    function logout(event:SubmitEvent){
      if(event.submitter instanceof HTMLButtonElement&&event.submitter.value==="logout"){
        const form=event.target,button=event.submitter;
        if(!(form instanceof HTMLFormElement)||form.dataset.cleared)return;
        event.preventDefault();
        const submit=()=>{form.dataset.cleared="1";form.requestSubmit(button)};
        try{void clearPremium().then(submit,submit)}catch{submit()}
      }
    }
    document.addEventListener("submit",logout);
    return ()=>document.removeEventListener("submit",logout);
  },[]);
  return null;
}

export default function Premium({owner,lang,until,ids,tour,day,saved,stars,showFavorites}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const installed=useInstalled();
  const [prompt,setPrompt]=useState<Prompt|null>(null);
  const transfer=useRef<AbortController|null>(null);
  const [progress,setProgress]=useState<number|null>(null);
  const [message,say]=useState("");
  const [size,measure]=useState(0);
  const [stored,record]=useState(0);
  const [offline,setOffline]=useState(false);
  const [expired,expire]=useState(false);
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
  const failure=t("Check your connection, storage and access. Try again.","Проверьте сеть, память и доступ. Повторите попытку.", "Controlla la connessione, lo spazio disponibile e l’accesso. Poi riprova.", "Vérifiez votre connexion, l’espace disponible et vos droits d’accès, puis réessayez.");
  const routes=[...saved.map(r=>r.ids),...(!tour&&ids.length?[ids]:[])].filter((r,i,all)=>all.findIndex(other=>other.join()===r.join())===i);
  useEffect(()=>{
    let stopped=false,busy=false;
    const connectivity=()=>setOffline(!navigator.onLine);
    window.addEventListener("online",connectivity);
    window.addEventListener("offline",connectivity);
    queueMicrotask(connectivity);
    const install=(e:Event)=>{e.preventDefault();setPrompt(e as Prompt)};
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
        await updatePackStars(owner,[...merged]);
      }catch{if(current()!==owner)expire(true)}
      finally{busy=false}
    }
    async function start(){
      if("serviceWorker" in navigator)void navigator.serviceWorker.register("/km-sw.js",{scope:"/"+lang+"/map"}).catch(()=>say(failure));
      await activate(owner);
      const local=readLocalTrips(owner);
      const key="km:import:"+owner;
      if(!localStorage.getItem(key)&&local&&current()===owner){
        for(const id of local.stars)if(!(id in pending(owner)))enqueue(owner,id,true);
        localStorage.setItem(key,"1");
      }
      record((await pack())?.until||0);
      await sync();
    }
    void start().catch(()=>say(failure));
    const timer=setInterval(sync,60000);
    const recheck=()=>{if(!document.hidden)void sync()};
    document.addEventListener("visibilitychange",recheck);
    window.addEventListener("pageshow",recheck);
    const storage=(e:StorageEvent)=>{if(e.key==="km:active"&&current()!==owner)expire(true)};
    const revoked=()=>expire(true);
    window.addEventListener("km:revoke",revoked);
    window.addEventListener("online",sync);
    window.addEventListener("focus",sync);
    window.addEventListener("km:sync",sync);
    window.addEventListener("storage",storage);
    return ()=>{
      stopped=true;clearInterval(timer);
      document.removeEventListener("visibilitychange",recheck);
      window.removeEventListener("pageshow",recheck);
      window.removeEventListener("online",connectivity);
      window.removeEventListener("offline",connectivity);
      window.removeEventListener("beforeinstallprompt",install);
      window.removeEventListener("online",sync);
      window.removeEventListener("focus",sync);
      window.removeEventListener("km:sync",sync);
      window.removeEventListener("storage",storage);
      window.removeEventListener("km:revoke",revoked);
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
    dialog.current?.scrollTo(0,0);
    measure(0);say("");
    try{
      record((await pack())?.until||0);
      measure((await (await request(owner,lang,{action:"size",routes})).json()).bytes);
    }catch{say(failure)}
  }
  async function install(){
    if(!prompt)return;
    setPrompt(null); // Browsers allow only one call per deferred event.
    try{await prompt.prompt()}
    catch{say(t("Use your browser menu to install the map.","Установите карту через меню браузера.", "Usa il menu del browser per installare la mappa.", "Installez la carte depuis le menu de votre navigateur."))}
  }
  async function download(){
    const controller=new AbortController();
    transfer.current=controller;
    say("");setProgress(0);
    try{
      const estimate=await navigator.storage?.estimate?.();
      if(estimate?.quota&&estimate.usage!==undefined&&estimate.quota-estimate.usage<size){
        say(t("Free up storage and retry.","Освободите память и повторите загрузку.", "Libera spazio e riprova.", "Libérez de l’espace et réessayez."));return;
      }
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
      mapAction("map_offline_download");
      record(data.until);
      say(t("Map saved","Карта сохранена", "Mappa salvata", "Carte enregistrée"));
    }catch{say(controller.signal.aborted?t("Cancelled","Отменено", "Operazione annullata", "Annulé"):failure)}
    finally{setProgress(null);transfer.current=null}
  }
  async function file(action:string,scope:string,selectedDay=day){
    try{
      if(scope==="favorites"&&Object.keys(pending(owner)).length){
        window.dispatchEvent(new Event("km:sync"));say(t("Sync in progress. Retry shortly.","Синхронизация. Повторите через несколько секунд.", "Sincronizzazione in corso. Riprova tra poco.", "Synchronisation en cours. Réessayez dans un instant."));return;
      }
      const res=await request(owner,lang,{action,scope,ids,tour,day:selectedDay});
      const a=document.createElement("a");
      a.href=URL.createObjectURL(await res.blob());a.download="KyrgyzMap-"+scope+"."+action;
      a.click();
      mapAction("map_export",{scope,format:action},action+":"+scope+":"+selectedDay);
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }catch{say(failure)}
  }
  if(expired)return null;
  const heading=installed?t("Offline map and export","Офлайн-карта и экспорт", "Mappa offline ed esportazione", "Carte hors ligne et export"):t("Installation and offline map","Установка и офлайн-карта", "Installazione e mappa offline", "Installation et carte hors ligne");
  return <>
    {offline&&<button className="km-offline" onClick={()=>location.reload()}>
      {stored?t("Offline · Open saved map","Без сети · Открыть карту", "Offline · Apri la mappa salvata", "Hors ligne · Ouvrir la carte enregistrée"):t("Offline · No map saved","Без сети · Карта не скачана", "Offline · Nessuna mappa salvata", "Hors ligne · Aucune carte enregistrée")}
    </button>}
    <dialog ref={dialog} className="km-tools" aria-label={heading}>
      <div className="km-tools-head">
        <h2>{heading}</h2>
        <button type="button" onClick={()=>dialog.current?.close()} aria-label={t("Close","Закрыть", "Chiudi", "Fermer")}>×</button>
      </div>
      {!installed&&<section className="km-install-guide">
        {prompt?<button type="button" className="km-install-native" onClick={install}>{t("Install KyrgyzMap","Установить KyrgyzMap", "Installa KyrgyzMap", "Installer KyrgyzMap")}</button>:<>
          <p><strong>iPhone · Safari</strong><br/>{t("Share → Add to Home Screen → Add. Enable Open as Web App if shown.",
            "«Поделиться» → «На экран Домой» → «Добавить». Если есть переключатель «Открыть как веб-приложение», включите его.", "Condividi → Aggiungi alla schermata Home → Aggiungi. Se compare, attiva «Apri come app web».", "Partager → Sur l’écran d’accueil → Ajouter. Activez « Ouvrir comme app web » si cette option apparaît.")}</p>
          <p><strong>Android · Chrome</strong><br/>{t("Menu ⋮ → Add to Home screen → Install.",
            "Меню ⋮ → «Установить и создать ярлык» или «Добавить на главный экран» → «Установить».", "Menu ⋮ → Aggiungi a schermata Home → Installa.", "Menu ⋮ → Ajouter à l’écran d’accueil → Installer.")}</p>
          <p><strong>{t("Computer · Chrome","Компьютер · Chrome", "Computer · Chrome", "Ordinateur · Chrome")}</strong><br/>{t("Select the install icon in the address bar if available.",
            "Нажмите значок установки в адресной строке, если он доступен.", "Se disponibile, seleziona l’icona di installazione nella barra degli indirizzi.", "Sélectionnez l’icône d’installation dans la barre d’adresse si elle apparaît.")}</p>
        </>}
        <p>{t("Open the installed app and download the offline map there before your trip.",
          "После установки откройте приложение и скачайте в нём офлайн-карту перед поездкой.", "Prima di partire, apri l’app installata e scarica la mappa offline dall’app.", "Avant votre départ, ouvrez l’application installée et téléchargez-y la carte hors ligne.")}</p>
      </section>}
      <p role="status">{message}</p>
      <button disabled={!size||progress!==null} onClick={download}>
        {stored?t("Update map","Обновить карту", "Aggiorna mappa", "Mettre à jour la carte"):t("Download offline map","Скачать офлайн-карту Кыргызстана", "Scarica mappa offline", "Télécharger la carte hors ligne")} {size?Math.ceil(size/1024)+" KB":"…"}</button>
      {progress!==null&&<><progress value={progress} max={100}/><button onClick={()=>transfer.current?.abort()}>{t("Cancel","Отмена", "Annulla", "Annuler")}</button></>}
      {!!stored&&<><p>{t("Available offline until ","Доступно без сети до ", "Disponibile offline fino al ", "Disponible hors ligne jusqu’au ")+new Date(stored).toLocaleString(lang)}</p>
        <button disabled={progress!==null} onClick={async()=>{await removePack();record(0);say("")}}>{t("Delete map","Удалить карту", "Elimina mappa", "Supprimer la carte")}</button></>}
      {tour&&<p>{t("The offline map includes your saved personal routes. For the selected tour, download the GPX file below.","В офлайн-карту входят ваши сохранённые личные маршруты. Для выбранного тура скачайте GPX ниже.", "La mappa offline include gli itinerari personali salvati. Per il tour selezionato, scarica il file GPX qui sotto.", "La carte hors ligne comprend vos itinéraires personnels enregistrés. Pour le circuit sélectionné, téléchargez le fichier GPX ci-dessous.")}</p>}
      <p>{t("Natural Earth overview and saved trips (© OpenStreetMap contributors). Refresh after edits. New routing needs internet. iOS may reclaim storage. Reopen the map offline before leaving.","Обзорная карта Natural Earth и поездки (© OpenStreetMap contributors). Обновляйте после изменений. Новые маршруты требуют сети. iOS может очистить память. Перед поездкой откройте карту без сети.", "Mappa generale Natural Earth e viaggi salvati (© collaboratori di OpenStreetMap). Aggiorna la mappa dopo le modifiche. Per calcolare nuovi percorsi serve internet. iOS potrebbe liberare spazio eliminando i dati. Prova ad aprire la mappa offline prima di partire.", "Vue d’ensemble Natural Earth et itinéraires enregistrés (© contributeurs d’OpenStreetMap). Actualisez la carte après chaque modification. Le calcul d’un nouveau trajet nécessite une connexion. iOS peut libérer de l’espace en supprimant vos données. Testez la carte en mode hors ligne avant de partir.")}</p>
      <h3>{t("Export and favourites","Экспорт и избранное", "Esportazione e preferiti", "Export et favoris")}</h3>
      <button onClick={()=>file("kml","all")}>{t("Export all places to Google Maps","Все локации в Google Maps", "Esporta tutti i luoghi in Google Maps", "Exporter tous les lieux vers Google Maps")} · KML</button>
      <p>{t("On a computer, create a Google My Maps map and import the KML into a layer. On your phone open Google Maps → You → Maps. Internet required.","На компьютере создайте карту в Google My Maps и импортируйте KML в слой. На телефоне откройте Google Maps → Вы → Карты. Нужна сеть.", "Dal computer crea una mappa in Google My Maps e importa il file KML in un livello. Sul telefono apri Google Maps → Tu → Mappe. Serve una connessione internet.", "Sur ordinateur, créez une carte dans Google My Maps et importez le fichier KML dans un calque. Sur votre téléphone, ouvrez Google Maps → Vous → Cartes. Une connexion est nécessaire.")}</p>
      <button onClick={()=>file("gpx","all")}>{t("All places","Все места", "Tutti i luoghi", "Tous les lieux")} · GPX</button>
      {!!ids.length&&<button onClick={()=>file("gpx","trip")}>{tour&&day>=0?t("Day ","День ", "Giorno ", "Jour ")+(day+1):t("Route","Маршрут", "Itinerario", "Itinéraire")} · GPX</button>}
      {tour&&day>=0&&<button onClick={()=>file("gpx","trip",-1)}>{t("Full tour","Весь тур", "Tour completo", "Circuit complet")} · GPX</button>}
      <button onClick={()=>{dialog.current?.close();showFavorites()}}>★ {t("Favorites","Избранное", "Preferiti", "Favoris")} · {stars.length}</button>
      {!!stars.length&&["kml","gpx"].map(ext=><button key={ext} onClick={()=>file(ext,"favorites")}>★ {ext.toUpperCase()}</button>)}
      <p>{t("Only mapped roads are included. Check gaps and off-road sections. Exported files stay with you after access ends.","Только известные дороги. Проверьте разрывы и бездорожье. Экспортированные файлы останутся у вас после окончания доступа.", "Sono incluse solo le strade mappate. Verifica i tratti mancanti e quelli fuoristrada. I file esportati restano disponibili anche dopo la scadenza dell’accesso.", "Seules les routes cartographiées figurent dans le fichier. Vérifiez les tronçons manquants et les passages hors piste. Vous conservez vos fichiers après expiration de l’accès.")}</p>
    </dialog>
  </>;
}
