import { guideKgs, guideUsd } from "@/lib/payments/guide.mjs";
import Checkout from "./Checkout";
import {available} from "@/lib/payments/book";
import MiniGuide from "../MiniGuide";
import GuideEstimate from "../GuideEstimate";
import TripRequestForm from "../plan-your-trip/TripRequestForm";
import "../plan-your-trip/trip-request.css";
import { lang } from "next/root-params";
import { getTranslator } from "@/lib/server-translations";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import Image from "next/image";
import Link from "@/app/LocalizedLink";
import SectionPageNav from "../SectionPageNav";
import { guideBookProduct as product } from "./product";
import "./guide-book.css";
import "./guide-book-typography.css";

const highlights=[["01","PLAN WITH CONFIDENCE","Start an independent journey with practical context shaped by real time on the road."],["02","GO BEYOND THE OBVIOUS","Find places, roads and mountain atmosphere that make a self-led route feel personal."],["03","TRAVEL YOUR OWN WAY","Keep the freedom to choose your pace with better local knowledge."]];
async function Title({eyebrow,children,accent}:{eyebrow:string;children:React.ReactNode;accent:string}){
  const translate = await getTranslator();return <div className="guide-title"><p className="eyebrow">{translate(eyebrow)}</p><h2>{translate(children)}<br/>{translate(accent)}</h2></div>}
