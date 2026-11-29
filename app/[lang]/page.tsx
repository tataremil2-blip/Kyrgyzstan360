import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import MobileNav from "./MobileNav";
import { activities, type ActivityIcon } from "@/lib/activities";
import "./phase4-home.css";

type Card = { title: string; href: string; image: string; alt: string };
type Copy = { introTitle: string; introText: string; plan: string; countries: string; experiences: string; ideas: string; stories: string; storySubtitle: string; team: string; teamText: string; teamLink: string; finalTitle: string; finalText: string; viewRoute: string; readStory: string; activityLabels: string[]; cards: Card[]; storyCards: Card[]; nav: { experiences: string; ideas: string; stories: string; team: string } };

const copy: Record<"en" | "ru", Copy> = {
  ru: { introTitle: "Центральная Азия в вашем ритме", introText: "Путешествия с местными гидами — под ваши даты, интересы и компанию.", plan: "Спланировать поездку", countries: "Кыргызстан · Казахстан\nУзбекистан · Таджикистан", experiences: "Чем заняться", ideas: "Идеи для путешествия", stories: "Истории путешествий", storySubtitle: "Места, люди и моменты наших поездок.", team: "С местной командой — напрямую", teamText: "Мы подбираем маршрут и проверенного гида под ваш запрос. Вы общаетесь с командой, которая организует поездку.", teamLink: "Как мы работаем", finalTitle: "Обсудим вашу поездку?", finalText: "Оставьте заявку — предложим маршрут под ваши планы.", viewRoute: "Посмотреть маршрут", readStory: "Читать историю", activityLabels: ["Горы", "Лошади", "Джипы", "Культура", "Фотография", "Зима", "Вода", "Беркуты"], nav: { experiences: "Впечатления", ideas: "Идеи", stories: "Истории", team: "О нас" }, cards: [{ title: "Горы и озёра", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Горы и озеро в Кыргызстане" }, { title: "Зимние приключения", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Зимние горы Кыргызстана" }], storyCards: [{ title: "12 дней по Кыргызстану", href: "/journeys/12-days-kyrgyzstan", image: "/individual-tour.jpg", alt: "Дорога в горах Кыргызстана" }, { title: "25 дней по Центральной Азии", href: "/journeys/25-days-central-asia", image: "/rent-service-camp.jpg", alt: "Лагерь в Центральной Азии" }] },
  en: { introTitle: "Central Asia, your way", introText: "Travel with local guides — tailored to your dates, interests and group.", plan: "Plan your trip", countries: "Kyrgyzstan · Kazakhstan\nUzbekistan · Tajikistan", experiences: "Experiences", ideas: "Travel ideas", stories: "Travel stories", storySubtitle: "Places, people and moments from our journeys.", team: "With a local team — directly", teamText: "We match your journey with a trusted local guide. You speak directly with the team arranging the trip.", teamLink: "How we work", finalTitle: "Let’s talk about your trip", finalText: "Send a request and we’ll suggest a route for your plans.", viewRoute: "View route", readStory: "Read story", activityLabels: ["Mountains", "Horses", "4×4", "Culture", "Photography", "Winter", "Water", "Eagles"], nav: { experiences: "Experiences", ideas: "Ideas", stories: "Stories", team: "About" }, cards: [{ title: "Mountains & lakes", href: "/tours/individual", image: "/hero-kyrgyzstan.jpg", alt: "Mountains and a lake in Kyrgyzstan" }, { title: "Winter adventures", href: "/winter-freeride", image: "/winter-freeride-snowcat.png", alt: "Winter mountains in Kyrgyzstan" }], storyCards: [{ title: "12 days across Kyrgyzstan", href: "/journeys/12-days-kyrgyzstan", image: "/individual-tour.jpg", alt: "A mountain road in Kyrgyzstan" }, { title: "25 days across Central Asia", href: "/journeys/25-days-central-asia", image: "/rent-service-camp.jpg", alt: "A Central Asia camp" }] },
};

