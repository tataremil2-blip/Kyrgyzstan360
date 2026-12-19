type Lang="ru"|"en";

function BrandMark(){
  return <svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>;
}

type LanguageAction={href:string;switchLanguage?:never}|{href?:never;switchLanguage:()=>void};

export function MapBrand({lang,href,switchLanguage}:{lang:Lang}&LanguageAction){
  const ru=lang==="ru";
  const label=ru?"Переключить на английский":"Switch to Russian";
  const title=ru?"English":"Русский";
  const content=<><svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12H21"/></svg>{ru?"EN":"RU"}</>;
  return <div className="km-brand">
    <a href={"/"+lang}><BrandMark/>Kyrgyzstan<span>360</span></a><span>KyrgyzMap</span>
    {switchLanguage
      ? <button className="km-lang" title={title} aria-label={label} onClick={switchLanguage}>{content}</button>
      : <a className="km-lang" title={title} aria-label={label} href={href} hrefLang={ru?"en":"ru"}>{content}</a>}
  </div>;
}

export function MapLocation({lang,current,overview}:{lang:Lang;current?:string;overview:()=>void}){
  const title=lang==="ru"?"Вся карта":"Map overview";
  return <button className="km-locate" onClick={overview} title={title} aria-label={title}>
    <i/>{current && <span>{lang==="ru"?"Сейчас":"Now"}</span>} {current||title}
  </button>;
}

export function TripHeader({lang,account,signedIn=true,close}:{
  lang:Lang;account:string;signedIn?:boolean;close:()=>void;
}){
  const ru=lang==="ru";
  return <div className="km-trip-head">
    <a href={account}><BrandMark/>{signedIn?(ru?"Личный кабинет":"My account"):(ru?"Войти":"Sign in")}</a>
    <button className="km-soft" onClick={close}>{ru?"← На карту":"← Map"}</button>
  </div>;
}

export function PanelHeader({lang,back,close,trip,count,title}:{
  lang:Lang;back?:()=>void;close:()=>void;trip?:()=>void;count?:number;title:string;
}){
  const ru=lang==="ru";
  return <div className="km-head">
    {back&&<button className="km-back" onClick={back}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7"/></svg>{ru?"Назад":"Back"}
    </button>}
    {trip?<button className="km-mini-trip" onClick={trip}>{ru?"Мой маршрут":"My route"} <b>{count}</b></button>:<h2>{title}</h2>}
    <button className="km-close" aria-label={ru?"Закрыть панель":"Close panel"} onClick={close}>×</button>
  </div>;
}
