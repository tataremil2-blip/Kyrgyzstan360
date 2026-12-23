"use client";
import {useEffect,useState} from "react";

const copy = {
  ru: {
    title:"Письма от Kyrgyzstan360", offer:"Хочу получать по email советы для путешествий и предложения туров. Отписаться можно здесь в любой момент.",
    on:"Вы подписаны на советы и предложения туров. При отписке также остановится серия писем мини-гайда.",
    off:"Вы отписались.", subscribe:"Подписаться", unsubscribe:"Отписаться от рассылок",
    error:"Не удалось проверить подписку. Обновите страницу. Если вы давно не входили, подтвердите почту ещё раз.",
    blocked:"Для повторной подписки выйдите из аккаунта и войдите по новой ссылке из письма.",
  },
  en: {
    title:"Emails from Kyrgyzstan360", offer:"I’d like trip tips and tour offers by email. I can unsubscribe here at any time.",
    on:"You receive travel tips and tour offers. Unsubscribing will also stop the mini-guide series.",
    off:"You’ve unsubscribed.", subscribe:"Subscribe", unsubscribe:"Unsubscribe from newsletters",
    error:"We couldn’t check your subscription. Refresh this page or sign in again by email.",
    blocked:"To resubscribe, sign out and sign in with a new email link.",
  },
  fr: {
    title:"Les e-mails de Kyrgyzstan360", offer:"Je souhaite recevoir des conseils de voyage et des offres de circuits par e-mail. Je peux me désabonner ici à tout moment.",
    on:"Vous recevez nos conseils et nos offres. La désinscription arrête aussi les e-mails du mini-guide.",
    off:"Vous êtes désabonné.", subscribe:"M’abonner", unsubscribe:"Me désabonner des newsletters",
    error:"Impossible de vérifier l’abonnement. Actualisez la page ou reconnectez-vous par e-mail.",
    blocked:"Pour vous réabonner, déconnectez-vous et utilisez un nouveau lien reçu par e-mail.",
  },
  it: {
    title:"Email da Kyrgyzstan360", offer:"Desidero ricevere consigli di viaggio e offerte di tour via email. Posso annullare l’iscrizione qui in qualsiasi momento.",
    on:"Ricevi consigli e offerte. Se annulli l’iscrizione, anche le email della mini guida si fermeranno.",
    off:"Iscrizione annullata.", subscribe:"Iscrivimi", unsubscribe:"Annulla le iscrizioni",
    error:"Verifica non riuscita. Aggiorna la pagina o accedi di nuovo via email.",
    blocked:"Per iscriverti di nuovo, esci e accedi con un nuovo link ricevuto via email.",
  },
};

async function preference(action:"read"|"subscribe"|"unsubscribe") {
  const response=await fetch("/api/contact-preference",{
    method:"POST",headers:{"Content-Type":"application/json"},referrerPolicy:"origin",
    body:JSON.stringify({action}),signal:AbortSignal.timeout(9000),redirect:"error",
  });
  if (!response.ok) throw Error();
  return (await response.json()).status as string;
}

export default function Newsletter({lang}:{lang:keyof typeof copy}) {
  const [status,setStatus]=useState("loading");
  const [busy,setBusy]=useState(false);
  const text=copy[lang];
  useEffect(()=>{
    let active=true;
    // A newly confirmed account can arrive before the deferred CRM write.
    let retry:number|undefined;
    async function read(again:boolean) {
      const value=await preference("read").catch(()=>"unavailable");
      if(!active)return;
      if(again && value==="unavailable") retry=window.setTimeout(()=>void read(false),1800);
      else setStatus(value);
    }
    void read(true);
    return ()=>{active=false;window.clearTimeout(retry)};
  },[]);
  if(status==="loading")return null;
  const on=status==="subscribed";
  const message=status==="blocked"?text.blocked:status==="unavailable"?text.error:null;
  async function toggle(){
    if(busy)return;
    setBusy(true);
    setStatus(await preference(on?"unsubscribe":"subscribe").catch(()=>"unavailable"));
    setBusy(false);
  }
  return <section className="mt-reminder-status" aria-label={text.title}>
    <p role="status"><strong>{text.title}</strong><br/>
      {message || (on?text.on:(status==="unsubscribed"?text.off+" ":"")+text.offer)}
    </p>
    {!message && <button type="button" className="mt-link" disabled={busy} onClick={toggle}>
      {on?text.unsubscribe:text.subscribe}
    </button>}
  </section>;
}
