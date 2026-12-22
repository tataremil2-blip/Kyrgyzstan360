"use client";
import {useEffect, useState, useSyncExternalStore, type FormEvent} from "react";
import {routeParamLimit} from "@/lib/travel/route-stops.mjs";
import {sharedSummary} from "../shared-trip/links.mjs";
import Turnstile from "../plan-your-trip/Turnstile";

// Email links keep the one-time credential in a fragment. Clear it before the
// visitor confirms sign-in and never send it in a query string or analytics.
const subscribe = () => () => {};
const serverKey = () => null;

// Only an opaque flow ID goes in an email that resumes a personal route.
// Bind each request to one short-lived entry so different tabs cannot mix trips.
const flowKey="k360:login-route:v1";
const lifetime=15*60*1000;
const publicNext=/^(tour|preset|view)=[a-z0-9-]+(?:&tool=(?:pdf|budget))?$/;
const localNext=/^(stops|itinerary|place|guide|saved|estimate)=[a-z0-9,-]+(?:&tool=(?:pdf|budget))?$/;
type Pending={flow:string;next:string;until:number};

function isLocalNext(next:string){
  return next.length<=routeParamLimit && (localNext.test(next)||!!sharedSummary(next));
}
function pendingRoutes():Pending[]{
  const now=Date.now();
  const entries=JSON.parse(localStorage.getItem(flowKey)||"[]");
  return Array.isArray(entries)?entries.filter(item=>item&&typeof item.flow==="string"&&
    /^[a-f0-9]{32}$/.test(item.flow)&&Number.isSafeInteger(item.until)&&item.until>now&&item.until<=now+lifetime&&
    typeof item.next==="string"&&isLocalNext(item.next)).slice(-5):[];
}
function remember(next:string){
  if(!isLocalNext(next))return;
  try{
    const flow=crypto.randomUUID().replaceAll("-","");
    localStorage.setItem(flowKey,JSON.stringify([...pendingRoutes().slice(-4),{flow,next,until:Date.now()+lifetime}]));
    return flow;
  }catch{return undefined}
}
function takeRoute(flow:string){
  try{
    const entries=pendingRoutes();
    const remaining=entries.filter(item=>item.flow!==flow);
    if(remaining.length)localStorage.setItem(flowKey,JSON.stringify(remaining));
    else localStorage.removeItem(flowKey);
    return entries.find(item=>item.flow===flow)?.next||"";
  }catch{return ""}
}

