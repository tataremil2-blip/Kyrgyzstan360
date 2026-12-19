import SiteMark from "@/app/[lang]/SiteMark";
import { metadataFor } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import routes from "@/lib/trip-pdf/tour-routes.json";
import TripBackLink from "./TripBackLink";
import TripRequestForm from "./TripRequestForm";
import "./trip-request.css";
import "./mobile-overrides.css";

const copy = {
  en: {
    title: "Plan your trip", description: "Tell us what you’d like to see and how much time you have. Our local team will suggest a route that fits.",
    mapTitle: "Not sure what to see in Kyrgyzstan?", mapText: "Explore the map, pick your stops and build your own route.", mapLink: "Open the map",
    storiesTitle: "Explore our travel stories", storiesText: "Discover the places we’ve explored together with our travelers.", storiesLink: "Explore stories",
    whyTitle: "Why travel with us", whyText: "Meet the local team that plans the route, selects guides and helps make the trip happen.", whyLink: "How we work",
  },
  ru: {
    title: "Спланируем вашу поездку", description: "Расскажите, что вам интересно и сколько у вас дней. Эмиль и местные гиды предложат подходящий маршрут.",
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
  const navigation = <div className="trip-request-nav">
    <TripBackLink locale={lang} />
    <a href={`/${lang}`} className="trip-request-brand"><SiteMark/></a>
  </div>;
  if (query.estimate !== undefined) {
    const ru = lang === "ru";
    const { budgetReview } = await import("@/lib/email-leads/budget-review");
    const review = await budgetReview(query.estimate, query.intent, lang)
      .catch(() => ({ state: "error", href: `/${lang}/map` } as const));
    if (review.state !== "ready") {
      const notice = {
        invalid: ru ? "Откройте сохранённый маршрут на карте и выберите услугу." : "Open a saved route on the map and select a service.",
        signin: ru ? "Войдите в свой аккаунт, чтобы открыть расчёт и проверить заявку." : "Sign in to view your estimate and check your request.",
        refresh: ru ? "Расчёт изменился или недоступен. Проверьте маршрут и пересчитайте бюджет на карте." : "The estimate has changed or is unavailable. Check the route and recalculate your budget on the map.",
        error: ru ? "Не удалось загрузить расчёт. Попробуйте ещё раз позже." : "We couldn’t load your estimate. Please try again later.",
      };
      return <main className="trip-request">
        <header className="trip-request-hero">{navigation}
          <h1>{text.title}</h1><p>{notice[review.state]}</p>
          <a className="trip-success-continue" href={review.href}>{review.state === "signin" ? (ru ? "Войти" : "Sign in") : text.mapLink} →</a>
        </header>
      </main>;
    }
    return <main className="trip-request">
      <header className="trip-request-hero">{navigation}
        <h1 id="trip-form-heading">{review.title}</h1>
        <p>{review.onRequest
          ? (ru ? "Для группы от 11 гостей подберём машины с водителями и рассчитаем стоимость джип-тура по вашему маршруту." : "For groups of 11 or more, we’ll arrange jeeps with drivers and quote your route individually.")
          : (ru ? "Проверьте маршрут и расчёт. Мы уточним цену и даты до бронирования." : "Check your route and estimate. We’ll confirm the price and dates with you before booking.")}</p>
        <section className="trip-budget-review">
          <h2>{!review.onRequest && (ru ? "Предварительная стоимость · " : "Estimated cost · ")}{review.total}</h2>
          {review.depositNote && <p className="trip-privacy">{review.depositNote}</p>}
          <p>{review.itinerary}</p>
          <details>
            <summary>{review.onRequest ? (ru ? "Детали поездки" : "Trip details") : (ru ? "Детали расчёта" : "Estimate details")}</summary>
            <dl>{review.rows.map(([label, value], i) => <div key={i}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </details>
          <a href={review.href}>{ru ? "Изменить на карте" : "Edit on map"} →</a>
          {review.crmProject && <p className="trip-privacy">{ru
            ? "После отправки мы сохраним ваше имя, контакты, идентификатор аккаунта, маршрут и смету в тестовой CRM для обработки заявки. Используйте тестовые данные."
            : "When you submit, we’ll save your name, contact details, account ID, route and estimate in our test CRM to handle the enquiry. Please use test data."}</p>}
        </section>
      </header>
      <TripRequestForm key={review.ref.fingerprint} locale={lang} budgetRef={review.ref}
        initialDuration={String(review.days)} initialTravelDates={review.dates} initialTravelers={review.travelers?.toString()}
        previewOnly={process.env.VERCEL_ENV !== "preview" || process.env.K360_PREVIEW_LIVE_FORM !== "1"} />
    </main>;
  }
  let context = typeof query.trip === "string" ? query.trip.slice(0, 1500) : "";
  if (typeof query.stops === "string" && !query.source && !query.trip) {
    const {guestPoints, guestStops} = await import("@/lib/travel/map-intent");
    const stops = query.stops.split(",");
    if (guestStops(stops)) {
      context = (lang === "ru" ? "Прошу рассчитать поездку по маршруту. " : "Please quote this route for me. ") +
        stops.map(id => guestPoints[id][lang]).join(" → ");
    }
  }
  const journeySources = { "journey-12-days-kyrgyzstan": "12", "journey-25-days-central-asia": "25", "journey-colors-and-traditions": "", "winter-freeride-8-days": "8", "ski-weekend-bishkek": "3", "ski-weekend-almaty": "3", "kel-suu-winter-expedition": "3", "enilchek-winter-expedition": "3" } as const;
  const source = typeof query.source === "string" && Object.hasOwn(journeySources, query.source) ? query.source as keyof typeof journeySources : "";
  // The map sends the localized title and duration for summer tours without a source.
  const mapTour = !query.source && routes.find(route =>
    ["individual", "group", "highland-loop"].includes(route.id) && (route.title.en === context || route.title.ru === context));
  const duration = source ? journeySources[source] : mapTour ? String(mapTour.days.length) : "";
  const initialDuration = query.duration === duration ? duration : "";
  const initialTravelers = typeof query.travelers === "string" && /^([1-9]\d?|100)$/.test(query.travelers) ? query.travelers : "";
  const initialTravelDates = typeof query.dates === "string" ? query.dates.slice(0, 180) : "";
  const previewOnly = process.env.VERCEL_ENV === "preview" &&
    process.env.VERCEL_GIT_COMMIT_REF === "codex/travel-space-preview" &&
    process.env.K360_PREVIEW_LIVE_FORM !== "1";
  return <main className="trip-request">
    <header className="trip-request-hero">
      {navigation}
      <h1 id="trip-form-heading">{text.title}</h1>
      <p>{text.description}</p>
      <div className="trip-map">
        <div><h2>{text.mapTitle}</h2><p>{text.mapText}</p></div>
        <a className="k360-primary-button" href={`/${lang}/map`}>{text.mapLink} <span aria-hidden="true">→</span></a>
      </div>
    </header>
    <TripRequestForm key={JSON.stringify([context, initialDuration, initialTravelers, initialTravelDates, source])}
      locale={lang} context={context} initialDuration={initialDuration} initialTravelers={initialTravelers}
      initialTravelDates={initialTravelDates} source={source} previewOnly={previewOnly} />
    <section className="trip-supporting-links" aria-label={lang === "ru" ? "Полезные ссылки" : "Helpful links"}>
      <article><h2>{text.storiesTitle}</h2><p>{text.storiesText}</p><a href={`/${lang}/journeys`}>{text.storiesLink} <span>→</span></a></article>
      <article><h2>{text.whyTitle}</h2><p>{text.whyText}</p><a href={`/${lang}/#why-travel-with-us`}>{text.whyLink} <span>→</span></a></article>
    </section>
  </main>;
}
