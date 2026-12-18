import { after } from "next/server";
import { database } from "@/lib/travel-requests/database";
import { dispatchGuide } from "@/lib/email-leads/guide";

export const maxDuration=60;

async function action(request:Request,submit:boolean) {
  const query=new URL(request.url).searchParams;
  const ru=query.get("lang")==="ru";
  const lang=ru?"ru":"en";
  const stop=query.has("stop");
  const ticket=query.get(stop?"stop":"confirm");
  const title=stop?(ru?"Отписаться от рассылки":"Unsubscribe"):(ru?"Подтвердить подписку":"Confirm subscription");
  function view(text:string,button=false,status=200) {
    return new Response('<!doctype html><html lang="'+lang+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Kyrgyzstan360</title><style>body{background:#fafbf8;color:#193832;font:17px/1.5 system-ui;padding:6vw}main{max-width:530px;margin:8vh auto;background:#e5eee9;padding:clamp(20px,5vw,42px);border-radius:24px}button{background:#b65c20;color:white;padding:14px 20px;border:0;border-radius:14px;font:inherit;cursor:pointer}a{color:inherit}h1{font-size:26px}</style><main><b>KYRGYZSTAN360</b><h1>'+text+'</h1>'+
      (button?'<form method="post"><button>'+title+'</button></form>':'<a href="/'+lang+'/guide-book">'+(ru?"К гайдбуку":"View the guidebook")+'</a>')+'</main></html>',{
      status,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"same-origin","Content-Security-Policy":"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"}
    });
  }
  const invalid=()=>view(ru?"Ссылка недействительна, уже использована или устарела.":"This link is invalid, already used or expired.",false,400);
  if (process.env.VERCEL_ENV!=="production" || !ticket || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(ticket)) return invalid();
  if (!submit) return view(stop?(ru?"Остановить письма Kyrgyzstan360?":"Stop emails from Kyrgyzstan360?"):(ru?"Получить мини-гид и три письма с историей и предложениями?":"Get the mini-guide and three emails with a story and offers?"),true);
  if (!stop && request.headers.get("origin")!=="https://www.kyrgyzstan360.com") return invalid();
  try {
    const {data,error}=await database().rpc("guide_action",{ticket,stop_mail:stop});
    if (error) throw Error();
    if (!data) return invalid();
    if (!stop) after(()=>dispatchGuide(data));
    return view(stop?(ru?"Вы отписались. Письма серии остановлены.":"You’ve unsubscribed. The series has stopped."):(ru?"Подписка подтверждена. Мини-гид придёт на почту.":"Subscription confirmed. Your guide is on its way."));
  } catch { return view(ru?"Попробуйте ещё раз чуть позже.":"Please try again shortly.",true,503); }
}
export function GET(request:Request){return action(request,false);}
export function POST(request:Request){return action(request,true);}