export default function EmailLogin({ru,next,previewLogin=false}:{ru:boolean;next:string;previewLogin?:boolean}){
  const lang=ru?"ru":"en";
  const t=(en:string,russian:string)=>ru?russian:en;
  const [token,setToken]=useState("");
  const [reset,setReset]=useState(0);
  const [fragment,setFragment]=useState(()=>new URLSearchParams(typeof window==="undefined"?"":window.location.hash.slice(1)));
  const key=useSyncExternalStore<string|null>(subscribe,()=>fragment.get("login")||"",serverKey);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [sent,setSent]=useState(false);
  const [verificationNeeded,setVerificationNeeded]=useState(false);
  useEffect(()=>{
    if(fragment.has("login"))history.replaceState(history.state,"",location.pathname+location.search);
  },[fragment]);

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(busy||key===null)return;
    if(!key&&!token){
      setMessage("");
      setVerificationNeeded(true);
      return;
    }
    const flow=key?fragment.get("flow")||"":remember(next);
    const payload=key?{action:"confirm",key,lang,reminder:new FormData(event.currentTarget).has("reminder")}
      :{action:"request",email:new FormData(event.currentTarget).get("email"),
        next:publicNext.test(next)?next:"",flow,lang,token};
    setBusy(true);
    setMessage("");
    setVerificationNeeded(false);
    try{
      const res=await fetch("/api/travel",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload),referrerPolicy:"origin",signal:AbortSignal.timeout(25000)});
      if(res.ok && !res.redirected && (await res.json()).ok===true){
        if(key){
          await import("@/public/km/store.mjs").then(m=>m.clearPremium()).catch(()=>{});
          const resume=takeRoute(flow||"")||next;
          // An invitation stays in the fragment, even on the return from email.
          if(sharedSummary(resume))location.replace("/"+lang+"/shared-trip"+resume);
          else location.replace(location.pathname+(resume?"?next="+encodeURIComponent(resume):""));
          return;
        }
        setSent(true);
        setMessage(t("Check your inbox and spam folder. Open the link in this browser and confirm sign-in within 15 minutes.","Проверьте почту и папку «Спам». Откройте ссылку в этом браузере и подтвердите вход в течение 15 минут."));
      }else if(res.status===429)setMessage(t("Too many attempts. Please wait before trying again.","Слишком много попыток. Подождите перед повторной отправкой."));
      else if(key&&[400,410,409].includes(res.status)){
        setFragment(new URLSearchParams());
        setMessage(t("This link has expired or was used. Request another.","Ссылка устарела или уже использована. Запросите новую."));
      }else if(!key&&res.status===400){
        setMessage(t("Check your email address and repeat the verification.","Проверьте адрес электронной почты и пройдите проверку ещё раз."));
      }else throw Error();
    }catch{
      setMessage(t("Sign-in is unavailable. Try again later.","Сейчас войти не удалось. Попробуйте ещё раз."));
    }finally{
      if(!key){setToken("");setReset(value=>value+1)}
      setBusy(false);
    }
  }

  return <form className="mt-email" method="post" onSubmit={submit}>
    {!key&&!sent&&<>
      <label>{t("Email address","Электронная почта")}
        <input type="email" name="email" autoComplete="email" autoCapitalize="none" required maxLength={254} placeholder="name@example.com"/>
      </label>
      {previewLogin&&<p>{t("Preview sign-in is limited to approved test email addresses.","В предпросмотре вход доступен только для разрешённых тестовых адресов.")}</p>}
      {key!==null&&<Turnstile action="travel_login" previewLogin={previewLogin} locale={lang} reset={reset} onToken={setToken}/>}
    </>}
    {key&&<label className="mt-reminder">
      <input type="checkbox" name="reminder" disabled={busy}/>
      <span>{t("Email me once when my trial month ends with an offer for full map access and a complimentary guidebook. I can cancel in my account.",
        "Хочу получить одно письмо в конце пробного месяца с предложением купить полную карту и получить гайдбук в подарок. Отменить напоминание можно в кабинете.")}</span>
    </label>}
    {!sent&&<button type="submit" className="mt-primary" disabled={busy||key===null}>
      {busy?t("Please wait…","Подождите…"):key?t("Confirm sign-in","Подтвердить вход"):t("Email me a sign-in link","Получить ссылку для входа")}
    </button>}
    <p role="status">{verificationNeeded&&!token
      ? t("Complete the verification, then try again.","Пройдите проверку и попробуйте ещё раз.") : message}</p>
    {sent&&sharedSummary(next)&&<p>{t("If you sign in elsewhere, reopen the original trip link in that browser.",
      "Если войдёте в другом браузере, откройте в нём исходную ссылку на маршрут ещё раз.")}</p>}
    {sent&&<button type="button" onClick={()=>{setSent(false);setMessage("")}}>
      {t("Request another link","Запросить другую ссылку")}
    </button>}
    {!message&&<p>{key
      ? t("Confirm sign-in on this device. The link works once and expires after 15 minutes.","Подтвердите вход на этом устройстве. Ссылка действует один раз в течение 15 минут.")
      : t("No password required. We’ll send you a single-use sign-in link.","Пароль не нужен. Отправим на почту одноразовую ссылку для входа.")}</p>}
    <p><a href={"/"+lang+"/privacy"}>{t("Privacy policy","Конфиденциальность")}</a></p>
  </form>;
}
