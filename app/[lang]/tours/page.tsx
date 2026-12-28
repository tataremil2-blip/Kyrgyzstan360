import EmilContact from "../EmilContact";
import FieldClips from "../FieldClips";
import { tourClips } from "@/lib/field-clips";
import ReadingLinks from "../guides/ReadingLinks";
import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale, type Locale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import { travelIdeas, type TravelIdea } from "@/lib/travel-ideas";
import pricing from "@/lib/travel/tour-offers.json";
import { winterExperiencePath, winterOffers } from "@/lib/winter-offers";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./catalog.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/tours");
}

type Program = TravelIdea & { format: string; duration: string; description: string };

function summerPrograms(lang: Locale): Program[] {
  const ru = lang === "ru";
  return [
    {
      href: "/tours/individual", image: tourPhotos.songKul.src, imagePosition: tourPhotos.songKul.position, alt: tourPhotos.songKul.alt[lang],
      title: lang === "fr" ? "Les trois lacs en 4×4 privé" : lang === "it" ? "Tre laghi in 4×4 con guida privata" : ru ? "Горы и озёра Кыргызстана" : "Private jeep tour to three lakes",
      duration: lang === "fr" ? "6 jours" : lang === "it" ? "6 giorni" : ru ? "6 дней" : "6 days", format: lang === "fr" ? "Circuit privé" : lang === "it" ? "Tour privato" : ru ? "Индивидуальный тур" : "Private tour",
      description: lang === "fr" ? "Choisissez vos dates pour relier le Son-Koul, le Kel-Suu et l’Issyk-Koul depuis Bichkek. Comparez le budget pour deux avec chauffeur-guide ou en 4×4 de location." : lang === "it" ? "Scegli le date per visitare Song-Kul, Kel-Suu e Issyk-Kul da Bishkek. Confronta il costo per due persone con autista-guida e con un 4×4 a noleggio." : ru ? "Ночь в юрте у Сон-Куля, прогулка к Кель-Суу и водопады Барскоона. Меняем остановки и темп поездки под вас." :
        "Choose your dates for a loop from Bishkek to Song-Kul, Kel-Suu and Issyk-Kul. Compare the cost for two with a guide or a rental 4×4.",
    },
    {
      href: "/tours/group", image: tourPhotos.jeep.src, imagePosition: tourPhotos.jeep.position, alt: tourPhotos.jeep.alt[lang],
      title: lang === "fr" ? "Du Son-Koul à Tach Rabat en 4×4" : lang === "it" ? "In 4×4 a Tash Rabat e Kel-Suu" : ru ? "Экспедиция на внедорожниках" : "Group jeep tour via Tash Rabat",
      duration: lang === "fr" ? "7 jours" : lang === "it" ? "7 giorni" : ru ? "7 дней" : "7 days", format: lang === "fr" ? "Circuit en groupe" : lang === "it" ? "Tour di gruppo" : ru ? "Групповой тур" : "Group tour",
      description: lang === "fr" ? "Choisissez un départ de Bichkek en 2027, même si vous voyagez en solo. Dormez au Son-Koul, visitez le caravansérail de Tach Rabat et marchez jusqu’au lac Kel-Suu." : lang === "it" ? "Dormi in yurta sul Song-Kul e visita il caravanserraglio di Tash Rabat e il lago Kel-Suu. Puoi chiedere anche un solo posto. Partiamo con almeno tre persone." : ru ? "От Бишкека к Сон-Кулю и караван-сараю Таш-Рабат. Дальше едем к Кель-Суу и через перевал выходим на южный берег Иссык-Куля." :
        "Join a scheduled departure from Bishkek. Stay at Song-Kul, visit the Silk Road caravanserai at Tash Rabat and walk to Kel-Suu.",
    },
    {
      href: "/tours/highland-loop", image: tourPhotos.cliffs.src, imagePosition: tourPhotos.cliffs.position, alt: ru ? "Скалы у воды на озере Кёль-Суу" : tourPhotos.cliffs.alt.en,
      title: lang === "fr" ? "La grande traversée du Kirghizistan" : lang === "it" ? "Il grande viaggio in Kirghizistan" : ru ? "Большое путешествие по Кыргызстану" : "The Grand Kyrgyzstan Road Trip",
      duration: lang === "fr" ? "10 jours" : lang === "it" ? "10 giorni" : ru ? "10 дней" : "10 days", format: lang === "fr" ? "Jusqu’à 4 personnes" : lang === "it" ? "Fino a 4 ospiti" : ru ? "До 4 гостей" : "Up to 4 guests",
      description: lang === "fr" ? "Explorez Chon-Kemin à cheval, naviguez entre les falaises de Kel-Suu et rejoignez les sources chaudes d’Enilchek. Passez une nuit dans la vallée de Karkyra." : lang === "it" ? "A cavallo nella valle di Chon-Kemin, in barca fra le pareti di roccia del Kel-Suu e in fuoristrada fino alle sorgenti calde di Enilchek. Passeremo una notte fra le montagne di Karkyra." : ru ? "Верхом по Чон-Кемину, на катере между скал Кель-Суу и на джипе к горячим источникам Энильчека. Проведём ночь среди гор в долине Каркыра." :
        "Ride through Chon-Kemin on horseback, cruise between the cliffs of Kel-Suu and drive to the hot springs of Enilchek. Spend a night in the Karkyra valley.",
    },
    {
      href: "/tours/osh-to-bishkek", image: "/journeys/12-days/camp-by-lake.jpeg", imagePosition: "center 47%",
      alt: lang === "fr" ? "En regardant de la tente au lac Sary-Chelek" : lang === "it" ? "Il lago Sary-Chelek visto da una tenda" : ru ? "Вид из палатки на озеро Сары-Челек" : "Looking out from a tent at Sary-Chelek Lake",
      title: lang === "fr" ? "D’Osh à Bichkek par les lacs de montagne" : lang === "it" ? "Da Osh a Bishkek fra i laghi di montagna" : ru ? "Из Оша в Бишкек через горные озёра" : "Osh to Bishkek via the mountain lakes",
      duration: lang === "fr" ? "12 jours" : lang === "it" ? "12 giorni" : ru ? "12 дней" : "12 days", format: lang === "fr" ? "Circuit privé" : lang === "it" ? "Tour privato" : ru ? "Индивидуальный тур" : "Private tour",
      description: lang === "fr" ? "Campez à Sary-Chelek, dormez sous une yourte à Son-Koul et passez une journée à Kel-Suu. De Karakol, partez en montagne vers les sources chaudes d’Enilchek." : lang === "it" ? "Campeggeremo sulle rive del Sary-Chelek, dormiremo in yurta sul Song-Kul e dedicheremo una giornata intera al Kel-Suu. Da Karakol saliremo in montagna verso le sorgenti calde di Enilchek." : ru ? "Разобьём лагерь у Сары-Челека, переночуем в юрте на Сон-Куле и оставим целый день на Кёль-Суу. Из Каракола поедем к горячим источникам Энылчека." :
        "Camp by Sary-Chelek, sleep in a yurt on Song-Kul and spend a full day at Kel-Suu. From Karakol, head into the mountains to the hot springs of Enilchek.",
    },
    {
      href: "/tours/central-asia-25-days", image: "/journeys/25-days/central-asia-tiled-arch-orange.jpg", imagePosition: "center 53%",
      alt: lang === "fr" ? "Un voyageur sous un arc en tuile en Ouzbékistan" : lang === "it" ? "Un viaggiatore sotto un arco decorato a mosaico in Uzbekistan" : ru ? "Путешественник под мозаичной аркой в Узбекистане" : "A traveller beneath a tiled arch in Uzbekistan",
      title: lang === "fr" ? "Quatre pays de Tachkent à Almaty" : lang === "it" ? "Quattro Paesi da Tashkent ad Almaty" : ru ? "Из Ташкента в Алматы через четыре страны" : "Four countries from Tashkent to Almaty",
      duration: lang === "fr" ? "25 jours" : lang === "it" ? "25 giorni" : ru ? "25 дней" : "25 days", format: lang === "fr" ? "Expédition privée" : lang === "it" ? "Spedizione privata" : ru ? "Индивидуальная экспедиция" : "Private expedition",
      description: lang === "fr" ? "Visitez les sept lacs du Tadjikistan, marchez à travers Samarkand et voyez les navires à Muynak. Traversez les montagnes du Kirghizistan jusqu’aux lacs Kolsai et au canyon Charyn au Kazakhstan." : lang === "it" ? "Dai Sette Laghi del Tagikistan ai quartieri storici di Samarcanda e alle navi di Muynak. Attraverseremo le montagne del Kirghizistan per raggiungere i laghi di Kolsai e il canyon di Charyn in Kazakistan." : ru ? "От Семи озёр в Таджикистане до старых кварталов Самарканда и кораблей Муйнака. Через горы Кыргызстана поедем к Кольсайским озёрам и Чарынскому каньону в Казахстане." :
        "Visit Tajikistan’s Seven Lakes, walk through Samarkand and see the ships at Muynak. Cross the mountains of Kyrgyzstan to the Kolsai Lakes and Charyn Canyon in Kazakhstan.",
    },
  ];
}

