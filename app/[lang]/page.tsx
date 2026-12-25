import { fieldEdition as preview, guidePages as standardPages, guideRoutes as standardRoutes } from "@/lib/guide-edition";
import FieldClips from "./FieldClips";
import { homeClips } from "@/lib/field-clips";
import LandingHeader from "./LandingHeader";
import GuideCards from "./guides/GuideCards";
import { travelGuides } from "@/lib/travel-guides";
import { placeIndex } from "@/lib/places/catalog";
import { accountsEnabled } from "@/lib/travel/production";
import { metadataFor } from "@/lib/seo";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { LocalizedAnchor } from "@/app/LocalizedLink";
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
    introText: "Как хотите поехать по Кыргызстану?",
    group: "С группой на джипах на 7 дней",
    rental: "За рулём арендованного 4×4",
    winter: "Зимой на фрирайд в Жыргалан",
    seeTours: "Посмотреть готовые туры",
    plan: "Спланировать поездку",
    countries: "Кыргызстан · Казахстан · Узбекистан · Таджикистан",
    experiences: "Чем заняться",
    activityLabels: ["Горы", "Лошади", "Джипы", "Культура", "Хайкинг", "Зима", "Вода", "Охота с беркутом"],
    stories: "Наши гости",
    storySubtitle: "Три истории о том, как мы планировали поездки и что запомнилось в пути.",
    readStory: "Читать историю",
    allStories: "Все истории",
    team: "Привет, я Эмиль Закиров",
    role: "Гид по Центральной Азии · Основатель Kyrgyzstan360",
    teamText: "С 2020 года я провожу туры по Центральной Азии. Сотни путешественников доверили мне свои поездки. Для каждой группы я подбираю маршрут под её интересы и темп.",
    guideText: preview ? `В гайдбуке я собрал ${standardRoutes} маршрутов и контакты местных организаторов. На карте можно выбрать остановки, ночёвки и рассчитать бюджет.` : "В гайдбуке я собрал 9 маршрутов и советы по ночлегу. На моей карте можно выбрать остановки и узнать время в пути.",
    teamLink: "Обо мне и поездках",
  },
  en: {
    introTitle: "Central Asia, your way",
    introText: "How would you like to explore Kyrgyzstan?",
    group: "Join a 7-day group jeep tour",
    rental: "Rent a 4×4 in Bishkek",
    winter: "Go cat skiing in Jyrgalan",
    seeTours: "Browse all tours",
    plan: "Plan your trip",
    countries: "Kyrgyzstan · Kazakhstan · Uzbekistan · Tajikistan",
    experiences: "Experiences",
    activityLabels: ["Mountains", "Horses", "4×4", "Culture", "Hiking", "Winter", "Water", "Eagle hunting"],
    stories: "Our guests",
    storySubtitle: "Meet the travellers and see how we shaped each journey around their plans.",
    readStory: "Read the story",
    allStories: "All stories",
    team: "Hi, I’m Emil Zakirov",
    role: "Central Asia guide · Founder of Kyrgyzstan360",
    teamText: "Since 2020, hundreds of travellers have trusted me to plan and guide their trips across Central Asia. I tailor each route to the group’s interests and pace.",
    guideText: preview ? `My guidebook includes ${standardRoutes} itineraries and local contacts. Use my map to choose stops, plan overnight stays and estimate costs.` : "My guidebook includes nine routes and tips on where to stay. Use my map to pick your stops and check driving times.",
    teamLink: "My story and trip options",
  },
  fr: {
    introTitle: "L’Asie centrale à votre rythme",
    introText: "Comment découvrir le Kirghizistan ?",
    group: "Partir 7 jours en groupe en 4×4",
    rental: "Louer un 4×4 à Bichkek",
    winter: "Faire du cat ski à Jyrgalan",
    seeTours: "Tous les circuits",
    plan: "Préparer mon voyage",
    countries: "Kirghizistan · Kazakhstan · Ouzbékistan · Tadjikistan",
    experiences: "Que faire sur place ?",
    activityLabels: ["Montagnes", "Chevaux", "4×4", "Culture", "Randonnée", "Hiver", "Eau", "Chasse à l’aigle"],
    stories: "Nos voyageurs",
    storySubtitle: "Trois récits de voyage pour découvrir comment nous avons imaginé chaque itinéraire avec nos voyageurs.",
    readStory: "Lire le récit",
    allStories: "Tous les récits",
    team: "Bonjour, je m’appelle Emil Zakirov",
    role: "Guide en Asie centrale · Fondateur de Kyrgyzstan360",
    teamText: "Depuis 2020, j’accompagne des voyageurs en Asie centrale. Des centaines de personnes m’ont confié leur voyage. Pour chaque groupe, je prépare un itinéraire adapté à ses envies et à son rythme.",
    guideText: preview ? `Dans mon guide, vous trouverez 9 itinéraires, 3 circuits en 4×4 et les coordonnées de prestataires locaux. Sur ma carte, choisissez vos étapes, repérez où dormir et estimez votre budget.` : "Dans mon guide, vous trouverez 9 itinéraires, 3 circuits en 4×4 et des contacts locaux. Sur ma carte, choisissez vos étapes et estimez votre budget.",
    teamLink: "Mon parcours et mes voyages",
  },
  it: {
    introTitle: "L’Asia centrale al tuo ritmo",
    introText: "Come vuoi esplorare il Kirghizistan?",
    group: "Unisciti al tour di gruppo di 7 giorni in 4×4",
    rental: "Noleggia un 4×4 a Bishkek",
    winter: "Prova il catski a Jyrgalan",
    seeTours: "Vedi tutti i tour",
    plan: "Organizza il tuo viaggio",
    countries: "Kirghizistan · Kazakistan · Uzbekistan · Tagikistan",
    experiences: "Cosa fare",
    activityLabels: ["Montagna", "A cavallo", "4×4", "Cultura", "Trekking", "Inverno", "Sul lago", "Caccia con l’aquila"],
    stories: "I nostri ospiti",
    storySubtitle: "Tre storie di viaggio, da come abbiamo scelto le tappe insieme a quello che ci è rimasto nel cuore.",
    readStory: "Leggi la storia",
    allStories: "Tutte le storie",
    team: "Ciao, sono Emil Zakirov",
    role: "Guida in Asia centrale · Fondatore di Kyrgyzstan360",
    teamText: "Dal 2020 ho accompagnato centinaia di viaggiatori in Asia centrale. Per ogni gruppo scelgo le tappe in base agli interessi e al ritmo di chi viaggia con me.",
    guideText: "Nella mia guida trovi itinerari da 2 a 21 giorni e i contatti degli operatori locali. Con KyrgyzMap puoi scegliere le tappe, decidere dove dormire e stimare le spese.",
    teamLink: "Chi sono e come viaggio",
  },
};

