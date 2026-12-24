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
  const cta = lang === "fr" ? "Demander un devis" : lang === "it" ? "Chiedi un preventivo" : ru ? "Запросить экспедицию" : "Request expedition";
  const plan = { pathname: "/plan-your-trip", query: { from: "/" + lang + "/tours/" + kelSuuWinterSlug, source: kelSuuWinterSlug, duration: "3", trip: t.context } };
  return <main className="winter-page ski-weekend kel-suu-winter">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Navigazione principale" : ru ? "Навигация" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href={plan}>{cta}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={lang === "fr" ? "Navigation mobile" : lang === "it" ? "Menu mobile" : ru ? "Мобильная навигация" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={plan}>{cta}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell">
      <nav className="winter-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Путь" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{lang === "fr" ? "Accueil" : ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/tours">{lang === "fr" ? "Circuits" : lang === "it" ? "Tour" : ru ? "Туры" : "Tours"}</Link><span>/</span><span>{ru ? "Кель-Суу" : "Kel-Suu"}</span></nav>
      <header className="winter-heading ski-weekend-heading"><h1>{t.title}</h1><p>{t.subtitle}</p>
        <dl><div><dt>{lang === "fr" ? "Durée" : lang === "it" ? "Durata" : ru ? "Продолжительность" : "Duration"}</dt><dd>{t.duration}</dd></div><div><dt>{lang === "fr" ? "Difficulté" : lang === "it" ? "Difficoltà" : ru ? "Уровень сложности" : "Difficulty"}</dt><dd>{t.difficulty}</dd></div><div><dt>{lang === "fr" ? "Prix" : lang === "it" ? "Prezzo" : ru ? "Стоимость" : "Price"}</dt><dd>{t.price} · {t.priceLabel}</dd></div></dl>
        <div className="ski-weekend-actions"><Link className="k360-primary-button" href={plan}>{cta}</Link><a className="k360-secondary-button" href="#tour-map">{lang === "fr" ? "Voir le parcours" : lang === "it" ? "Vedi il percorso" : ru ? "Маршрут тура" : "Tour route"}</a></div><p className="ski-weekend-note">{t.leadTime} · {lang === "fr" ? "permis d’accès à la zone frontalière obligatoire" : lang === "it" ? "permesso di frontiera obbligatorio" : ru ? "требуется погранпропуск" : "border permit required"}</p></header>
      <figure className="kel-suu-figure"><div className="winter-hero"><Image src={kelSuuWinterImages.lake} alt={t.lakeAlt} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" /></div><figcaption>{ru ? "Кель-Суу" : "Kel-Suu"} · {t.imageNote}<PhotoCredit credit={kelSuuPhotoCredit} /></figcaption></figure>
    </div>
    <TourRouteMap route={getTourRoute(kelSuuWinterSlug)!} lang={lang} />
    <article className="winter-content">
      <section><h2>{lang === "fr" ? "Pourquoi passer les deux nuits à Naryn ?" : lang === "it" ? "Perché dormire due notti a Naryn?" : ru ? "Зимнее путешествие по бездорожью" : "Why we base the trip in Naryn"}</h2><p>{t.intro}</p><p><strong>{t.route}</strong></p></section>
      <section><h2>{lang === "fr" ? "Programme de l’expédition" : lang === "it" ? "Programma della spedizione" : ru ? "Программа экспедиции" : "Expedition itinerary"}</h2><ol className="winter-itinerary">{t.itinerary.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section><h2>{lang === "fr" ? "Difficulté et sécurité" : lang === "it" ? "Difficoltà e sicurezza" : ru ? "Уровень сложности и безопасность" : "Difficulty and safety"}</h2><p className="winter-suitability">{t.safety}</p></section>
    </article>
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{lang === "fr" ? "Ce qui est inclus" : lang === "it" ? "Cosa comprende il prezzo" : ru ? "В стоимость входит" : "What's included"}</h2><ul>{t.includes.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>{lang === "fr" ? "Réservation et permis frontalier" : lang === "it" ? "Prenotazione e permesso di frontiera" : ru ? "Пограничный пропуск и бронирование" : "Border permit and booking"}</h2><p>{t.permit}</p><p>{t.clarify}</p></div></div></section>
    <section className="winter-shell kel-suu-gallery" aria-labelledby="kel-suu-photos">
      <h2 id="kel-suu-photos">{lang === "fr" ? "Naryn et Kel-Suu au fil des saisons" : lang === "it" ? "Naryn e Kel-Suu nelle diverse stagioni" : ru ? "Нарын и Кель-Суу в разные сезоны" : "Naryn and Kel-Suu through the seasons"}</h2>
      <div className="kel-suu-card-grid">
        <figure>
          <div><Image src={kelSuuWinterImages.naryn} alt={lang === "fr" ? "Vallée enneigée et rangée de peupliers dans le district de Naryn" : lang === "it" ? "Una valle innevata e un filare di pioppi nel distretto di Naryn" : ru ? "Заснеженная долина и ряд тополей в Нарынском районе" : "Snowy valley and a line of poplars in Naryn District"} fill sizes="(max-width: 680px) 100vw, 50vw" /></div>
          <figcaption>{lang === "fr" ? "District de Naryn, février 2023" : lang === "it" ? "Distretto di Naryn, febbraio 2023" : ru ? "Нарынский район, февраль 2023" : "Naryn District, February 2023"}<PhotoCredit credit={narynPhotoCredit} /></figcaption>
        </figure>
        <figure>
          <div><Image src={kelSuuWinterImages.boat} alt={lang === "fr" ? "Voyageurs dans un bateau entre les falaises de Kel-Suu" : lang === "it" ? "Viaggiatori in barca tra le pareti di roccia del lago Kel-Suu" : ru ? "Лодка с путешественниками между скалами Кель-Суу" : "Travellers in a boat between the cliffs of Kel-Suu"} fill sizes="(max-width: 680px) 100vw, 50vw" /></div>
          <figcaption>{lang === "fr" ? "Le lac Kel-Suu à la belle saison. Le circuit d’hiver ne comprend pas de sortie en bateau." : lang === "it" ? "Il lago Kel-Suu nella bella stagione. Il tour invernale non prevede uscite in barca." : ru ? "Прогулка по Кель-Суу в тёплый сезон. В зимнюю программу она не входит." : "Kel-Suu in the warmer months. Boat trips are not part of the winter tour."}</figcaption>
        </figure>
      </div>
    </section>
    {kelSuuWinterVideos.length > 0 && <section className="winter-shell kel-suu-gallery"><h2>{lang === "fr" ? "Vidéos de l’expédition" : lang === "it" ? "Video della spedizione" : ru ? "Видео экспедиции" : "Expedition videos"}</h2><div className="kel-suu-card-grid">{kelSuuWinterVideos.map(video => <figure key={video.id}><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title[lang]} loading="lazy" allowFullScreen /></figure>)}</div></section>}
    <article className="winter-content">
      <section>
        <h2>{lang === "fr" ? "Vos questions sur le lac Kel-Suu en hiver" : lang === "it" ? "Domande sul lago Kel-Suu in inverno" : ru ? "Частые вопросы" : "Questions about Kel-Suu in winter"}</h2>
        <div className="ski-weekend-faq">{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <ul className="ski-weekend-links">
          <li><Link href="/places/kel-suu">{{
            en: "Why the water level at Kel-Suu changes and when to plan a boat trip",
            ru: "Почему меняется уровень воды в Кёль-Суу и когда можно покататься на лодке",
            fr: "Pourquoi le niveau du lac Kel-Suu varie et quand prévoir une sortie en bateau",
            it: "Perché cambia il livello del lago Kel-Suu e quando fare un giro in barca",
          }[lang]}</Link></li>
          <li><Link href="/places/naryn">{{
            en: "A walk in Naryn before the drive to the lake",
            ru: "Прогулка по Нарыну перед выездом к озеру",
            fr: "Une promenade à Naryn avant de partir pour le lac",
            it: "Una passeggiata a Naryn prima di partire per il lago",
          }[lang]}</Link></li>
        </ul>
      </section>
      <section>
        <h2>{lang === "fr" ? "Comparer les circuits d’hiver au Kirghizistan" : lang === "it" ? "Confronta i tour invernali in Kirghizistan" : ru ? "Другие зимние путешествия" : "Compare winter tours in Kyrgyzstan"}</h2>
        {!ru && (
          <p>{lang === "fr"
            ? "Pour trois jours entre canyons, vestiges miniers et sources chaudes, choisissez le circuit d’Enilchek via Karakol. Les deux expéditions partent de Bichkek et nécessitent un permis d’accès à la zone frontalière."
            : lang === "it"
              ? "Se ti attirano i canyon, le vecchie miniere e le sorgenti termali, scegli il viaggio a Enilchek via Karakol. Per entrambe le spedizioni si parte da Bishkek e serve un permesso di frontiera."
              : "For three days of canyons, mining history and hot springs, take the Enilchek route via Karakol. Both tours start in Bishkek and require a border permit."}</p>
        )}
        <ul className="ski-weekend-links">
          <li><Link href="/tours/enilchek-winter-expedition">{lang === "fr" ? "Enilchek et ses sources chaudes via Karakol" : lang === "it" ? "Enilchek e le sorgenti termali via Karakol" : ru ? "Зимняя экспедиция в Энильчек" : "Enilchek and the hot springs via Karakol"}</Link></li>
          <li><Link href="/winter-freeride">{lang === "fr" ? "Freeride à Jyrgalan et Karakol" : lang === "it" ? "Freeride a Jyrgalan e Karakol" : ru ? "Фрирайд в Джыргалане и Караколе" : "Jyrgalan & Karakol freeride"}</Link></li>
          <li><Link href="/tours/ski-weekend-bishkek">{lang === "fr" ? "Week-end de ski au départ de Bichkek" : lang === "it" ? "Weekend sulla neve con partenza da Bishkek" : ru ? "Горнолыжные выходные из Бишкека" : "Ski weekend from Bishkek"}</Link></li>
          {!ru && <li><Link href="/experiences/skiing-freeride">{lang === "fr" ? "Comparer les expéditions d’hiver et les séjours au ski" : lang === "it" ? "Confronta le spedizioni invernali e i viaggi sugli sci" : "Compare all winter expeditions and ski trips"}</Link></li>}
        </ul>
      </section>
    </article>
    <ReadingLinks lang={lang} items={["lake"]} />
    <TripCallout heading={`${t.price} · ${t.priceLabel}`} links={[{label: cta, href: plan}]}>
      <p>{t.leadTime}<TourPaymentNote lang={lang}/></p>
    </TripCallout>
  </main>;
}