function winterPrograms(lang: Locale): Program[] {
  const ru = lang === "ru";
  const freerideTitle = {
    en: "Cat skiing and freeride in Karakol and Jyrgalan",
    ru: "Кэт-ски и фрирайд в Караколе и Жыргалане",
    fr: "Cat ski et freeride à Karakol et Jyrgalan",
    it: "Catski e freeride a Karakol e Jyrgalan",
  };
  return winterOffers(lang).map(offer => {
    const weekend = offer.href.includes("/ski-weekend-");
    const format = weekend ? (lang === "fr" ? "Jusqu’à 4 personnes" : lang === "it" ? "Fino a 4 ospiti" : ru ? "До 4 гостей" : "Up to 4 guests") :
      offer.category === "ski" ? (lang === "fr" ? "Circuit privé" : lang === "it" ? "Tour privato" : ru ? "Индивидуальный тур" : "Private tour") : (lang === "fr" ? "Expédition 4×4" : lang === "it" ? "Spedizione in 4×4" : ru ? "Экспедиция 4×4" : "4×4 expedition");
    const title = offer.href === "/winter-freeride" ? freerideTitle[lang]
      : offer.category === "expedition" ? offer.title
      : travelIdeas[lang].find(idea => idea.href === offer.href)?.title ?? offer.title;
    return { ...offer, title, format };
  });
}

