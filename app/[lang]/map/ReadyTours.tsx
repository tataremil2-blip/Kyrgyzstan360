import type {ReactNode, SyntheticEvent} from "react";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import {dayHeading,tourStopIds} from "@/lib/trip-pdf/tour-program.mjs";
import tourRoutes from "@/lib/trip-pdf/tour-routes.json";
import selfDrive from "@/lib/travel/self-drive-loop.json";
import presets from "@/lib/travel/guest-routes.json";
import pricing from "@/lib/travel/tour-offers.json";
import "./tours.css";
import MapSheet from "./MapSheet";
import {routesTitle} from "./MapDock";

// Compact card titles. Tour details and booking keep the full published names.
const labels:Record<string,{ru:string;en:string;it:string; fr:string}>={
  "ski-weekend-bishkek":{ru:"Горнолыжные выходные из Бишкека",en:"Ski weekend from Bishkek", it: "Weekend sugli sci da Bishkek", fr: "Week-end de ski au départ de Bichkek"},
  "ski-weekend-almaty":{ru:"Горнолыжные выходные из Алматы",en:"Ski weekend from Almaty", it: "Weekend sugli sci da Almaty", fr: "Week-end de ski au départ d’Almaty"},
  "kel-suu-winter-expedition":{ru:"Зимняя экспедиция на Кель-Суу",en:"Frozen Lake Kel-Suu", it: "Il lago ghiacciato di Kel-Suu", fr: "Le lac gelé de Kel-Suu"},
  "enilchek-winter-expedition":{ru:"Энильчек и горячие источники",en:"Enilchek and the hot springs", it: "Enilchek e le sorgenti termali", fr: "Enilchek et ses sources chaudes"},
  individual:{ru:"Горы и озёра · индивидуальный тур",en:"Mountains and lakes · private tour", it: "Montagne e laghi · tour privato", fr: "Montagnes et lacs · circuit privé"},
  group:{ru:"Групповая экспедиция 4×4",en:"Group 4×4 expedition", it: "Spedizione di gruppo in 4×4", fr: "Expédition en groupe en 4×4"}
};

const summerPrograms=[
  {slug:"osh-to-bishkek",days:12,ru:"Из Оша в Бишкек",en:"Osh to Bishkek", it: "Da Osh a Bishkek", fr: "D’Och à Bichkek"},
  {slug:"central-asia-25-days",days:25,ru:"Центральная Азия · 4 страны",en:"Central Asia · 4 countries", it: "Asia centrale · 4 paesi", fr: "Asie centrale · 4 pays"},
];

const fullLoop=tourStopIds(selfDrive).join(",");
const originalLoop="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";

type Lang="ru" | "en" | "it" | "fr";
function RoadTip({lang,tip}:{lang:Lang;tip?:string}){
  return <p className="km-road-tip">{tip ?? (lang==="ru"
    ?"По грунтовым дорогам советуем проезжать не больше 200 км в день."
    :lang === "fr" ? "Sur les pistes non goudronnées, nous recommandons de ne pas dépasser 200 km par jour." : lang === "it" ? "Sulle strade sterrate consigliamo di percorrere al massimo 200 km al giorno." : "On unpaved roads, we recommend driving no more than 200 km a day.")}</p>;
}

export function Overnight({day,lang}:{day:TourRoute["days"][number];lang:Lang}){
  if(!day.booking)return <span className="km-stay-end">{day.overnight[lang]}</span>;
  return <a className="km-stay-link" href={day.booking} target="_blank" rel="noopener noreferrer">
    <span>{lang==="ru"?"Ночёвка":lang === "fr" ? "Hébergement" : lang === "it" ? "Pernottamento" : "Stay"} · {day.overnight[lang]}</span>
    <small>Booking.com <span aria-hidden="true">↗</span></small>
  </a>;
}

