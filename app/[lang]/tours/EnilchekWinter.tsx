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
  const cta = lang === "fr" ? "Demander un devis" : lang === "it" ? "Chiedi un preventivo" : ru ? "Запросить экспедицию" : "Request expedition";
  const plan = { pathname: "/plan-your-trip", query: { from: "/" + lang + "/tours/" + enilchekWinterSlug, source: enilchekWinterSlug, duration: "3", trip: t.context } };
  return <main className="winter-page ski-weekend kel-suu-winter">
    <header className="k360-header winter-site-header"><Link className="k360-brand" href="/"><SiteMark/></Link><nav className="k360-desktop-nav" aria-label={lang === "fr" ? "Navigation principale" : lang === "it" ? "Navigazione principale" : ru ? "Навигация" : "Primary navigation"}><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /><Link className="k360-header-cta" href={plan}>{cta}</Link></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label={lang === "fr" ? "Navigation mobile" : lang === "it" ? "Menu mobile" : ru ? "Мобильная навигация" : "Mobile navigation"}><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={plan}>{cta}</Link><Messengers /></nav></MobileNav></div></header>
    <div className="winter-shell">
      <nav className="winter-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Путь" : "Breadcrumbs"}><BackButton inline /><span>/</span><Link href="/">{lang === "fr" ? "Accueil" : ru ? "Главная" : "Home"}</Link><span>/</span><Link href="/tours">{lang === "fr" ? "Circuits" : lang === "it" ? "Tour" : ru ? "Туры" : "Tours"}</Link><span>/</span><span>{ru ? "Энильчек" : "Enilchek"}</span></nav>
      <header className="winter-heading ski-weekend-heading"><h1>{t.title}</h1><p>{t.subtitle}</p>
        <dl><div><dt>{lang === "fr" ? "Durée" : lang === "it" ? "Durata" : ru ? "Продолжительность" : "Duration"}</dt><dd>{t.duration}</dd></div><div><dt>{lang === "fr" ? "Difficulté" : lang === "it" ? "Difficoltà" : ru ? "Уровень сложности" : "Difficulty"}</dt><dd>{t.difficulty}</dd></div><div><dt>{lang === "fr" ? "Prix" : lang === "it" ? "Prezzo" : ru ? "Стоимость" : "Price"}</dt><dd>{t.price} · {t.priceLabel}</dd></div></dl>
        <div className="ski-weekend-actions"><Link className="k360-primary-button" href={plan}>{cta}</Link><a className="k360-secondary-button" href="#tour-map">{lang === "fr" ? "Voir le parcours" : lang === "it" ? "Vedi il percorso" : ru ? "Маршрут тура" : "Tour route"}</a></div><p className="ski-weekend-note">{t.priceNote}</p><p className="ski-weekend-note">{t.leadTime} · {lang === "fr" ? "permis d’accès à la zone frontalière obligatoire" : lang === "it" ? "permesso di frontiera obbligatorio" : ru ? "требуется погранпропуск" : "border permit required"}</p></header>
      <aside className="enilchek-field-note" aria-labelledby="enilchek-video-title">
        <div>
          <h2 id="enilchek-video-title">{lang === "fr" ? "Enilchek sous la neige, filmé par Emil" : lang === "it" ? "Il viaggio di Emil a Enilchek in inverno" : ru ? "Зимний Энильчек на видео Эмиля" : "Emil’s winter trip to Enilchek"}</h2>
          <p>{{
            fr: "J’ai filmé notre voyage à Enilchek en hiver pour vous montrer la vallée sous la neige. Mon conseil ? Glissez un maillot de bain dans votre sac, même en plein hiver. Quand les conditions le permettent, on s’arrête aux sources chaudes pour se baigner au milieu des sommets enneigés.",
            it: "Ho filmato il nostro viaggio invernale a Enilchek per farti vedere la valle sotto la neve. Ti consiglio di mettere nello zaino anche il costume da bagno. Quando le condizioni lo permettono, ci fermiamo alle sorgenti termali per un bagno caldo tra le montagne innevate.",
            ru: "Я снял нашу зимнюю поездку, чтобы показать вам долину Сары-Джаз под снегом. Даже в мороз советую взять с собой купальник или плавки. Если получится заехать на источники, будем греться в горячей воде с видом на заснеженные вершины.",
            en: "I filmed our winter trip to Enilchek so you can see what the valley looks like under snow. My advice is to pack a swimsuit even in winter. When conditions allow, we stop at the hot springs for a soak with snow-covered mountains all around us.",
          }[lang]}</p>
        </div>
        <a className="k360-secondary-button" href="https://www.instagram.com/zakirov_emil_trvl/reel/DVOHJUniCGo/" target="_blank" rel="noopener noreferrer">
          {lang === "fr" ? "Voir sur Instagram" : lang === "it" ? "Guarda su Instagram" : ru ? "Смотреть в Instagram" : "Watch on Instagram"} <span aria-hidden="true">↗</span>
        </a>
      </aside>
      <section className="kel-suu-gallery" aria-label={lang === "fr" ? "Photographies d’Enilchek" : lang === "it" ? "Fotografie di Enilchek" : ru ? "Фотографии Энильчека" : "Enilchek photographs"}><div className="kel-suu-card-grid">{enilchekWinterPhotos.map((photo) => <figure className="kel-suu-figure" key={photo.image}><div><Image src={photo.image} alt={photo.caption[lang]} fill sizes="(max-width: 680px) 100vw, 560px" style={{objectFit:"contain"}} /></div><figcaption>{photo.caption[lang]} · <a href={photo.source} target="_blank" rel="noreferrer">{enilchekPhotoCredit.author}</a> · <a href={enilchekPhotoCredit.licenseUrl} target="_blank" rel="noreferrer">{enilchekPhotoCredit.license}</a></figcaption></figure>)}</div><p>{t.imageNote}</p></section>
    </div>
    <TourRouteMap route={getTourRoute(enilchekWinterSlug)!} lang={lang} />
    <article className="winter-content">
      <section><h2>{lang === "fr" ? "De Karakol à la vallée de Sary-Jaz par le col de Chong-Ashuu" : lang === "it" ? "Oltre Karakol e il passo di Chong-Ashuu" : ru ? "Из Каракола в Сары-Джаз через перевал Чон-Ашуу" : "Beyond Karakol and Chong-Ashuu Pass"}</h2><p>{t.intro}</p><p><strong>{t.route}</strong></p></section>
      <section><h2>{lang === "fr" ? "Programme de l’expédition" : lang === "it" ? "Programma della spedizione" : ru ? "Программа экспедиции" : "Expedition itinerary"}</h2><ol className="winter-itinerary">{t.itinerary.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section>
        <h2>{lang === "fr" ? "Difficulté et sécurité" : lang === "it" ? "Difficoltà e sicurezza" : ru ? "Уровень сложности и безопасность" : "Difficulty and safety"}</h2>
        <p className="winter-suitability">{t.safety}</p>
        <ul className="ski-weekend-links">
          <li><Link href="/places/enilchek">{{
            en: "Visiting Enilchek’s mining village and planning a hot spring stop",
            ru: "Что посмотреть в посёлке Энильчек и как спланировать поездку к горячим источникам",
            fr: "Visiter le village minier d’Enilchek et prévoir une halte aux sources chaudes",
            it: "Visitare il villaggio minerario di Enilchek e organizzare una sosta alle sorgenti termali",
          }[lang]}</Link></li>
          <li><Link href="/guides/kyrgyzstan-travel-safety">{{
            en: "How to plan a mountain drive and share your route before losing signal",
            ru: "Как подготовиться к горной дороге и кому оставить маршрут до потери связи",
            fr: "Préparer un trajet en montagne et partager son itinéraire avant de perdre le réseau",
            it: "Come pianificare un viaggio in montagna e condividere il percorso prima di perdere il segnale",
          }[lang]}</Link></li>
          <li><Link href="/guides/karakol-things-to-do">{{
            en: "An extra day in Karakol if the pass closes",
            ru: "Что посмотреть в Караколе за день, если перевал закрыт",
            fr: "Une journée à pied à Karakol si le col est fermé",
            it: "Cosa vedere a Karakol in un giorno se il passo è chiuso",
          }[lang]}</Link></li>
        </ul>
      </section>
    </article>
    <section className="winter-inclusions"><div className="winter-shell winter-inclusion-grid"><div><h2>{lang === "fr" ? "Ce qui est inclus" : lang === "it" ? "Cosa comprende il prezzo" : ru ? "В стоимость входит" : "What's included"}</h2><ul>{t.includes.map(item => <li key={item}>{item}</li>)}</ul></div><div><h2>{lang === "fr" ? "Réservation et permis frontalier" : lang === "it" ? "Prenotazione e permesso di frontiera" : ru ? "Пограничный пропуск и бронирование" : "Border permit and booking"}</h2><p>{t.permit}</p><p>{t.clarify}</p></div></div></section>
    <article className="winter-content">
      <section>
        <h2>{lang === "fr" ? "Préparer sa visite à Enilchek en hiver" : lang === "it" ? "Come organizzare la visita a Enilchek in inverno" : ru ? "Частые вопросы" : "Planning a winter visit to Enilchek"}</h2>
        <div className="ski-weekend-faq">{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <section>
        <h2>{lang === "fr" ? "Comparer les circuits d’hiver au Kirghizistan" : lang === "it" ? "Confronta i tour invernali in Kirghizistan" : ru ? "Другие зимние путешествия" : "Compare winter tours in Kyrgyzstan"}</h2>
        <p>{{
          fr: "Si vous préférez consacrer ces trois jours à un lac de haute montagne, pensez à Kel-Suu. Le départ se fait aussi de Bichkek. Au-delà de Naryn, nous empruntons les pistes avec deux 4×4 et un mécanicien.",
          it: "Se preferisci dedicare tre giorni a un lago d’alta quota, valuta la spedizione a Kel-Suu. Anche in questo caso si parte da Bishkek. Oltre Naryn si prosegue sulle piste con due fuoristrada e un meccanico.",
          ru: "Если за три дня хочется увидеть высокогорное озеро, присмотритесь к Кель-Суу. Тоже стартуем из Бишкека, а за Нарыном поедем по бездорожью на двух внедорожниках с механиком.",
          en: "For a three-day trip focused on a high mountain lake, consider Kel-Suu. It starts in Bishkek too, but uses two vehicles and a mechanic for the remote drive beyond Naryn.",
        }[lang]}</p>
        <ul className="ski-weekend-links">
          <li><Link href="/tours/kel-suu-winter-expedition">{lang === "fr" ? "Le lac Kel-Suu en hiver en passant par Naryn" : lang === "it" ? "Spedizione invernale al lago Kel-Suu via Naryn" : ru ? "Зимняя экспедиция на Кель-Суу" : "Kel-Suu Lake winter expedition via Naryn"}</Link></li>
          <li><Link href="/winter-freeride">{lang === "fr" ? "Freeride à Jyrgalan et Karakol" : lang === "it" ? "Freeride a Jyrgalan e Karakol" : ru ? "Фрирайд в Джыргалане и Караколе" : "Jyrgalan & Karakol freeride"}</Link></li>
          <li><Link href="/tours/ski-weekend-bishkek">{lang === "fr" ? "Week-end de ski au départ de Bichkek" : lang === "it" ? "Weekend sulla neve con partenza da Bishkek" : ru ? "Горнолыжные выходные из Бишкека" : "Ski weekend from Bishkek"}</Link></li>
          <li><Link href="/experiences/skiing-freeride#karkyra">{lang === "fr" ? "Deux nuits en yourte et motoneige à Karkyra" : lang === "it" ? "Due notti in yurta e motoslitta a Karkyra" : ru ? "Две ночи в юрте и снегоходы в Каркыре" : "Snowmobiling and two nights in a yurt in Karkyra"}</Link></li>
        </ul>
      </section>
    </article>
    <TripCallout heading={`${t.price} · ${t.priceLabel}`} links={[{label: cta, href: plan}]}>
      <p>{t.priceNote} {t.leadTime}<TourPaymentNote lang={lang}/></p>
    </TripCallout>
  </main>;
}
