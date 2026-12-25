"use client";
import {useEffect, useState, useSyncExternalStore, type FormEvent} from "react";
import {routeParamLimit} from "@/lib/travel/route-stops.mjs";
import {sharedSummary} from "../shared-trip/links.mjs";
import {EmailSuggestions} from "../EmailSuggestions";
import {contactMeasurement, inquiryCampaign} from "../analytics";
import ContactNotice from "../ContactNotice";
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

export default function EmailLogin({lang,next,previewLogin=false,signedIn=false}:{lang:"ru"|"en"|"it" | "fr";next:string;previewLogin?:boolean;signedIn?:boolean}){
  const t=(en:string,russian:string, it: string, fr: string)=>lang === "ru" ? russian : lang === "fr" ? fr : lang === "it" ? it : en;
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
  // Keep the requested address only in this form. The server intentionally
  // responds the same way when it suppresses a repeated request.
  const [lastEmail,setLastEmail]=useState("");
  const [retryAt,setRetryAt]=useState(0);
  const [enteredEmail,setEnteredEmail]=useState("");
  const waiting=!key&&retryAt!==0&&enteredEmail.trim().toLowerCase()===lastEmail.toLowerCase();
  useEffect(()=>{
    if(!retryAt)return;
    const timer=window.setTimeout(()=>setRetryAt(0),Math.max(0,retryAt-Date.now()));
    return ()=>window.clearTimeout(timer);
  },[retryAt]);
  useEffect(()=>{
    // Opening a mail link in an existing account tab may change only its hash.
    function readLink(){
      const incoming=new URLSearchParams(location.hash.slice(1));
      if(!incoming.get("login"))return;
      setSent(false);
      setRetryAt(0);
      setLastEmail("");
      setEnteredEmail("");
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
    if(busy||key===null||sent)return;
    const email=key?"":String(new FormData(event.currentTarget).get("email")??"").trim();
    if(!key&&retryAt>Date.now()&&email.toLowerCase()===lastEmail.toLowerCase())return;
    if(!key&&!token){
      setMessage("");
      setVerificationNeeded(true);
      return;
    }
    const flow=key?fragment.get("flow")||"":remember(next);
    const payload=key?{action:"confirm",key,lang,invite,reminder:new FormData(event.currentTarget).has("reminder")}
      :{action:"request",email,
        next:publicNext.test(next)?next:"",invitation,flow,lang,token};
    setBusy(true);
    setMessage("");
    setVerificationNeeded(false);
    try{
      const res=await fetch("/api/travel",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...payload, ...contactMeasurement(),
          ...(key?{}:{page:location.pathname,campaign:inquiryCampaign()})}),referrerPolicy:"origin",signal:AbortSignal.timeout(25000)});
      const result=res.ok&&!res.redirected?await res.json():null;
      if(result?.ok===true){
        if(key){
          await import("@/public/km/store.mjs").then(m=>m.clearPremium()).catch(()=>{});
          const local=takeRoute(flow||"");
          const resume=typeof result.invitation==="string"&&sharedSummary(result.invitation)
            ? result.invitation : local||next;
          // An invitation stays in the fragment, even on the return from email.
          if(sharedSummary(resume))location.replace("/"+lang+"/shared-trip"+resume);
          else {
            // Carry a non-identifying confirmation across the immediate map redirect.
            try{
              if(result.registered===true&&resume&&navigator.onLine&&contactMeasurement().analytics)
                sessionStorage.setItem("km-verified-at",String(Date.now()));
            }catch{/* Storage is optional. */}
            location.replace(location.pathname+(resume?"?next="+encodeURIComponent(resume):""));
          }
          return;
        }
        setLastEmail(email);
        setEnteredEmail(email);
        setRetryAt(Date.now()+60_000);
        setSent(true);
        setMessage(t(
          "Look for “Sign in to Kyrgyzstan360” in your inbox, Promotions or Spam.",
          "Найдите письмо «Вход в Kyrgyzstan360» во «Входящих», «Промоакциях» или «Спаме».",
          "Cerca «Accedi a Kyrgyzstan360» in Posta in arrivo, Promozioni o Spam.",
          "Cherchez « Connexion à Kyrgyzstan360 » dans votre boîte de réception, les promotions ou les spams."
        ));
      }else if(res.status===429)setMessage(t("Too many attempts. Please wait before trying again.","Слишком много попыток. Подождите перед повторной отправкой.", "Troppi tentativi. Attendi prima di riprovare.", "Trop de tentatives. Patientez avant de réessayer."));
      else if(key&&[400,410,409].includes(res.status)){
        setFragment(new URLSearchParams());
        setMessage(t("This link has expired or was used. Request another.","Ссылка устарела или уже использована. Запросите новую.", "Questo link è scaduto o è già stato usato. Richiedine un altro.", "Ce lien a expiré ou a déjà servi. Demandez-en un nouveau."));
      }else if(!key&&res.status===400){
        setMessage(t("Check your email address and repeat the verification.","Проверьте адрес электронной почты и пройдите проверку ещё раз.", "Controlla il tuo indirizzo email e ripeti la verifica.", "Vérifiez votre adresse e-mail et relancez la vérification."));
      }else throw Error();
    }catch{
      setMessage(t("Sign-in is unavailable. Try again later.","Сейчас войти не удалось. Попробуйте ещё раз.", "Accesso non disponibile. Riprova più tardi.", "Connexion indisponible. Réessayez plus tard."));
    }finally{
      if(!key){setToken("");setReset(value=>value+1)}
      setBusy(false);
    }
  }

  if(signedIn&&!key)return message?<p role="alert">{message}</p>:null;
  const form=<form className="mt-email" method="post" autoComplete="on" onSubmit={submit}>
    {!key&&!sent&&<>
      <label htmlFor="travel-login-email">{t("Email address","Электронная почта", "Indirizzo email", "Adresse e-mail")}
        <input id="travel-login-email" type="email" name="email" defaultValue={lastEmail}
          autoComplete="email" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="send"
          onChange={event=>setEnteredEmail(event.currentTarget.value)} required maxLength={254}
          placeholder={lang === "fr" ? "nom@example.com" : lang==="it"?"nome@example.com":"name@example.com"}/>
      </label>
      <EmailSuggestions value={enteredEmail} ru={lang==="ru"} onSelect={setEnteredEmail} />
      {previewLogin&&<p>{t("Preview sign-in is limited to approved test email addresses.","В предпросмотре вход доступен только для разрешённых тестовых адресов.", "Nell’anteprima puoi accedere solo con gli indirizzi email di prova autorizzati.", "En mode aperçu, seules les adresses e-mail de test autorisées peuvent se connecter.")}</p>}
      {key!==null&&<Turnstile action="travel_login" previewLogin={previewLogin} locale={lang} reset={reset} onToken={setToken}/>}
    </>}
    {key&&<label className="mt-reminder">
      <input type="checkbox" name="reminder" disabled={busy}/>
      <span>{t("Email me once when my trial month ends with an offer for full map access and a complimentary guidebook. I can cancel in my account.",
        "Хочу получить одно письмо в конце пробного месяца с предложением купить полную карту и получить гайдбук в подарок. Отменить напоминание можно в кабинете.", "Alla fine del mese di prova desidero ricevere una sola email con l’offerta per acquistare la mappa completa e ricevere la guida in omaggio. Posso annullare il promemoria dal mio account.", "À la fin de mon mois d’essai, je souhaite recevoir un seul e-mail proposant l’accès à la carte complète avec le guide offert. Je peux me désinscrire depuis mon compte.")}</span>
    </label>}
    {!sent&&<button type="submit" className="mt-primary" disabled={busy||key===null||waiting}>
      {busy?t("Please wait…","Подождите…", "Attendi…", "Veuillez patienter…"):key?t("Confirm sign-in","Подтвердить вход", "Conferma accesso", "Confirmer la connexion"):invitation?t("Get free access","Получить доступ бесплатно","Ottieni l’accesso gratuito","Obtenir l’accès gratuit"):t("Email me a sign-in link","Получить ссылку для входа", "Inviami il link di accesso", "Recevoir un lien de connexion")}
    </button>}
    <p role="status" style={{overflowWrap:"anywhere"}}>{sent&&<><bdi>{lastEmail}</bdi><br/></>}{verificationNeeded&&!token
      ? t("Complete the verification, then try again.","Пройдите проверку и попробуйте ещё раз.", "Completa la verifica e riprova.", "Terminez la vérification, puis réessayez.") : message}</p>
    {signedIn&&<button type="button" disabled={busy} onClick={()=>{setMessage("");setFragment(new URLSearchParams())}}>
      {t("Keep my current session","Остаться в текущем аккаунте", "Mantieni la sessione attuale", "Garder ma session actuelle")}
    </button>}
    {sent&&<p>{t(
      "Open the link and confirm sign-in within 15 minutes.",
      "Откройте ссылку и подтвердите вход в течение 15 минут.",
      "Apri il link e conferma l’accesso entro 15 minuti.",
      "Ouvrez le lien et confirmez la connexion sous 15 minutes."
    )} {invitation?t(
      "If you only see your account, reopen the original trip link in that browser.",
      "Если открылся только кабинет, откройте исходную ссылку на маршрут в том же браузере.",
      "Se vedi solo il tuo account, riapri il link originale del viaggio nello stesso browser.",
      "Si seul votre compte s’affiche, rouvrez le lien initial de l’itinéraire dans ce navigateur."
    ):t("Use this browser.","Используйте этот браузер.","Usa questo browser.","Utilisez ce navigateur.")}</p>}
    {waiting&&<p>{t(
      "Use the latest email or wait one minute before requesting another.",
      "Откройте последнее письмо или подождите минуту перед повторным запросом.",
      "Apri l’ultima email o attendi un minuto prima di richiederne un’altra.",
      "Ouvrez le dernier e-mail ou attendez une minute avant de renouveler la demande."
    )}</p>}
    {sent&&<button type="button" onClick={()=>{setSent(false);setMessage("")}}>
      {waiting?t("Edit email address","Исправить адрес","Correggi indirizzo","Corriger l’adresse")
        :t("Change email or request another link","Изменить адрес или запросить ссылку ещё раз","Cambia email o richiedi un altro link","Modifier l’adresse ou demander un autre lien")}
    </button>}
    {!message&&<p>{key
      ? t("Confirm sign-in on this device. The link works once and expires after 15 minutes.","Подтвердите вход на этом устройстве. Ссылка действует один раз в течение 15 минут.", "Conferma l’accesso su questo dispositivo. Il link è valido una sola volta e scade dopo 15 minuti.", "Confirmez la connexion sur cet appareil. Le lien est valable une seule fois pendant 15 minutes.")
      : t("No password required. We’ll send you a single-use sign-in link.","Пароль не нужен. Отправим на почту одноразовую ссылку для входа.", "Non serve una password. Ti invieremo un link di accesso monouso.", "Aucun mot de passe nécessaire. Vous recevrez un lien de connexion à usage unique.")}</p>}
    {!sent&&<p><ContactNotice lang={lang}/> <a href={"/"+lang+"/privacy"}>{t("Privacy policy","Конфиденциальность", "Informativa sulla privacy", "Politique de confidentialité")}</a></p>}
  </form>;
  if(!signedIn)return form;
  return <section className="mt-welcome mt-access mt-login">
    <div>
      <h2>{invite?t("Open the shared trip","Открыть маршрут по приглашению", "Apri il viaggio condiviso", "Ouvrir le voyage partagé"):t("Sign in by email","Вход по почте", "Accedi via email", "Se connecter par e-mail")}</h2>
      <p>{t("You’re already signed in. Confirming will switch this browser to the account that received the email. Only continue if you requested this link.",
        "Вы уже вошли. После подтверждения в этом браузере откроется аккаунт, на почту которого пришла ссылка. Продолжайте, только если сами запросили вход.", "Hai già effettuato l’accesso. Confermando, passerai in questo browser all’account che ha ricevuto l’email. Procedi solo se hai richiesto tu il link.", "Vous êtes déjà connecté. En confirmant, ce navigateur utilisera le compte associé à l’e-mail reçu. Continuez uniquement si vous avez demandé ce lien.")}</p>
    </div>
    {form}
  </section>;
}
