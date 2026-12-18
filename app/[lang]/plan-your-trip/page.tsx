import routes from "@/lib/trip-pdf/tour-routes.json";
import MiniGuide from "../MiniGuide";
import HomeNavLinks from "../HomeNavLinks";
import Messengers from "../Messengers";
import MobileNav from "../MobileNav";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import "../phase4-home.css";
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
  const journeySources = { individual: "6", group: "8", "journey-12-days-kyrgyzstan": "12", "journey-25-days-central-asia": "25", "journey-colors-and-traditions": "", "winter-freeride-8-days": "8", "ski-weekend-bishkek": "3", "ski-weekend-almaty": "3", "kel-suu-winter-expedition": "3", "enilchek-winter-expedition": "3" } as const;
  // Existing map links for group and individual trips carry only the localized title.
  const mapTrip = query.utm_source === "kyrgyzcraft" && query.utm_campaign === "ready_tours" &&
    query.utm_medium === "referral" && !query.source
    ? routes.find(route => (route.id === "individual" || route.id === "group") &&
        (["en","ru"] as const).some(language => context.includes(route.title[language])))
    : undefined;
  const routeId = mapTrip?.id ?? query.source;
  const source = typeof routeId === "string" && Object.hasOwn(journeySources, routeId)
    ? routeId as keyof typeof journeySources : "";
  const duration = mapTrip ? String(mapTrip.days.length) : query.duration;
  const initialDuration = source && journeySources[source] && duration === journeySources[source] ? journeySources[source] : "";
  const initialTravelers = typeof query.travelers === "string" && /^(1|2|3)$/.test(query.travelers) ? query.travelers : "";
  const initialTravelDates = typeof query.dates === "string" ? query.dates.slice(0, 180) : "";
  const from = typeof query.from === "string" && /^\/(ru|en)(?:\/(?:rent|winter-freeride|about-emil|journeys|(?:tours|experiences|journeys)\/[a-z0-9-]+))?$/.test(query.from) ? query.from : "";
  return <>
    <header className="k360-header trip-header">
      <LocalizedAnchor className="k360-brand" href="/">Kyrgyzstan<span>360</span></LocalizedAnchor>
      <nav className="k360-desktop-nav"><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /></nav>
      <div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav><HomeNavLinks /><Messengers /></nav></MobileNav></div>
    </header>
    <main className="trip-request">
    <header className="trip-request-hero"><h1 id="trip-form-heading">{text.title}</h1><p>{text.description}</p></header>
    <TripRequestForm key={JSON.stringify(query)} page={from || (source === "winter-freeride-8-days" ? "/" + lang + "/winter-freeride" : source.startsWith("journey-") ? "/" + lang + "/journeys/" + source.slice(8) : source ? "/" + lang + "/tours/" + source : "")} locale={lang} context={context} initialDuration={initialDuration} initialTravelers={initialTravelers} initialTravelDates={initialTravelDates} source={source} />
    <div className="after-request"><MiniGuide /></div>
    <section className="trip-supporting-links" aria-label={lang === "ru" ? "Полезные ссылки" : "Helpful links"}>
      <article><h2>{text.storiesTitle}</h2><p>{text.storiesText}</p><a href={`/${lang}/journeys`}>{text.storiesLink} <span>→</span></a></article>
      <article><h2>{text.whyTitle}</h2><p>{text.whyText}</p><a href={`/${lang}/#why-travel-with-us`}>{text.whyLink} <span>→</span></a></article>
    </section>
  </main></>;
}