const stories = [
  {
    slug: "12-days-kyrgyzstan",
    image: "/journeys/12-days/mountain-overlook.jpeg",
    position: "50% 61%",
    ru: { title: "12 дней по Кыргызстану", alt: "Путешественник фотографирует горы", text: "Даниэль приехал из Швейцарии ради горных дорог и ночёвок под открытым небом. Из Оша мы поехали к Сары-Челеку и разбили лагерь у воды." },
    en: { title: "12 days in Kyrgyzstan", alt: "A traveller photographing the mountains", text: "Daniel came from Switzerland for mountain roads and nights under the stars. Our 3,000 km journey took us to a quiet camp by Lake Sary-Chelek." },
    fr: { title: "12 jours au Kirghizistan", alt: "Un voyageur photographie les montagnes", text: "Daniel est venu de Suisse pour les routes de montagne et les nuits sous les étoiles. Notre voyage de 3 000 km nous a conduits dans un camp tranquille près du lac Sary-Chelek." }, it: { title: "12 giorni in Kirghizistan", alt: "Un viaggiatore fotografa le montagne", text: "Daniel è arrivato dalla Svizzera per le strade di montagna e le notti sotto le stelle. Da Osh siamo andati al lago Sary-Chelek e abbiamo montato le tende in riva all’acqua." },
  },
  {
    slug: "birthday-in-kyrgyzstan",
    image: "/journeys/birthday-45/group-photo.jpeg",
    position: "50% 50%",
    ru: { title: "День рождения для 45 гостей", alt: "Участники праздника вместе со всадниками", text: "Большой компанией мы отправились на Иссык-Куль. В программу праздника вошли прогулка по каньону Сказка и поездка верхом." },
    en: { title: "A birthday for 45 guests", alt: "Birthday guests and riders together", text: "We brought a big group to Issyk-Kul for a birthday, with time for a walk through Skazka Canyon and a horseback ride." },
    fr: { title: "Un anniversaire pour 45 invités", alt: "Invités et cavaliers anniversaire ensemble", text: "Nous avons amené un grand groupe à Issyk-Koul pour un anniversaire, avec le temps d’une promenade à travers le Canyon de Skazka et une promenade à cheval." }, it: { title: "Un compleanno per 45 ospiti", alt: "Gli invitati alla festa insieme ai cavalieri", text: "Per festeggiare un compleanno siamo andati sul lago Issyk-Kul. Abbiamo camminato nel canyon Skazka e fatto un giro a cavallo." },
  },
  {
    slug: "25-days-central-asia",
    image: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg",
    position: "50% 58%",
    ru: { title: "25 дней по Центральной Азии", alt: "Гости в лодке между скалами на горном озере", text: "С семьёй из четырёх человек мы проехали из Ташкента в Алматы через Фанские горы и Кыргызстан. В одной поездке соединили четыре страны." },
    en: { title: "25 days across Central Asia", alt: "Guests on a boat between rocky cliffs", text: "We travelled with a family of four from Tashkent to Almaty via the Fann Mountains and Kyrgyzstan, crossing four countries in one trip." },
    fr: { title: "25 jours en Asie centrale", alt: "Les clients sur un bateau entre falaises rocheuses", text: "Nous avons voyagé avec une famille de quatre personnes, de Tachkent à Almaty, en passant par les montagnes Fann et le Kirghizistan, traversant quatre pays en un seul voyage." }, it: { title: "25 giorni in Asia centrale", alt: "I nostri ospiti in barca fra le pareti di roccia di un lago di montagna", text: "Da Tashkent ad Almaty con una famiglia di quattro persone. Abbiamo attraversato quattro Paesi, passando per i monti Fann e il Kirghizistan." },
  },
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
  const fieldEdition = preview || lang === "it" || lang === "fr";
  const guidePages = fieldEdition ? 94 : standardPages, guideRoutes = fieldEdition ? 12 : standardRoutes;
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
        <h2 id="atlas-title">{lang === "fr" ? "Créez votre itinéraire au Kirghizistan" : lang === "it" ? "Crea il tuo itinerario in Kirghizistan" : lang === "ru" ? "Соберите свой маршрут по Кыргызстану" : "Map your own trip through Kyrgyzstan"}</h2>
        <p>{lang==="ru"?"Без входа — расстояние и время в пути. С Premium — ещё и бюджет поездки.":lang==="fr"?"Choisissez vos étapes et consultez les distances et les temps de trajet sans compte. Estimez votre budget avec Premium.":lang==="it"?"Scegli le tappe e verifica distanze e tempi senza registrarti. Stima il budget con Premium.":"Check distances and driving times as a guest. Estimate your budget with Premium."}</p>
        <a className="k360-primary-button" href={mapUrl}>{lang === "fr" ? "Explorez la carte" : lang === "it" ? "Apri la mappa" : lang === "ru" ? "Открыть гостевую карту" : "Open guest map"}<span aria-hidden="true">→</span></a>
        <div><a className="k360-text-link" href={"/"+lang+"/kyrgyzmap"}>
          {!accountsEnabled()?"KyrgyzMap Premium":lang === "fr" ? "Essayer KyrgyzMap gratuitement pendant un mois" : lang === "it" ? "Prova KyrgyzMap gratis per un mese" : lang === "ru" ? "Как открыть карту на месяц бесплатно" : "Try KyrgyzMap free for a month"} →
        </a></div>
        {accountsEnabled() && <a className="k360-text-link" href={"/"+lang+"/my-travel"}>
          {lang === "fr" ? "Mon compte" : lang === "it" ? "Il mio profilo" : lang === "ru" ? "Личный кабинет" : "My account"} →
        </a>}
      </div>
      <div className="atlas-picture">
        <a href={mapUrl} aria-label={lang === "fr" ? "Ouvrir la carte interactive du Kirghizistan" : lang === "it" ? "Apri la mappa interattiva del Kirghizistan" : lang === "ru" ? "Открыть интерактивную карту Кыргызстана" : "Open the interactive map of Kyrgyzstan"}>
          <Image src="/kyrgyzstan-map.png" width={1290} height={710} sizes="(max-width: 760px) 100vw, (max-width: 1200px) 60vw, 720px" alt="" />
        </a>
        <a className="atlas-credit" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>
      </div>
    </section>
    <section className="k360-container k360-home-guide" aria-labelledby="home-guide-title">
      <LocalizedAnchor href="/guide-book" className="home-guide-link">
        <Image src={lang === "fr" ? "/guidebook-sample/fr/cover.png" : lang === "it" ? "/guidebook-sample/it/cover.png" : "/guide-2027.webp"} alt="" width={128} height={lang === "fr" ? 181 : lang === "it" ? 181 : 128}
          sizes="(max-width: 600px) 26vw, 128px" />
        <div className="home-guide-copy">
          <h2 id="home-guide-title">
            {lang === "fr" ? "Guide du Kirghizistan" : lang === "it" ? "Guida del Kirghizistan" : lang === "ru" ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"} {guideBookProduct.updateYear}
          </h2>
          <p>{lang === "fr" ? `70 lieux, 9 itinéraires de 2 à 21 jours et 3 circuits en 4×4. Quand partir, où dormir et combien de temps prévoir à chaque étape.` : lang === "it" ? `70 luoghi e ${guideRoutes} proposte di viaggio da 2 a 21 giorni. Scopri quando partire, dove dormire e quanto tempo dedicare alle escursioni.` : lang === "ru"
            ? `70 мест и ${guideRoutes} маршрутов от 2 до 21 дня. Когда ехать, где остановиться и сколько времени оставить на прогулки.`
            : `70 places and ${guideRoutes} itineraries from 2 to 21 days. Find out when to go, where to stay and how much time to allow for walks.`}</p>
          <small>{lang === "fr" ? `${guidePages} pages · PDF en français` : lang === "it" ? `${guidePages} pagine · PDF in italiano` : lang === "ru" ? `${guidePages} страницы · PDF на английском языке` : `${guidePages} pages · PDF in English`}</small>
        </div>
        <span className="home-guide-action">
          <span>
            {lang === "fr" ? "Découvrir le guide" : lang === "it" ? "Scopri la guida" : lang === "ru" ? "Смотреть гайдбук" : "View guidebook"}
            <small>{lang === "fr" ? "Bientôt disponible" : lang === "it" ? "Presto disponibile" : lang === "ru" ? guideBookProduct.priceRu : guideBookProduct.price}</small>
          </span>
          <span aria-hidden="true">→</span>
        </span>
      </LocalizedAnchor>
    </section>
    <MiniGuide />
    <section className="k360-intro k360-container home-tours" aria-labelledby="home-tours-title">
      <div>
        <h2 id="home-tours-title">{text.introTitle}</h2>
        <p id="home-tour-choice">{text.introText}</p>
        <ul className="home-tour-options" aria-labelledby="home-tour-choice">
          <li><LocalizedAnchor href="/tours/group">{text.group} <span aria-hidden="true">→</span></LocalizedAnchor></li>
          <li><LocalizedAnchor href="/rent">{text.rental} <span aria-hidden="true">→</span></LocalizedAnchor></li>
          <li><LocalizedAnchor href="/winter-freeride">{text.winter} <span aria-hidden="true">→</span></LocalizedAnchor></li>
        </ul>
        <LocalizedAnchor className="k360-primary-button" href="/tours">{text.seeTours} <span aria-hidden="true">→</span></LocalizedAnchor>
        <small>{text.countries}</small>
      </div>
      <Image src="/field/arashan-valley.webp" width={740} height={480} sizes="(max-width: 760px) 100vw, 50vw" alt={lang === "fr" ? "Forêt de rivières et d’épinettes à Altyn Arashan" : lang === "it" ? "Il fiume e il bosco di abeti ad Altyn Arashan" : lang === "ru" ? "Река и еловый лес в долине Алтын-Арашан" : "River and spruce forest in Altyn Arashan"} />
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
    <FieldClips lang={lang} clips={homeClips} title={lang === "fr" ? "De mes voyages à travers le Kirghizistan" : lang === "it" ? "Dai miei viaggi in Kirghizistan" : lang === "ru" ? "Из моих поездок по Кыргызстану" : "From my trips across Kyrgyzstan"} />
    <section className="k360-section k360-container" id="guides">
      <div className="home-heading">
        <h2>{lang === "fr" ? "Les conseils d’Emil" : lang === "it" ? "I consigli di Emil" : lang === "ru" ? "Советы Эмиля" : "Travel tips from Emil"}</h2>
        <LocalizedAnchor href="/guides" className="k360-text-link">{lang === "fr" ? "Tous les conseils" : lang === "it" ? "Tutti gli articoli" : lang === "ru" ? "Все статьи" : "All guides"} →</LocalizedAnchor>
      </div>
      <GuideCards lang={lang} items={travelGuides.slice(0, 2)} compact />
      <LocalizedAnchor className="k360-text-link" href="/places" style={{ marginTop: 18 }}>{placeIndex[lang].title} →</LocalizedAnchor>
    </section>
  </main>;
}

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "");
}
