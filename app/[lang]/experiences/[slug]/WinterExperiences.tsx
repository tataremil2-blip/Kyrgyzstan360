import FieldClips from "../../FieldClips";
import { winterClips } from "@/lib/field-clips";
import TripCallout from "@/app/[lang]/TripCallout";
import Image from "next/image";
import Link from "@/app/LocalizedLink";
import {winterOffers,type WinterOffer} from "@/lib/winter-offers";
import type {Locale} from "@/lib/i18n";
import "./winter-experiences.css";

function WinterCard({offer,lang}:{offer:WinterOffer;lang:Locale}){
  const ru=lang==="ru";
  return <article className="winter-offer-card">
    <Link href={offer.href} className="winter-offer-photo" aria-label={offer.title}><Image src={offer.image} alt={offer.alt} style={{ objectPosition: offer.imagePosition }} fill sizes="(max-width: 660px) calc(100vw - 34px), (max-width: 980px) 50vw, 375px" /></Link>
    {(offer.imageNote||offer.imageCredit)&&<div className="winter-offer-credit">{offer.imageNote}{offer.imageCredit&&<> · <a href={offer.imageCredit.source} target="_blank" rel="noreferrer">{offer.imageCredit.author}</a> · <a href={offer.imageCredit.licenseUrl} target="_blank" rel="noreferrer">{offer.imageCredit.license}</a></>}</div>}
    <div className="winter-offer-copy"><span className="winter-offer-duration">{offer.duration}</span><h3><Link href={offer.href}>{offer.title}</Link></h3><p>{offer.description}</p><div className="winter-offer-price"><strong>{offer.price}</strong><span>{offer.priceLabel}</span></div>{offer.note&&<p className="winter-offer-note">{offer.note}</p>}<Link className="winter-offer-button" href={offer.href}>{lang === "fr" ? "Explorez la visite" : lang === "it" ? "Esplora il tour" : ru?"Изучить тур":"Explore tour"}</Link><Link className="winter-offer-route" href={offer.href+"#tour-map"}>{lang === "fr" ? "Itinéraire sur la carte" : lang === "it" ? "Percorso sulla mappa" : ru?"Маршрут на карте":"Route on the map"}</Link></div>
  </article>;
}
function KarkyraSnowmobiles() {
  return (
    <section id="karkyra" className="winter-karkyra" aria-labelledby="karkyra-title">
      <figure>
        <Image src="/winter/expedition/snowmobile-crossing.jpg" alt="A snowmobile crossing an open, snow-covered valley" fill sizes="(max-width: 760px) 100vw, (max-width: 1160px) 40vw, 460px" />
        <figcaption>From Emil’s winter trips</figcaption>
      </figure>
      <div className="winter-karkyra-copy">
        <span className="winter-offer-duration">Private trip idea · 2 nights · Price on request</span>
        <h2 id="karkyra-title">Snowmobile tours in Karkyra Valley</h2>
        <p>For a winter trip without skis, I’d stay in a heated yurt in Chaarkuduk Gorge. The camp offers snowmobile rides in winter. Give yourself a full day in the valley between the two long drives.</p>
        <ol>
          <li><strong>Day 1</strong> Follow the north shore of Issyk-Kul from Bishkek to Karkyra. Allow about eight hours, depending on the roads.</li>
          <li><strong>Day 2</strong> Take a snowmobile ride if conditions allow, or head out for a winter walk from camp.</li>
          <li><strong>Day 3</strong> Return to Bishkek after breakfast.</li>
        </ol>
        <p>Send me your dates, group size and how many people want to ride. I’ll check availability, ride length and the separate costs of the ride, transfers and yurt stay.</p>
        <div className="winter-karkyra-actions">
          <Link className="winter-offer-button" href={{
            pathname: "/plan-your-trip",
            query: { from: "/en/experiences/skiing-freeride", trip: "I’d like to plan a snowmobile ride in Karkyra Valley. Please check dates and prices for the ride, yurt stay and transfers." },
          }}>Ask Emil about Karkyra</Link>
          <Link className="winter-offer-route" href="/journeys/winter-adventures-kyrgyzstan">More ideas for non-skiers →</Link>
        </div>
      </div>
    </section>
  );
}

