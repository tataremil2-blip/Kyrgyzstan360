import { eastClips, winterClips } from "@/lib/field-clips";
import FieldClips from "../../FieldClips";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale, type Locale } from "@/lib/i18n";
import { findGuide, relatedGuides, travelGuides } from "@/lib/travel-guides";
import { placeSlugs } from "@/lib/place-slugs";
import { placeCopy, placeInfo } from "@/lib/places/catalog";
import { labels as placeLabels } from "../../places/labels";
import { metadataFor, pageSchema } from "@/lib/seo";
import LandingHeader from "../../LandingHeader";
import SeoJsonLd from "../../SeoJsonLd";
import GuideCards, { PhotoCredit } from "../GuideCards";
import { sectionLinks } from "./section-links";
import "../../phase4-home.css";
import "../../landing.css";
import "../guides.css";

type Props = PageProps<"/[lang]/guides/[slug]">;

// Match the numbered #part-* sections shared by the three translations.
type TourLink = { href: string; label: Record<"en" | "fr" | "it", string> };
const tourLinks: Record<string, Partial<Record<number, TourLink>>> = {
  "central-asia-itinerary": {
    1: { href: "/tours/osh-to-bishkek", label: {
      en: "12-day private tour from Osh to Bishkek",
      fr: "Circuit privé de 12 jours d’Osh à Bichkek",
      it: "Tour privato di 12 giorni da Osh a Bishkek",
    } },
    2: { href: "/tours/central-asia-25-days", label: {
      en: "25-day Central Asia tour from Tashkent to Almaty",
      fr: "Circuit de 25 jours en Asie centrale, de Tachkent à Almaty",
      it: "Tour di 25 giorni in Asia centrale da Tashkent ad Almaty",
    } },
  },
  "kel-suu-kok-kiya": {
    3: { href: "/tours/osh-to-bishkek", label: {
      en: "See the 12-day tour with two nights in Kok-Kiya",
      fr: "Voir le circuit de 12 jours avec deux nuits à Kok-Kiya",
      it: "Scopri il tour di 12 giorni con due notti a Kok-Kiya",
    } },
  },
  "altyn-arashan-from-karakol": {
    3: { href: "/tours/central-asia-25-days#program", label: {
      en: "A night at the springs on days 19–20 of the 25-day Central Asia tour",
      fr: "Les jours 19 et 20 à Altyn Arashan dans le circuit de 25 jours",
      it: "Il tour di 25 giorni con una notte alle sorgenti di Altyn Arashan",
    } },
  },
};

function SectionLink({ slug, part, lang }: { slug: string; part: number; lang: Locale }) {
  const link = sectionLinks[slug]?.[part];
  if (!link) return null;
  return <p>
    <LocalizedAnchor className="k360-text-link" href={link.href}>
      {link.label[lang]} <span aria-hidden="true">→</span>
    </LocalizedAnchor>
  </p>;
}

export function generateStaticParams() {
  return travelGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !findGuide(slug)) notFound();
  return metadataFor(lang, "/guides/" + slug);
}

