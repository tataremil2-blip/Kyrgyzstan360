import {travelSession} from "@/lib/travel/session";
import { metadataFor } from "@/lib/seo";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import MobileNav from "./MobileNav";
import Image from "next/image";
import PhotoCards, { type PhotoCard } from "./PhotoCards";
import { travelIdeas } from "@/lib/travel-ideas";
import "./phase4-home.css";
import "./atlas.css";
import { guideBookProduct } from "./guide-book/product";

type ActivityIcon = "mountain" | "horse" | "jeep" | "ornament" | "hiking" | "snow" | "water" | "eagle";
type HomeActivity = { id: string; slug: string; icon: ActivityIcon };
type Copy = { introTitle: string; introText: string; plan: string; countries: string; experiences: string; ideas: string; stories: string; storySubtitle: string; team: string; teamText: string; teamLink: string; finalTitle: string; finalText: string; viewRoute: string; readStory: string; showAll: string; activityLabels: string[]; storyCards: PhotoCard[]; nav: { experiences: string; ideas: string; stories: string; team: string } };

const homeActivities: HomeActivity[] = [
  { id: "mountains", slug: "mountains-hiking", icon: "mountain" },
  { id: "horses", slug: "horse-riding-nomadic-life", icon: "horse" },
  { id: "jeep", slug: "4x4-expeditions", icon: "jeep" },
  { id: "culture", slug: "silk-road-culture", icon: "ornament" },
  { id: "hiking", slug: "mountains-hiking", icon: "hiking" },
  { id: "winter", slug: "skiing-freeride", icon: "snow" },
  { id: "water", slug: "water-adventures", icon: "water" },
  { id: "eagle-hunting", slug: "eagle-hunting-traditions", icon: "eagle" },
];

const copy: Record<"en" | "ru", Copy> = {
  ru: { introTitle: "Центральная Азия в вашем ритме", introText: "Путешествия с местными гидами — под ваши даты, интересы и компанию.", plan: "Спланировать поездку", countries: "Кыргызстан · Казахстан\nУзбекистан · Таджикистан", experiences: "Чем заняться", ideas: "Идеи для путешествия", stories: "Наши гости", storySubtitle: "Места, люди и моменты наших поездок.", team: "С местной командой — напрямую", teamText: "Мы подбираем маршрут и проверенного гида под ваш запрос. Вы общаетесь с командой, которая организует поездку.", teamLink: "Как мы работаем", finalTitle: "Обсудим вашу поездку?", finalText: "Оставьте заявку — предложим маршрут под ваши планы.", viewRoute: "Посмотреть маршрут", readStory: "Читать историю", showAll: "Показать все", activityLabels: ["Горы", "Лошади", "Джипы", "Культура", "Хайкинг", "Зима", "Вода", "Охота с беркутом"], nav: { experiences: "Впечатления", ideas: "Идеи", stories: "Наши гости", team: "О нас" }, storyCards: [{ title: "12 дней по Кыргызстану", href: "/journeys/12-days-kyrgyzstan", image: "/individual-tour.jpg", alt: "Дорога в горах Кыргызстана" }, { title: "25 дней по Центральной Азии", href: "/journeys/25-days-central-asia", image: "/rent-service-camp.jpg", alt: "Лагерь в Центральной Азии" }] },
  en: { introTitle: "Central Asia, your way", introText: "Travel with local guides — tailored to your dates, interests and group.", plan: "Plan your trip", countries: "Kyrgyzstan · Kazakhstan\nUzbekistan · Tajikistan", experiences: "Experiences", ideas: "Travel ideas", stories: "Our Guests", storySubtitle: "Places, people and moments from our journeys.", team: "With a local team — directly", teamText: "We match your journey with a trusted local guide. You speak directly with the team arranging the trip.", teamLink: "How we work", finalTitle: "Let’s talk about your trip", finalText: "Send a request and we’ll suggest a route for your plans.", viewRoute: "View route", readStory: "Read story", showAll: "Show all", activityLabels: ["Mountains", "Horses", "4×4", "Culture", "Hiking", "Winter", "Water", "Eagle hunting"], nav: { experiences: "Experiences", ideas: "Ideas", stories: "Our Guests", team: "About" }, storyCards: [{ title: "12 days across Kyrgyzstan", href: "/journeys/12-days-kyrgyzstan", image: "/individual-tour.jpg", alt: "A mountain road in Kyrgyzstan" }, { title: "25 days across Central Asia", href: "/journeys/25-days-central-asia", image: "/rent-service-camp.jpg", alt: "A Central Asia camp" }] },
};