// The suggested nights never replace the traveller's stops, mileage or saved route.
export function TripPlanning({ids,lang}:{ids:string[];lang:Lang;name:(id:string)=>string}){
  if(ids.length<2)return null;
  const signature=ids.join(",");
  const original=signature===originalLoop;
  const ru=lang==="ru";
  return <>
    <RoadTip lang={lang}/>
    {(original||signature===fullLoop) && <details className="km-stays">
      <summary>{ru?"Где ночевать · 8 дней":lang === "fr" ? "Où dormir · 8 jours" : lang === "it" ? "Dove dormire · 8 giorni" : "Where to stay · 8 days"}</summary>
      {original && <p>{ru
        ?"Предлагаем добавить Нарын, Тосор и Каджи-Сай, а из Каракола съездить в Алтын-Арашан и обратно. Расстояния ниже учитывают эти заезды. Ваш маршрут на карте не изменится."
        :lang === "fr" ? "Nous vous conseillons d’ajouter Naryn, Tosor et Kaji-Sai, puis de faire un aller-retour à Altyn Arashan depuis Karakol. Les distances ci-dessous tiennent compte de ces étapes. Votre itinéraire sur la carte reste inchangé." : lang === "it" ? "Ti suggeriamo di aggiungere Naryn, Tosor e Kaji-Sai, poi di andare ad Altyn Arashan e tornare a Karakol in giornata. Le distanze qui sotto includono queste tappe. Il tuo itinerario sulla mappa resta invariato." : "We suggest adding Naryn, Tosor and Kaji-Sai, then taking a round trip to Altyn Arashan from Karakol. The distances below include these stops. Your map route stays unchanged."}</p>}
      <ol>{selfDrive.days.map((d,i)=><li key={i}>
        <strong>{ru?"День ":lang === "fr" ? "Jour " : lang === "it" ? "Giorno " : "Day "}{i+1} · {d.km}{ru?" км":lang === "fr" ? " km" : lang === "it" ? " km" : " km"}</strong>
        <div>{d.title[lang]}</div>
        <Overnight day={d} lang={lang}/>
      </li>)}</ol>
      <a className="km-stay-program" href={`/${lang}/tours/highland-loop`} target="_blank" rel="noopener noreferrer">
        {ru?"Другой вариант с гидом на 10 дней":lang === "fr" ? "Découvrir une variante de 10 jours avec guide" : lang === "it" ? "Scopri l’alternativa di 10 giorni con guida" : "Explore a 10-day alternative with a guide"} ↗
      </a>
    </details>}
  </>;
}
// On short screens the last heading can sit at the very bottom of the sheet.
function revealPrograms({currentTarget}:SyntheticEvent<HTMLDetailsElement>){
  if(currentTarget.open)currentTarget.scrollIntoView({block:"nearest",inline:"nearest"});
}

type Guide={id:string;ru:string;en:string;it:string; fr:string;days:{ids:string[]}[]};
type GuidebookMenu={
  published:Guide[];emil:Guide[];
  preview?:{route:Guide;programme?:ReactNode;show:()=>void};
};
type Props={lang:"ru" | "en" | "it" | "fr";tour?:TourRoute;day:number;selectDay:(n:number)=>void;
  choose:(id:string)=>void;close:()=>void;custom:()=>void;guidebook?:GuidebookMenu;itinerary?:ReactNode;pdf?:ReactNode;status:ReactNode;navigation?:ReactNode;
  applyPreset:(route:(typeof presets)[number])=>void;name:(id:string)=>string};
