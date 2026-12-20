import FieldClips from "./FieldClips";
import { homeClips } from "@/lib/field-clips";
import LandingHeader from "./LandingHeader";
import GuideCards from "./guides/GuideCards";
import { travelGuides } from "@/lib/travel-guides";
import { accountsEnabled } from "@/lib/travel/production";
import { metadataFor } from "@/lib/seo";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import presets from "@/lib/travel/guest-routes.json";
import Image from "next/image";
import EmilPhoto from "./EmilPhoto";
import MiniGuide from "./MiniGuide";
import "./phase4-home.css";
import "./atlas.css";
import "./landing.css";
import { guideBookProduct } from "./guide-book/product";

type ActivityIcon = "mountain" | "horse" | "jeep" | "ornament" | "hiking" | "snow" | "water" | "eagle";
type HomeActivity = { id: string; slug: string; icon: ActivityIcon };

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

const copy = {
  ru: {
    introTitle: "Центральная Азия в вашем ритме",
    introText: "Присоединяйтесь к группе или отправляйтесь в горы своей компанией. Выберите программу и посмотрите маршрут по дням.",
    seeTours: "Посмотреть готовые туры",
    plan: "Спланировать поездку",
    countries: "Кыргызстан · Казахстан · Узбекистан · Таджикистан",
    experiences: "Чем заняться",
    activityLabels: ["Горы", "Лошади", "Джипы", "Культура", "Хайкинг", "Зима", "Вода", "Охота с беркутом"],
    stories: "Наши гости",
    storySubtitle: "Три истории о том, как мы планировали поездки и что запомнилось в пути.",
    readStory: "Читать историю",
    allStories: "Все истории",
    ideas: "Идеи для путешествия",
    picks: "Маршруты от Эмиля",
    viewRoute: "Посмотреть маршрут",
    allIdeas: "Все идеи",
    team: "Привет, я Эмиль Закиров",
    role: "Гид по Центральной Азии · Основатель Kyrgyzstan360",
    teamText: "С 2020 года я провожу туры по Центральной Азии. Сотни путешественников доверили мне свои поездки. Для каждой группы я подбираю маршрут под её интересы и темп.",
    guideText: "В гайдбуке я собрал 9 маршрутов и советы по ночлегу. На моей карте можно выбрать остановки и узнать время в пути.",
    teamLink: "Обо мне и поездках",
  },
  en: {
    introTitle: "Central Asia, your way",
    introText: "Join a group or head into the mountains on a private trip. Pick a tour to see where each day takes you.",
    seeTours: "Browse all tours",
    plan: "Plan your trip",
    countries: "Kyrgyzstan · Kazakhstan · Uzbekistan · Tajikistan",
    experiences: "Experiences",
    activityLabels: ["Mountains", "Horses", "4×4", "Culture", "Hiking", "Winter", "Water", "Eagle hunting"],
    stories: "Our guests",
    storySubtitle: "Meet the travellers and see how we shaped each journey around their plans.",
    readStory: "Read the story",
    allStories: "All stories",
    ideas: "Travel ideas",
    picks: "Emil’s recommended routes",
    viewRoute: "View route",
    allIdeas: "All travel ideas",
    team: "Hi, I’m Emil Zakirov",
    role: "Central Asia guide · Founder of Kyrgyzstan360",
    teamText: "Since 2020, hundreds of travellers have trusted me to plan and guide their trips across Central Asia. I tailor each route to the group’s interests and pace.",
    guideText: "My guidebook includes nine routes and tips on where to stay. Use my map to pick your stops and check driving times.",
    teamLink: "My story and trip options",
  },
};

const stories = [
  {
    slug: "12-days-kyrgyzstan",
    image: "/journeys/12-days/mountain-overlook.jpeg",
    position: "50% 61%",
    ru: { title: "12 дней по Кыргызстану", alt: "Путешественник фотографирует горы", text: "Даниэль приехал из Швейцарии ради горных дорог и ночёвок под открытым небом. Из Оша мы поехали к Сары-Челеку и разбили лагерь у воды." },
    en: { title: "12 days in Kyrgyzstan", alt: "A traveller photographing the mountains", text: "Daniel came from Switzerland for mountain roads and nights under the stars. Our 3,000 km journey took us to a quiet camp by Lake Sary-Chelek." },
  },
  {
    slug: "birthday-in-kyrgyzstan",
    image: "/journeys/birthday-45/group-photo.jpeg",
    position: "50% 50%",
    ru: { title: "День рождения для 45 гостей", alt: "Участники праздника вместе со всадниками", text: "Большой компанией мы отправились на Иссык-Куль. В программу праздника вошли прогулка по каньону Сказка и поездка верхом." },
    en: { title: "A birthday for 45 guests", alt: "Birthday guests and riders together", text: "We brought a big group to Issyk-Kul for a birthday, with time for a walk through Skazka Canyon and a horseback ride." },
  },
  {
    slug: "25-days-central-asia",
    image: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg",
    position: "50% 58%",
    ru: { title: "25 дней по Центральной Азии", alt: "Гости в лодке между скалами на горном озере", text: "С семьёй из четырёх человек мы проехали из Ташкента в Алматы через Фанские горы и Кыргызстан. В одной поездке соединили четыре страны." },
    en: { title: "25 days across Central Asia", alt: "Guests on a boat between rocky cliffs", text: "We travelled with a family of four from Tashkent to Almaty via the Fann Mountains and Kyrgyzstan, crossing four countries in one trip." },
  },
];