function ActivityIcon({ kind }: { kind: ActivityIcon }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "mountain") return <svg viewBox="0 0 24 24" {...common}><path d="m3 19 6-10 3 5 3-7 6 12" /><path d="M3 19h18" /></svg>;
  if (kind === "horse") return <svg viewBox="0 0 24 24" {...common}><path d="M5 17V9l5-3 4 2 3-1 2 4-3 2v4" /><path d="M8 17v2m7-2v2M9 9l-2-2" /></svg>;
  if (kind === "jeep") return <svg viewBox="0 0 24 24" {...common}><path d="M3 16v-5l2-4h10l3 4h3v5M5 16h14M7 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14 0a2 2 0 1 1-4 0 2 2 0 0ZM7 11h7" /></svg>;
  if (kind === "silk-road") return <svg viewBox="0 0 24 24" {...common}><path d="M4 19 10 5l4 8 3-5 3 11M3 19h18" /><path d="M10 5 7 3" /></svg>;
  if (kind === "camera") return <svg viewBox="0 0 24 24" {...common}><path d="M4 8h4l2-2h4l2 2h4v10H4z" /><circle cx="12" cy="13" r="3" /></svg>;
  if (kind === "snow") return <svg viewBox="0 0 24 24" {...common}><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" /></svg>;
  if (kind === "water") return <svg viewBox="0 0 24 24" {...common}><path d="M3 10c2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0M3 16c2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0 2.3 2 4.7 2 7 0" /></svg>;
  return <svg viewBox="0 0 24 24" {...common}><path d="M3 13c5-1 7-5 9-9 1 4 3 6 9 8-4 1-7 4-9 8-2-3-5-5-9-7Z" /><circle cx="15.5" cy="10" r=".8" fill="currentColor" stroke="none" /></svg>;
}
function PhotoCards({ cards, action }: { cards: Card[]; action: string }) { return <div className="k360-two-card-grid">{cards.map((card) => <article className="k360-photo-card" key={card.href}><LocalizedAnchor href={card.href}><Image src={card.image} width={720} height={430} sizes="(max-width: 680px) 50vw, 50vw" alt={card.alt} /></LocalizedAnchor><h3>{card.title}</h3><LocalizedAnchor className="k360-text-link" href={card.href}>{action} <span>→</span></LocalizedAnchor></article>)}</div>; }

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  return <main className="k360-home">
    <header className="k360-header" id="top"><LocalizedAnchor className="k360-brand" href="/">KYRGYZSTAN360</LocalizedAnchor><nav className="k360-desktop-nav" aria-label="Primary navigation"><a href="#styles">{text.nav.experiences}</a><a href="#trips">{text.nav.ideas}</a><a href="#how-it-works">{text.nav.stories}</a><a href="#why-travel-with-us">{text.nav.team}</a><LanguageSwitcher inline /><LocalizedAnchor className="k360-header-cta" href="/plan-your-trip">{text.plan}</LocalizedAnchor></nav><div className="k360-mobile-actions"><LanguageSwitcher inline /><MobileNav className="k360-mobile-menu"><nav aria-label="Mobile navigation"><a href="#styles">{text.nav.experiences}</a><a href="#trips">{text.nav.ideas}</a><a href="#how-it-works">{text.nav.stories}</a><a href="#why-travel-with-us">{text.nav.team}</a><LocalizedAnchor className="k360-mobile-menu-cta" href="/plan-your-trip">{text.plan}</LocalizedAnchor></nav></MobileNav></div></header>
    <section className="k360-hero-photo" aria-label="Central Asia mountain landscape"><Image src="/hero-kyrgyzstan.jpg" fill priority sizes="100vw" alt="Mountain lake in Kyrgyzstan" /></section>
    <section className="k360-intro k360-container"><h1>{text.introTitle}</h1><p>{text.introText}</p><LocalizedAnchor className="k360-primary-button" href="/plan-your-trip">{text.plan}</LocalizedAnchor><small>{text.countries}</small></section>
    <section className="k360-section k360-container" id="styles"><h2>{text.experiences}</h2><div className="k360-activity-grid">{activities.map((activity, index) => <LocalizedAnchor className="k360-activity" href={`/experiences/${activity.slug}`} key={activity.slug}><ActivityIcon kind={activity.icon} /><span>{text.activityLabels[index]}</span></LocalizedAnchor>)}</div></section>
    <section className="k360-section k360-container" id="trips"><h2>{text.ideas}</h2><PhotoCards cards={text.cards} action={text.viewRoute} /></section>
    <section className="k360-section k360-container" id="how-it-works"><h2>{text.stories}</h2><p className="k360-section-lead">{text.storySubtitle}</p><PhotoCards cards={text.storyCards} action={text.readStory} /></section>
    <section className="k360-section k360-container k360-team" id="why-travel-with-us"><h2>{text.team}</h2><Image src="/rent-service-camp.jpg" width={1160} height={520} sizes="(max-width: 700px) calc(100vw - 34px), 1160px" alt="A local team on a Central Asia road trip" /><p>{text.teamText}</p><LocalizedAnchor className="k360-text-link" href="/about-emil">{text.teamLink} <span>→</span></LocalizedAnchor></section>
    <section className="k360-final-cta"><div className="k360-container"><h2>{text.finalTitle}</h2><p>{text.finalText}</p><LocalizedAnchor className="k360-primary-button" href="/plan-your-trip">{text.plan}</LocalizedAnchor></div></section>
  </main>;
}
