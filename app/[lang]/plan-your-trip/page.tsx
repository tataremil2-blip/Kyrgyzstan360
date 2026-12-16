import SiteMark from "@/app/[lang]/SiteMark";
import { metadataFor } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import TripRequestForm from "./TripRequestForm";
import "./trip-request.css";
import "./mobile-overrides.css";

const copy = {
  en: {
    title: "Plan your trip", description: "Tell us what you’d love to see and experience. The Kyrgyzstan360 team will help plan a journey around your interests and available time.",
    storiesTitle: "Explore our travel stories", storiesText: "Discover the places we’ve explored together with our travelers.", storiesLink: "Explore stories",
    whyTitle: "Why travel with us", whyText: "Meet the local team that plans the route, selects guides and helps make the trip happen.", whyLink: "How we work",
  },
  ru: {
    title: "Спланируем вашу поездку", description: "Расскажите, что вы хотели бы увидеть и попробовать. Команда Kyrgyzstan360 поможет подобрать маршрут под ваши интересы и время.",
    storiesTitle: "Посмотреть истории наших путешествий", storiesText: "Узнайте, какие места мы открывали вместе с путешественниками.", storiesLink: "Смотреть истории",
    whyTitle: "Почему путешествуют с нами", whyText: "Познакомьтесь с местной командой, которая планирует маршрут, подбирает гидов и организует поездку.", whyLink: "Как мы работаем",
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/plan-your-trip">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/plan-your-trip");
}

export default async function PlanYourTrip({ params, searchParams }: PageProps<"/[lang]/plan-your-trip">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  const query = await searchParams;
  const context = typeof query.trip === "string" ? query.trip.slice(0, 1500) : "";
  const journeySources = { "journey-12-days-kyrgyzstan": "12", "journey-25-days-central-asia": "25", "journey-colors-and-traditions": "", "winter-freeride-8-days": "8", "ski-weekend-bishkek": "3", "ski-weekend-almaty": "3", "kel-suu-winter-expedition": "3", "enilchek-winter-expedition": "3" } as const;
  const source = typeof query.source === "string" && Object.hasOwn(journeySources, query.source) ? query.source as keyof typeof journeySources : "";
  const initialDuration = source && journeySources[source] && query.duration === journeySources[source] ? journeySources[source] : "";
  const initialTravelers = typeof query.travelers === "string" && /^(1|2|3)$/.test(query.travelers) ? query.travelers : "";
  const initialTravelDates = typeof query.dates === "string" ? query.dates.slice(0, 180) : "";
  return <main className="trip-request">
    <header className="trip-request-hero"><a href={`/${lang}`} className="trip-request-brand"><SiteMark/></a><h1 id="trip-form-heading">{text.title}</h1><p>{text.description}</p></header>
    <TripRequestForm locale={lang} context={context} initialDuration={initialDuration} initialTravelers={initialTravelers} initialTravelDates={initialTravelDates} source={source} />
    <section className="trip-supporting-links" aria-label={lang === "ru" ? "Полезные ссылки" : "Helpful links"}>
      <article><h2>{text.storiesTitle}</h2><p>{text.storiesText}</p><a href={`/${lang}/journeys`}>{text.storiesLink} <span>→</span></a></article>
      <article><h2>{text.whyTitle}</h2><p>{text.whyText}</p><a href={`/${lang}/#why-travel-with-us`}>{text.whyLink} <span>→</span></a></article>
    </section>
  </main>;
}
