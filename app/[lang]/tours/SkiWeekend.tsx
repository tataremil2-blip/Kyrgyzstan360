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
import { weekendCopy, type WeekendSlug } from "@/lib/winter-weekends";
import "../phase4-home.css";
import "../winter-freeride/winter-tour.css";
import "./ski-weekend.css";

export default function SkiWeekend({ lang, slug }: { lang: Locale; slug: WeekendSlug }) {
  const t = weekendCopy(slug, lang);
  const ru = lang === "ru";
  const other = slug === "ski-weekend-bishkek" ? "ski-weekend-almaty" : "ski-weekend-bishkek";
  const plan = (custom = false) => ({
    pathname: "/plan-your-trip",
    query: { from: "/" + lang + "/tours/" + slug, source: slug, ...(custom ? {} : { duration: "3" }), trip: custom ? t.customContext : t.context },
  });
  const cta = lang === "fr" ? "Vérifier les disponibilités" : lang === "it" ? "Verifica la disponibilità" : ru ? "Узнать свободные даты" : "Check availability";
  return <main className="winter-page ski-weekend">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Menu principale" : ru ? "Навигация" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href={plan()}>{cta}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={lang === "fr" ? "Navigation mobile" : lang === "it" ? "Menu mobile" : ru ? "Мобильная навигация" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={plan()}>{cta}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell">
      <nav className="winter-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Путь" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{lang === "fr" ? "Accueil" : ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/tours">{lang === "fr" ? "Circuits" : lang === "it" ? "Tour" : ru ? "Туры" : "Tours"}</Link><span>/</span><span>{t.city}</span></nav>
      <header className="ski-weekend-heading winter-heading"><h1>{t.title}</h1><p>{t.subtitle}</p><dl><div><dt>{lang === "fr" ? "Durée" : lang === "it" ? "Durata" : ru ? "Продолжительность" : "Duration"}</dt><dd>{t.duration}</dd></div><div><dt>{lang === "fr" ? "Groupe" : lang === "it" ? "Gruppo" : ru ? "Группа" : "Group"}</dt><dd>{t.group}</dd></div><div><dt>{lang === "fr" ? "Prix" : lang === "it" ? "Prezzo" : ru ? "Стоимость" : "Price"}</dt><dd>{t.price} · {t.priceLabel}</dd></div></dl><div className="ski-weekend-actions"><Link className="k360-primary-button" href={plan()}>{cta}</Link><Link className="k360-secondary-button" href={plan(true)}>{lang === "fr" ? "Séjour privé" : lang === "it" ? "Viaggio privato" : ru ? "Индивидуальный тур" : "Private trip"}</Link><a className="k360-secondary-button" href="#tour-map">{lang === "fr" ? "Itinéraire" : lang === "it" ? "Itinerario" : ru ? "Маршрут тура" : "Tour route"}</a></div><p className="ski-weekend-note">{t.priceNote}</p></header>
      <figure className="winter-hero"><Image src={t.image} alt={t.photoAlt} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></figure>
    </div>
    <TourRouteMap route={getTourRoute(slug)!} lang={lang} />
    <article className="winter-content">
      <section><h2>{lang === "fr" ? "Programme du week-end" : lang === "it" ? "Programma del weekend" : ru ? "Программа тура" : "The itinerary"}</h2><ol className="winter-itinerary">{t.days.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol><p>{lang === "fr" ? "Le programme peut varier selon la météo et l’état des pistes et des routes." : lang === "it" ? "Il programma può cambiare in base al meteo e alle condizioni delle piste e delle strade." : ru ? "Программа может меняться по погоде, состоянию трасс и дорог." : "The itinerary may change depending on weather, slope and road conditions."}</p></section>
    </article>
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{lang === "fr" ? "Ce qui est inclus" : lang === "it" ? "Cosa comprende il prezzo" : ru ? "Что входит" : "What's included"}</h2><ul>{t.includes.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>{lang === "fr" ? "Non inclus" : lang === "it" ? "Cosa si paga a parte" : ru ? "Не входит" : "Not included"}</h2><ul>{t.excludes.map(item => <li key={item}>{item}</li>)}</ul><p>{t.extra}</p></div></div></section>
    <article className="winter-content">
      <section><h2>{t.customTitle}</h2><p>{t.custom}</p><Link className="k360-primary-button" href={plan(true)}>{lang === "fr" ? "Demander un séjour privé" : lang === "it" ? "Richiedi un viaggio privato" : ru ? "Запросить индивидуальный тур" : "Request a private trip"}</Link></section>
      <section><h2>{lang === "fr" ? "Foire aux questions" : lang === "it" ? "Domande frequenti" : ru ? "Частые вопросы" : "Frequently asked questions"}</h2><div className="ski-weekend-faq">{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <ul className="ski-weekend-links">
          <li><Link href="/places/karakol">{{
            en: "An extra morning in Karakol for the Dungan Mosque and Small Bazaar",
            ru: "Свободное утро в Караколе у Дунганской мечети и на Малом базаре",
            fr: "Une matinée de plus à Karakol entre la mosquée doungane et le petit bazar",
            it: "Una mattina in più a Karakol tra la moschea dungana e il Piccolo Bazar",
          }[lang]}</Link></li>
        </ul>
      </section>
      <section><h2>{lang === "fr" ? "Autres circuits d’hiver" : lang === "it" ? "Altri tour invernali" : ru ? "Другие зимние туры" : "Other winter tours"}</h2><ul className="ski-weekend-links"><li><Link href={"/tours/" + other}>{weekendCopy(other, lang).title}</Link></li><li><Link href="/winter-freeride">{lang === "fr" ? "Freeride à Jyrgalan et Karakol · 8 jours" : lang === "it" ? "Freeride a Jyrgalan e Karakol — 8 giorni" : ru ? "Фрирайд в Джыргалане и Караколе — 8 дней" : "Jyrgalan & Karakol freeride — 8 days"}</Link></li>
        {!ru && <>
          <li><Link href="/guides/karakol-jyrgalan-skiing">{lang === "fr" ? "Comparer Karakol et Jyrgalan pour le ski" : lang === "it" ? "Sciare a Karakol o a Jyrgalan? Le due zone a confronto" : "Karakol and Jyrgalan ski areas compared"}</Link></li>
          <li><Link href="/experiences/skiing-freeride">{lang === "fr" ? "Tous les séjours d’hiver au Kirghizistan" : lang === "it" ? "Tutti i viaggi invernali in Kirghizistan" : "All winter trips in Kyrgyzstan"}</Link></li>
        </>}
      </ul></section>
    </article>
    <TripCallout heading={lang === "fr" ? "Envie d’un week-end au ski ?" : lang === "it" ? "Ti va un weekend sulla neve?" : ru ? "Поехали в горы?" : "Ready for a ski weekend?"} links={[{label: cta, href: plan()}]}>
      <p>{t.priceNote}<TourPaymentNote lang={lang}/></p>
    </TripCallout>
  </main>;
}
