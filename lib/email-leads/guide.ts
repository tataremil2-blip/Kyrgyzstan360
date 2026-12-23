import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { database } from "../travel-requests/database";
import type { Lead } from "./validation";

const base = "https://www.kyrgyzstan360.com";
const sender = "Kyrgyzstan360 <travel@kyrgyzstan360.com>";
type Job = { id:string; subscriber:string; step:number; locale:string; attempts:number };
type Reader = { email:string; status:string; stop_key:string; confirmation:string|null; requested_at:string|null };

export async function enqueueGuide(data: Lead, optIn: boolean, attribution?: Record<string,string|boolean>) {
  const {data:id,error} = await database().rpc("request_guide", {
    addr:data.email.toLowerCase(), lang:data.locale, page_path:data.page,
    tags:{...Object.fromEntries(data.campaign.map(pair=>pair.split("="))), ...attribution}, opt_in:optIn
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
    ["Ваш мини-гид «Кыргызстан за 2–3 дня»", "В приложенном PDF я собрал пять маршрутов из Бишкека. На два дня советую прогулку по городу и выезд к реке в Ала-Арче. Если есть третий день, выберите ночёвку в горах или поездку вокруг Иссык-Куля. Сохраните файл на телефоне, чтобы планы по дням были под рукой даже без связи. Хорошей поездки! Эмиль", "", ""],
    ["Из Оша к горным озёрам за 12 дней", "Даниэль из Швейцарии хотел засыпать на природе и проехать по горным перевалам. Мы встретились в Оше, загрузили снаряжение и отправились в путь. За 12 дней проехали около 3 000 км. В путевых заметках — фотографии стоянок и дорога к Сары-Челеку.", "Прочитать историю", url+"/journeys/12-days-kyrgyzstan"],
    ["Как выбрать маршрут по Кыргызстану", "Сколько дней хочется провести у озера, а сколько в дороге? Начните с этого вопроса. В полном гайдбуке Эмиля Закирова собраны маршруты на срок от 2 до 21 дня. Посмотрите примеры страниц на английском и выберите свой темп.", "Посмотреть гайдбук", url+"/guide-book"],
    ["Обсудим вашу поездку?", "Если уже знаете примерные даты, расскажите, сколько вас будет и какое место вы особенно хотите увидеть. Команда Kyrgyzstan360 поможет оценить время на переезды и предложит маршрут. Заявка не обязывает бронировать тур. Это последнее письмо серии.", "Обсудить маршрут", url+"/plan-your-trip"]
  ] : job.locale==="fr" ? [
    ["Confirmez votre inscription à Kyrgyzstan360", "Vous avez demandé le mini-guide et trois autres e-mails avec un récit de voyage et les offres de Kyrgyzstan360. Confirmez votre inscription dans les 48 heures. Si vous n’êtes pas à l’origine de cette demande, ignorez cet e-mail.", "Confirmer mon inscription", manage+"&confirm="+job.id],
    ["Votre mini-guide du Kirghizistan en 2–3 jours", "Dans le PDF ci-joint, je vous propose cinq itinéraires au départ de Bichkek. En deux jours, je vous conseille de découvrir la ville puis de vous promener au bord de la rivière à Ala-Archa. Avec un jour de plus, vous pouvez dormir en montagne ou faire le tour du lac Issyk-Koul. Enregistrez le PDF sur votre téléphone pour consulter le programme même sans connexion. Bon voyage ! Emil", "", ""],
    ["D’Och aux lacs de montagne en 12 jours", "Daniel est venu de Suisse pour franchir des cols et passer la nuit à la belle étoile. Nous nous sommes retrouvés à Och, avons chargé le matériel et parcouru près de 3 000 km en 12 jours. Dans notre carnet de voyage, suivez la route de Sary-Tchelek et découvrez nos bivouacs en images.", "Lire le récit", url+"/journeys/12-days-kyrgyzstan"],
    ["Combien de temps voulez-vous passer au bord du lac ?", "Avant de choisir vos étapes, décidez du nombre de jours que vous souhaitez passer au bord de l’eau et sur la route. Dans son guide, Emil Zakirov propose des itinéraires de 2 à 21 jours. Feuilletez quelques pages pour trouver le rythme qui vous convient.", "Feuilleter le guide", url+"/guide-book"],
    ["Et si nous préparions votre voyage ensemble ?", "Indiquez-nous vos dates, le nombre de voyageurs et un lieu que vous aimeriez absolument visiter. Notre équipe locale vous aidera à estimer les temps de trajet et vous proposera un itinéraire, sans obligation de réserver. C’est le dernier e-mail de cette série.", "Parler de mon voyage", url+"/plan-your-trip"]
  ] : job.locale==="it" ? [
    ["Conferma l’iscrizione a Kyrgyzstan360", "Hai richiesto la miniguida e altre tre email con un racconto di viaggio e le proposte di Kyrgyzstan360. Conferma l’iscrizione entro 48 ore. Se non hai fatto tu la richiesta, ignora questa email.", "Conferma l’iscrizione", manage+"&confirm="+job.id],
    ["La tua miniguida al Kirghizistan in 2–3 giorni", "Nel PDF allegato trovi cinque itinerari con partenza da Bishkek. In due giorni ti consiglio di esplorare la città e passeggiare lungo il fiume ad Ala-Archa. Se hai un giorno in più, puoi dormire in montagna o fare il giro del lago Issyk-Kul. Salva il PDF sul telefono per consultare il programma anche senza connessione. Buon viaggio! Emil", "", ""],
    ["Da Osh ai laghi di montagna in 12 giorni", "Daniel è arrivato dalla Svizzera con il desiderio di attraversare i passi di montagna e dormire sotto le stelle. Ci siamo incontrati a Osh, abbiamo caricato l’attrezzatura e in 12 giorni abbiamo percorso quasi 3.000 km. Nel diario di viaggio trovi la strada per Sary-Chelek e le foto dei nostri accampamenti.", "Leggi il racconto", url+"/journeys/12-days-kyrgyzstan"],
    ["Quanto tempo vuoi trascorrere al lago?", "Prima di scegliere le tappe, decidi quanti giorni vuoi passare in riva al lago e quanti in viaggio. Nella guida di Emil Zakirov trovi itinerari da 2 a 21 giorni. Sfoglia l’anteprima per capire quale ritmo fa per te.", "Sfoglia la guida", url+"/guide-book"],
    ["Organizziamo insieme il tuo viaggio?", "Scrivici quando vorresti partire, quante persone viaggeranno con te e quale luogo vorresti assolutamente vedere. Ti aiuteremo a stimare i tempi di percorrenza e ti proporremo un itinerario, senza impegno di prenotazione. Questa è l’ultima email della serie.", "Parliamo del viaggio", url+"/plan-your-trip"]
  ] : [
    ["Confirm your Kyrgyzstan360 subscription", "You requested a mini-guide and three more emails with a travel story and offers from Kyrgyzstan360. Please confirm within 48 hours. If you didn’t request this, ignore this email.", "Confirm subscription", manage+"&confirm="+job.id],
    ["Your mini-guide to Kyrgyzstan in 2–3 days", "I’ve attached a PDF with five itineraries from Bishkek. For two days, I’d explore the city and walk along the river in Ala-Archa. With a third day, you could spend a night in the mountains or drive around Issyk-Kul. Save the PDF on your phone so you can read the daily plans offline. Enjoy your trip! Emil", "", ""],
    ["From Osh to the mountain lakes in 12 days", "Daniel came from Switzerland looking for mountain passes and nights under the stars. We met in Osh, loaded our gear and drove nearly 3,000 km in 12 days. Our journal follows the road to Sary-Chelek, with photos from camp along the way.", "Read the story", url+"/journeys/12-days-kyrgyzstan"],
    ["How much time do you want by the lake?", "Before plotting stops, decide how many days you want by the water and how many on the road. Emil Zakirov’s guidebook covers trips from 2 to 21 days. Preview a few pages to find a pace that suits you.", "Preview the guidebook", url+"/guide-book"],
    ["Shall we plan your trip together?", "Tell us when you might visit, how many people are coming and one place you’d love to see. Our local team will help you estimate driving time and suggest a route. There’s no obligation to book. This is the last email in the series.", "Discuss a trip", url+"/plan-your-trip"]
  ])[guide ? 1 : job.step];
  const href=job.step>=2 ? link+"?utm_source=newsletter&utm_medium=email&utm_campaign=mini_guide&utm_content="+["story","guidebook","tour"][job.step-2] : link;
  const leave=ru?"Отписаться":job.locale==="it"?"Annulla l’iscrizione":job.locale==="fr"?"Me désabonner":"Unsubscribe";
  const button=(href:string,label:string)=>'<a style="color:white;background:#b65c20;padding:12px 18px;display:inline-block;border-radius:12px;text-decoration:none" href="'+href.replaceAll("&","&amp;")+'">'+label+'</a>';
  return {from:sender,to:[reader.email],subject,
    text:[subject,body,href && cta+" — "+href,"Kyrgyzstan360",leave+" — "+stop].filter(Boolean).join("\n\n"),
    html:'<div style="background:#fafbf8;color:#193832;font:16px/1.6 Arial,sans-serif;max-width:540px;margin:auto;padding:32px"><b style="letter-spacing:2px">KYRGYZSTAN360</b><h1 style="font-size:26px;line-height:1.2">'+subject+'</h1><p>'+body+'</p>'+(href?button(href,cta):'')+'<p style="margin-top:30px"><a style="color:#496660;font-size:14px" href="'+stop.replaceAll("&","&amp;")+'">'+leave+'</a></p></div>',
    headers:{"List-Unsubscribe":"<"+stop+">","List-Unsubscribe-Post":"List-Unsubscribe=One-Click"}
  };
}

export async function guideAttachment(locale: string) {
  const edition = locale === "ru" ? "RU" : locale === "it" ? "IT" : locale === "fr" ? "FR" : "EN";
  const filename = `Kyrgyzstan360-Mini-Guide-${edition}.pdf`;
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
      const subject=ru?"Как пользоваться гайдбуком в дороге":job.locale==="it"?"Come usare la guida offline":job.locale==="fr"?"Comment consulter votre guide hors connexion":"Using your guidebook offline";
      const tip=ru?"Сохраните PDF в файлах телефона. Перед выездом откройте его без интернета и сделайте снимки экрана нужных участков карты.":job.locale==="it"?"Salva il PDF sul telefono. Prima di partire, aprilo senza connessione e fai degli screenshot delle zone della mappa che ti servono.":job.locale==="fr"?"Enregistrez le PDF sur votre téléphone. Avant de partir, vérifiez qu’il s’ouvre sans connexion et faites des captures d’écran des portions de carte dont vous aurez besoin.":"Save the PDF to your phone. Before leaving, open it offline and take screenshots of the map sections you need.";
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
