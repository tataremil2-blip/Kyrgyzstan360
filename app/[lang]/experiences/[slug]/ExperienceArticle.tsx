import Image from "next/image";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import type { Activity } from "@/lib/activities";
import type { Article } from "@/lib/experience-articles";
import { jeepClips } from "@/lib/field-clips";
import type { Locale } from "@/lib/i18n";
import type { JourneyArticleImage } from "@/lib/journeys";
import FieldClips from "../../FieldClips";
import LandingHeader from "../../LandingHeader";
import Messengers from "../../Messengers";
import { PhotoCredit } from "../../guides/GuideCards";
import JourneyPhotoAlbum from "../../journeys/[slug]/JourneyPhotoAlbum";
import "../../phase4-home.css";
import "../../landing.css";
import "../../guides/guides.css";
import "./article.css";

type Props = {
  activity: Activity;
  lang: Locale;
  article: Article;
  photos?: JourneyArticleImage[];
};

export default function ExperienceArticle({ activity, lang, article, photos }: Props) {
  const ru = lang === "ru";
  const copy = activity[lang];
  const plan = `/plan-your-trip?trip=${encodeURIComponent(copy.title)}&from=/${lang}/experiences/${activity.slug}`;
  return <main className="k360-home k360-landing advice field-story">
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Pancromo" : ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/#styles">← {lang === "fr" ? "Que faire" : lang === "it" ? "Cose da fare" : ru ? "Чем заняться" : "Things to do"}</LocalizedAnchor>
      </nav>
      <article>
        <header className="advice-split">
          <div>
            <LocalizedAnchor className="advice-tag" href="/about-emil">{lang === "fr" ? "Emil Zakirov · Kirghizistan" : lang === "it" ? "Emil Zakirov · Kirghizistan" : ru ? "Эмиль Закиров · Кыргызстан" : "Emil Zakirov · Kyrgyzstan"}</LocalizedAnchor>
            <h1>{copy.title}</h1>
            <p>{copy.description}</p>
            <div className="advice-links">
              <LocalizedAnchor className="k360-primary-button" href={plan}>{article.action} <span aria-hidden="true">→</span></LocalizedAnchor>
              <a className="k360-text-link" href="#contact-emil">{lang === "fr" ? "Message Emil" : lang === "it" ? "Messaggio" : ru ? "Написать Эмилю" : "Message Emil"} ↓</a>
            </div>
          </div>
          <figure className={article.companion ? "story-pair" : undefined}>
            <Image src={activity.image} alt={article.alt} width={760} height={540} preload
              sizes={article.companion ? "(max-width: 760px) 50vw, 266px" : "(max-width: 760px) 100vw, 540px"}
              style={{ objectPosition: article.position }} />
            {article.companion && <Image src={article.companion.src} alt={article.companion.alt}
              width={590} height={930} sizes="(max-width: 760px) 50vw, 266px" loading="eager" />}
          </figure>
        </header>
        <details className="advice-contents">
          <summary>{lang === "fr" ? "Dans cet article" : lang === "it" ? "In questo articolo" : ru ? "В этой статье" : "In this article"} <span aria-hidden="true">+</span></summary>
          <nav aria-label={lang === "fr" ? "Chapitres" : lang === "it" ? "Articolo" : ru ? "Разделы статьи" : "Article sections"}>
            {article.sections.map(({ heading }, i) => <a key={heading} href={"#part-" + (i + 1)}>{heading}</a>)}
          </nav>
        </details>
        <div className="advice-read">
          <div className="advice-body">
            {article.sections.map(({ heading, paragraphs, scene, links }, i) =>
              <section key={heading} id={"part-" + (i + 1)}>
                <h2>{heading}</h2>
                {paragraphs.map(p => <p key={p}>{p}</p>)}
                {scene && <figure className="advice-scene">
                  <Image src={scene.src} alt={scene.caption} width={720} height={440}
                    sizes="(max-width: 760px) 100vw, 660px" style={{ objectPosition: scene.position }} />
                  <figcaption>{scene.caption}</figcaption>
                  <PhotoCredit guide={scene} />
                </figure>}
                {links && <div className="story-links">
                  {links.map(([label, href]) => <LocalizedAnchor className="advice-map" key={href} href={href}>
                    {label} <span aria-hidden="true">{href.startsWith("https:") ? "↗" : "→"}</span>
                  </LocalizedAnchor>)}
                </div>}
              </section>
            )}
            {article.sources && <div className="advice-sources">
              <strong>{lang === "fr" ? "Sources" : lang === "it" ? "Fonti" : ru ? "Источники" : "Sources"}</strong>
              {article.sources.map(([label, href]) => <a key={href} href={href}>{label} ↗</a>)}
            </div>}
          </div>
          <aside>
            <section className="advice-facts" id="contact-emil">
              <h2>{lang === "fr" ? "Message Emil" : lang === "it" ? "Messaggio" : ru ? "Написать Эмилю" : "Message Emil"}</h2>
              <p>{article.contact}</p>
              <Messengers trip={article.message ?? copy.title} />
              <LocalizedAnchor className="k360-primary-button" href={plan}>{article.action} →</LocalizedAnchor>
            </section>
            <section className="advice-note">
              <h2>{lang === "fr" ? "Guide du Kirghizistan" : lang === "it" ? "Guida del Kirghizistan" : ru ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"}</h2>
              <p>{article.guidebook}</p>
              <LocalizedAnchor className="k360-text-link" href="/guide-book">{lang === "fr" ? "Explorez le guide" : lang === "it" ? "Esplora la guida" : ru ? "Смотреть гайдбук" : "Explore the guidebook"} →</LocalizedAnchor>
            </section>
          </aside>
        </div>
      </article>
      {photos && <JourneyPhotoAlbum field heading={lang === "fr" ? "Photos de nos voyages" : lang === "it" ? "Foto dei nostri viaggi" : ru ? "Фотографии из поездок" : "Photos from our trips"} images={photos} locale={lang} />}
      {activity.slug === "4x4-expeditions" && <FieldClips lang={lang} clips={jeepClips}
        title={lang === "fr" ? "Routes de montagne d’en haut" : lang === "it" ? "Strade di montagna dall'alto" : ru ? "Горные дороги с высоты" : "Mountain roads from above"} />}
      <nav className="advice-links" aria-label={lang === "fr" ? "Lire la suite" : lang === "it" ? "Leggi tutto" : ru ? "По теме" : "Read more"}>
        {activity.slug === "mountains-hiking" && (
          <LocalizedAnchor className="k360-text-link" href="/guides/ala-kul-trek-karakol">
            {{ru: "Поход к Ала-Кулю из Каракола", en: "Ala-Kul trek from Karakol", fr: "Trek au lac Ala-Kul depuis Karakol", it: "Trekking al lago Ala-Kul da Karakol"}[lang]} →
          </LocalizedAnchor>
        )}
        {activity.slug === "4x4-expeditions" && (
          <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-4x4-gpx">
            {{ru: "Как скачать трек 4×4 в GPX", en: "Save a 4×4 route as a GPX file", fr: "Exporter un itinéraire 4×4 en GPX", it: "Esportare un percorso 4×4 in GPX"}[lang]} →
          </LocalizedAnchor>
        )}
        {(activity.slug === "water-adventures" || activity.slug === "eagle-hunting-traditions") && (
          <LocalizedAnchor className="k360-text-link" href="/guides/issyk-kul-family-holiday">
            {{ru: "Иссык-Куль с детьми за четыре дня", en: "Four days at Issyk-Kul with kids", fr: "Quatre jours en famille à l’Issyk-Koul", it: "Quattro giorni con i bambini all’Issyk-Kul"}[lang]} →
          </LocalizedAnchor>
        )}
        {activity.slug === "horse-riding-nomadic-life" && (
          <LocalizedAnchor className="k360-text-link" href="/guides/song-kul-yurt-packing-list">
            {{ru: "Что взять в юрту на Сон-Куле", en: "What to pack for a yurt at Song-Kul", fr: "Que prévoir pour une nuit en yourte à Son-Koul ?", it: "Cosa portare per una notte in yurta al Song-Kul"}[lang]} →
          </LocalizedAnchor>
        )}
        {activity.slug === "silk-road-culture" && (
          <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-nomadic-life">
            {{ru: "В гости к мастерам и на летние пастбища", en: "Visit craft workshops and summer pastures", fr: "Des ateliers d’artisans aux pâturages d’été", it: "Dalle botteghe artigiane ai pascoli estivi"}[lang]} →
          </LocalizedAnchor>
        )}
        {article.more.map(([label, href]) => <LocalizedAnchor className="k360-text-link" href={href} key={href}>{label} →</LocalizedAnchor>)}
        <LocalizedAnchor className="k360-text-link" href="/guides">{lang === "fr" ? "Tous les conseils d’Emil" : lang === "it" ? "Tutti i consigli di Emil" : ru ? "Все советы Эмиля" : "All of Emil’s tips"} →</LocalizedAnchor>
      </nav>
    </div>
  </main>;
}