export default function ReadyTours({lang,tour,day,selectDay,choose,close,custom,guidebook,itinerary,pdf,status,navigation,applyPreset,name}:Props){
  const t=(en:string,ru:string, it: string, fr: string)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
  const season=(summer:boolean)=>summer?t("Summer tours","Летние туры", "Tour estivi", "Circuits d’été"):t("Winter tours","Зимние туры", "Tour invernali", "Circuits d’hiver");
  const summer=(r:TourRoute)=>["individual","group","highland-loop"].includes(r.id);
  const days=(n:number)=>new Intl.NumberFormat(lang,{style:"unit",unit:"day",unitDisplay:"long"}).format(n);
  const offer=tour?pricing[tour.id as keyof typeof pricing]?.[lang]:null;
  const highland=tour?.id==="highland-loop";
  const book=new URLSearchParams({trip:tour?.title[lang]||"",duration:String(tour?.days.length||0)});
  if(offer&&"source" in offer&&typeof offer.source==="string")book.set("source",offer.source);
  const title=routesTitle[lang];
  const preview=guidebook?.preview;
  const guide=preview?.route;
  const shortTrip=guide?.days.length===3 && guidebook?.published.some(g=>g.id===guide.id);
  const bookTitle=t("Guidebook routes","Маршруты из гайдбука", "Itinerari della guida", "Itinéraires du guide");
  const emilTitle=t("Emil’s routes","Маршруты Эмиля", "Gli itinerari di Emil", "Itinéraires d’Emil");
  const guideGroups=guidebook?[
    {title:bookTitle,routes:guidebook.published},
    {title:emilTitle,routes:guidebook.emil}
  ]:[];
  return <MapSheet className="ready-tours" lang={lang} label={tour?.title[lang]||guide?.[lang]||title}>
    <div className="ready-tours-header">
      {tour||guide?<button className="ready-tours-back" onClick={()=>choose("")}>
        <span aria-hidden="true">‹</span> {t("All routes","Все маршруты", "Tutti gli itinerari", "Tous les itinéraires")}
      </button>:<h2 id="km-tour-title">{title}</h2>}
      <button className="ready-tours-close" onClick={close} aria-label={t("Close routes","Закрыть маршруты", "Chiudi itinerari", "Fermer les itinéraires")}>×</button>
    </div>
    <div className={itinerary?"ready-tours-body km-body":"ready-tours-body"} key={tour?.id||guide?.id||"all"}>
      {preview?<>
        {itinerary??<>
        <h3 className="ready-tour-title">{preview.route[lang]}</h3>
        <p className="ready-tour-meta">{guideGroups.find(group=>group.routes.some(g=>g.id===preview.route.id))?.title} · {days(preview.route.days.length)}</p>
        </>}
        <div className="ready-tour-actions">
          <button className="ready-tour-cta" onClick={preview.show}>{t("Show on map","Показать на карте", "Mostra sulla mappa", "Voir sur la carte")}</button>
          {!itinerary&&pdf}
        </div>
        {preview.programme}
        {shortTrip && <div className="ready-tour-actions">
          <a className="ready-tour-cta" href={`/${lang}/plan-your-trip?bookRoute=${guide.id}`}>{t("Book this tour","Забронировать тур", "Prenota questo tour", "Réserver ce circuit")} →</a>
          <a className="ready-emil" target="_blank" rel="noopener noreferrer"
            href={"https://wa.me/996557444225?text="+encodeURIComponent(t("Hi Emil, I’d like to discuss a three-day trip · ","Эмиль, хочу обсудить поездку на три дня · ", "Ciao Emil, vorrei parlare di un viaggio di tre giorni · ", "Bonjour Emil, j’aimerais discuter d’un voyage de trois jours · ")+guide[lang])}>
            {t("Contact Emil on WhatsApp","Связаться с Эмилем в WhatsApp", "Contatta Emil su WhatsApp", "Contacter Emil sur WhatsApp")} ↗
          </a>
        </div>}
        {status}
      </>:!tour?<>
        {[true,false].map(s=><details className="ready-tours-group" onToggle={revealPrograms} key={String(s)}>
          <summary><h3>{season(s)}</h3></summary>
          {tourRoutes.filter(r=>summer(r)===s).map(r=><button className="ready-tour-row ready-commercial" key={r.id} onClick={()=>choose(r.id)}>
            <span className="ready-tour-row-name">{labels[r.id]?.[lang]??r.title[lang]}</span>
            <span className="ready-tour-row-duration">{days(r.days.length)}</span><span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
          {s && summerPrograms.map(program=><a key={program.slug} className="ready-tour-row ready-commercial"
            href={`/${lang}/tours/${program.slug}#program`} target="_blank" rel="noopener noreferrer">
            <span>
              <span className="ready-tour-row-name">{program[lang]}</span><br/>
              <small>{t("Itinerary opens in a new tab","Программа откроется в новой вкладке", "L’itinerario si apre in una nuova scheda", "L’itinéraire s’ouvre dans un nouvel onglet")}</small>
            </span>
            <span className="ready-tour-row-duration">{days(program.days)}</span><span className="ready-tour-chevron" aria-hidden="true">↗</span>
          </a>)}
        </details>)}
        <details className="ready-tours-group" onToggle={revealPrograms}>
          <summary><h3>{t("Our self-drive picks","Рекомендуем для самостоятельной поездки", "I nostri itinerari in autonomia", "Nos idées pour voyager en autonomie")}</h3></summary>
          {presets.filter(route=>route.recommended).map(route=><button key={route.id} className="ready-tour-row km-choice" onClick={()=>applyPreset(route)}>
            <span className="ready-tour-row-name">{route[lang]}</span>
            <span className="ready-tour-row-duration">{route.ids.map(name).join(" → ")}</span>
            <span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
        </details>
        {guideGroups.map(group=>group.routes.length>0&&<details className="ready-tours-group" onToggle={revealPrograms} key={group.title}>
          <summary><h3>{group.title}</h3></summary>
          {group.title===bookTitle && <p className="ready-guide-intro">{t(
            "Four ideas for three days from Emil. You can also ask him to plan a different route.",
            "На три дня есть много вариантов. Здесь четыре моих любимых маршрута. Напишите мне, если хотите другой. Эмиль", "Quattro idee di Emil per un viaggio di tre giorni. Puoi anche chiedergli di preparare un itinerario diverso.", "Emil vous propose quatre idées pour trois jours. Vous pouvez aussi lui demander de préparer un autre itinéraire."
          )}</p>}
          {group.routes.map(g=><button className="ready-tour-row ready-commercial" key={g.id} onClick={()=>choose(g.id)}>
            <span className="ready-tour-row-name">{g[lang]}</span>
            <span className="ready-tour-row-duration">{days(g.days.length)}</span><span className="ready-tour-chevron" aria-hidden="true">›</span>
          </button>)}
        </details>)}
        <button className="ready-tours-own" onClick={custom}>{t("Build my own route","Составить свой маршрут", "Crea il mio itinerario", "Créer mon itinéraire")}</button>
      </>:<>
        {itinerary??<>
        <h3 className="ready-tour-title">{tour.title[lang].replace(/ · \d+ (дней|days|giorni)$/u,"")}</h3>
        <p className="ready-tour-meta">{season(summer(tour))} · {days(tour.days.length)}</p>
        </>}
        {(tour.id==="group"||highland)&&offer&&<p className="ready-tour-meta">
          <strong>{offer.amount}</strong> · {offer.unit}
          {pdf&&<>. {t("The calculator estimates a separate trip along this route.", "Калькулятор считает расходы на отдельную поездку по этому маршруту.", "Il calcolatore stima il costo di un viaggio separato lungo questo itinerario.", "Le calculateur estime le coût d’un voyage distinct sur cet itinéraire.")}</>}
        </p>}
        <div className="ready-tour-actions">
          <a className="ready-tour-cta" href={"/"+lang+(tour.id==="winter-freeride"?"/winter-freeride":"/tours/"+tour.id)}>{t("Itinerary and prices","Программа и цены", "Itinerario e prezzi", "Programme et tarifs")}</a>
          {!itinerary&&(pdf ?? <a className="ready-tour-cta ready-request" href={"/"+lang+"/plan-your-trip?"+book}>{t("Request a booking","Оставить заявку", "Richiedi una prenotazione", "Demander une réservation")}</a>)}
        </div>
        {!itinerary&&<div className="ready-tour-days">
          {[-1,...tour.days.map((_,i)=>i)].map(i=><button key={i} aria-pressed={i===day} onClick={()=>selectDay(i)}>{i<0?t("Full route","Весь маршрут", "Itinerario completo", "Itinéraire complet"):t("Day ","День ", "Giorno ", "Jour ")+(i+1)}</button>)}
        </div>}
        {status}
        <RoadTip lang={lang} tip={highland?tour.notes[0]?.[lang]:undefined}/>
        {!itinerary&&tour.days.map((d,i)=>day<0||day===i?<article className="ready-tour-day" key={i}>
          <h4>{t("Day ","День ", "Giorno ", "Jour ")+(i+1)} · {dayHeading(d.title[lang])}</h4><p>{d.description[lang]}</p>
          {(d.booking || highland) && <Overnight day={d} lang={lang}/>}
        </article>:null)}
        {navigation}
        <div className="ready-tour-notes">{tour.notes.slice(highland?1:0).map((n,i)=><p key={i}>{n[lang]}</p>)}</div>
      </>}
    </div>
    {pdf&&offer&&<div className="ready-tour-booking">
      <div className="ready-tour-booking-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
      <a className="ready-tour-booking-cta" href={"/"+lang+"/plan-your-trip?"+book}>{t("Book this tour","Забронировать тур", "Prenota questo tour", "Réserver ce circuit")}</a>
      <p className="ready-tour-booking-note">{tour?.id==="group" ? t("We’ll confirm availability before you pay.", "До оплаты подтвердим наличие мест.", "Confermeremo la disponibilità prima del pagamento.", "Nous confirmerons la disponibilité avant le paiement.") : t("Dates and final price confirmed on request.","Даты и итоговая цена подтверждаются по запросу.", "Date e prezzo finale da confermare su richiesta.", "Dates et prix définitif sur demande.")}</p>
    </div>}
  </MapSheet>
}
