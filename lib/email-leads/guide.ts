import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { database } from "../travel-requests/database";
import type { Lead } from "./validation";

const giftRu = {"subject":"Ваш мини-гид «Кыргызстан за 2–3 дня»","body":"В приложенном PDF я собрал пять маршрутов из Бишкека. На два дня советую прогулку по городу и выезд к реке в Ала-Арче. Если есть третий день, выберите ночёвку в горах или поездку вокруг Иссык-Куля. Сохраните файл на телефоне, чтобы планы по дням были под рукой даже без связи. Хорошей поездки! Эмиль"};
const base = "https://www.kyrgyzstan360.com";
const sender = "Kyrgyzstan360 <travel@kyrgyzstan360.com>";
type Job = { id:string; subscriber:string; step:number; locale:string; attempts:number };
type Reader = { email:string; status:string; stop_key:string; confirmation:string|null; requested_at:string|null };

export async function enqueueGuide(data: Lead, optIn: boolean) {
  const {data:id,error} = await database().rpc("request_guide", {
    addr:data.email.toLowerCase(), lang:data.locale, page_path:data.page,
    tags:Object.fromEntries(data.campaign.map(pair=>pair.split("="))), opt_in:optIn
  });
  if (error) throw Error("Guide queue unavailable");
  return id as string|null;
}

export function canSend(job:Job, reader:Reader) {
  if (job.step===-1) return true;
  if (job.step===0) return reader.status==="pending" && reader.confirmation===job.id &&
    Date.parse(reader.requested_at || "") > Date.now()-48*3600000;
  return job.step>=1 && job.step<=4 && reader.status==="active";
}

export function message(job:Job, reader:Reader) {
  const ru = job.locale==="ru";
  const url = base+"/"+job.locale;
  const manage = base+"/api/guide?lang="+job.locale;
  const stop = manage+"&stop="+reader.stop_key;
  const guide = job.step===-1 || job.step===1;
  const [subject,body,cta,link] = (ru ? [
    ["Подтвердите подписку на Kyrgyzstan360", "Вы запросили мини-гид и три письма о путешествиях с предложениями Kyrgyzstan360. Подтвердите выбор в течение 48 часов. Если это были не вы, просто проигнорируйте письмо.", "Подтвердить подписку", manage+"&confirm="+job.id],
    [giftRu.subject, giftRu.body, "", ""],
    ["Из Оша к горным озёрам за 12 дней", "Даниэль из Швейцарии хотел засыпать на природе и проехать по горным перевалам. Мы встретились в Оше, загрузили снаряжение и отправились в путь. За 12 дней проехали около 3 000 км. В путевых заметках — фотографии стоянок и дорога к Сары-Челеку.", "Прочитать историю", url+"/journeys/12-days-kyrgyzstan"],
    ["Как выбрать маршрут по Кыргызстану", "Сколько дней хочется провести у озера, а сколько в дороге? Начните с этого вопроса. В полном гайдбуке Эмиля Закирова собраны маршруты на срок от 2 до 21 дня. Посмотрите примеры страниц на английском и выберите свой темп.", "Посмотреть гайдбук", url+"/guide-book"],
    ["Обсудим вашу поездку?", "Если уже знаете примерные даты, расскажите, сколько вас будет и какое место вы особенно хотите увидеть. Команда Kyrgyzstan360 поможет оценить время на переезды и предложит маршрут. Заявка не обязывает бронировать тур. Это последнее письмо серии.", "Обсудить маршрут", url+"/plan-your-trip"]
  ] : [
    ["Confirm your Kyrgyzstan360 subscription", "You requested a mini-guide and three more emails with a travel story and offers from Kyrgyzstan360. Please confirm within 48 hours. If you didn’t request this, ignore this email.", "Confirm subscription", manage+"&confirm="+job.id],
    ["Your mini-guide to Kyrgyzstan in 2–3 days", "I’ve attached a PDF with five itineraries from Bishkek. For two days, I’d explore the city and walk along the river in Ala-Archa. With a third day, you could spend a night in the mountains or drive around Issyk-Kul. Save the PDF on your phone so you can read the daily plans offline. Enjoy your trip! Emil", "", ""],
    ["From Osh to the mountain lakes in 12 days", "Daniel came from Switzerland looking for mountain passes and nights under the stars. We met in Osh, loaded our gear and drove nearly 3,000 km in 12 days. Our journal follows the road to Sary-Chelek, with photos from camp along the way.", "Read the story", url+"/journeys/12-days-kyrgyzstan"],
    ["How much time do you want by the lake?", "Before plotting stops, decide how many days you want by the water and how many on the road. Emil Zakirov’s guidebook covers trips from 2 to 21 days. Preview a few pages to find a pace that suits you.", "Preview the guidebook", url+"/guide-book"],
    ["Shall we plan your trip together?", "Tell us when you might visit, how many people are coming and one place you’d love to see. Our local team will help you estimate driving time and suggest a route. There’s no obligation to book. This is the last email in the series.", "Discuss a trip", url+"/plan-your-trip"]
  ])[guide ? 1 : job.step];
  const href=job.step>=2 ? link+"?utm_source=newsletter&utm_medium=email&utm_campaign=mini_guide&utm_content="+["story","guidebook","tour"][job.step-2] : link;
  const leave=ru?"Отписаться":"Unsubscribe";
  const button=(href:string,label:string)=>'<a style="color:white;background:#b65c20;padding:12px 18px;display:inline-block;border-radius:12px;text-decoration:none" href="'+href.replaceAll("&","&amp;")+'">'+label+'</a>';
  return {from:sender,to:[reader.email],subject,
    text:[subject,body,href && cta+" — "+href,"Kyrgyzstan360",leave+" — "+stop].filter(Boolean).join("\n\n"),
    html:'<div style="background:#fafbf8;color:#193832;font:16px/1.6 Arial,sans-serif;max-width:540px;margin:auto;padding:32px"><b style="letter-spacing:2px">KYRGYZSTAN360</b><h1 style="font-size:26px;line-height:1.2">'+subject+'</h1><p>'+body+'</p>'+(href?button(href,cta):'')+'<p style="margin-top:30px"><a style="color:#496660;font-size:14px" href="'+stop.replaceAll("&","&amp;")+'">'+leave+'</a></p></div>',
    headers:{"List-Unsubscribe":"<"+stop+">","List-Unsubscribe-Post":"List-Unsubscribe=One-Click"}
  };
}