function ProgramCard({ program, lang }: { program: Program; lang: Locale }) {
  const id = program.href.split("/").at(-1) as keyof typeof pricing;
  const offer = pricing[id][lang];
  const credit = program.imageCredit;
  return <article className="catalog-card">
    <div className="catalog-image">
      <Image src={program.image} alt={program.alt} style={{ objectPosition: program.imagePosition }} fill sizes="(max-width: 700px) 100vw, (max-width: 1160px) 50vw, 570px" />
      {program.imageNote && <small>{program.imageNote}</small>}
    </div>
    <div className="catalog-copy">
      <div className="catalog-meta"><span>{program.format}</span><span>{program.duration}</span></div>
      <h3><LocalizedAnchor href={program.href}>{program.title}</LocalizedAnchor></h3>
      <p>{program.description}</p>
      {credit && <small className="catalog-credit">
        <a href={credit.source}>{credit.author}</a> · <a href={credit.licenseUrl}>{credit.license}</a>
      </small>}
      <div className="catalog-price">
        <div><strong>{offer.amount}</strong><small>{offer.unit}</small></div>
        <span className="catalog-open" aria-hidden="true">{lang === "fr" ? "Itinéraire" : lang === "it" ? "Itinerario" : lang === "ru" ? "Программа" : "Itinerary"} <span>→</span></span>
      </div>
    </div>
  </article>;
}

