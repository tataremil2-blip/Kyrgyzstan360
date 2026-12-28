import EmilContact from "../EmilContact";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale } from "@/lib/i18n";
import { canonical, metadataFor, pageSchema } from "@/lib/seo";
import { sampleDrives } from "@/lib/road-trip-examples";
import { guestPoints } from "@/lib/travel/map-intent";
import { findGuide } from "@/lib/travel-guides";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import { PhotoCredit } from "../guides/GuideCards";
import "../phase4-home.css";
import "../landing.css";
import "../guides/guides.css";
import "./planning.css";

type Props = PageProps<"/[lang]/road-trip-planner">;
const path = "/road-trip-planner";
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, path);
}

const photos = {
  river: { src: "165383683", ru: "Русло реки в Ала-Арче", en: "Riverbed in Ala-Archa", fr: "Le lit de la rivière à Ala-Archa", it: "Il letto del fiume ad Ala-Archa",
    credit: { name: "SimPilotAdamT", url: "https://commons.wikimedia.org/wiki/File:Ala_Archa_Nature_Park_facing_South_2025-05-10.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" } },
  valley: { src: "126796303", ru: "Утренний туман в Чон-Кемине", en: "Mist over Chon-Kemin", fr: "Brume matinale à Chon-Kemin", it: "Nebbia mattutina a Chon-Kemin",
    credit: { name: "Ceyhun Kavakci", url: "https://commons.wikimedia.org/wiki/File:Misty_morning_in_Chon_Kemin,_Kyrgyzstan._(15172389992).jpg", license: "CC BY-SA 2.0", terms: "https://creativecommons.org/licenses/by-sa/2.0/" } },
  lake: { src: "167714688", ru: "Красные скалы Джети-Огуза", en: "Red cliffs of Jeti-Oguz", fr: "Les falaises rouges de Jeti-Oguz", it: "Le scogliere rosse di Jeti-Oguz",
    credit: { name: "Mamatkazy", url: "https://commons.wikimedia.org/wiki/File:Скалы_Джети-Огуз_0424.jpg", license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/" } },
};

const itineraries = {
  en: {
    title: "Choose a Kyrgyzstan road trip itinerary",
    intro: "All three drives start and finish in Bishkek. Take a day to walk beside the river in Ala-Archa, stay overnight in Chong-Kemin or spend five days exploring Issyk-Kul and the red cliffs of Jeti-Oguz.",
    compare: "5-day costs for 2 or 4 people",
    rental: "Rent a 4×4 in Bishkek",
    tour: "6-day private jeep tour",
  },
  fr: {
    title: "Road trip au Kirghizistan en 1, 2 ou 5 jours",
    intro: "Trois itinéraires avec départ et retour à Bichkek. Marchez au bord de la rivière à Ala-Archa, passez une nuit à Chon-Kemin ou prenez cinq jours pour découvrir le lac Issyk-Koul et les falaises de Jeti-Oguz.",
    compare: "Budget sur 5 jours à 2 ou à 4",
    rental: "Louer un 4×4 à Bichkek",
    tour: "Circuit privé de 6 jours en 4×4",
  },
  it: {
    title: "Itinerari in auto in Kirghizistan da Bishkek",
    intro: "Tre percorsi con partenza e rientro a Bishkek. Puoi passeggiare lungo il fiume ad Ala-Archa in giornata, passare una notte a Chong-Kemin o dedicare cinque giorni al lago Issyk-Kul e alle rocce di Jeti-Oguz.",
    compare: "Costi per 5 giorni in 2 o in 4",
    rental: "Noleggia un 4×4 a Bishkek",
    tour: "Tour privato di 6 giorni in fuoristrada",
  },
};

export default async function Planner({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const itinerary = ru ? null : itineraries[lang];
  const schema = pageSchema(lang, path);
  if (!ru) {
    const url = canonical(lang, path);
    schema["@graph"].push({
      "@type": "ItemList", "@id": url + "#itineraries", name: itineraries[lang].title,
      mainEntityOfPage: { "@id": url + "#webpage" },
      itemListElement: sampleDrives.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item[lang].name, url: url + "#" + item.id,
      })),
    });
  }
  function distance(meters: number) { return Math.round(meters / 1000) + (ru ? " км" : " km"); }
  function driving(seconds: number) {
    const minutes = Math.round(seconds / 300) * 5;
    return Math.floor(minutes / 60) + (ru ? " ч" : lang === "en" ? " hr" : " h") +
      (minutes % 60 ? " " + minutes % 60 + (ru ? " мин" : " min") : "");
  }
  return <main className="k360-home k360-landing advice planning">
    <SeoJsonLd data={schema} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/guides">← {lang === "fr" ? "Les conseils de voyage d’Emil" : lang === "it" ? "Consigli di viaggio di Emil" : ru ? "Советы Эмиля" : "Emil’s travel tips"}</LocalizedAnchor>
      </nav>
      <h1>{itinerary?.title ?? "По Кыргызстану на машине"}</h1>
      <p className="advice-intro">{itinerary?.intro ?? "Сколько дней у вас есть на поездку из Бишкека? Выберите маршрут и откройте его на карте. Меняйте остановки без входа и сразу смотрите, как изменится время в пути."}</p>
      <nav className="advice-topics" aria-label={lang === "fr" ? "Durée du voyage" : lang === "it" ? "Lunghezza del viaggio" : ru ? "По длительности" : "Trip length"}>
        {sampleDrives.map(item => <a href={"#" + item.id} key={item.id}>{item[lang].duration} · {distance(item.route.meters)} ↓</a>)}
      </nav>
      <p className="drive-note">{lang === "fr" ? "Modifiez les étapes sur la carte sans créer de compte. Les temps de conduite sont indicatifs et excluent les pauses. Sur piste, je conseille de prévoir au maximum 200 km par jour." : lang === "it" ? "Modifica le tappe sulla mappa senza registrarti. I tempi di guida sono indicativi e non includono le soste. Sugli sterrati consiglio di non superare i 200 km al giorno." : ru
        ? "Время за рулём указано примерно. Добавьте запас на остановки, погоду и состояние дорог. На грунтовках я советую планировать до 200 км в день."
        : "Edit the stops on the map without signing in. Driving times are estimates and exclude breaks. On dirt roads I suggest planning up to 200 km a day."}</p>
      {sampleDrives.map(({ id, route, guide, ...copy }, index) => {
        const routeId = id as keyof typeof photos;
        const photo = photos[routeId];
        const details = ru ? null : copy[lang];
        const read = findGuide(guide)!;
        return <section key={id} id={id} className="drive-choice">
          <figure>
            <Image width={650} height={450} sizes="(max-width: 760px) 100vw, 420px" src={"/map-photos/" + photo.src + ".jpg"}
              alt={photo[lang]} preload={index === 0} />
            <PhotoCredit guide={photo} />
          </figure>
          <div>
            <span className="advice-tag">{copy[lang].duration} · {distance(route.meters)}</span>
            <h2>{copy[lang].name}</h2>
            <p>{copy[lang].note}</p>
            <ol className="drive-days">
              {route.legs.map((day, n) => {
                const stops = <strong>{day.stops.map(stop => guestPoints[stop][lang]).join(" → ")}</strong>;
                return <li key={n}>
                  <span>{lang === "fr" ? "Jour " : lang === "it" ? "Giorno " : ru ? "День " : "Day "}{n + 1}</span>
                  {details ? <div>{stops}<div>{details.days[n]}</div></div> : stops}
                  <span>{distance(day.meters)} · ≈ {driving(day.seconds)}</span>
                </li>;
              })}
            </ol>
            <div className="advice-links">
              <LocalizedAnchor className="k360-primary-button" href={"/map?" + route.intent}>{lang === "fr" ? "Ouvrir sur la carte" : lang === "it" ? "Apri sulla mappa" : ru ? "Открыть на карте" : "Open on map"} →</LocalizedAnchor>
              {id === "lake" && <LocalizedAnchor href="/trip-calculator" className="k360-text-link">{itinerary?.compare ?? "Рассчитать поездку"} →</LocalizedAnchor>}
            </div>
            <LocalizedAnchor className="drive-reading" href={"/guides/" + guide}>{read[lang].title} →</LocalizedAnchor>
          </div>
        </section>;
      })}
      <section className="advice-note plan-end">
        <h2>{lang === "fr" ? "Créez votre propre itinéraire" : lang === "it" ? "Crea il tuo itinerario" : ru ? "Соберите свой маршрут" : "Plan a different drive"}</h2>
        <p>{lang === "fr" ? "Ajoutez les étapes de votre choix. Après la première confirmation de votre adresse e-mail, vous avez un mois gratuit pour choisir vos nuitées, estimer le budget et télécharger le PDF." : lang === "it" ? "Aggiungi le tappe che preferisci. Quando confermi per la prima volta il tuo indirizzo email, hai un mese gratuito per scegliere i pernottamenti, stimare i costi e scaricare il PDF." : ru
          ? "Добавьте первую точку и выберите, куда поехать дальше. Для расчёта расходов, выбора ночёвок и скачивания PDF подтвердите почту. Первый месяц полной карты бесплатный."
          : "Add a first stop and choose where to go next. Verify your email to estimate costs, adjust overnight stays and download a PDF. Your first month of full map access is free."}</p>
        <div className="advice-links">
          <LocalizedAnchor className="k360-primary-button" href="/map?view=trip">{lang === "fr" ? "Commencez par la carte" : lang === "it" ? "Inizia dalla mappa" : ru ? "Начать с карты" : "Start with the map"} →</LocalizedAnchor>
          {itinerary && <>
            <LocalizedAnchor className="k360-text-link" href="/rent">{itinerary.rental} →</LocalizedAnchor>
            <LocalizedAnchor className="k360-text-link" href="/tours/individual">{itinerary.tour} →</LocalizedAnchor>
          </>}
          {!ru && <LocalizedAnchor className="k360-text-link" href="/kyrgyzmap">{lang === "fr" ? "Consulter votre itinéraire hors ligne avec KyrgyzMap" : lang === "it" ? "Itinerari offline con KyrgyzMap" : "Offline routes with KyrgyzMap"} →</LocalizedAnchor>}
          <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-4x4-routes">{lang === "fr" ? "Itinéraires en 4×4" : lang === "it" ? "Percorsi in 4×4" : ru ? "Маршруты 4×4" : "4×4 routes"} →</LocalizedAnchor>
          <LocalizedAnchor className="k360-text-link" href="/guide-book">{lang === "fr" ? "Guide pour 2-21 jours" : lang === "it" ? "Guida per 2–21 giorni" : ru ? "Гайдбук на 2–21 день" : "Guidebook for 2–21 days"} →</LocalizedAnchor>
        </div>
      </section>
    </div>
    <EmilContact lang={lang} placement="route" subject={itinerary?.title ?? "По Кыргызстану на машине"} />
  </main>;
}