export default async function GuideBookPage(){
  const translate = await getTranslator();
  const live=await available();
  const ru = (await lang()) === "ru";
  const copy = (english: string, russian: string) => ru ? russian : english;
  const route = ru ? ["Бишкек", "Чуйская область", "Нарынская область", "Иссык-Кульская область"] : ["Bishkek", "Chuy", "Naryn", "Issyk-Kul"];
  const faqs = [
    [copy("What do I get?", "Что я получу?"), copy("A 72-page PDF in English by Emil Zakirov. Save it on your phone for offline reading.", "PDF на английском языке, 72 страницы. Автор — Эмиль Закиров. Файл можно сохранить на телефон и читать без интернета.")],
    [copy("Is this a guided tour?", "Это тур с гидом?"), copy("This guide is for independent travel. Pick one of nine itineraries or combine stops to build your own.", "Это путеводитель для самостоятельного путешествия. Выберите один из девяти маршрутов или составьте свой из отдельных остановок.")],
    live ? [copy("How do I get the PDF?", "Как получить PDF?"),copy("Pay in KGS on Freedom Pay. We email a private download link valid for 7 days after payment confirmation.", "Оплатите в сомах на странице Freedom Pay. После подтверждения оплаты пришлём на почту личную ссылку на 7 дней.")] :
    [copy("Can I buy it now?", "Можно купить книгу сейчас?"), copy("Leave your email above to hear when sales open. If you need help with a previous purchase, contact us with your order number.", "Оставьте email выше, и мы сообщим о начале продаж. Если нужна помощь с прежней покупкой, напишите нам и укажите номер заказа.")],
  ];
  const inside=[["01","PLACES","Major destinations plus lesser-known locations worth adding to your route."],["02","ROADS & ACCESS","How to get there, what to expect from the road and where additional preparation may be required."],["03",copy("ITINERARIES","МАРШРУТЫ"),copy("Adapt nine suggested itineraries to your schedule.","Подстройте девять предложенных маршрутов под свои даты.")],["04","WHERE TO STAY","Yurt camps, guesthouses, camping options and practical accommodation recommendations."],["05","LOCAL KNOWLEDGE","Practical information about permits, fuel, cash, connectivity and seasonal access."],["06","EMIL RECOMMENDS","Personal routes, viewpoints, stops and places I would recommend to friends."]];
  const practical=[["ROAD CONDITIONS","Practical notes about mountain roads and difficult sections."],["BORDER PERMITS","Information about destinations where border-zone permits may be required."],["WHERE TO STAY","Local accommodation, yurt camps and camping information."],["LOCAL TIPS","When to arrive, what not to miss and personal recommendations."],[copy("SEASONS","СЕЗОНЫ"),copy("When to visit and how weather affects your plans.","Когда ехать и как погода влияет на ваши планы.")],["TRAVEL PRACTICALITIES","Fuel, cash, weather, clothing and connectivity considerations."]];
  return <main className="guide-page">
<header className="guide-header"><Link className="brand" href="/">KYRGYZSTAN<span>360</span></Link><Link href="/#explore">{translate("← ALL ADVENTURES")}</Link></header>
<section className="guide-hero" id="overview"><Image src="/guide-book-hiker-map.png" alt={translate("Traveller looking at a map in the mountains of Kyrgyzstan")} fill priority sizes="100vw"/><div/><div className="guide-hero-copy"><p>{translate("KYRGYZSTAN GUIDE BOOK")}</p><h1>{translate("Make the")}<br/><em>{translate("route yours.")}</em></h1><span>{translate("A personal guide book for travellers who want to explore Kyrgyzstan independently, with local perspective before the journey begins.")}</span><LocalizedAnchor href="#purchase">{live ? copy("BUY FOR " + product.price + " ↓","КУПИТЬ ЗА " + product.priceRu + " ↓") : copy("NOTIFY ME WHEN AVAILABLE ↓","СООБЩИТЬ О СТАРТЕ ПРОДАЖ ↓")}</LocalizedAnchor></div></section>
<SectionPageNav label={translate("Guide book sections")} items={[{href:"#why",label:"Why this guide"},{href:"#inside",label:"Inside"},{href:"#edition",label:"Edition"},{href:"#purchase",label:copy("Availability","Доступность")}]}/>
<section className="guide-story" id="why"><div className="guide-photo"><Image src="/founder-kyrgyzstan.jpg" alt={translate("Kyrgyzstan360 founder travelling in Kyrgyzstan")} fill sizes="(max-width:800px) calc(100vw - 34px),42vw"/></div><div><Title eyebrow={translate("WHY THIS GUIDE")} accent={translate("Written from here")}>{translate("Not written")}<br/>{translate("after a trip")}</Title><div className="guide-copy"><p>{translate("Many travel guides are written by travellers who spend a few weeks or months in Kyrgyzstan, collect their notes and move on.")}</p><p>{translate("I live here.")}</p><p>{translate("I travel these roads, explore new routes and return to these places throughout the year. I see when roads change, when new places open, when access becomes difficult and when destinations that were once unknown begin appearing on the tourist map.")}</p><p>{translate("This guide is built from local experience — and it keeps evolving with it.")}</p></div></div></section>
<section className="guide-route-intro"><Title eyebrow={translate("GO WITH A PLAN")} accent={translate("Your pace")}>{translate("Your route")}</Title><p>{translate("Created for curious travellers who want the space to make Kyrgyzstan their own, while starting with a guide shaped by real time on the road.")}</p></section><section className="guide-highlights">{translate(highlights.map(([n,t,c])=><article key={n}><b>{translate(n)}</b><h3>{translate(t)}</h3><p>{translate(c)}</p></article>))}</section>
<section className="guide-updated"><div><Title eyebrow={translate("BUILT TO STAY CURRENT")} accent={translate("Updated from the road")}>{translate("A guide that")}<br/>{translate("doesn't get old")}</Title><div className="guide-copy"><p>{translate("Kyrgyzstan changes quickly.")}</p><p>{translate("Roads improve. Mountain routes close and reopen. New guesthouses, yurt camps and experiences appear every season.")}</p><p>{translate("That's why this isn't a guide I wrote once and forgot about.")}</p><p>{translate("I keep improving it with new roads, places, practical information and discoveries from my own travels across Kyrgyzstan.")}</p></div></div><div className="guide-status"><span>{translate("CURRENT EDITION")}</span><strong>{translate(product.updateYear)}</strong><small>{translate("UPDATED REGULARLY")}</small></div></section>
<section className="guide-inside" id="inside"><Title eyebrow={translate("INSIDE THE GUIDE")} accent={translate("Nothing you don't")}>{translate("Everything you need")}</Title><div className="guide-grid">{translate(inside.map(([n,t,c])=><article key={n}><span>{translate(n)}</span><h3>{translate(t)}</h3><p>{translate(c)}</p></article>))}</div></section>
<section className="guide-edition" id="edition">
  <div>
    <Title eyebrow={translate("CURRENT EDITION")} accent={copy("Nine itineraries", "Девять маршрутов")}>{copy("Four areas", "Четыре направления")}</Title>
    <div className="guide-copy"><p>{copy("From Osh Bazaar in Bishkek to the shores of Issyk-Kul, choose your stops and compare routes for 12, 14 or 21 days.", "От Ошского рынка в Бишкеке до берегов Иссык-Куля. Выберите остановки и сравните варианты поездок на 12, 14 или 21 день.")}</p></div>
  </div><ol>{translate(route.map((place,i)=><li key={place}><span>{translate(String(i+1).padStart(2,"0"))}</span>{translate(place)}</li>))}</ol></section>
<section className="guide-practical"><Title eyebrow={translate("MORE THAN A MAP")} accent={translate("The details matter")}>{translate("Know before")}<br/>{translate("you go")}</Title><div className="guide-grid">{translate(practical.map(([t,c])=><article key={t}><h3>{translate(t)}</h3><p>{translate(c)}</p></article>))}</div></section>
<section className="book-excerpt" id="sample">
  <Title eyebrow={copy("SAMPLE PAGES","ФРАГМЕНТ КНИГИ")} accent={copy("inside","внутри")}>{copy("Take a look","Что")}</Title>
  <div>{[
    ["contents", copy("Contents","Содержание")],
    ["regions", copy("Regions","Регионы")],
    ["p7", copy("Seasons and altitude","Сезоны и высота")],
    ["p8", copy("Getting around","Транспорт")],
    ["p13", copy("Bishkek","Бишкек")],
    ["itinerary", copy("Sample itinerary","Пример маршрута")],
  ].map(([id, label]) => <a key={id} href={"/guidebook-sample/" + id + ".png"} target="_blank" rel="noopener noreferrer">
    <Image src={"/guidebook-sample/" + id + ".png"} width={778} height={1100} alt="" sizes="(max-width: 700px) 70vw, 260px" />
    {label} ↗
  </a>)}</div>
</section>
<section className="guide-purchase" id="purchase">
  <Image src="/guide-2027.webp" alt={product.name} width={1024} height={1024} sizes="(max-width:800px) 90vw, 500px" style={{width:"100%",height:"auto"}}/>
  <div className="guide-product">
    <span>Emil Zakirov</span>
    <strong>{product.name}</strong>
    <p>{copy("72 pages · PDF in English", "72 страницы · PDF на английском языке")}</p>
    <b>{guideKgs(ru)} <span className="book-usd">{guideUsd}</span></b>
    <div className="book-estimate"><GuideEstimate /></div>
    <p>{copy("For personal use. After full payment, save the PDF from your private email link within 7 days. Contact us for a replacement link.", "Для личного использования. После оплаты скачайте PDF по ссылке из письма в течение 7 дней. Если срок истёк, напишите нам.")}</p>
    {live ? <Checkout lang={ru?"ru":"en"}/> : <TripRequestForm locale={ru ? "ru" : "en"} waitlist />}
    <LocalizedAnchor className="guide-terms" href="/terms#guide">{copy("Payment and refunds", "Оплата и возврат")}</LocalizedAnchor>
  </div>
</section>
    <MiniGuide />
<section className="guide-faq"><Title eyebrow={translate("QUESTIONS")} accent={translate("Good to know")}>{translate("Before you go")}</Title><div>{translate(faqs.map(([q,a])=><details key={q}><summary>{translate(q)}<span>+</span></summary><p>{translate(a)}</p></details>))}</div></section>
</main>}