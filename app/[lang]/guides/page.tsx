import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import { travelGuides } from "@/lib/travel-guides";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import SeoJsonLd from "../SeoJsonLd";
import LandingHeader from "../LandingHeader";
import GuideCards, { PhotoCredit } from "./GuideCards";
import "../phase4-home.css";
import "../landing.css";
import "./guides.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/guides");
}

export default async function Guides({ params }: PageProps<"/[lang]/guides">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const [feature, ...more] = travelGuides;
  const story = feature[lang];
  return <main className="k360-home k360-landing advice">
    <SeoJsonLd data={pageSchema(lang, "/guides")} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/">← {ru ? "На главную" : "Home"}</LocalizedAnchor>
      </nav>
      <h1>{ru ? "Советы Эмиля" : "Travel tips from Emil"}</h1>
      <p className="advice-intro">{ru
        ? "Сколько стоит неделя в горах, где оставить машину и как выбрать маршрут по Кыргызстану. Делюсь тем, что проверил в поездках с гостями."
        : "What a week in the mountains costs, where to leave the car and how to choose a route through Kyrgyzstan. Lessons from trips with my guests."}</p>
      <article className="advice-feature">
        <LocalizedAnchor className="advice-split" href={"/guides/" + feature.slug}>
          <Image width={720} height={440} sizes="(max-width: 760px) 100vw, 570px" src={feature.image} alt={story.alt} preload />
          <div>
            <span className="advice-tag">{story.category}</span>
            <h2>{story.title}</h2>
            <p>{story.description}</p>
            <span className="k360-primary-button">{ru ? "Читать статью" : "Read the guide"} <span aria-hidden="true">→</span></span>
          </div>
        </LocalizedAnchor>
        <PhotoCredit guide={feature} />
      </article>
      <GuideCards lang={lang} items={more} />
      <div className="advice-links">
        <LocalizedAnchor href="/map" className="k360-primary-button">{ru ? "Собрать маршрут на карте" : "Build a route on the map"} →</LocalizedAnchor>
        <LocalizedAnchor href="/guide-book" className="k360-text-link">{ru ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"} →</LocalizedAnchor>
      </div>
    </div>
  </main>;
}
