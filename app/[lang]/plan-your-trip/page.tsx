import EmilContact from "../EmilContact";
import routes from "@/lib/trip-pdf/tour-routes.json";
import catalog from "@/lib/trip-pdf/catalog.json";
import { findGuide } from "@/lib/travel-guides";
import MiniGuide from "../MiniGuide";
import SiteMark from "../SiteMark";
import TripBackLink from "./TripBackLink";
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
import { isPlaceSlug } from "@/lib/place-slugs";
import { rentalCopy } from "../rent/rental-copy";
import type { RentalType } from "../analytics";
import TripRequestForm from "./TripRequestForm";
import "./trip-request.css";
import "./mobile-overrides.css";

// Keep rental text on the server side of analytics. Only a category goes to the tag.
function rentalCategory(context: string, lang: keyof typeof rentalCopy): RentalType {
  const copy = rentalCopy[lang];
  if (context === copy.moto) return "motorcycle";
  if (context === copy.gear) return "equipment";
  if (context === copy.rental || context.startsWith(copy.rental + " · ")) return "car";
  return "other";
}

const rentalIntro = {
  ru: { title: "Запросить стоимость аренды", description: "Укажите даты и маршрут. Эмиль узнает у местных прокатов, какие варианты доступны и сколько стоит аренда." },
  en: { title: "Request a rental quote", description: "Share your dates and route. Emil will check availability and prices with local rental companies." },
  fr: { title: "Demander un devis de location", description: "Indiquez vos dates et votre itinéraire. Emil vérifiera les disponibilités et les tarifs auprès des loueurs locaux." },
  it: { title: "Richiedi un preventivo di noleggio", description: "Indica le date e l’itinerario. Emil verificherà disponibilità e tariffe con i noleggiatori locali." },
};

