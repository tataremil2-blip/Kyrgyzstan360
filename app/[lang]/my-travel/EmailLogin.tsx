"use client";
import {useEffect,useState} from "react";

export default function EmailLogin({ru}:{ru:boolean}){
  const t=(en:string,russian:string)=>ru?russian:en;
  const [key,setKey]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  useEffect(()=>{
    const token=new URLSearchParams(location.hash.slice(1)).get("login");
    if(token){
      setKey(token);
      history.replaceState(null,"",location.pathname);
    }
  },[]);
  return <form onSubmit={async e=>{
    e.preventDefault();
    const email=new FormData(e.currentTarget).get("email");
    setBusy(true);setMessage("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({action:key?"confirm":"request",key,email,lang:ru?"ru":"en"})});
      if(res.ok&&key){location.replace(location.pathname);return;}
      if(res.ok)setMessage(t("Check your email and spam folder. The sign-in link is valid for 15 minutes.","Проверьте почту и папку «Спам». Ссылка для входа действует 15 минут."));
      else if(res.status===429)setMessage(t("Please wait before requesting another link.","Подождите перед повторной отправкой."));
      else if(key&&[400,410,409].includes(res.status)){
        setKey("");setMessage(t("This link has expired or was used. Request another.","Ссылка устарела или уже использована. Запросите новую."));
      }else throw Error();
    }catch{setMessage(t("Sign-in is unavailable. Try again later.","Сейчас войти не удалось. Попробуйте ещё раз."));}
    setBusy(false);
  }}>
    {!key&&<label>{t("Email address","Электронная почта")}<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="name@example.com"/></label>}
    <button className="mt-primary" disabled={busy}>{busy?"…":key?t("Confirm sign-in","Подтвердить вход"):t("Email me a sign-in link","Получить ссылку для входа")}</button>
    <p role="status">{message}</p>
    <p><a href={ru?"/ru/privacy":"/en/privacy"}>{t("Privacy policy","Конфиденциальность")}</a></p>
  </form>;
}