const picks = [
  { id: "issyk-north", image: "/map-photos/143150939.jpg", author: "Bgag", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", source: "https://commons.wikimedia.org/wiki/File:Burana_Tower,_Kyrgyzstan_01.jpg", ru: "Бишкек → Башня Бурана → Иссык-Куль → Каракол", en: "Bishkek → Burana Tower → Issyk-Kul → Karakol" },
  { id: "alay", image: "/map-photos/74266763.jpg", author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:From_Sary_Tash_to_Osh,_Kyrgyzstan_(43463817135).jpg", ru: "Ош → Перевал Талдык → Сары-Таш → Сары-Могол", en: "Osh → Taldyk Pass → Sary-Tash → Sary-Mogol" },
];

function ActivityIcon({ kind }: { kind: ActivityIcon }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "mountain") return <svg viewBox="0 0 24 24" {...common}><path d="m3 19 6-10 3 5 3-7 6 12" /><path d="M3 19h18" /></svg>;
  if (kind === "horse") return <svg viewBox="0 0 24 24" {...common}><path d="M4 17h14l2-4-2-5-4-1-2-3-3 2-1 4-3 2v5Z" /><path d="M12 8h4m-8 9v3m9-3v3M9 6 7 4m10 5 2-2" /><circle cx="15.5" cy="9" r=".65" fill="currentColor" stroke="none" /></svg>;
  if (kind === "jeep") return <svg viewBox="0 0 24 24" {...common}><path d="M3 16v-5l2-4h10l3 4h3v5M7 16h10M7 11h7" /><circle cx="5" cy="16" r="2" /><circle cx="19" cy="16" r="2" /></svg>;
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
  const mapUrl = "/" + lang + "/map";
  return <main className="k360-home k360-landing">
    <LandingHeader lang={lang} />
    <section className="k360-container home-team" id="why-travel-with-us" aria-labelledby="home-team-title">
      <div className="home-team-copy">
        <div className="home-team-message">
          <p className="k360-kicker">{text.role}</p>
          <h1 id="home-team-title">{text.team}</h1>
          <p>{text.teamText}</p>
          <p>{text.guideText}</p>
        </div>
        <div className="home-team-links">
          <LocalizedAnchor className="k360-primary-button" href={"/plan-your-trip?from=/" + lang}>{text.plan}</LocalizedAnchor>
          <LocalizedAnchor className="k360-text-link" href="/about-emil">{text.teamLink} <span aria-hidden="true">→</span></LocalizedAnchor>
        </div>
      </div>
      <EmilPhoto lang={lang} />
    </section>
    <section className="k360-container k360-atlas" id="map" aria-labelledby="atlas-title">
      <div className="atlas-copy">
        <h2 id="atlas-title">{lang === "ru" ? "Соберите свой маршрут по Кыргызстану" : "Map your own trip through Kyrgyzstan"}</h2>
        <a className="k360-primary-button" href={mapUrl}>{lang === "ru" ? "Открыть карту" : "Explore the map"}<span aria-hidden="true">→</span></a>
        <div><a className="k360-text-link" href={"/"+lang+"/kyrgyzmap"}>
          {lang === "ru" ? "Как открыть карту на месяц бесплатно" : "Try KyrgyzMap free for a month"} →
        </a></div>
        {accountsEnabled() && <a className="k360-text-link" href={"/"+lang+"/my-travel"}>
          {lang === "ru" ? "Личный кабинет" : "My account"} →
        </a>}
      </div>
      <div className="atlas-picture">
        <a href={mapUrl} aria-label={lang === "ru" ? "Открыть интерактивную карту Кыргызстана" : "Open the interactive map of Kyrgyzstan"}>
          <Image src="/kyrgyzstan-map.png" width={1290} height={710} sizes="(max-width: 760px) 100vw, (max-width: 1200px) 60vw, 720px" alt="" />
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
            {lang === "ru" ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"} {guideBookProduct.updateYear}
          </h2>
          <p>{lang === "ru"
            ? "70 мест и 9 маршрутов от 2 до 21 дня. Когда ехать, где остановиться и сколько времени оставить на прогулки."
            : "70 places and 9 itineraries from 2 to 21 days. Find out when to go, where to stay and how much time to allow for walks."}</p>
          <small>{lang === "ru" ? "72 страницы · PDF на английском языке" : "72 pages · PDF in English"}</small>
        </div>
        <span className="home-guide-action">
          <span>
            {lang === "ru" ? "Смотреть гайдбук" : "View guidebook"}
            <small>{lang === "ru" ? guideBookProduct.priceRu : guideBookProduct.price}</small>
          </span>
          <span aria-hidden="true">→</span>
        </span>
      </LocalizedAnchor>
    </section>
    <MiniGuide />
    <section className="k360-intro k360-container home-tours" aria-labelledby="home-tours-title">
      <div>
        <h2 id="home-tours-title">{text.introTitle}</h2>
        <p>{text.introText}</p>
        <LocalizedAnchor className="k360-primary-button" href="/tours">{text.seeTours} <span aria-hidden="true">→</span></LocalizedAnchor>
        <small>{text.countries}</small>
      </div>
      <Image src="/field/arashan-valley.webp" width={740} height={480} sizes="(max-width: 760px) 100vw, 50vw" alt={lang === "ru" ? "Река и еловый лес в долине Алтын-Арашан" : "River and spruce forest in Altyn Arashan"} />
    </section>
    <section className="k360-section k360-container home-activities" id="styles">
      <h2>{text.experiences}</h2>
      <div className="k360-activity-grid">
        {homeActivities.map((activity, index) => <LocalizedAnchor className="k360-activity" href={`/experiences/${activity.slug}`} key={activity.id}>
          <ActivityIcon kind={activity.icon} /><span>{text.activityLabels[index]}</span>
        </LocalizedAnchor>)}
      </div>
    </section>
    <section className="k360-section k360-container" id="how-it-works">
      <div className="home-heading">
        <h2>{text.stories}</h2>
        <LocalizedAnchor className="k360-text-link" href="/journeys">{text.allStories} <span aria-hidden="true">→</span></LocalizedAnchor>
      </div>
      <p className="k360-section-lead">{text.storySubtitle}</p>
      <div className="guest-stories">
        {stories.map(({ slug, image, position, [lang]: story }) => <LocalizedAnchor key={slug} href={"/journeys/" + slug} className="guest-story">
          <Image src={image} alt={story.alt} width={540} height={400} style={{ objectPosition: position }}
            sizes="(max-width: 760px) 100vw, (max-width: 1200px) 33vw, 380px" />
          <div>
            <h3>{story.title}</h3>
            <p>{story.text}</p>
            <span className="k360-text-link">{text.readStory} <span aria-hidden="true">→</span></span>
          </div>
        </LocalizedAnchor>)}
      </div>
    </section>
    <FieldClips lang={lang} clips={homeClips} title={lang === "ru" ? "Из моих поездок по Кыргызстану" : "From my trips across Kyrgyzstan"} />
    <section className="k360-section k360-container" id="trips">
      <p className="k360-kicker">{text.picks}</p>
      <div className="home-heading">
        <h2>{text.ideas}</h2>
        <LocalizedAnchor href="/trips" className="k360-text-link">{text.allIdeas} <span aria-hidden="true">→</span></LocalizedAnchor>
      </div>
      <div className="route-picks">
        {picks.map(pick => {
          const route = presets.find(item => item.id === pick.id);
          if (!route) return null;
          return <article key={route.id}>
            <LocalizedAnchor className="route-pick" href={"/map?preset=" + route.id}>
              <Image src={pick.image} width={240} height={210} alt="" sizes="(max-width: 540px) 100vw, 200px" />
              <div>
                <h3>{route[lang]}</h3>
                <p>{pick[lang]}</p>
                <span className="k360-text-link">{lang === "ru" ? "На карте" : "Open on map"} <span aria-hidden="true">→</span></span>
              </div>
            </LocalizedAnchor>
            <small><a href={pick.source}>{pick.author}</a> · <a href={pick.licenseUrl}>{pick.license}</a></small>
          </article>;
        })}
      </div>
    </section>
    <section className="k360-section k360-container" id="guides">
      <div className="home-heading">
        <h2>{lang === "ru" ? "Советы Эмиля" : "Travel tips from Emil"}</h2>
        <LocalizedAnchor href="/guides" className="k360-text-link">{lang === "ru" ? "Все статьи" : "All guides"} →</LocalizedAnchor>
      </div>
      <GuideCards lang={lang} items={travelGuides.slice(0, 2)} compact />
    </section>
  </main>;
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "");
}
