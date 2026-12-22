import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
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

export default async function Planner({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  function distance(meters: number) { return Math.round(meters / 1000) + (ru ? " км" : " km"); }
  function driving(seconds: number) {
    const minutes = Math.round(seconds / 300) * 5;
    return Math.floor(minutes / 60) + (ru ? " ч" : lang === "en" ? " hr" : " h") +
      (minutes % 60 ? " " + minutes % 60 + (ru ? " мин" : " min") : "");
  }
  return <main className="k360-home k360-landing advice planning">
    <SeoJsonLd data={pageSchema(lang, path)} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/guides">← {lang === "fr" ? "Les conseils de voyage d’Emil" : lang === "it" ? "Consigli di viaggio di Emil" : ru ? "Советы Эмиля" : "Emil’s travel tips"}</LocalizedAnchor>
      </nav>
      <h1>{lang === "fr" ? "Road trip au Kirghizistan au départ de Bichkek" : lang === "it" ? "Itinerari in auto da Bishkek" : ru ? "По Кыргызстану на машине" : "Kyrgyzstan road trip planner"}</h1>
      <p className="advice-intro">{lang === "fr" ? "Un, deux ou cinq jours au départ de Bichkek ? Ouvrez un itinéraire sur la carte et modifiez les étapes sans créer de compte. Le temps de trajet s’ajuste à chaque changement." : lang === "it" ? "Hai uno, due o cinque giorni per un viaggio da Bishkek? Apri un itinerario sulla mappa e cambia le tappe senza registrarti. Vedrai subito come cambiano i tempi di guida." : ru
        ? "Сколько дней у вас есть на поездку из Бишкека? Выберите маршрут и откройте его на карте. Меняйте остановки без входа и сразу смотрите, как изменится время в пути."
        : "How many days do you have from Bishkek? Pick a drive and open it on the map. Edit the stops as a guest and see how each change affects driving time."}</p>
      <nav className="advice-topics" aria-label={lang === "fr" ? "Durée du voyage" : lang === "it" ? "Lunghezza del viaggio" : ru ? "По длительности" : "Trip length"}>
        {sampleDrives.map(item => <a href={"#" + item.id} key={item.id}>{item[lang].duration} · {distance(item.route.meters)} ↓</a>)}
      </nav>
      <p className="drive-note">{lang === "fr" ? "Les temps de conduite sont des estimations. Prévoyez un temps supplémentaire pour les arrêts, les conditions météorologiques et routières. Sur les routes de terre, je suggère de prévoir jusqu’à 200 km par jour." : lang === "it" ? "I tempi di guida sono stime. Lascia un margine per le soste, il meteo e le condizioni della strada. Sugli sterrati consiglio di non superare i 200 km al giorno." : ru
        ? "Время за рулём указано примерно. Добавьте запас на остановки, погоду и состояние дорог. На грунтовках я советую планировать до 200 км в день."
        : "Driving times are estimates. Allow extra time for stops, weather and road conditions. On dirt roads I suggest planning up to 200 km a day."}</p>
      {sampleDrives.map(({ id, route, guide, ...copy }, index) => {
        const photo = photos[id as keyof typeof photos];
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
              {route.legs.map((day, n) => <li key={n}>
                <span>{lang === "fr" ? "Jour " : lang === "it" ? "Giorno " : ru ? "День " : "Day "}{n + 1}</span>
                <strong>{day.stops.map(stop => guestPoints[stop][lang]).join(" → ")}</strong>
                <span>{distance(day.meters)} · ≈ {driving(day.seconds)}</span>
              </li>)}
            </ol>
            <div className="advice-links">
              <LocalizedAnchor className="k360-primary-button" href={"/map?" + route.intent}>{lang === "fr" ? "Ouvrir sur la carte" : lang === "it" ? "Apri sulla mappa" : ru ? "Открыть на карте" : "Open on map"} →</LocalizedAnchor>
              {id === "lake" && <LocalizedAnchor href="/trip-calculator" className="k360-text-link">{lang === "fr" ? "Coûts estimatifs" : lang === "it" ? "Stima i costi" : ru ? "Рассчитать поездку" : "Estimate costs"} →</LocalizedAnchor>}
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
          {!ru && <LocalizedAnchor className="k360-text-link" href="/kyrgyzmap">{lang === "fr" ? "Consulter votre itinéraire hors ligne avec KyrgyzMap" : lang === "it" ? "Itinerari offline con KyrgyzMap" : "Offline routes with KyrgyzMap"} →</LocalizedAnchor>}
          <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-4x4-routes">{lang === "fr" ? "Itinéraires en 4×4" : lang === "it" ? "Percorsi in 4×4" : ru ? "Маршруты 4×4" : "4×4 routes"} →</LocalizedAnchor>
          <LocalizedAnchor className="k360-text-link" href="/guide-book">{lang === "fr" ? "Guide pour 2-21 jours" : lang === "it" ? "Guida per 2–21 giorni" : ru ? "Гайдбук на 2–21 день" : "Guidebook for 2–21 days"} →</LocalizedAnchor>
        </div>
      </section>
    </div>
  </main>;
}