export default function WinterExperiences({lang}:{lang:Locale}){
  const ru=lang==="ru",offers=winterOffers(lang);
  return <main className="winter-experiences experience-page">
    <header className="winter-experience-header"><div><Link href="/#styles" className="winter-experience-back">← {lang === "fr" ? "Toutes les expériences" : lang === "it" ? "Tutte le esperienze" : ru?"Все впечатления":"All experiences"}</Link><h1>{lang === "fr" ? "Visites d’hiver au Kirghizistan" : lang === "it" ? "Escursioni invernali in Kirghizistan" : ru?"Зимние путешествия по Кыргызстану":"Winter tours in Kyrgyzstan"}</h1><p>{lang === "fr" ? "Les week-ends de ski, les expéditions freeride et hors route dans les montagnes enneigées. Choisissez votre prochain voyage." : lang === "it" ? "weekend sci, freeride e spedizioni fuoristrada nelle montagne nevose. Scegli il tuo prossimo viaggio." : ru?"Горнолыжные выходные, фрирайд и внедорожные экспедиции в заснеженные горы. Выберите путешествие с готовой программой.":"Spend a weekend on the pistes in Karakol, try cat skiing in Jyrgalan or ride a snowmobile in Karkyra. For a winter road trip, compare the routes to Enilchek and Kel-Suu."}</p><nav className="winter-experience-nav"><a href="#ski">{lang === "fr" ? "Ski & freeride" : lang === "it" ? "Sci &amp; freeride" : ru?"Лыжи и фрирайд":"Ski & freeride"}</a>{lang === "en" && <a href="#karkyra">Snowmobiling</a>}<a href="#expeditions">{lang === "fr" ? "Expéditions hivernales" : lang === "it" ? "spedizioni invernali" : ru?"Зимние экспедиции":"Winter expeditions"}</a></nav></div><figure><Image src="/winter/expedition/chairlift-snow.jpg" alt={lang === "fr" ? "Remontoir dans les montagnes enneigées du Kirghizistan" : lang === "it" ? "Ski lift sulle montagne innevate del Kirghizistan" : ru?"Горнолыжный подъёмник в снежных горах Кыргызстана":"Ski lift in the snowy mountains of Kyrgyzstan"} fill priority sizes="(max-width: 760px) 100vw, 50vw"/></figure></header>
    <div className="winter-experience-catalog">
      <section id="ski"><h2>{lang === "fr" ? "Ski et freeride" : lang === "it" ? "Escursioni e gite sci" : ru?"Горнолыжные туры и фрирайд":"Karakol ski holidays and cat skiing in Jyrgalan"}</h2>
        {lang === "en" && <p className="winter-ski-choice">
          For two days on groomed runs, choose a weekend from Bishkek or Almaty. The eight-day trip adds two planned snowcat days for experienced off-piste skiers and snowboarders, one near Karakol and one in Jyrgalan. Terrain depends on snow and weather.{" "}
          <Link href="/guides/karakol-jyrgalan-skiing">Compare the ski areas</Link> or <Link href="/journeys/freeride-in-jyrgalan">see how a cat skiing day works</Link>.
        </p>}
        <div className="winter-offer-grid">{offers.filter(o=>o.category==="ski").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div></section>
      {lang === "en" && <KarkyraSnowmobiles />}
      <section id="expeditions"><h2>{lang === "fr" ? "Expéditions d’hiver 4×4" : lang === "it" ? "Inverno 4×4 spedizioni" : ru?"Зимние джип-экспедиции":"Winter 4×4 expeditions"}</h2><div className="winter-offer-grid">{offers.filter(o=>o.category==="expedition").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div><p className="winter-expedition-note">{lang === "fr" ? "Kel-Suu et Enilchek ont besoin de permis frontaliers. Réservez au moins deux semaines à l’avance; les déplacements dépendent des conditions météorologiques et routières." : lang === "it" ? "Kel-Suu e Enilchek richiedono permessi di confine. Prenota almeno due settimane prima; il viaggio dipende dalle condizioni meteo e stradale." : ru?"Для Кель-Суу и Энильчека требуется пограничный пропуск. Бронируйте минимум за две недели; маршрут зависит от погоды и дорожных условий.":"Kel-Suu and Enilchek require border permits. Book at least two weeks ahead; travel depends on weather and road conditions."}</p></section>
    </div>
    <FieldClips lang={lang} clips={winterClips} title={lang === "fr" ? "L’hiver à Karakol et Jyrgalan" : lang === "it" ? "Inverno a Karakol e Jyrgalan" : ru ? "Каракол и Жыргалан зимой" : "Winter in Karakol and Jyrgalan"} />
    <TripCallout
      heading={lang === "fr" ? "Voyager à des dates différentes ?" : lang === "it" ? "Viaggiare in date diverse?" : ru?"Хотите выехать в другие даты?":"Travelling on different dates?"}
      links={[{ label: lang === "fr" ? "Prévoyez mon voyage d’hiver" : lang === "it" ? "Organizza il mio viaggio invernale" : ru?"Спланировать свой тур":"Plan my winter trip", href: "/plan-your-trip" }]}
    >
      <p>{lang === "fr" ? "Des départs d’hiver privés de Bichkek et Almaty sont disponibles sur demande. Nous sommes d’accord sur l’itinéraire, les dates et la taille du groupe." : lang === "it" ? "Su richiesta sono disponibili partenze invernali private da Bishkek e Almaty. Accetteremo il percorso, le date e le dimensioni del gruppo." : ru?"Организуем индивидуальные зимние туры из Бишкека и Алматы по запросу. Согласуем маршрут, даты и состав группы.":"Private winter departures from Bishkek and Almaty are available on request. We’ll agree the route, dates and group size."}</p>
    </TripCallout>
  </main>;
}