export default async function ToursPage({ params }: PageProps<"/[lang]/tours">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const t = (ruCopy: string, enCopy: string, it = enCopy, fr = enCopy) => lang === "fr" ? fr : lang === "it" ? it : ru ? ruCopy : enCopy;
  const summer = t("Летние туры", "Summer tours", "Tour estivi", "Circuits d’été");
  const winter = t("Зимние туры", "Winter tours", "Tour invernali", "Circuits d’hiver");
  const together = t("Своей группой", "Custom groups", "Con il tuo gruppo", "Groupes sur mesure");
  return <main className="k360-home k360-landing tour-index">
    <SeoJsonLd data={pageSchema(lang, "/tours")} />
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <section className="catalog-intro">
        <h1>{t("Туры по Кыргызстану и Центральной Азии", "Tours in Kyrgyzstan and Central Asia", "Tour in Kirghizistan e in Asia centrale", "Circuits au Kirghizistan et en Asie centrale")}</h1>
        <p>{t("Индивидуальные и групповые поездки с местными гидами. Откройте тур, чтобы увидеть маршрут по дням, условия и даты выезда.",
          "Private and group trips with local guides. Open a tour to see the daily itinerary, what’s included and departure options.", "Dai laghi del Kirghizistan in 4×4 alle piste da sci del Tian Shan, confronta i tour privati e di gruppo. Per ogni viaggio trovi le tappe, i servizi inclusi e il periodo di partenza.", "Voyagez entre proches ou en groupe avec un guide local. Retrouvez le programme jour par jour, les prestations incluses et les dates de départ de chaque circuit.")}</p>
        <nav aria-label={t("Выбрать тур", "Choose a tour", "Scegli un tour", "Choisir un circuit")}>
          <a href="#summer">{t("Лето", "Summer", "Estate", "Été")}</a><a href="#winter">{t("Зима", "Winter", "Inverno", "Hiver")}</a><a href="#custom">{together}</a>
        </nav>
      </section>
      <section id="summer" className="k360-section catalog-season">
        <h2>{summer}</h2>
        <div className="catalog-grid">
          {summerPrograms(lang).map(program => <ProgramCard key={program.href} program={program} lang={lang} />)}
        </div>
        <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-summer-2027">
          {t("Как выбрать даты на лето 2027", "Choosing dates for summer 2027", "Quando partire nell’estate 2027", "Quand partir à l’été 2027 ?")} →
        </LocalizedAnchor>
      </section>
      <section id="winter" className="k360-section catalog-season">
        <h2>{winter}</h2>
        <nav className="catalog-winter-choices" aria-label={t("Как выбрать зимний тур", "Choosing a winter trip", "Come scegliere il viaggio invernale", "Choisir son voyage d’hiver")}>
          <LocalizedAnchor href="/guides/karakol-jyrgalan-skiing">
            {t("Где кататься — Каракол или Жыргалан?", "Where to ski, Karakol or Jyrgalan?", "Dove sciare, Karakol o Jyrgalan?", "Où skier, à Karakol ou à Jyrgalan ?")}
          </LocalizedAnchor>
          <LocalizedAnchor href={winterExperiencePath + "#karkyra"}>
            {t("На снегоходах по Каркыре", "Snowmobiling in Karkyra Valley", "In motoslitta nella valle di Karkyra", "Motoneige dans la vallée de Karkyra")}
          </LocalizedAnchor>
          <LocalizedAnchor href={winterExperiencePath + "#expeditions"}>
            {t("На джипе в Энильчек или на Кель-Суу?", "Enilchek or Kel-Suu by 4×4?", "In 4×4 a Enilchek o a Kel-Suu?", "En 4×4 à Enilchek ou au lac Kel-Suu ?")}
          </LocalizedAnchor>
        </nav>
        <div className="catalog-grid catalog-winter">
          {winterPrograms(lang).map(program => <ProgramCard key={program.href} program={program} lang={lang} />)}
        </div>
      </section>
      <section id="custom" className="k360-section catalog-custom">
        <Image src={tourPhotos.camp.src} width={560} height={350} sizes="(max-width: 700px) 100vw, 42vw"
          alt={tourPhotos.camp.alt[lang]} />
        <div>
          <p className="k360-kicker">{t("Для своей группы · от 3 гостей", "Custom groups · 3 or more guests", "Viaggi su misura · da 3 partecipanti", "Groupes sur mesure · 3 personnes ou plus")}</p>
          <h2>{t("Экспедиция по бездорожью", "Off-road expedition", "Spedizione in fuoristrada", "Expédition hors route")}</h2>
          <p>{t("Для тех, кто хочет поехать дальше по горным дорогам. Подберём маршрут под опыт вашей группы. Сроки и стоимость в сомах согласуем по запросу.",
            "Head farther into the mountains on a route tailored to your group’s experience. Dates, duration and price in KGS are available on request.", "Spingiti più lontano sulle strade di montagna. Sceglieremo il percorso in base all’esperienza del tuo gruppo. Scrivici per concordare le date, la durata e il prezzo in som kirghisi (KGS).", "Allez plus loin dans les montagnes sur un itinéraire adapté à votre expérience de groupe. Dates, durée et prix en KGS sont disponibles sur demande.")}</p>
          <LocalizedAnchor className="k360-primary-button" href="/tours/extreme-group">{t("Посмотреть тур", "View tour", "Scopri il tour", "Voir le circuit")} <span aria-hidden="true">→</span></LocalizedAnchor>
        </div>
      </section>
    </div>
    <EmilContact lang={lang} placement="tour" />
    <FieldClips lang={lang} clips={tourClips} title={t("Летние остановки на маршрутах", "Summer stops along the way", "Le tappe dei nostri viaggi estivi", "Quelques étapes de nos voyages d’été")} />
    <ReadingLinks lang={lang} items={["seasons", "week", "length", "budget"]} />
  </main>;
}