export async function guideAttachment(locale: string) {
  const filename = locale === "ru" ? "Kyrgyzstan360-Mini-Guide-RU.pdf" : "Kyrgyzstan360-Mini-Guide-EN.pdf";
  const file = await readFile(join(process.cwd(), "lib/email-leads", filename));
  return { filename, content: file.toString("base64") };
}

async function send(job:Job) {
  const db=database();
  const guide=job.step===-1 || job.step===1;
  const attachments = guide ? [await guideAttachment(job.locale)] : undefined;
  const live=await db.from("guide_mail").select("guide_subscribers!inner(email,status,stop_key,confirmation,requested_at)")
    .eq("id",job.id).eq("cancelled",false).is("sent_at",null).maybeSingle();
  if (live.error) throw Error("Queue read");
  if (!live.data) return;
  const reader=live.data.guide_subscribers as unknown as Reader;
  if (!canSend(job,reader)) {
    await db.from("guide_mail").update({cancelled:true,due:null}).eq("id",job.id);
    return;
  }
  let mail=message(job,reader);
  if(job.step===3){
    const purchase=await db.from("book_orders").select("id").eq("email",reader.email).eq("mode","live").eq("state","paid").limit(1).maybeSingle();
    if(purchase.error)throw Error("Purchase lookup");
    if(purchase.data){
      const ru=job.locale==="ru";
      const subject=ru?"Как пользоваться гайдбуком в дороге":"Using your guidebook offline";
      const tip=ru?"Сохраните PDF в файлах телефона. Перед выездом откройте его без интернета и сделайте снимки экрана нужных участков карты.":"Save the PDF to your phone. Before leaving, open it offline and take screenshots of the map sections you need.";
      mail={...mail,subject,text:subject+"\n\n"+tip+"\n\n"+mail.text.split("\n\n").slice(-2).join("\n\n"),
        html:mail.html.replace(/<h1[\s\S]*?<p style="margin-top:/,"<h1>"+subject+"</h1><p>"+tip+'</p><p style="margin-top:')};
    }
  }
  const res=await fetch("https://api.resend.com/emails",{
    method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000),
    headers:{"Content-Type":"application/json",Authorization:"Bearer "+process.env.RESEND_API_KEY,"Idempotency-Key":"guide/"+job.id},
    body:JSON.stringify({...mail,attachments})
  });
  if (!res.ok) throw Error("Mail rejected");
  const {id}=await res.json();
  if (!id || (await db.rpc("finish_guide",{job:job.id,receipt:id})).error) throw Error("Mail receipt");
}

export async function deliverGuide(job:string|null) {
  if (process.env.VERCEL_ENV!=="production" || !process.env.RESEND_API_KEY || process.env.RESEND_FROM_EMAIL!==sender)
    throw Error("Guide mail unavailable");
  const {data,error}=await database().rpc("claim_guide",{job});
  if (error) throw Error("Queue unavailable");
  for (const item of data as Job[]) {
    try { await send(item); }
    catch { console.error("K360 guide attempt failed",item.step,item.attempts); }
    if (data.length>1) await new Promise(resolve=>setTimeout(resolve,600));
  }
  return data.length;
}
export async function dispatchGuide(id:string) {
  try { await deliverGuide(id); } catch { console.error("K360 guide queued"); }
}

// A single transaction for the site owner. Never connects the preview branch to live subscribers.
export async function deliverOwnerPreview(data: Lead, reference: string, deadline: AbortSignal) {
  const env = process.env;
  const recipient = env.TRIP_REQUEST_OPERATOR_EMAIL;
  const secret = env.TRIP_REQUEST_RATE_LIMIT_SECRET;
  if (env.VERCEL_ENV !== "preview" || env.VERCEL_GIT_COMMIT_REF !== "codex/travel-space-preview" ||
      Date.now() >= Date.parse("2026-12-21T13:00:00Z") || data.kind !== "mini-guide" ||
      !recipient || data.email.toLowerCase() !== recipient || data.locale !== "ru" ||
      data.page !== "/ru/guide-book" || !secret || !env.TRAVEL_RESEND_KEY || env.RESEND_FROM_EMAIL !== sender)
    throw Error("Owner delivery disabled");

  const { change, read } = await import("../travel/cloud");
  const { openAddress, sealAddress } = await import("../travel/trial");
  const { createHmac } = await import("node:crypto");
  const derive = (name: string) => createHmac("sha256",secret).update("guide-preview:v1:"+name).digest("hex");
  const id = derive("subscriber:"+recipient);
  const key = derive("address:"+id);
  const path = "guide-subscribers/"+id+".json";
  type Reader = {
    email: string; status: "guide_only"; locale: "ru"; source_page: string; created_at: string;
    mail: { step: -1; reference: string; receipt?: string; sent_at?: string };
  };
  const saved = await change<Reader>(path, old => old ?? {
    email: sealAddress(recipient,key,path), status:"guide_only", locale:"ru",
    source_page:data.page, created_at:new Date().toISOString(), mail:{step:-1, reference},
  }, 7);
  if (openAddress(saved.email,key,path)!==recipient || saved.status!=="guide_only") throw Error("Invalid subscriber");
  if (!saved.mail.receipt) {
    const pdf = await guideAttachment("ru");
    const sent = await fetch("https://api.resend.com/emails", {
      method:"POST", redirect:"error", cache:"no-store", signal:AbortSignal.any([deadline,AbortSignal.timeout(11000)]),
      headers:{"Content-Type":"application/json",Authorization:"Bearer "+env.TRAVEL_RESEND_KEY,
        "Idempotency-Key":"owner-guide-preview/"+id},
      body:JSON.stringify({from:sender,to:[recipient],subject:giftRu.subject,
        text:giftRu.body+"\n\nKyrgyzstan360 · Предпросмотр · "+saved.mail.reference, attachments:[pdf]})
    });
    if (!sent.ok) throw Error("Preview delivery declined");
    const { id:receipt } = await sent.json();
    if (typeof receipt!=="string" || !/^[a-f0-9-]{36}$/i.test(receipt)) throw Error("Missing receipt");
    await change<Reader>(path, old => {
      if (!old || old.email!==saved.email) throw Error("Missing subscriber");
      return {...old,mail:{...old.mail,receipt,sent_at:new Date().toISOString()}};
    }, 7);
  }
  const row = (await read<Reader>(path))?.value;
  if (!row?.mail.receipt || !row.mail.sent_at || openAddress(row.email,key,path)!==recipient ||
      row.status!=="guide_only" || row.mail.step!==-1 || row.locale!=="ru" || row.source_page!==data.page)
    throw Error("Subscriber verification failed");
  return { reference:row.mail.reference, replayed:true, previewReceipt:row.mail.reference };
}