function ActivityIcon({ kind }: { kind: ActivityIcon }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "mountain") return <svg viewBox="0 0 24 24" {...common}><path d="m3 19 6-10 3 5 3-7 6 12" /><path d="M3 19h18" /></svg>;
  if (kind === "horse") return <svg viewBox="0 0 24 24" {...common}><path d="M4 17h14l2-4-2-5-4-1-2-3-3 2-1 4-3 2v5Z" /><path d="M12 8h4m-8 9v3m9-3v3M9 6 7 4m10 5 2-2" /><circle cx="15.5" cy="9" r=".65" fill="currentColor" stroke="none" /></svg>;
  if (kind === "jeep") return <svg viewBox="0 0 24 24" {...common}><path d="M3 16v-5l2-4h10l3 4h3v5M5 16h14M7 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14 0a2 2 0 1 1-4 0 2 2 0 0ZM7 11h7" /></svg>;
  if (kind === "ornament") return <svg viewBox="0 0 24 24" {...common}><path d="M12 4c-2.5 0-4 1.4-4 3.5S9.6 11 12 11s4 1.2 4 3.5S14.5 20 12 20" /><path d="M12 4c2.5 0 4 1.4 4 3.5S14.4 11 12 11 8 12.2 8 14.5 9.5 20 12 20M4 12h16" /><path d="M6 7 4 5m14 2 2-2M6 17l-2 2m14-2 2 2" /></svg>;
  if (kind === "hiking") return <svg viewBox="0 0 24 24" {...common}><circle cx="13" cy="4.5" r="1.6" /><path d="m12 7-2 5 3 2-1 6m1-13 3 3 3-1M9 12l-3 4m8-4 3 6M3 20h18" /></svg>;
  if (kind === "snow") return <svg viewBox="0 0 24 24" {...common}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /></svg>;
  if (kind === "water") return <svg viewBox="0 0 24 24" {...common}><path d="M3 10c2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0M3 16c2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0" /></svg>;
  return <svg viewBox="0 0 24 24" {...common}><path d="M3 13c3-2 5-2 7-1 1-3 3-5 5-6-1 3-1 5 1 6 2-1 3-2 5-1-2 2-4 3-7 3-3 0-6 1-9 4 1-2 1-3-2-5Z" /><path d="M14 14c-1 2-3 3-5 3" /><circle cx="15.5" cy="10" r=".65" fill="currentColor" stroke="none" /></svg>;
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  const session = await travelSession();
  const guideLabel = lang === "ru" ? "Гайдбук" : "Guidebook";
  const mapUrl = session.active ? "/"+lang+"/my-travel" : process.env.NODE_ENV === "development" ? `http://127.0.0.1:3884/?lang=${lang}` : `https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/?lang=${lang}`;
  return <main className="k360-home">
    <header className="k360-header" id="top"><LocalizedAnchor className="k360-brand" href="/"><svg viewBox="0 0 40 32" aria-hidden="true"><circle cx="30" cy="8" r="6" fill="#df914f"/><path fill="#31776b" d="M0 28 15 3l14 25z"/><path fill="#9ccab2" d="m15 28 12-17 13 17Z"/><path fill="white" d="m9 13 6-10 6 11-6-4z"/></svg>Kyrgyzstan<span>360</span></LocalizedAnchor><nav className="k360-desktop-nav" aria-label="Primary navigation"><a href="#styles">{text.nav.experiences}</a><a href="#trips">{text.nav.ideas}</a><a href="#map">{lang === "ru" ? "Карта" : "Map"}</a><LocalizedAnchor href="/guide-book">{guideLabel}</LocalizedAnchor><a href="#how-it-works">{text.nav.stories}</a><a href="#why-travel-with-us">{text.nav.team}</a><LanguageSwitcher inline /><LocalizedAnchor className="k360-header-cta" href="/plan-your-trip">{text.plan}</LocalizedAnchor></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><a href="#styles">{text.nav.experiences}</a><a href="#trips">{text.nav.ideas}</a><a href="#map">{lang === "ru" ? "Карта" : "Map"}</a><LocalizedAnchor href="/guide-book">{guideLabel}</LocalizedAnchor><a href="#how-it-works">{text.nav.stories}</a><a href="#why-travel-with-us">{text.nav.team}</a><LocalizedAnchor className="k360-mobile-menu-cta" href="/plan-your-trip">{text.plan}</LocalizedAnchor></nav></MobileNav></div></header>
    <section className="k360-container k360-atlas" id="map" aria-labelledby="atlas-title">
      <div className="atlas-copy">
        {session.enabled && <a className="travel-entry" style={{fontWeight:700,color:"var(--k360-pine)"}} href={"/"+lang+"/my-travel"}>{lang==="ru" ? (session.active ? "Мои путешествия · Полный доступ" : "Личный кабинет") : (session.active ? "My travels · Full access" : "Traveler account")} →</a>}
        <h2 id="atlas-title">{lang === "ru" ? "Собери свой маршрут по Кыргызстану" : "Map your own trip through Kyrgyzstan"}</h2>
        <a className="k360-primary-button" href={mapUrl}>{lang === "ru" ? "Открыть карту" : "Explore the map"}<span aria-hidden="true">→</span></a>
      </div>
      <div className="atlas-picture">
        <a href={mapUrl} aria-label={lang === "ru" ? "Открыть интерактивную карту Кыргызстана" : "Open the interactive map of Kyrgyzstan"}>
          <Image src="/kyrgyzstan-map.png" width={1290} height={710} priority sizes="(max-width: 760px) 100vw, (max-width: 1200px) 60vw, 720px" alt="" />
        </a>
        <a className="atlas-credit" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </div>
    </section>
    <section className="k360-container k360-home-guide" aria-labelledby="home-guide-title">
      <LocalizedAnchor href="/guide-book" className="home-guide-link">
        <Image src="/guide-2027.webp" alt="" width={128} height={128}
          sizes="(max-width: 600px) 26vw, 128px" />
        <div className="home-guide-copy">
          <h2 id="home-guide-title">
            {lang === "ru" ? "Гайдбук по Кыргызстану" : "Kyrgyzstan Guidebook"} {guideBookProduct.updateYear}
          </h2>
          <p>{lang === "ru"
            ? "9 маршрутов от местного гида Эмиля. Где ночевать, как добраться и когда ехать."
            : "9 itineraries by Emil, a local guide. Where to stay, how to get there and when to go."}</p>
          <small>{session.active ? "KyrgyzMap · Full Access" : lang === "ru" ? "PDF на английском · 72 страницы · Продажи на паузе" : "English PDF · 72 pages · Sales paused"}</small>
        </div>
        <span className="home-guide-action">
          {lang === "ru" ? "Смотреть гайдбук" : "View guidebook"}{!session.active && " · "+(lang === "ru" ? guideBookProduct.priceRu : guideBookProduct.price)}
          <span aria-hidden="true">→</span>
        </span>
      </LocalizedAnchor>
    </section>
    <section className="k360-intro k360-container"><h1>{text.introTitle}</h1><p>{text.introText}</p><LocalizedAnchor className="k360-primary-button" href="/plan-your-trip">{text.plan}</LocalizedAnchor><small>{text.countries}</small></section>
    <section className="k360-hero-photo" aria-label="Central Asia mountain landscape"><Image src="/hero-kyrgyzstan.jpg" fill priority sizes="100vw" alt="Mountain lake in Kyrgyzstan" /></section>
    <section className="k360-section k360-container" id="styles"><h2>{text.experiences}</h2><div className="k360-activity-grid">{homeActivities.map((activity, index) => <LocalizedAnchor className="k360-activity" href={`/experiences/${activity.slug}`} key={activity.id}><ActivityIcon kind={activity.icon} /><span>{text.activityLabels[index]}</span></LocalizedAnchor>)}</div></section>
    <section className="k360-section k360-container" id="trips"><h2>{text.ideas}</h2><PhotoCards cards={travelIdeas[lang]} action={text.viewRoute} showAll={{ href: "/trips", label: text.showAll }} /></section>

    <section className="k360-section k360-container" id="how-it-works"><h2>{text.stories}</h2><p className="k360-section-lead">{text.storySubtitle}</p><PhotoCards cards={text.storyCards} action={text.readStory} showAll={{ href: "/journeys", label: text.showAll }} /></section>
    <section className="k360-section k360-container k360-team" id="why-travel-with-us"><h2>{text.team}</h2><Image src="/rent-service-camp.jpg" width={1160} height={520} sizes="(max-width: 700px) calc(100vw - 34px), 1160px" alt="A local team on a Central Asia road trip" /><p>{text.teamText}</p><LocalizedAnchor className="k360-text-link" href="/about-emil">{text.teamLink} <span>→</span></LocalizedAnchor></section>
    <section className="k360-final-cta"><div className="k360-container"><h2>{text.finalTitle}</h2><p>{text.finalText}</p><LocalizedAnchor className="k360-primary-button" href="/plan-your-trip">{text.plan}</LocalizedAnchor></div></section>
  </main>;
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "");
}
