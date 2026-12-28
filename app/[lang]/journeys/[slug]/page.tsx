import EmilContact from "../../EmilContact";
import TripCallout from "@/app/[lang]/TripCallout";
import SiteMark from "@/app/[lang]/SiteMark";
import { expeditionForPath } from "@/lib/expedition-highlights";
import { metadataFor } from "@/lib/seo";
import { getTranslator } from "@/lib/server-translations";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "@/app/LocalizedLink";
import { getJourney, journeys } from "@/lib/journeys";
import { isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import MobileNav from "@/app/[lang]/MobileNav";
import HomeNavLinks from "@/app/[lang]/HomeNavLinks";
import ExpeditionProgram from "./ExpeditionProgram";
import FestivalCamp, { FestivalDetour } from "./FestivalCamp";
import { expeditionDays, expeditionStages } from "@/lib/central-asia-days";
import { kyrgyzstanDays, kyrgyzstanStages } from "@/lib/kyrgyzstan-12-days";
import MiniGuide from "../../MiniGuide";
import JourneyMedia from "./JourneyMedia";
import JourneyPhotoAlbum from "./JourneyPhotoAlbum";
import { journeyIdea, journeyReading } from "./journey-ideas";
import "../journeys.css";
import "../../phase4-home.css";
import "./journey-detail.css";
import "./journey-route-map.css";

export function generateStaticParams() { return journeys.map(({ slug }) => ({ slug })); }


export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !getJourney(slug)) notFound();
  return metadataFor(lang, "/journeys/" + slug);
}