const copy = {
  en: {
    title: "Plan your trip", description: "Leave your name and one way to reach you. Emil and the local team will suggest a route and confirm the price for your dates. No payment is due now.",
    mapTitle: "Not sure what to see in Kyrgyzstan?", mapText: "Explore the map, pick your stops and build your own route.", mapLink: "Open the map",
    storiesTitle: "Explore our travel stories", storiesText: "Discover the places we’ve explored together with our travelers.", storiesLink: "Explore stories",
    whyTitle: "Why travel with us", whyText: "Meet the local team that plans the route, selects guides and helps make the trip happen.", whyLink: "How we work",
  },
  fr: {
    title: "Préparez votre voyage", description: "Indiquez votre nom et un moyen de vous joindre. Emil et son équipe vous proposeront un itinéraire et un tarif pour vos dates. Aucun paiement à cette étape.",
    mapTitle: "Que voir au Kirghizistan ?", mapText: "Explorez la carte, choisissez vos étapes et créez votre itinéraire.", mapLink: "Ouvrir la carte",
    storiesTitle: "Récits de voyage", storiesText: "Découvrez les lieux que nous avons explorés avec nos voyageurs.", storiesLink: "Lire les récits",
    whyTitle: "Pourquoi voyager avec nous ?", whyText: "Rencontrez l’équipe locale qui prépare votre itinéraire, choisit les guides et organise votre voyage.", whyLink: "Notre façon de travailler",
  },
  it: {
    title: "Organizza il tuo viaggio", description: "Lascia il tuo nome e un recapito. Emil e le guide locali ti proporranno un itinerario e ti comunicheranno il prezzo per le tue date. Nessun pagamento ora.",
    mapTitle: "Non sai cosa vedere in Kirghizistan?", mapText: "Esplora la mappa, scegli le tappe e crea il tuo itinerario.", mapLink: "Apri la mappa",
    storiesTitle: "Storie di viaggio", storiesText: "Scopri i luoghi che abbiamo esplorato insieme ai nostri ospiti.", storiesLink: "Leggi le storie",
    whyTitle: "Perché viaggiare con noi", whyText: "Conosci le persone che sul posto organizzano il viaggio, scelgono le guide e preparano l’itinerario.", whyLink: "Come lavoriamo",
  },
  ru: {
    title: "Спланируем вашу поездку", description: "Оставьте имя и один контакт. Эмиль и местные гиды предложат маршрут и уточнят стоимость на ваши даты. Сейчас платить не нужно.",
    mapTitle: "Не знаете, что посмотреть в Кыргызстане?", mapText: "Изучите карту, выберите интересные места и соберите свой маршрут.", mapLink: "Открыть карту",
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
  const guide = typeof query.guide === "string" && !query.source && !query.trip && !query.stops
    ? findGuide(query.guide) : undefined;
  let context = guide?.inquiry[lang].context ?? (typeof query.trip === "string" ? query.trip.slice(0, 1500) : "");
  const bookRoute = !query.source && !query.trip && !query.stops && !query.guide
    ? catalog.guides.find(route => route.days.length === 3 && route.id === query.bookRoute) : undefined;
  if (bookRoute) context = (lang === "fr" ? "Circuit en 4×4 avec guide · " : lang === "it" ? "Tour in fuoristrada con guida · " : lang === "ru" ? "Джип-тур с гидом · " : "Guided jeep tour · ") + bookRoute[lang];
  let routeHref = bookRoute ? `/${lang}/map?guide=${bookRoute.id}&view=tours` : "";
  if (typeof query.stops === "string" && !query.source && !query.trip) {
    const { guestPoints, guestStops } = await import("@/lib/travel/map-intent");
    const stops = query.stops.split(",");
    if (guestStops(stops)) {
      routeHref = `/${lang}/map?stops=${stops.join(",")}`;
      const title = stops.map(id => guestPoints[id][lang]).join(" → ");
      const intro = lang === "fr" ? "Je souhaite un devis pour cet itinéraire. " : lang === "it" ? "Vorrei un preventivo per questo itinerario. " : lang === "ru" ? "Прошу рассчитать поездку по маршруту. " : "Please quote this route for me. ";
      // Long translated names can exceed the lead field limit. Keep the entire route in that case.
      context = intro + (intro.length + title.length <= 1500 ? title : routeHref);
    }
  }
  const journeySources = {
    individual: "6", group: "7", "highland-loop": "10", "osh-to-bishkek": "12", "central-asia-25-days": "25",
    "journey-12-days-kyrgyzstan": "12", "journey-25-days-central-asia": "25", "journey-colors-and-traditions": "",
    "journey-summer-festival-adventure": "",
    "winter-freeride-8-days": "8", "ski-weekend-bishkek": "3", "ski-weekend-almaty": "3",
    "kel-suu-winter-expedition": "3", "enilchek-winter-expedition": "3",
  } as const;
  // The public map links summer tours by their localized title. Older referrals include an introduction.
  const referral = query.utm_source === "kyrgyzcraft" && query.utm_campaign === "ready_tours" &&
    query.utm_medium === "referral";
  const mapTrip = !query.source && !routeHref ? routes.find(route =>
    ["individual", "group", "highland-loop"].includes(route.id) &&
    (["en","ru","it","fr"] as const).some(language => referral
      ? context.includes(route.title[language]) : context === route.title[language])) : undefined;
  const routeId = mapTrip?.id ?? query.source;
  const source = typeof routeId === "string" && Object.hasOwn(journeySources, routeId)
    ? routeId as keyof typeof journeySources : "";
  const duration = mapTrip ? String(mapTrip.days.length) : query.duration;
  const initialDuration = bookRoute ? String(bookRoute.days.length) : source && journeySources[source] && duration === journeySources[source] ? journeySources[source] : "";
  const initialTravelers = typeof query.travelers === "string" && /^([1-9]\d?|100)$/.test(query.travelers) ? query.travelers : "";
  const initialTravelDates = typeof query.dates === "string" ? query.dates.slice(0, 180) : "";
  const originPage = typeof query.from === "string" ? query.from : "";
  const placePath = `/${lang}/places`;
  const from = originPage === placePath ||
    (originPage.startsWith(placePath + "/") && isPlaceSlug(originPage.slice(placePath.length + 1))) ||
    /^\/(ru|en|it|fr)(?:\/(?:rent|winter-freeride|about-emil|journeys|(?:tours|experiences|journeys)\/[a-z0-9-]+))?$/.test(originPage)
    ? originPage : "";
  const rental = from === `/${lang}/rent` && !!context && !source && !routeHref;
  const intro = rental ? rentalIntro[lang] : text;
  // The chat opens outside this site. Never put query.trip, dates, guest stops
  // or free text into that URL. Resolve the subject from public content only.
  const rentalLabels = rentalCopy[lang];
  const rentalOption = [rentalLabels.moto, rentalLabels.gear, rentalLabels.rental,
    ...["Toyota Land Cruiser 100", "Lexus LX 470"].map(model => rentalLabels.rental + " · " + model)]
    .find(label => label === context);
  const tourTitle = routes.find(route => route.id === (source === "winter-freeride-8-days" ? "winter-freeride" : source))?.title[lang];
  const extraTitle = {
    ru: ["Ош — Бишкек, 12 дней", "Центральная Азия, 25 дней", "Экспедиция по бездорожью", "Мой маршрут в KyrgyzMap"],
    en: ["Osh to Bishkek, 12 days", "Central Asia, 25 days", "Off-road expedition", "My KyrgyzMap itinerary"],
    it: ["Da Osh a Bishkek, 12 giorni", "Asia centrale, 25 giorni", "Spedizione in fuoristrada", "Il mio itinerario su KyrgyzMap"],
    fr: ["D’Och à Bichkek, 12 jours", "Asie centrale, 25 jours", "Expédition hors route", "Mon itinéraire sur KyrgyzMap"],
  }[lang];
  const subject = rental ? rentalOption ?? rentalLabels.rental : tourTitle ?? bookRoute?.[lang] ??
    (["osh-to-bishkek", "journey-12-days-kyrgyzstan"].includes(source) ? extraTitle[0]
      : ["central-asia-25-days", "journey-25-days-central-asia"].includes(source) ? extraTitle[1]
      : from === `/${lang}/tours/extreme-group` ? extraTitle[2] : routeHref ? extraTitle[3] : undefined);
  return <>
    <header className="k360-header trip-header">
      <LocalizedAnchor className="k360-brand" href="/"><SiteMark /></LocalizedAnchor>
      <nav className="k360-desktop-nav"><HomeNavLinks /><Messengers compact /><LanguageSwitcher inline /></nav>
      <div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav><HomeNavLinks /><Messengers /></nav></MobileNav></div>
    </header>
    <main className="trip-request">
    <div className="trip-request-nav"><TripBackLink locale={lang} /></div>
    <header className="trip-request-hero">
      <h1 id="trip-form-heading">{intro.title}</h1><p>{intro.description}</p>
    </header>
    <TripRequestForm key={JSON.stringify(query)} rental={rental} rentalType={rental ? rentalCategory(context, lang) : undefined}
      directContact={<EmilContact lang={lang} placement="form" subject={subject} />}
      page={guide ? `/${lang}/guides/${guide.slug}` : routeHref ? `/${lang}/map` : from || (source === "winter-freeride-8-days" ? "/" + lang + "/winter-freeride" : source.startsWith("journey-") ? "/" + lang + "/journeys/" + source.slice(8) : source ? "/" + lang + "/tours/" + source : "")}
      locale={lang} routeHref={routeHref} context={context} initialDuration={initialDuration} initialTravelers={initialTravelers} initialTravelDates={initialTravelDates} source={source} />
    {!context && !source && <div className="trip-more"><div className="trip-map">
        <div><h2>{text.mapTitle}</h2><p>{text.mapText}</p></div>
        <a className="k360-primary-button" href={`/${lang}/map`}>{text.mapLink} <span aria-hidden="true">→</span></a>
    </div></div>}
    <div className="after-request"><MiniGuide /></div>
    <section className="trip-supporting-links" aria-label={lang === "fr" ? "Liens utiles" : lang === "it" ? "Link utili" : lang === "ru" ? "Полезные ссылки" : "Helpful links"}>
      <article><h2>{text.storiesTitle}</h2><p>{text.storiesText}</p><a href={`/${lang}/journeys`}>{text.storiesLink} <span>→</span></a></article>
      <article><h2>{text.whyTitle}</h2><p>{text.whyText}</p><a href={`/${lang}/#why-travel-with-us`}>{text.whyLink} <span>→</span></a></article>
    </section>
  </main></>;
}
