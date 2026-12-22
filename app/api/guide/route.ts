import { after } from "next/server";
import { database } from "@/lib/travel-requests/database";
import { dispatchGuide } from "@/lib/email-leads/guide";

export const maxDuration=60;

// Only render on a successful, single-use confirmation POST. Strip the ticket
// before loading Google. No tag is loaded on GET, replay, error or unsubscribe.
function confirmationTag(lang:string) {
  const id=process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return {html:"",policy:""};
  const nonce=crypto.randomUUID();
  const html=`<script nonce="${nonce}">
    try {
      history.replaceState(null,"","/${lang}/guide-book#confirmed");
      const choice=localStorage.getItem("kyrgyzstan360-cookie-consent-v3");
      if(choice==="accepted" || choice==="accepted-attribution"){
        window.dataLayer=window.dataLayer||[];
        function tag(){window.dataLayer.push(arguments)}
        const info={page_location:location.origin+"/${lang}/guide-book",page_referrer:"",page_title:"Kyrgyzstan360"};
        tag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
        tag("js",new Date());
        tag("set",info);
        tag("config","${id}",{...info,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
        tag("event","newsletter_confirmed",{...info,language:"${lang}",send_to:"${id}"});
        const script=document.createElement("script");
        script.referrerPolicy="no-referrer";
        script.src="https://www.googletagmanager.com/gtag/js?id=${id}";
        document.head.append(script);
      }
    } catch {}
  </script>`;
  return {html,policy:`; script-src 'nonce-${nonce}' https://www.googletagmanager.com; connect-src https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src https://*.google-analytics.com`};
}

async function action(request:Request,submit:boolean) {
  const query=new URL(request.url).searchParams;
  const requested=query.get("lang");
  const lang=requested==="ru" || requested==="it" || requested==="fr" ? requested : "en";
  const label=(ru:string,it:string,en:string,fr:string)=>lang==="ru"?ru:lang==="it"?it:lang==="fr"?fr:en;
  const stop=query.has("stop");
  const ticket=query.get(stop?"stop":"confirm");
  const title=stop?(label("Отписаться от рассылки", "Annulla l’iscrizione", "Unsubscribe", "Me désabonner")):(label("Подтвердить подписку", "Conferma l’iscrizione", "Confirm subscription", "Confirmer mon inscription"));
  function view(text:string,button=false,status=200) {
    const tag=submit && !stop && !button && status===200 ? confirmationTag(lang) : {html:"",policy:""};
    return new Response('<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kyrgyzstan360</title><style>body{background:#fafbf8;color:#193832;font:17px/1.5 system-ui;padding:6vw}main{max-width:530px;margin:8vh auto;background:#e5eee9;padding:clamp(20px,5vw,42px);border-radius:24px}button{background:#b65c20;color:white;padding:14px 20px;border:0;border-radius:14px;font:inherit;cursor:pointer}a{color:inherit}h1{font-size:26px}</style><main><b>KYRGYZSTAN360</b><h1>'+text+'</h1>'+
      (button?'<form method="post"><button>'+title+'</button></form>':'<a href="/'+lang+'/guide-book">'+(label("К гайдбуку", "Scopri la guida", "View the guidebook", "Découvrir le guide"))+'</a>')+'</main>'+tag.html+'</html>',{
      status,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"origin","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"+tag.policy}
    });
  }
  const invalid=()=>view(label("Ссылка недействительна, уже использована или устарела.", "Il link non è valido, è già stato usato o è scaduto.", "This link is invalid, already used or expired.", "Ce lien est invalide, a déjà été utilisé ou a expiré."),false,400);
  if (process.env.VERCEL_ENV!=="production" || !ticket || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket)) return invalid();
  if (!submit) return view(stop?(label("Остановить письма Kyrgyzstan360?", "Vuoi smettere di ricevere le email di Kyrgyzstan360?", "Stop emails from Kyrgyzstan360?", "Ne plus recevoir les e-mails de Kyrgyzstan360 ?")):(label("Получить мини-гид и три письма с историей и предложениями?", "Vuoi ricevere la miniguida e altre tre email con un racconto di viaggio e le nostre proposte?", "Get the mini-guide and three emails with a story and offers?", "Souhaitez-vous recevoir le mini-guide et trois autres e-mails avec un récit de voyage et nos offres ?")),true);
  if (!stop && request.headers.get("origin")!=="https://www.kyrgyzstan360.com") return invalid();
  try {
    const {data,error}=await database().rpc("guide_action",{ticket,stop_mail:stop});
    if (error) throw Error();
    if (!data) return invalid();
    if (!stop) after(()=>dispatchGuide(data));
    return view(stop?(label("Вы отписались. Письма серии остановлены.", "Iscrizione annullata. Non riceverai altre email di questa serie.", "You’ve unsubscribed. The series has stopped.", "Votre désabonnement est confirmé. Vous ne recevrez plus les e-mails de cette série.")):(label("Подписка подтверждена. Мини-гид придёт на почту.", "Iscrizione confermata. Riceverai la miniguida via email.", "Subscription confirmed. Your guide is on its way.", "Votre inscription est confirmée. Vous recevrez le mini-guide par e-mail.")));
  } catch { return view(label("Попробуйте ещё раз чуть позже.", "Riprova tra poco.", "Please try again shortly.", "Veuillez réessayer dans un instant."),true,503); }
}
export function GET(request:Request){return action(request,false);}
export function POST(request:Request){return action(request,true);}