export default async function JourneyDetail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const t = await getTranslator();
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const journey = getJourney(slug);
  if (!journey) notFound();
  const article = journey.article?.[lang] ?? journeyIdea(journey, lang);
  const reading = journeyReading[slug];
  const journal = lang === "ru" ? undefined : expeditionForPath("/journeys/" + slug, lang);
  const planUrl = "/plan-your-trip?" + new URLSearchParams({
    trip: article?.title || t(journey.title), from: "/" + lang + "/journeys/" + slug, source: "journey-" + slug,
    ...(journal ? { duration: slug === "12-days-kyrgyzstan" ? "12" : "25" } : {}),
  }).toString();

  if (article) {
    const festival = slug === "summer-festival-adventure";
    const kg = slug === "12-days-kyrgyzstan";
    const expedition = slug === "25-days-central-asia" || kg;
    const labels = lang === "fr" ? { home: "Accueil", journeys: "Histoires de voyage", gallery: article.galleryHeading, plan: "Préparer mon voyage" } : lang === "it" ? { home: "Home", journeys: "Diari di viaggio", gallery: article.galleryHeading, plan: "Organizza il viaggio" } : lang === "ru"
      ? { home: "Главная", journeys: "Истории путешествий", gallery: article.galleryHeading, plan: "Спланировать поездку" }
      : { home: "Home", journeys: "Travel stories", gallery: article.galleryHeading, plan: "Plan your trip" };
    const introSections = article.galleryAfterIntro ? article.sections.slice(0, 1) : article.sections;
    const narrativeSections = article.galleryAfterIntro ? article.sections.slice(1) : [];
    const gallery = journey.articleImages && <section className="journey-article-gallery" aria-labelledby="journey-gallery-heading">
      <div className="journey-article-shell"><h2 id="journey-gallery-heading">{labels.gallery}</h2><div className="journey-article-gallery-grid">
        {journey.articleImages.map((image) => <figure key={image.src}><Image src={image.src} alt={image.alt[lang]} width={1280} height={900} sizes="(max-width: 700px) calc(100vw - 34px), (max-width: 1100px) 50vw, 380px" /></figure>)}
      </div></div>
    </section>;
    const sections = (items: typeof article.sections) => items.map((section) => <section key={section.heading}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </section>);
    const inquiry = (
      <TripCallout
        heading={article.ctaHeading}
        links={article.ctaLinks ?? [{ label: article.ctaLabel, href: planUrl }]}
      >
        {article.pricingSummary && <p className="trip-callout-price">{article.pricingSummary}</p>}
        {article.ctaParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </TripCallout>
    );
    return <main className="journey-detail journey-detail--article">
      <header className="k360-header journey-article-site-header">
        <Link className="k360-brand" href="/"><SiteMark/></Link>
        <nav className="k360-desktop-nav" aria-label="Primary navigation"><HomeNavLinks /><LanguageSwitcher inline /><Link className="k360-header-cta" href={planUrl}>{labels.plan}</Link></nav>
        <div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><HomeNavLinks /><Link className="k360-mobile-menu-cta" href={planUrl}>{labels.plan}</Link></nav></MobileNav></div>
      </header>
      <div className="journey-article-shell">
        <nav className="journey-article-breadcrumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : lang === "ru" ? "Навигация" : "Breadcrumbs"}>
          <Link href="/">{labels.home}</Link><span aria-hidden="true">/</span><Link href="/journeys">{labels.journeys}</Link><span aria-hidden="true">/</span><span>{article.cardTitle}</span>
        </nav>
        {festival ? <FestivalCamp lang={lang} article={article} cover={journey.coverImage} /> : <>
          <header className={`journey-article-heading${journey.coverImage ? "" : " journey-article-heading--text-first"}`}>
            {!journey.article && <span className="k360-kicker">{lang === "fr" ? "Idée de voyage" : lang === "it" ? "Idea di viaggio" : lang === "ru" ? "Идея поездки" : "Trip idea"}</span>}
            <h1>{article.title}</h1>
            <p>{article.subtitle}</p>
            {article.facts && <dl className="journey-article-facts">{article.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
            {journal ? <div className="journal-links">
              <a className="expedition-jump" href="#program">{lang === "it" ? "Itinerario e mappa giorno per giorno" : lang === "fr" ? "Étapes et carte du voyage" : "Daily itinerary and map"} <span aria-hidden="true">↓</span></a>
              <Link href={journal.tourPath}>{lang === "it"
                ? (kg ? "Tour privato di 12 giorni e prezzi" : "Tour privato di 25 giorni e prezzi")
                : lang === "fr" ? (kg ? "Circuit privé de 12 jours et tarif" : "Circuit privé de 25 jours et tarif")
                : (kg ? "12-day private jeep tour and price" : "25-day private summer tour and price")} <span aria-hidden="true">→</span></Link>
            </div> : expedition && <a className="expedition-jump" href="#program">Программа по дням и карта <span aria-hidden="true">↓</span></a>}
          </header>
          {journey.coverImage && <div className="journey-article-hero-media">
            <Image src={journey.coverImage} alt={article.heroAlt} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" />
          </div>}
        </>}
      </div>
      {journal && <article className="journey-article-content">{sections(introSections.slice(0, 1))}</article>}
      {expedition && <ExpeditionProgram key={slug + lang} journey={slug} lang={lang}
        stages={kg ? kyrgyzstanStages : expeditionStages}
        days={(kg ? kyrgyzstanDays : expeditionDays).map(({ day, km, ...text }) => ({ day, km, ...text[lang] }))} />}
      {festival ? inquiry : <article className="journey-article-content">
        {sections(journal ? introSections.slice(1) : introSections)}
      </article>}
      {article.galleryAfterIntro && gallery}
      {narrativeSections.length > 0 && <article className="journey-article-content journey-article-content--narrative">{sections(narrativeSections)}</article>}
      {!article.galleryAfterIntro && gallery}
      <JourneyMedia media={article.media} lang={lang} />
      {article.photoAlbum && <JourneyPhotoAlbum field={festival} heading={article.photoAlbum.heading} images={article.photoAlbum.images} locale={lang} />}
      {article.routeMap && <section className="journey-article-route-map" aria-labelledby="journey-route-map-heading"><div className="journey-article-shell"><h2 id="journey-route-map-heading">{article.routeMap.heading[lang]}</h2><figure><Image src={article.routeMap.src} alt={article.routeMap.alt[lang]} width={1920} height={1080} sizes="(max-width: 800px) calc(100vw - 34px), 980px" /><figcaption>{article.routeMap.caption[lang]}</figcaption></figure></div></section>}
      {festival && <FestivalDetour lang={lang} />}
      {reading && <nav className="journey-article-content journey-reading" aria-label={lang === "fr" ? "Lecture connexe" : lang === "it" ? "Letture correlate" : lang === "ru" ? "Материалы по теме" : "Related reading"}>
        {reading.map(link => <Link className="k360-text-link" key={link.href} href={link.href}>{link[lang]} <span aria-hidden="true">→</span></Link>)}
        {lang !== "ru" && slug === "winter-adventures-kyrgyzstan" && <>
          <Link className="k360-text-link" href="/experiences/skiing-freeride#karkyra">{lang === "fr" ? "Motoneige à Karkyra" : lang === "it" ? "Motoslitta a Karkyra" : "Snowmobile trips in Karkyra"} →</Link>
          <Link className="k360-text-link" href="/tours/kel-suu-winter-expedition">{lang === "fr" ? "Trois jours à Kel-Suu en hiver" : lang === "it" ? "Tre giorni a Kel-Suu in inverno" : "Three days to Kel-Suu in winter"} →</Link>
        </>}
        {lang !== "ru" && slug === "freeride-in-jyrgalan" &&
          <Link className="k360-text-link" href="/experiences/skiing-freeride#ski">{lang === "fr" ? "Comparer les séjours de ski et de freeride" : lang === "it" ? "Confronta i weekend di sci e i viaggi freeride" : "Compare ski weekends and freeride trips"} →</Link>}
      </nav>}
      {!festival && inquiry}
      <EmilContact lang={lang} placement="route" subject={article.title} />
      <MiniGuide />
    </main>;
  }

  return <main className="journey-detail"><section className="journey-detail-hero">{journey.coverImage && <Image src={journey.coverImage} alt="" fill priority sizes="100vw" />}<div><small>{t(journey.season === "summer" ? "Summer journey" : "Winter journey")}</small><h1>{t(journey.title)}</h1><p>{[journey.duration && t(journey.duration), journey.countries?.map(country => t(country)).join(" · ")].filter(Boolean).join(" · ")}</p></div></section><section className="journey-detail-story"><p className="journeys-kicker">{t("THE ADVENTURE")}</p>{journey.story && <p>{t(journey.story)}</p>}</section>{journey.route && <section className="journey-route"><p className="journeys-kicker">{t("THE ROUTE")}</p><div>{journey.route.map((place, index) => <span key={place}>{t(place)}{index < journey.route!.length - 1 && <b aria-hidden="true">→</b>}</span>)}</div></section>}<section className="journey-gallery"><p className="journeys-kicker">{t("MOMENTS FROM THE JOURNEY")}</p><div>{journey.galleryImages.map((image, index) => <Image key={`${image}-${index}`} src={image} alt="" width={900} height={700} />)}</div></section>{journey.review && <section className="journey-review"><p className="journeys-kicker">{t("THEIR EXPERIENCE")}</p><blockquote>“{t(journey.review)}”</blockquote>{journey.reviewerName && <cite>{journey.reviewerName}</cite>}</section>}{journey.instagramReelUrl && <section className="journey-instagram"><p className="journeys-kicker">{t("WATCH THE JOURNEY")}</p><h2>{t("See the full adventure on Instagram.")}</h2><a href={journey.instagramReelUrl} target="_blank" rel="noreferrer">{t("WATCH ON INSTAGRAM ↗")}</a></section>}
    <TripCallout
      eyebrow={t("WANT YOUR OWN ADVENTURE?")}
      heading={t("Tell us what you have in mind. We’ll help you plan it.")}
      links={[{ label: t("Build Your Adventure"), href: planUrl }]}
    />
    <EmilContact lang={lang} placement="route" subject={t(journey.title)} />
  </main>;
}
