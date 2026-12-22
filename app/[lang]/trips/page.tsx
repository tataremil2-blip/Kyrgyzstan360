import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import Image from "next/image";
import { isLocale } from "@/lib/i18n";
import { travelIdeas } from "@/lib/travel-ideas";
import "../phase4-home.css";

const copy = {
  en: { title: "Travel ideas", intro: "Start with one of our existing travel formats, then make it your own.", action: "View route", back: "Back to home" }, fr: { title: "Idées de voyage", intro: "Commencez par l’un de nos formats de voyage existants, puis faites-le votre propre.", action: "View route", back: "Retour à la maison" }, it: { title: "Idee di viaggio", intro: "Inizia con uno dei nostri formati di viaggio esistenti, quindi fai da te.", action: "View route", back: "Torna a casa" },
  ru: { title: "Идеи для путешествия", intro: "Начните с одного из готовых форматов и адаптируйте его под себя.", action: "Посмотреть маршрут", back: "На главную" },
};

export default async function TripsPage({ params }: PageProps<"/[lang]/trips">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  return <main className="k360-home k360-trips-page">
    <section className="k360-section k360-container k360-trips-intro">
      <LocalizedAnchor className="k360-text-link" href="/">← {text.back}</LocalizedAnchor>
      <h1>{text.title}</h1>
      <p>{text.intro}</p>
      <LocalizedAnchor className="k360-text-link" href="/guides">
        {lang === "fr" ? "Guides de route et budget Emil" : lang === "it" ? "Guida di Emil e di bilancio" : lang === "ru" ? "Советы Эмиля по маршрутам и бюджету" : "Emil’s route and budget guides"} →
      </LocalizedAnchor>
      <div className="ideas-grid">
        {travelIdeas[lang].map(card => (
          <article className="k360-photo-card" key={card.href}>
            <LocalizedAnchor href={card.href} aria-label={`${text.action} · ${card.title}`}>
              <span className="idea-cover">
                <Image src={card.image} width={720} height={430} alt={card.alt} style={{ objectPosition: card.imagePosition }}
                  sizes="(max-width: 639px) 50vw, (max-width: 999px) 33vw, (max-width: 1208px) 25vw, 280px" />
                {card.imageNote && <small>{card.imageNote}</small>}
              </span>
              <h2>{card.title}<span aria-hidden="true">→</span></h2>
            </LocalizedAnchor>
          </article>
        ))}
      </div>
      {travelIdeas[lang].map(({ href, title, imageCredit }) => imageCredit && (
        <small className="idea-credit" key={href}>
          {title} · <a href={imageCredit.source} target="_blank" rel="noreferrer">{imageCredit.author}</a>
          {" · "}<a href={imageCredit.licenseUrl} target="_blank" rel="noreferrer">{imageCredit.license}</a>
        </small>
      ))}
    </section>
  </main>;
}
