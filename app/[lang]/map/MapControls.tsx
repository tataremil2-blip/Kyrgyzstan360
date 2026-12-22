import {useRouter} from "next/navigation";

type Lang="ru" | "en" | "it" | "fr";

function BrandMark(){
  return <svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>;
}

type LanguageAction={query:string;switchLanguage?:never}|{query?:never;switchLanguage:(next:Lang)=>void};

export function MapBrand({lang,query,switchLanguage}:{lang:Lang}&LanguageAction){
  const router=useRouter();
  const label=lang==="ru"?"Язык карты":lang === "fr" ? "Langue de la carte" : lang==="it"?"Lingua della mappa":"Map language";
  return <div className="km-brand">
    <a href={"/"+lang}><BrandMark/>Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span>
    <label className="km-lang">
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12H21"/></svg>
      {lang.toUpperCase()}
      <select aria-label={label} value={lang} onChange={e=>{
        const next=e.currentTarget.value as Lang;
        if(switchLanguage)switchLanguage(next);
        else router.push("/"+next+"/map"+(query?"?"+query:""));
      }}>
        <option value="en" lang="en">English</option>
        <option value="ru" lang="ru">Русский</option>
        <option value="it" lang="it">Italiano</option>
      <option value="fr" lang="fr">Français</option>
      </select>
    </label>
  </div>;
}

export function MapLocation({lang,current,overview}:{lang:Lang;current?:string;overview:()=>void}){
  const title=lang==="ru"?"Вся карта":lang === "fr" ? "Vue d’ensemble" : lang === "it" ? "Panoramica della mappa" : "Map overview";
  return <button className="km-locate" onClick={overview} title={title} aria-label={title}>
    <i/>{current && <span>{lang==="ru"?"Сейчас":lang === "fr" ? "Ici" : lang === "it" ? "Ora" : "Now"}</span>} {current||title}
  </button>;
}

export function TripHeader({lang,account,signedIn=true,close}:{
  lang:Lang;account:string;signedIn?:boolean;close:()=>void;
}){
  const ru=lang==="ru";
  return <div className="km-trip-head">
    <a href={account}><BrandMark/>{signedIn?(ru?"Личный кабинет":lang === "fr" ? "Mon compte" : lang === "it" ? "Il mio account" : "My account"):(ru?"Войти":lang === "fr" ? "Se connecter" : lang === "it" ? "Accedi" : "Sign in")}</a>
    <button className="km-soft" onClick={close}>{ru?"← На карту":lang === "fr" ? "← Carte" : lang === "it" ? "← Mappa" : "← Map"}</button>
  </div>;
}

export function PanelHeader({lang,back,close,trip,count,title}:{
  lang:Lang;back?:()=>void;close:()=>void;trip?:()=>void;count?:number;title:string;
}){
  const ru=lang==="ru";
  return <div className="km-head">
    {back&&<button className="km-back" onClick={back}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>{ru?"Назад":lang === "fr" ? "Retour" : lang === "it" ? "Indietro" : "Back"}
    </button>}
    {trip?<button className="km-mini-trip" onClick={trip}>{ru?"Мой маршрут":lang === "fr" ? "Mon itinéraire" : lang === "it" ? "Il mio itinerario" : "My route"} <b>{count}</b></button>:<h2>{title}</h2>}
    <button className="km-close" aria-label={ru?"Закрыть панель":lang === "fr" ? "Fermer le volet" : lang === "it" ? "Chiudi pannello" : "Close panel"} onClick={close}>×</button>
  </div>;
}
