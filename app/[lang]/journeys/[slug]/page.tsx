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
import JourneyMedia from "./JourneyMedia";
import JourneyPhotoAlbum from "./JourneyPhotoAlbum";
import "../journeys.css";
import "../../phase4-home.css";
import "./journey-detail.css";
import "./journey-route-map.css";

export function generateStaticParams() { return journeys.map(({ slug }) => ({ slug })); }

const origin = "https://www.kyrgyzstan360.com";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const journey = getJourney(slug);
  if (!journey) notFound();
  const article = journey.article?.[lang];
  const title = article?.title ?? journey.title;
  const description = article?.subtitle ?? "A travel story from Kyrgyzstan and Central Asia.";
  const path = (locale: string) => `${origin}/${locale}/journeys/${slug}`;
  return {
    metadataBase: new URL(origin),
    title: `${title} | Kyrgyzstan360`,
    description,
    alternates: { canonical: path(lang), languages: { en: path("en"), ru: path("ru"), "x-default": path("en") } },
    openGraph: { title, description, images: journey.coverImage ? [{ url: journey.coverImage }] : undefined },
  };
}

export default async function JourneyDetail({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const t = await getTranslator();
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const journey = getJourney(slug);
  if (!journey) notFound();
  const article = journey.article?.[lang];

  if (article) {
    const labels = lang === "ru"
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
    return <main className="journey-detail journey-detail--article">
      <header className="k360-header journey-article-site-header">
        <Link className="k360-brand" href="/">KYRGYZSTAN360</Link>
        <nav className="k360-desktop-nav" aria-label="Primary navigation"><HomeNavLinks /><LanguageSwitcher inline /><Link className="k360-header-cta" href="/plan-your-trip">{labels.plan}</Link></nav>
        <div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><HomeNavLinks /><Link className="k360-mobile-menu-cta" href="/plan-your-trip">{labels.plan}</Link></nav></MobileNav></div>
      </header>
      <div className="journey-article-shell">
        <nav className="journey-article-breadcrumbs" aria-label={lang === "ru" ? "Навигация" : "Breadcrumbs"}>
          <Link href="/">{labels.home}</Link><span aria-hidden="true">/</span><Link href="/journeys">{labels.journeys}</Link><span aria-hidden="true">/</span><span>{article.cardTitle}</span>
        </nav>
        <header className={`journey-article-heading${journey.coverImage ? "" : " journey-article-heading--text-first"}`}>
          <h1>{article.title}</h1>
          <p>{article.subtitle}</p>
          {article.facts && <dl className="journey-article-facts">{article.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
        </header>
        {journey.coverImage && <div className="journey-article-hero-media">
          <Image src={journey.coverImage} alt={article.heroAlt} fill priority sizes="(max-width: 800px) calc(100vw - 34px), 1160px" />
        </div>}
      </div>
      <article className="journey-article-content">
        {sections(introSections)}
      </article>
      {article.galleryAfterIntro && gallery}
      {narrativeSections.length > 0 && <article className="journey-article-content journey-article-content--narrative">{sections(narrativeSections)}</article>}
      {!article.galleryAfterIntro && gallery}
      <JourneyMedia media={article.media} lang={lang} />
      {article.photoAlbum && <JourneyPhotoAlbum heading={article.photoAlbum.heading} images={article.photoAlbum.images} locale={lang} />}
      {article.itinerary && <section className="journey-article-itinerary" aria-labelledby="journey-itinerary-heading"><div className="journey-article-shell"><h2 id="journey-itinerary-heading">{article.itinerary.heading}</h2><p>{article.itinerary.intro}</p><ol>{article.itinerary.groups.map((group) => <li key={group.country}><strong>{group.country}</strong><span>{group.places}</span></li>)}</ol><p className="journey-article-itinerary-note">{article.itinerary.note}</p></div></section>}
      {article.routeMap && <section className="journey-article-route-map" aria-labelledby="journey-route-map-heading"><div className="journey-article-shell"><h2 id="journey-route-map-heading">{article.routeMap.heading[lang]}</h2><figure><Image src={article.routeMap.src} alt={article.routeMap.alt[lang]} width={1920} height={1080} sizes="(max-width: 800px) calc(100vw - 34px), 980px" /><figcaption>{article.routeMap.caption[lang]}</figcaption></figure></div></section>}
      <section className="journey-article-cta"><div className="journey-article-shell"><h2>{article.ctaHeading}</h2>{article.pricingSummary && <p className="journey-article-pricing">{article.pricingSummary}</p>}{article.ctaParagraphs.slice(article.pricingSummary ? 1 : 0).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="journey-article-cta-actions">{(article.ctaLinks ?? [{ label: article.ctaLabel, href: "/plan-your-trip" }]).map((cta) => <Link key={cta.label} className={`journey-article-cta-button${cta.variant === "secondary" ? " journey-article-cta-button--secondary" : ""}`} href={cta.href}>{cta.label}</Link>)}</div></div></section>
    </main>;
  }

  return <main className="journey-detail"><section className="journey-detail-hero">{journey.coverImage && <Image src={journey.coverImage} alt="" fill priority sizes="100vw" />}<div><small>{t(journey.season === "summer" ? "Summer journey" : "Winter journey")}</small><h1>{t(journey.title)}</h1><p>{[journey.duration && t(journey.duration), journey.countries?.map(country => t(country)).join(" · ")].filter(Boolean).join(" · ")}</p></div></section><section className="journey-detail-story"><p className="journeys-kicker">{t("THE ADVENTURE")}</p>{journey.story && <p>{t(journey.story)}</p>}<p className="journey-placeholder-note">{t("A collection of moments from a journey shared across Central Asia.")}</p></section>{journey.route && <section className="journey-route"><p className="journeys-kicker">{t("THE ROUTE")}</p><div>{journey.route.map((place, index) => <span key={place}>{t(place)}{index < journey.route!.length - 1 && <b aria-hidden="true">→</b>}</span>)}</div></section>}<section className="journey-gallery"><p className="journeys-kicker">{t("MOMENTS FROM THE JOURNEY")}</p><div>{journey.galleryImages.map((image, index) => <Image key={`${image}-${index}`} src={image} alt="" width={900} height={700} />)}</div></section>{journey.review && <section className="journey-review"><p className="journeys-kicker">{t("THEIR EXPERIENCE")}</p><blockquote>“{t(journey.review)}”</blockquote>{journey.reviewerName && <cite>{journey.reviewerName}</cite>}</section>}{journey.instagramReelUrl && <section className="journey-instagram"><p className="journeys-kicker">{t("WATCH THE JOURNEY")}</p><h2>{t("See the full adventure on Instagram.")}</h2><a href={journey.instagramReelUrl} target="_blank" rel="noreferrer">{t("WATCH ON INSTAGRAM ↗")}</a></section>}<section className="journey-final-cta"><p className="journeys-kicker">{t("WANT YOUR OWN ADVENTURE?")}</p><h2>{t("Tell us what you have in mind. We’ll help you plan it.")}</h2><Link href="/plan-your-trip">{t("Build Your Adventure")} →</Link></section></main>;
}
