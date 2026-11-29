import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import PhotoCards from "../PhotoCards";
import { isLocale } from "@/lib/i18n";
import { travelIdeas } from "@/lib/travel-ideas";
import "../phase4-home.css";

const copy = {
  en: { eyebrow: "TRAVEL IDEAS", title: "Travel ideas", intro: "Start with one of our existing travel formats, then make it your own.", action: "View route", back: "Back to home" },
  ru: { eyebrow: "ИДЕИ ДЛЯ ПУТЕШЕСТВИЯ", title: "Идеи для путешествия", intro: "Начните с одного из готовых форматов и адаптируйте его под себя.", action: "Посмотреть маршрут", back: "На главную" },
};

export default async function TripsPage({ params }: PageProps<"/[lang]/trips">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  return <main className="k360-home k360-trips-page">
    <section className="k360-section k360-container k360-trips-intro">
      <LocalizedAnchor className="k360-text-link" href="/">← {text.back}</LocalizedAnchor>
      <p className="k360-kicker">{text.eyebrow}</p>
      <h1>{text.title}</h1>
      <p>{text.intro}</p>
      <PhotoCards cards={travelIdeas[lang]} action={text.action} />
    </section>
  </main>;
}
