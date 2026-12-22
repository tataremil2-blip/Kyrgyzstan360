import Image from "next/image";
import { notFound } from "next/navigation";
import LanguageSwitcher from "@/app/LanguageSwitcher";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale } from "@/lib/i18n";
import EmilPhoto from "../EmilPhoto";
import TripBackLink from "../plan-your-trip/TripBackLink";
import SiteMark from "../SiteMark";
import TripCallout from "../TripCallout";
import TripRoadmap from "./TripRoadmap";
import "./about-emil.css";

const moments = [
  { src: "/journeys/12-days/camp-by-lake.jpeg", width: 916, height: 1280, ru: "Вид из палатки на озеро Сары-Челек", en: "Lake Sary-Chelek seen from our tent", fr: "Lac Sary-Chelek vu de notre tente", it: "Il lago Sary-Chelek visto dalla nostra tenda" },
  { src: "/journeys/12-days/mountain-trail.jpeg", width: 915, height: 1280, ru: "Путешественник переходит ручей по брёвнам", en: "A hiker crossing a stream on a log bridge", fr: "Un randonneur traversant un ruisseau sur un pont en bois rond", it: "Un escursionista attraversa un torrente su una passerella di tronchi" },
  { src: "/winter/horses.jpg", width: 1400, height: 904, ru: "Два всадника на зелёном холме", en: "Two riders on a grassy hill", fr: "Deux coureurs sur une colline herbeuse", it: "Due cavalieri su una collina erbosa" },
  { src: "/winter/expedition/group-ski-tour.jpg", width: 590, height: 1280, ru: "Группа лыжников на заснеженном склоне", en: "A group of skiers on a snowy slope", fr: "Un groupe de skieurs sur une pente enneigée", it: "Un gruppo di sciatori su un pendio innevato" },
  { src: "/hero-kyrgyzstan.jpg", width: 2400, height: 1594, ru: "Горная долина Кыргызстана", en: "A mountain valley in Kyrgyzstan", fr: "Une vallée de montagne au Kirghizistan", it: "Una valle di montagna in Kirghizistan" },
];

