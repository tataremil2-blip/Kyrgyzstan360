import BackButton from "../BackButton";
import Messengers from "../Messengers";
import TripCallout from "@/app/[lang]/TripCallout";
import TourPaymentNote from "../TourPaymentNote";
import SiteMark from "@/app/[lang]/SiteMark";
import TourRouteMap from "../TourRouteMap";
import {getTourRoute} from "@/lib/trip-pdf/tour-routes";
import Image from "next/image";
import Link from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import HomeNavLinks from "../HomeNavLinks";
import MobileNav from "../MobileNav";
import type { Locale } from "@/lib/i18n";
import { enilchekWinterCopy, enilchekWinterPhotos, enilchekPhotoCredit, enilchekWinterSlug } from "@/lib/enilchek-winter";
import "../phase4-home.css";
import "../winter-freeride/winter-tour.css";
import "./ski-weekend.css";
import "./kel-suu-winter.css";

export default function EnilchekWinter({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  const t = enilchekWinterCopy(lang);
  const cta = lang === "fr" ? "Organiser cette expédition" : lang === "it" ? "Invia una richiesta" : ru ? "Запросить экспедицию" : "Request expedition";
  const plan = { pathname: "/plan-your-trip", query: { from: "/" + lang + "/tours/" + enilchekWinterSlug, source: enilchekWinterSlug, duration: "3", trip: t.context } };
  return <main className="winter-page ski-weekend kel-suu-winter">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Navigazione principale" : ru ? "Навигация" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href={plan}>{cta}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={lang === "fr" ? "Navigation mobile" : lang === "it" ? "Menu mobile" : ru ? "Мобильная навигация" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={plan}>{cta}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell">
      <nav className="winter-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Путь" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/tours">{lang === "fr" ? "Circuits" : lang === "it" ? "Tour" : ru ? "Туры" : "Tours"}</Link><span>/</span><span>{ru ? "Энильчек" : "Enilchek"}</span></nav>
      <header className="winter-heading ski-weekend-heading"><h1>{t.title}</h1><p>{t.subtitle}</p>
        <dl><div><dt>{lang === "fr" ? "Durée" : lang === "it" ? "Durata" : ru ? "Продолжительность" : "Duration"}</dt><dd>{t.duration}</dd></div><div><dt>{lang === "fr" ? "Difficulté" : lang === "it" ? "Difficoltà" : ru ? "Уровень сложности" : "Difficulty"}</dt><dd>{t.difficulty}</dd></div><div><dt>{lang === "fr" ? "Prix" : lang === "it" ? "Prezzo" : ru ? "Стоимость" : "Price"}</dt><dd>{t.price} · {t.priceLabel}</dd></div></dl>
        <div className="ski-weekend-actions"><Link className="k360-primary-button" href={plan}>{cta}</Link><a className="k360-secondary-button" href="#tour-map">{lang === "fr" ? "Itinéraire" : lang === "it" ? "Itinerario" : ru ? "Маршрут тура" : "Tour route"}</a></div><p className="ski-weekend-note">{t.priceNote}</p><p className="ski-weekend-note">{t.leadTime} · {lang === "fr" ? "permis d’accès à la zone frontalière obligatoire" : lang === "it" ? "permesso di frontiera obbligatorio" : ru ? "требуется погранпропуск" : "border permit required"}</p></header>
      <section className="kel-suu-gallery" aria-label={lang === "fr" ? "Photographies d’Enilchek" : lang === "it" ? "Fotografie di Enilchek" : ru ? "Фотографии Энильчека" : "Enilchek photographs"}><div className="kel-suu-card-grid">{enilchekWinterPhotos.map((photo) => <figure className="kel-suu-figure" key={photo.image}><div><Image src={photo.image} alt={photo.caption[lang]} fill sizes="(max-width: 680px) 100vw, 560px" style={{objectFit:"contain"}} /></div><figcaption>{photo.caption[lang]} · <a href={photo.source} target="_blank" rel="noreferrer">{enilchekPhotoCredit.author}</a> · <a href={enilchekPhotoCredit.licenseUrl} target="_blank" rel="noreferrer">{enilchekPhotoCredit.license}</a></figcaption></figure>)}</div><p>{t.imageNote}</p></section>
    </div>
    <TourRouteMap route={getTourRoute(enilchekWinterSlug)!} lang={lang} />
    <article className="winter-content">
      <section><h2>{lang === "fr" ? "Un voyage d’hiver à Enilchek" : lang === "it" ? "Un viaggio invernale a Enilchek" : ru ? "Зимнее путешествие к Энильчеку" : "A winter journey to Enilchek"}</h2><p>{t.intro}</p><p><strong>{t.route}</strong></p></section>
      <section><h2>{lang === "fr" ? "Programme de l’expédition" : lang === "it" ? "Programma della spedizione" : ru ? "Программа экспедиции" : "Expedition itinerary"}</h2><ol className="winter-itinerary">{t.itinerary.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section><h2>{lang === "fr" ? "Difficulté et sécurité" : lang === "it" ? "Difficoltà e sicurezza" : ru ? "Уровень сложности и безопасность" : "Difficulty and safety"}</h2><p className="winter-suitability">{t.safety}</p></section>
    </article>
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{lang === "fr" ? "Ce qui est inclus" : lang === "it" ? "Cosa è incluso nel prezzo" : ru ? "В стоимость входит" : "What's included"}</h2><ul>{t.includes.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>{lang === "fr" ? "Permis d’accès à la zone frontalière et réservation" : lang === "it" ? "Prenotazione e permesso di frontiera" : ru ? "Пограничный пропуск и бронирование" : "Border permit and booking"}</h2><p>{t.permit}</p><p>{t.clarify}</p></div></div></section>
    <article className="winter-content"><section><h2>{lang === "fr" ? "Foire aux questions" : lang === "it" ? "Domande frequenti" : ru ? "Частые вопросы" : "Frequently asked questions"}</h2><div className="ski-weekend-faq">{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section><section><h2>{lang === "fr" ? "Autres aventures hivernales" : lang === "it" ? "Altre avventure invernali" : ru ? "Другие зимние путешествия" : "Other winter adventures"}</h2><ul className="ski-weekend-links"><li><Link href="/tours/kel-suu-winter-expedition">{lang === "fr" ? "Expédition hivernale au lac gelé de Kel-Suu" : lang === "it" ? "Spedizione invernale al lago ghiacciato Kel-Suu" : ru ? "Зимняя экспедиция на Кель-Суу" : "Frozen Kel-Suu winter expedition"}</Link></li><li><Link href="/winter-freeride">{lang === "fr" ? "Freeride à Jyrgalan et Karakol" : lang === "it" ? "Freeride a Jyrgalan e Karakol" : ru ? "Фрирайд в Джыргалане и Караколе" : "Jyrgalan & Karakol freeride"}</Link></li><li><Link href="/tours/ski-weekend-bishkek">{lang === "fr" ? "Week-end de ski au départ de Bichkek" : lang === "it" ? "Fine settimana sugli sci da Bishkek" : ru ? "Горнолыжные выходные из Бишкека" : "Ski weekend from Bishkek"}</Link></li></ul></section></article>
    <TripCallout heading={`${t.price} · ${t.priceLabel}`} links={[{label: cta, href: plan}]}>
      <p>{t.priceNote} {t.leadTime}<TourPaymentNote lang={lang}/></p>
    </TripCallout>
  </main>;
}
