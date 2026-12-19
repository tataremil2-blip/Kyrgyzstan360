"use client";
import {useEffect,useState,useSyncExternalStore} from "react";
import {trackConfirmedLogin} from "../travel-metrics";

// A sign-in link is consumed once on page load. Never render its fragment on
// the server or leave it in browser history while the user confirms.
const subscribe = () => () => {};
const serverKey = () => "";

export default function EmailLogin({ru,next,purchase=false}:{ru:boolean;next:string;purchase?:boolean}){
  const t=(en:string,russian:string)=>ru?russian:en;
  const [token,setKey]=useState(()=>typeof window==="undefined"?"":new URLSearchParams(window.location.hash.slice(1)).get("login")||"");
  const key=useSyncExternalStore(subscribe,()=>token,serverKey);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  useEffect(()=>{
    if(token)history.replaceState(null,"",location.pathname+location.search);
  },[token]);
  return <form method="post" onSubmit={async e=>{
    e.preventDefault();
    const email=new FormData(e.currentTarget).get("email");
    setBusy(true);setMessage("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:key?"confirm":"request",key,email,next,lang:ru?"ru":"en"})});
      if(res.ok&&key){
        await trackConfirmedLogin(ru?"ru":"en",res);
        location.replace(location.pathname+location.search);return;
      }
      if(res.ok)setMessage(t("Check your email and spam folder. The sign-in link is valid for 15 minutes.","Проверьте почту и папку «Спам». Ссылка для входа действует 15 минут."));
      else if(res.status===429)setMessage(t("Please wait before requesting another link.","Подождите перед повторной отправкой."));
      else if(key&&[400,410,409].includes(res.status)){
        setKey("");setMessage(t("This link has expired or was used. Request another.","Ссылка устарела или уже использована. Запросите новую."));
      }else throw Error();
    }catch{setMessage(t("Sign-in is unavailable. Try again later.","Сейчас войти не удалось. Попробуйте ещё раз."));}
    setBusy(false);
  }}>
    {!key&&<label>{t("Email address","Электронная почта")}<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="name@example.com"/></label>}
    <button className="mt-primary" disabled={busy}>{busy?"…":key?t("Confirm sign-in","Подтвердить вход"):purchase?t("Continue by email","Продолжить по почте"):t("Email me a sign-in link","Получить ссылку для входа")}</button>
    <p role="status">{message}</p>
    {!message&&<p>{key
      ? t("Confirm sign-in on this device. The link works once and expires after 15 minutes.","Подтвердите вход на этом устройстве. Ссылка действует один раз в течение 15 минут.")
      : t("No password required. We’ll send you a single-use sign-in link.","Пароль не нужен. Отправим на почту одноразовую ссылку для входа.")}</p>}
    <p><a href={ru?"/ru/privacy":"/en/privacy"}>{t("Privacy policy","Конфиденциальность")}</a></p>
  </form>;
}