const copy = {
  ru: {
    byline: "Эмиль Закиров · Основатель Kyrgyzstan360",
    title: "Из города в горы",
    story: [
      "Раньше я вёл бизнес в городе. Потом увлёкся поездками в горы. С 2020 года работаю в туризме и знакомлю гостей с Кыргызстаном и соседними странами.",
      "Когда Даниэль из Швейцарии написал, что мечтает переночевать у горного озера, я предложил Сары-Челек. Едва мы поставили палатку, пошёл дождь. Утром я расстегнул молнию, а прямо перед нами в воде отражались горы.",
      "Поэтому я всегда спрашиваю, ради чего вы едете. Иногда стоит сократить дневной переезд, чтобы успеть к закату или остаться у озера ещё на одну ночь.",
    ],
    storyLink: "Путешествия со мной",
    registration: "Свидетельство о регистрации ИП",
    options: "Как поехать",
    gallery: "В дороге с гостями",
    journeys: "Все истории",
    callout: "Что вы мечтаете увидеть в Кыргызстане?",
    plan: "Спланировать поездку",
  },
  en: {
    byline: "Emil Zakirov · Founder of Kyrgyzstan360",
    title: "From the city to the mountains",
    story: [
      "I used to run businesses in the city. Then I fell in love with mountain roads. I’ve worked in tourism since 2020, showing guests around Kyrgyzstan and its neighbours.",
      "When Daniel wrote from Switzerland to say he’d always wanted to camp by a mountain lake, I suggested Sary-Chelek. Just as we finished pitching our tent it started to rain. In the morning I unzipped the tent and saw the mountains reflected in the water right in front of us.",
      "That’s why I start by asking what brings you here. Sometimes a shorter drive is worth it for a sunset or one more night by the lake.",
    ],
    storyLink: "Trips with me",
    registration: "Business registration certificate",
    options: "How to plan a trip",
    gallery: "On the road with my guests",
    journeys: "All stories",
    callout: "What would you love to see in Kyrgyzstan?",
    plan: "Plan your trip",
  },
  fr: {
    byline: "Emil Zakirov · Fondateur de Kyrgyzstan360",
    title: "De la ville aux montagnes",
    story: [
      "J’ai géré des affaires en ville. Puis je suis tombé amoureux des routes de montagne. I.V. a travaillé dans le tourisme depuis 2020, montrant des invités autour du Kirghizistan et de ses voisins.",
      "Quand Daniel écrit de Suisse pour dire qu’il avait toujours voulu camper par un lac de montagne, j’ai suggéré à Sary-Chelek. Tout comme nous avons fini de lancer notre tente, il a commencé à pleuvoir. Le matin, j’ai dézippé la tente et j’ai vu les montagnes se refléter dans l’eau juste devant nous.",
      "C’est pourquoi je commence par demander ce qui vous amène ici. Parfois, un trajet plus court vaut le coup pour un coucher de soleil ou une nuit de plus près du lac.",
    ],
    storyLink: "Voyages avec moi",
    registration: "Certificat d’enregistrement d’entreprise",
    options: "Comment planifier un voyage",
    gallery: "Sur la route avec mes invités",
    journeys: "Tous les récits",
    callout: "Que voudriez-vous voir au Kirghizistan ?",
    plan: "Préparer mon voyage",
  },
  it: {
    byline: "Emil Zakirov · Fondatore di Kyrgyzstan360",
    title: "Dalla città alle montagne",
    story: [
      "Prima avevo un’attività in città. Poi mi sono innamorato delle strade di montagna. Dal 2020 accompagno i viaggiatori alla scoperta del Kirghizistan e dei Paesi vicini.",
      "Daniel mi ha scritto dalla Svizzera. Sognava di dormire in tenda sulla riva di un lago di montagna. Gli ho proposto il Sary-Chelek. Avevamo appena finito di montare la tenda quando ha iniziato a piovere. La mattina dopo ho aperto la cerniera e lì, proprio davanti a noi, c’erano le montagne riflesse nell’acqua.",
      "Per questo, prima di pianificare le tappe, ti chiedo sempre cosa ti porta qui. A volte basta fare qualche chilometro in meno per arrivare in tempo per il tramonto o fermarsi una notte in più sul lago.",
    ],
    storyLink: "I racconti dei miei viaggi",
    registration: "Certificato di registrazione della ditta individuale",
    options: "Come viaggiare",
    gallery: "In viaggio con i miei ospiti",
    journeys: "Tutte le storie",
    callout: "Cosa ti piacerebbe vedere in Kirghizistan?",
    plan: "Organizza il tuo viaggio",
  },
};

export default async function AboutEmilPage({ params }: PageProps<"/[lang]/about-emil">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const text = copy[lang];
  return (
    <main className="about-emil-page">
      <header className="k360-header about-header">
        <TripBackLink locale={lang} />
        <LocalizedAnchor className="k360-brand" href="/"><SiteMark /></LocalizedAnchor>
        <a className="about-options-link" href="#travel-options">{text.options} ↓</a>
        <LanguageSwitcher inline />
      </header>
      <section className="about-emil-intro" aria-labelledby="about-emil-title">
        <div>
          <p className="about-kicker">{text.byline}</p>
          <h1 id="about-emil-title">{text.title}</h1>
          {text.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          <div className="about-links">
            <LocalizedAnchor className="about-link" href="/journeys">{text.storyLink} <span aria-hidden="true">→</span></LocalizedAnchor>
            <LocalizedAnchor className="about-link" href="/legal#registration">{text.registration} <span aria-hidden="true">→</span></LocalizedAnchor>
          </div>
        </div>
        <EmilPhoto lang={lang} portrait />
      </section>
      <TripRoadmap lang={lang} />
      <section className="about-emil-gallery" aria-labelledby="about-gallery-title">
        <div className="about-gallery-heading">
          <h2 id="about-gallery-title">{text.gallery}</h2>
          <LocalizedAnchor className="about-link" href="/journeys">{text.journeys} →</LocalizedAnchor>
        </div>
        <div className="about-gallery-photos">
          {moments.map((photo, index) => (
            <Image key={photo.src} src={photo.src} alt={photo[lang]} width={photo.width} height={photo.height}
              sizes={index === 0 ? "(max-width: 700px) 94vw, 46vw" : "(max-width: 700px) 46vw, 23vw"} />
          ))}
        </div>
      </section>
      <TripCallout heading={text.callout} links={[{ label: text.plan, href: "/plan-your-trip" }]} />
    </main>
  );
}
