import BackButton from "../BackButton";
import Messengers from "../Messengers";
import TripCallout from "@/app/[lang]/TripCallout";
import ReadingLinks from "../guides/ReadingLinks";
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
import { kelSuuPhotoCredit, narynPhotoCredit, kelSuuWinterCopy, kelSuuWinterImages, kelSuuWinterSlug, kelSuuWinterVideos } from "@/lib/kel-suu-winter";
import "../phase4-home.css";
import "../winter-freeride/winter-tour.css";
import "./ski-weekend.css";
import "./kel-suu-winter.css";

function PhotoCredit({ credit }: { credit: { source: string; author: string; licenseUrl: string; license: string } }) {
  return <> · <a href={credit.source}>{credit.author}</a> · <a href={credit.licenseUrl}>{credit.license}</a></>;
}

export default function KelSuuWinter({ lang }: { lang: Locale }) {
  const ru = lang === "ru";
  const t = kelSuuWinterCopy(lang);
  const cta = ru ? "Запросить экспедицию" : "Request expedition";
  const plan = { pathname: "/plan-your-trip", query: { from: "/" + lang + "/tours/" + kelSuuWinterSlug, source: kelSuuWinterSlug, duration: "3", trip: t.context } };
  return <main className="winter-page ski-weekend kel-suu-winter">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={ru ? "Навигация" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href={plan}>{cta}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={ru ? "Мобильная навигация" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={plan}>{cta}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell">
      <nav className="winter-breadcrumbs" aria-label={ru ? "Путь" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/tours">{ru ? "Туры" : "Tours"}</Link><span>/</span><span>{ru ? "Кель-Суу" : "Kel-Suu"}</span></nav>
      <header className="winter-heading ski-weekend-heading"><h1>{t.title}</h1><p>{t.subtitle}</p>
        <dl><div><dt>{ru ? "Продолжительность" : "Duration"}</dt><dd>{t.duration}</dd></div><div><dt>{ru ? "Уровень сложности" : "Difficulty"}</dt><dd>{t.difficulty}</dd></div><div><dt>{ru ? "Стоимость" : "Price"}</dt><dd>{t.price} · {t.priceLabel}</dd></div></dl>
        <div className="ski-weekend-actions"><Link className="k360-primary-button" href={plan}>{cta}</Link><a className="k360-secondary-button" href="#tour-map">{ru ? "Маршрут тура" : "Tour route"}</a></div><p className="ski-weekend-note">{t.leadTime} · {ru ? "требуется погранпропуск" : "border permit required"}</p></header>
      <figure className="kel-suu-figure"><div className="winter-hero"><Image src={kelSuuWinterImages.lake} alt={t.lakeAlt} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></div><figcaption>{ru ? "Кель-Суу" : "Kel-Suu"} · {t.imageNote}<PhotoCredit credit={kelSuuPhotoCredit} /></figcaption></figure>
    </div>
    <TourRouteMap route={getTourRoute(kelSuuWinterSlug)!} lang={lang} />
    <article className="winter-content">
      <section><h2>{ru ? "Зимнее путешествие по бездорожью" : "A winter off-road adventure"}</h2><p>{t.intro}</p><p><strong>{t.route}</strong></p></section>
      <section><h2>{ru ? "Программа экспедиции" : "Expedition itinerary"}</h2><ol className="winter-itinerary">{t.itinerary.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section><h2>{ru ? "Уровень сложности и безопасность" : "Difficulty and safety"}</h2><p className="winter-suitability">{t.safety}</p></section>
    </article>
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{ru ? "В стоимость входит" : "What's included"}</h2><ul>{t.includes.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>{ru ? "Пограничный пропуск и бронирование" : "Border permit and booking"}</h2><p>{t.permit}</p><p>{t.clarify}</p></div></div></section>
    <section className="winter-shell kel-suu-gallery" aria-labelledby="kel-suu-photos">
      <h2 id="kel-suu-photos">{ru ? "Нарын и Кель-Суу в разные сезоны" : "Naryn and Kel-Suu through the seasons"}</h2>
      <div className="kel-suu-card-grid">
        <figure>
          <div><Image src={kelSuuWinterImages.naryn} alt={ru ? "Заснеженная долина и ряд тополей в Нарынском районе" : "Snowy valley and a line of poplars in Naryn District"} fill sizes="(max-width: 680px) 100vw, 50vw" /></div>
          <figcaption>{ru ? "Нарынский район, февраль 2023" : "Naryn District, February 2023"}<PhotoCredit credit={narynPhotoCredit} /></figcaption>
        </figure>
        <figure>
          <div><Image src={kelSuuWinterImages.boat} alt={ru ? "Лодка с путешественниками между скалами Кель-Суу" : "Travellers in a boat between the cliffs of Kel-Suu"} fill sizes="(max-width: 680px) 100vw, 50vw" /></div>
          <figcaption>{ru ? "Прогулка по Кель-Суу в тёплый сезон. В зимнюю программу она не входит." : "Kel-Suu in the warmer months. Boat trips are not part of the winter tour."}</figcaption>
        </figure>
      </div>
    </section>
    {kelSuuWinterVideos.length > 0 && <section className="winter-shell kel-suu-gallery"><h2>{ru ? "Видео экспедиции" : "Expedition videos"}</h2><div className="kel-suu-card-grid">{kelSuuWinterVideos.map(video => <figure key={video.id}><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title[lang]} loading="lazy" allowFullScreen /></figure>)}</div></section>}
    <article className="winter-content"><section><h2>{ru ? "Частые вопросы" : "Frequently asked questions"}</h2><div className="ski-weekend-faq">{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section><section><h2>{ru ? "Другие зимние путешествия" : "Other winter adventures"}</h2><ul className="ski-weekend-links"><li><Link href="/tours/enilchek-winter-expedition">{ru ? "Зимняя экспедиция в Энильчек" : "Enilchek ghost town winter expedition"}</Link></li><li><Link href="/winter-freeride">{ru ? "Фрирайд в Джыргалане и Караколе" : "Jyrgalan & Karakol freeride"}</Link></li><li><Link href="/tours/ski-weekend-bishkek">{ru ? "Горнолыжные выходные из Бишкека" : "Ski weekend from Bishkek"}</Link></li></ul></section></article>
    <ReadingLinks lang={lang} items={["lake"]} />
    <TripCallout heading={`${t.price} · ${t.priceLabel}`} links={[{label: cta, href: plan}]}>
      <p>{t.leadTime}<TourPaymentNote lang={lang}/></p>
    </TripCallout>
  </main>;
}
