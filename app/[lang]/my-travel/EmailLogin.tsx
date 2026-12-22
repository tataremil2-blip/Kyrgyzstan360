"use client";
import {useEffect, useState, useSyncExternalStore, type FormEvent} from "react";
import {routeParamLimit} from "@/lib/travel/route-stops.mjs";
import {sharedSummary} from "../shared-trip/links.mjs";
import Turnstile from "../plan-your-trip/Turnstile";

// Email links keep the one-time credential in a fragment. Clear it before the
// visitor confirms sign-in and never send it in a query string or analytics.
const subscribe = () => () => {};
const serverKey = () => null;

// Private drafts stay local. Explicitly shared invitations also get a sealed
// copy in the sign-in link, so confirmation works on a different device.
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

export default function EmailLogin({lang,next,previewLogin=false,signedIn=false}:{lang:"ru"|"en"|"it";next:string;previewLogin?:boolean;signedIn?:boolean}){
  const t=(en:string,russian:string, it: string)=>lang === "ru" ? russian : lang === "it" ? it : en;
  const [token,setToken]=useState("");
  const [reset,setReset]=useState(0);
  const [fragment,setFragment]=useState(()=>new URLSearchParams(typeof window==="undefined"?"":window.location.hash.slice(1)));
  const key=useSyncExternalStore<string|null>(subscribe,()=>fragment.get("login")||"",serverKey);
  const invitation=sharedSummary(next)?next:undefined;
  const invite=fragment.get("invite")||undefined;
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [sent,setSent]=useState(false);
  const [verificationNeeded,setVerificationNeeded]=useState(false);
  useEffect(()=>{
    // Opening a mail link in an existing account tab may change only its hash.
    function readLink(){
      const incoming=new URLSearchParams(location.hash.slice(1));
      if(!incoming.get("login"))return;
      setSent(false);
      setMessage("");
      setVerificationNeeded(false);
      setFragment(incoming);
    }
    window.addEventListener("hashchange",readLink);
    return ()=>window.removeEventListener("hashchange",readLink);
  },[]);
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
    const payload=key?{action:"confirm",key,lang,invite,reminder:new FormData(event.currentTarget).has("reminder")}
      :{action:"request",email:new FormData(event.currentTarget).get("email"),
        next:publicNext.test(next)?next:"",invitation,flow,lang,token};
    setBusy(true);
    setMessage("");
    setVerificationNeeded(false);
    try{
      const res=await fetch("/api/travel",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(payload),referrerPolicy:"origin",signal:AbortSignal.timeout(25000)});
      const result=res.ok&&!res.redirected?await res.json():null;
      if(result?.ok===true){
        if(key){
          await import("@/public/km/store.mjs").then(m=>m.clearPremium()).catch(()=>{});
          const local=takeRoute(flow||"");
          const resume=typeof result.invitation==="string"&&sharedSummary(result.invitation)
            ? result.invitation : local||next;
          // An invitation stays in the fragment, even on the return from email.
          if(sharedSummary(resume))location.replace("/"+lang+"/shared-trip"+resume);
          else location.replace(location.pathname+(resume?"?next="+encodeURIComponent(resume):""));
          return;
        }
        setSent(true);
        setMessage(invitation?t(
          "Check your inbox and spam folder. Open the link within 15 minutes and confirm sign-in on the device where you want to view the trip.",
          "Проверьте почту и папку «Спам». В течение 15 минут откройте ссылку и подтвердите вход на том устройстве, где хотите посмотреть маршрут.", "Controlla la posta in arrivo e lo spam. Apri il link entro 15 minuti e conferma l’accesso sul dispositivo su cui vuoi vedere il viaggio."
        ):t("Check your inbox and spam folder. Open the link in this browser and confirm sign-in within 15 minutes.","Проверьте почту и папку «Спам». Откройте ссылку в этом браузере и подтвердите вход в течение 15 минут.", "Controlla la posta in arrivo e lo spam. Apri il link in questo browser e conferma l’accesso entro 15 minuti."));
      }else if(res.status===429)setMessage(t("Too many attempts. Please wait before trying again.","Слишком много попыток. Подождите перед повторной отправкой.", "Troppi tentativi. Attendi prima di riprovare."));
      else if(key&&[400,410,409].includes(res.status)){
        setFragment(new URLSearchParams());
        setMessage(t("This link has expired or was used. Request another.","Ссылка устарела или уже использована. Запросите новую.", "Questo link è scaduto o è già stato usato. Richiedine un altro."));
      }else if(!key&&res.status===400){
        setMessage(t("Check your email address and repeat the verification.","Проверьте адрес электронной почты и пройдите проверку ещё раз.", "Controlla il tuo indirizzo email e ripeti la verifica."));
      }else throw Error();
    }catch{
      setMessage(t("Sign-in is unavailable. Try again later.","Сейчас войти не удалось. Попробуйте ещё раз.", "Accesso non disponibile. Riprova più tardi."));
    }finally{
      if(!key){setToken("");setReset(value=>value+1)}
      setBusy(false);
    }
  }

  if(signedIn&&!key)return message?<p role="alert">{message}</p>:null;
  const form=<form className="mt-email" method="post" onSubmit={submit}>
    {!key&&!sent&&<>
      <label>{t("Email address","Электронная почта", "Indirizzo email")}
        <input type="email" name="email" autoComplete="email" autoCapitalize="none" required maxLength={254} placeholder={lang==="it"?"nome@example.com":"name@example.com"}/>
      </label>
      {previewLogin&&<p>{t("Preview sign-in is limited to approved test email addresses.","В предпросмотре вход доступен только для разрешённых тестовых адресов.", "Nell’anteprima puoi accedere solo con gli indirizzi email di prova autorizzati.")}</p>}
      {key!==null&&<Turnstile action="travel_login" previewLogin={previewLogin} locale={lang} reset={reset} onToken={setToken}/>}
    </>}
    {key&&<label className="mt-reminder">
      <input type="checkbox" name="reminder" disabled={busy}/>
      <span>{t("Email me once when my trial month ends with an offer for full map access and a complimentary guidebook. I can cancel in my account.",
        "Хочу получить одно письмо в конце пробного месяца с предложением купить полную карту и получить гайдбук в подарок. Отменить напоминание можно в кабинете.", "Alla fine del mese di prova desidero ricevere una sola email con l’offerta per acquistare la mappa completa e ricevere la guida in omaggio. Posso annullare il promemoria dal mio account.")}</span>
    </label>}
    {!sent&&<button type="submit" className="mt-primary" disabled={busy||key===null}>
      {busy?t("Please wait…","Подождите…", "Attendi…"):key?t("Confirm sign-in","Подтвердить вход", "Conferma accesso"):t("Email me a sign-in link","Получить ссылку для входа", "Inviami il link di accesso")}
    </button>}
    <p role="status">{verificationNeeded&&!token
      ? t("Complete the verification, then try again.","Пройдите проверку и попробуйте ещё раз.", "Completa la verifica e riprova.") : message}</p>
    {signedIn&&<button type="button" disabled={busy} onClick={()=>{setMessage("");setFragment(new URLSearchParams())}}>
      {t("Keep my current session","Остаться в текущем аккаунте", "Mantieni la sessione attuale")}
    </button>}
    {sent&&<button type="button" onClick={()=>{setSent(false);setMessage("")}}>
      {t("Request another link","Запросить другую ссылку", "Richiedi un altro link")}
    </button>}
    {!message&&<p>{key
      ? t("Confirm sign-in on this device. The link works once and expires after 15 minutes.","Подтвердите вход на этом устройстве. Ссылка действует один раз в течение 15 минут.", "Conferma l’accesso su questo dispositivo. Il link è valido una sola volta e scade dopo 15 minuti.")
      : t("No password required. We’ll send you a single-use sign-in link.","Пароль не нужен. Отправим на почту одноразовую ссылку для входа.", "Non serve una password. Ti invieremo un link di accesso monouso.")}</p>}
    <p><a href={"/"+lang+"/privacy"}>{t("Privacy policy","Конфиденциальность", "Informativa sulla privacy")}</a></p>
  </form>;
  if(!signedIn)return form;
  return <section className="mt-welcome mt-access mt-login">
    <div>
      <h2>{invite?t("Open the shared trip","Открыть маршрут по приглашению", "Apri il viaggio condiviso"):t("Sign in by email","Вход по почте", "Accedi via email")}</h2>
      <p>{t("You’re already signed in. Confirming will switch this browser to the account that received the email. Only continue if you requested this link.",
        "Вы уже вошли. После подтверждения в этом браузере откроется аккаунт, на почту которого пришла ссылка. Продолжайте, только если сами запросили вход.", "Hai già effettuato l’accesso. Confermando, passerai in questo browser all’account che ha ricevuto l’email. Procedi solo se hai richiesto tu il link.")}</p>
    </div>
    {form}
  </section>;
}
