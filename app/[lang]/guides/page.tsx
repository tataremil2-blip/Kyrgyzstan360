import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import { guideTopics, travelGuides } from "@/lib/travel-guides";
import { labels as placeLabels } from "../places/labels";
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
  const [feature] = travelGuides;
  const story = feature[lang];
  return <main className="k360-home k360-landing advice">
    <SeoJsonLd data={pageSchema(lang, "/guides")} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/">← {lang === "fr" ? "Accueil" : ru ? "На главную" : "Home"}</LocalizedAnchor>
      </nav>
      <h1>{lang === "fr" ? "Les conseils d’Emil" : lang === "it" ? "I consigli di Emil" : ru ? "Советы Эмиля" : "Travel tips from Emil"}</h1>
      <p className="advice-intro">{lang === "fr" ? "Où passer la journée depuis Bichkek, quelle rive de l’Issyk-Koul choisir et où dormir en chemin ? Ouvrez la carte pour adapter les étapes à votre voyage." : lang === "it" ? "Dove andare in giornata da Bishkek, quale sponda dell’Issyk-Kul scegliere e dove dormire lungo la strada? Apri la mappa e adatta le tappe al tuo viaggio." : ru
        ? "Что успеть за день из Бишкека, какой берег Иссык-Куля выбрать и где заночевать по дороге. Откройте маршрут из статьи на карте и меняйте остановки под свои планы."
        : "Where to go for a day from Bishkek, which shore of Issyk-Kul to take and where to spend the night. Open a route on the map and adjust the stops to fit your trip."}</p>
      <nav className="advice-topics" aria-label={lang === "fr" ? "Parcourir par sujet" : lang === "it" ? "Sfoglia per argomento" : ru ? "Темы статей" : "Browse by topic"}>
        {guideTopics.map(topic => <a key={topic.id} href={"#" + topic.id}>{topic[lang]} <span aria-hidden="true">↓</span></a>)}
        <LocalizedAnchor href="/places">{placeLabels[lang].places} <span aria-hidden="true">→</span></LocalizedAnchor>
      </nav>
      <article className="advice-feature">
        <LocalizedAnchor className="advice-split" href={"/guides/" + feature.slug}>
          <Image width={720} height={440} sizes="(max-width: 760px) 100vw, 570px" src={feature.image} alt={story.alt}
            style={{ objectPosition: feature.imagePosition }} preload />
          <div>
            <span className="advice-tag">{story.category}</span>
            <h2>{story.title}</h2>
            <p>{story.description}</p>
            <span className="k360-primary-button">{lang === "fr" ? "Lire le guide" : lang === "it" ? "Leggi la guida" : ru ? "Читать статью" : "Read the guide"} <span aria-hidden="true">→</span></span>
          </div>
        </LocalizedAnchor>
        <PhotoCredit guide={feature} />
      </article>
      {guideTopics.map(topic => <section className="advice-topic" key={topic.id} id={topic.id}>
        <div className="home-heading">
          <h2>{topic[lang]}</h2>
          <a className="k360-text-link" href="#top">{lang === "fr" ? "Haut de page" : lang === "it" ? "Torna su" : ru ? "Наверх" : "Top"} ↑</a>
        </div>
        <GuideCards lang={lang} items={topic.guides} compact stacked={topic.id === "summer-2027"} />
      </section>)}
      <div className="advice-links">
        <LocalizedAnchor href="/road-trip-planner" className="k360-primary-button">{lang === "fr" ? "Planifiez un voyage en voiture" : lang === "it" ? "Organizza un viaggio su strada" : ru ? "Выбрать маршрут" : "Plan a road trip"} →</LocalizedAnchor>
        <LocalizedAnchor href="/trip-calculator" className="k360-text-link">{lang === "fr" ? "Calculateur des coûts de voyage" : lang === "it" ? "Calcolo del costo del viaggio" : ru ? "Калькулятор поездки" : "Trip cost calculator"} →</LocalizedAnchor>
        <LocalizedAnchor href="/guide-book" className="k360-text-link">{lang === "fr" ? "Guide du Kirghizistan" : lang === "it" ? "Guida del Kirghizistan" : ru ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"} →</LocalizedAnchor>
      </div>
    </div>
  </main>;
}
