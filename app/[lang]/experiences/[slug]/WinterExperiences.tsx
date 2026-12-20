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
    <div className="winter-offer-copy"><span className="winter-offer-duration">{offer.duration}</span><h3><Link href={offer.href}>{offer.title}</Link></h3><p>{offer.description}</p><div className="winter-offer-price"><strong>{offer.price}</strong><span>{offer.priceLabel}</span></div>{offer.note&&<p className="winter-offer-note">{offer.note}</p>}<Link className="winter-offer-button" href={offer.href}>{ru?"Изучить тур":"Explore tour"}</Link><Link className="winter-offer-route" href={offer.href+"#tour-map"}>{ru?"Маршрут на карте":"Route on the map"}</Link></div>
  </article>;
}
export default function WinterExperiences({lang}:{lang:Locale}){
  const ru=lang==="ru",offers=winterOffers(lang);
  return <main className="winter-experiences experience-page">
    <header className="winter-experience-header"><div><Link href="/#styles" className="winter-experience-back">← {ru?"Все впечатления":"All experiences"}</Link><h1>{ru?"Зимние путешествия по Кыргызстану":"Winter tours in Kyrgyzstan"}</h1><p>{ru?"Горнолыжные выходные, фрирайд и внедорожные экспедиции в заснеженные горы. Выберите путешествие с готовой программой.":"Ski weekends, freeride and off-road expeditions into the snowy mountains. Choose your next trip."}</p><nav className="winter-experience-nav"><a href="#ski">{ru?"Лыжи и фрирайд":"Ski & freeride"}</a><a href="#expeditions">{ru?"Зимние экспедиции":"Winter expeditions"}</a></nav></div><figure><Image src="/winter/expedition/chairlift-snow.jpg" alt={ru?"Горнолыжный подъёмник в снежных горах Кыргызстана":"Ski lift in the snowy mountains of Kyrgyzstan"} fill priority sizes="(max-width: 760px) 100vw, 50vw"/></figure></header>
    <div className="winter-experience-catalog">
      <section id="ski"><h2>{ru?"Горнолыжные туры и фрирайд":"Ski tours & freeride"}</h2><div className="winter-offer-grid">{offers.filter(o=>o.category==="ski").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div></section>
      <section id="expeditions"><h2>{ru?"Зимние джип-экспедиции":"Winter 4×4 expeditions"}</h2><div className="winter-offer-grid">{offers.filter(o=>o.category==="expedition").map(o=><WinterCard key={o.href} offer={o} lang={lang}/>)}</div><p className="winter-expedition-note">{ru?"Для Кель-Суу и Энильчека требуется пограничный пропуск. Бронируйте минимум за две недели; маршрут зависит от погоды и дорожных условий.":"Kel-Suu and Enilchek require border permits. Book at least two weeks ahead; travel depends on weather and road conditions."}</p></section>
    </div>
    <FieldClips lang={lang} clips={winterClips} title={ru ? "Каракол и Жыргалан зимой" : "Winter in Karakol and Jyrgalan"} />
    <TripCallout
      heading={ru?"Хотите выехать в другие даты?":"Travelling on different dates?"}
      links={[{ label: ru?"Спланировать свой тур":"Plan my winter trip", href: "/plan-your-trip" }]}
    >
      <p>{ru?"Организуем индивидуальные зимние туры из Бишкека и Алматы по запросу. Согласуем маршрут, даты и состав группы.":"Private winter departures from Bishkek and Almaty are available on request. We’ll agree the route, dates and group size."}</p>
    </TripCallout>
  </main>;
}