export default async function GuidePage({ params }: Props) {
  const { lang, slug } = await params;
  const guide = findGuide(slug);
  if (!isLocale(lang) || !guide) notFound();
  const ru = lang === "ru";
  const text = guide[lang];
  const tourLocale = lang === "ru" ? null : lang;
  function tourLink(part: number) {
    const tour = tourLinks[slug]?.[part];
    return tour && tourLocale && <LocalizedAnchor className="advice-map" href={tour.href}>
      {tour.label[tourLocale]} <span aria-hidden="true">→</span>
    </LocalizedAnchor>;
  }
  const formatDate = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : ru ? "ru-RU" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  const more = relatedGuides(guide);
  const places = placeSlugs.filter(key => placeInfo[key].guide === slug);
  return <main className="k360-home k360-landing advice">
    <SeoJsonLd data={pageSchema(lang, "/guides/" + slug)} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/">{lang === "fr" ? "Accueil" : ru ? "Главная" : "Home"}</LocalizedAnchor>
        <span aria-hidden="true">/</span>
        <LocalizedAnchor href="/guides">{lang === "fr" ? "Les conseils d’Emil" : lang === "it" ? "Consigli di viaggio di Emil" : ru ? "Советы Эмиля" : "Emil’s travel tips"}</LocalizedAnchor>
      </nav>
      <article>
        <header className="advice-split">
          <div>
            <span className="advice-tag">{text.category}</span>
            <h1>{text.title}</h1>
            <p>{text.lead}</p>
            <LocalizedAnchor className="advice-by" href="/about-emil">
              {ru ? "Эмиль Закиров" : "Emil Zakirov"} <span aria-hidden="true">↗</span>
            </LocalizedAnchor>
            <div className="advice-dates">
              {guide.published === guide.updated ? (lang === "fr" ? "Publié et mis à jour le " : lang === "it" ? "Pubblicato e aggiornato il " : ru ? "Опубликовано и обновлено " : "Published and updated ") : (lang === "fr" ? "Publié le " : lang === "it" ? "Pubblicato il " : ru ? "Опубликовано " : "Published ")}
              <time dateTime={guide.published}>{formatDate.format(new Date(guide.published))}</time>
              {guide.updated !== guide.published && <> · {lang === "fr" ? "Mis à jour le " : lang === "it" ? "Aggiornato il " : ru ? "Обновлено " : "Updated "}
                <time dateTime={guide.updated}>{formatDate.format(new Date(guide.updated))}</time></>}
            </div>
          </div>
          <figure>
            <Image src={guide.image} alt={text.alt} sizes="(max-width: 760px) 100vw, 540px" width={720} height={500}
              style={{ objectPosition: guide.imagePosition }} preload />
            <PhotoCredit guide={guide} />
          </figure>
        </header>
        {text.sections.length >= 4 && <details className="advice-contents">
          <summary>{lang === "fr" ? "Dans ce guide" : lang === "it" ? "In questa guida" : ru ? "В этой статье" : "In this guide"} <span aria-hidden="true">+</span></summary>
          <nav aria-label={lang === "fr" ? "Sommaire" : lang === "it" ? "Indice della guida" : ru ? "Разделы статьи" : "Guide sections"}>
            {text.sections.map(({ heading }, i) => <a key={heading} href={"#part-" + (i + 1)}>{heading}</a>)}
          </nav>
        </details>}
        <div className="advice-read">
          <aside>
            <div className="advice-facts">
              <h2>{text.tableTitle}</h2>
              {guide.packingList ? (
                <ul className="advice-packing">
                  {text.rows.map(([label, value]) => <li key={label}>
                    <label>
                      <input type="checkbox" />
                      <span><strong>{label}</strong>{value}</span>
                    </label>
                  </li>)}
                </ul>
              ) : (
                <dl>{text.rows.map(([label, value]) => <div key={label}>
                  <dt>{label}</dt><dd>{value}</dd>
                </div>)}</dl>
              )}
              <LocalizedAnchor className="k360-primary-button" href={guide.map}>{text.mapLabel} <span aria-hidden="true">→</span></LocalizedAnchor>
              <LocalizedAnchor className="k360-text-link" href={guide.related}>{text.relatedLabel} →</LocalizedAnchor>
              {guide.slug === "kyrgyzstan-car-rental" && (
                <LocalizedAnchor className="k360-text-link" href="/rent">
                  {{ en: "Vehicles for rent", ru: "Автомобили в аренду", it: "Veicoli a noleggio", fr: "Véhicules à louer" }[lang]} →
                </LocalizedAnchor>
              )}
            </div>
          </aside>
          <div className="advice-body">
            {text.sections.map(({ heading, paragraphs, map, mapLabel, photo }, i) => <section key={heading} id={"part-" + (i + 1)}>
              <h2>{heading}</h2>
              {paragraphs.map(p => <p key={p}>{p}</p>)}
              <SectionLink slug={slug} part={i + 1} lang={lang} />
              {photo && <figure className="advice-scene">
                <Image src={photo.src} alt={photo.alt} width={720} height={440} sizes="(max-width: 760px) 100vw, 660px"
                  style={{ objectPosition: photo.position }} />
                <figcaption>{photo.caption}</figcaption>
                <PhotoCredit guide={photo} />
              </figure>}
              {map && <LocalizedAnchor className="advice-map" href={map}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                  <path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>
                </svg>
                {mapLabel} <span aria-hidden="true">→</span>
              </LocalizedAnchor>}
              {tourLink(i + 1)}
              {!ru && slug === "karakol-jyrgalan-skiing" && i === 0 && (
                <div className="advice-links">
                  <LocalizedAnchor className="k360-text-link" href="/tours/ski-weekend-bishkek">{lang === "fr" ? "Week-end au ski au départ de Bichkek" : lang === "it" ? "Weekend sugli sci da Bishkek" : "Ski weekend from Bishkek"} →</LocalizedAnchor>
                  <LocalizedAnchor className="k360-text-link" href="/tours/ski-weekend-almaty">{lang === "fr" ? "Week-end au ski au départ d’Almaty" : lang === "it" ? "Weekend sugli sci da Almaty" : "Ski weekend from Almaty"} →</LocalizedAnchor>
                </div>
              )}
              {!ru && slug === "karakol-jyrgalan-skiing" && i === 1 && (
                <LocalizedAnchor className="k360-text-link" href="/journeys/freeride-in-jyrgalan">{lang === "fr" ? "Une journée de cat-ski à Jyrgalan" : lang === "it" ? "Una giornata di catski a Jyrgalan" : "A cat skiing day in Jyrgalan"} →</LocalizedAnchor>
              )}
            </section>)}
            <aside className="advice-note">
              <strong>{lang === "fr" ? "Le conseil d’Emil" : lang === "it" ? "Il consiglio di Emil" : ru ? "Совет Эмиля" : "Emil’s tip"}</strong>
              <p>{text.tip}</p>
            </aside>
            {guide.sources && <div className="advice-sources">
              <strong>{lang === "fr" ? "Pour en savoir plus" : lang === "it" ? "Ulteriori informazioni" : ru ? "По теме" : "Further reading"}</strong>
              {guide.sources.map(s => <a href={s.href} key={s.href}>{s.label} ↗</a>)}
            </div>}
            <div className="advice-links">
              <LocalizedAnchor className="k360-primary-button" data-build-adventure href={`/plan-your-trip?guide=${guide.slug}`}>{guide.inquiry[lang].label} →</LocalizedAnchor>
              {!ru && ["kyrgyzstan-itinerary-7-or-10-days", "kyrgyzstan-road-trip-cost", "kyrgyzstan-4x4-routes", "kyrgyzstan-car-rental"].includes(slug) &&
                <LocalizedAnchor className="k360-text-link" href="/kyrgyzmap">
                  {lang === "fr" ? "Carte interactive du Kirghizistan" : lang === "it" ? "Mappa interattiva del Kirghizistan" : "Interactive map of Kyrgyzstan"} →
                </LocalizedAnchor>}
              {!ru && ["best-places-in-kyrgyzstan", "kyrgyzstan-travel-tips", "best-time-to-visit-kyrgyzstan", "hiking-in-kyrgyzstan", "horse-riding-in-kyrgyzstan"].includes(slug) &&
                <LocalizedAnchor className="k360-text-link" href="/guide-book#sample">
                  {lang === "fr" ? "Feuilleter le guide du Kirghizistan en PDF" : lang === "it" ? "Sfoglia la guida del Kirghizistan in PDF" : "Preview the Kyrgyzstan PDF guidebook"} →
                </LocalizedAnchor>}
              {!ru && ["day-trips-from-bishkek", "bishkek-one-day-itinerary"].includes(slug) &&
                <LocalizedAnchor className="k360-text-link" href="/guide-book#mini-guide">
                  {lang === "fr" ? "Mini-guide gratuit pour 2 ou 3 jours depuis Bichkek" : lang === "it" ? "Miniguida gratuita per 2 o 3 giorni da Bishkek" : "Free mini-guide for 2 or 3 days from Bishkek"} →
                </LocalizedAnchor>}
              <LocalizedAnchor className="k360-text-link" href="/tours">{lang === "fr" ? "Voir tous les circuits" : lang === "it" ? "Tutti i tour" : ru ? "Готовые туры" : "Browse tours"} →</LocalizedAnchor>
            </div>
          </div>
        </div>
      </article>
      {slug === "karakol-jyrgalan-skiing" && <FieldClips lang={lang} clips={winterClips}
        title={lang === "fr" ? "Du télésiège à la neige fraîche" : lang === "it" ? "Dalla seggiovia alla neve fresca" : ru ? "От подъёмника до целины" : "From the chairlift to fresh snow"} />}
      {slug === "kyrgyzstan-itinerary-7-or-10-days" && <FieldClips lang={lang} clips={eastClips}
        title={lang === "fr" ? "Étapes autour d’Issyk-Koul" : lang === "it" ? "Tappe intorno al lago Issyk-Kul" : ru ? "Остановки у Иссык-Куля" : "Stops around Issyk-Kul"} />}
      {(places.length > 0 || slug === "best-places-in-kyrgyzstan") && <nav className="advice-topics" aria-label={placeLabels[lang].read}>
        {places.map(key => <LocalizedAnchor key={key} href={"/places/" + key}>{placeCopy[key][lang].name} →</LocalizedAnchor>)}
        <LocalizedAnchor href="/places">{placeLabels[lang].places} →</LocalizedAnchor>
      </nav>}
      <section className="k360-section advice-next">
        <div className="home-heading">
          <h2>{lang === "fr" ? "Continuez à lire" : lang === "it" ? "Continua a leggere" : ru ? "Читайте дальше" : "Keep reading"}</h2>
          <LocalizedAnchor href="/guides" className="k360-text-link">{lang === "fr" ? "Tous les conseils" : lang === "it" ? "Tutti gli articoli" : ru ? "Все статьи" : "All guides"} →</LocalizedAnchor>
        </div>
        <GuideCards lang={lang} items={more} compact />
      </section>
    </div>
  </main>;
}
