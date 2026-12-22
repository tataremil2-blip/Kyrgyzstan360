import type { Locale } from "@/lib/i18n";
import { tourClips } from "@/lib/field-clips";
import { getTourRoute } from "@/lib/trip-pdf/tour-routes";
import offers from "@/lib/travel/tour-offers.json";
import FieldClips from "../FieldClips";
import LandingHeader from "../LandingHeader";
import ReadingLinks from "../guides/ReadingLinks";
import TourPaymentNote from "../TourPaymentNote";
import TourRouteMap from "../TourRouteMap";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";
import "./flagship.css";

const dayPhotos = [
  { src: "/map-photos/143150939.jpg", alt: { ru: "Башня Бурана и каменные балбалы", en: "Burana Tower and carved stone figures", fr: "Tour de Burana et statues de pierre", it: "La torre di Burana e le figure scolpite nella pietra" } },
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { ru: "Юрты на берегу Сон-Куля", en: "Yurts by Song-Kul", fr: "Yourtes au bord du lac Son-Koul", it: "Yurte sulla riva del lago Song-Kul" } },
  { src: "/map-photos/28372706.jpg", alt: { ru: "Каменный караван-сарай Таш-Рабат", en: "The stone caravanserai of Tash Rabat", fr: "Le caravansérail en pierre de Tach Rabat", it: "Il caravanserraglio di pietra di Tash Rabat" } },
  { src: "/field/chatyr-kul.webp", alt: { ru: "Облака над озером Чатыр-Куль", en: "Clouds above Lake Chatyr-Kul", fr: "Nuages au-dessus du lac Chatyr-Kul", it: "Nuvole sopra il lago Chatyr-Kul" } },
  tourPhotos.cliffs,
  tourPhotos.issykKul,
  { src: "/journeys/25-days/central-asia-eagle-hunter.jpg", alt: { ru: "Встреча с беркутчи на Иссык-Куле", en: "Meeting a golden eagle hunter at Issyk-Kul", fr: "Rencontre avec un chasseur à l’aigle au bord du lac Issyk-Koul", it: "Incontro con un berkutchi e la sua aquila reale sul lago Issyk-Kul" } },
  { src: "/winter/enilchek/enilchek-photo-2.jpg", alt: { ru: "Бывший шахтёрский посёлок Энильчек", en: "The former mining settlement of Enilchek", fr: "L’ancienne cité minière d’Enilchek", it: "L’ex centro minerario di Enilchek" } },
  { src: "/map-photos/168120903.jpg", alt: { ru: "Река и еловый лес в долине Каркыра", en: "River and spruce forest in Karkyra valley", fr: "Rivière et forêt d’épicéas dans la vallée de Karkyra", it: "Il fiume e il bosco di abeti nella valle di Karkyra" } },
  { src: "/map-photos/148563794.jpg", alt: { ru: "Поляна среди гор в Григорьевском ущелье", en: "A clearing in Grigoriev Gorge", fr: "Une clairière dans les gorges de Grigoriev", it: "Una radura nella gola di Grigoriev" } },
];
const coverPhotos = [
  { src: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg", alt: { ru: "На лодке между скалами Кель-Суу", en: "A boat among the cliffs of Kel-Suu", fr: "Un bateau parmi les falaises de Kel-Suu", it: "Una barca fra le pareti di roccia del lago Kel-Suu" } },
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { ru: "Серпантин в горах Кыргызстана", en: "A winding mountain road in Kyrgyzstan", fr: "Une route de montagne sinueuse au Kirghizistan", it: "Una strada di montagna a tornanti in Kirghizistan" } },
  tourPhotos.songKul, tourPhotos.skazka, tourPhotos.falls, tourPhotos.trail,
  { src: "/field/seven-bulls.webp", alt: { ru: "Скалы «Семь быков» в Джеты-Огузе", en: "Seven Bulls in Jeti-Oguz", fr: "Les rochers des Sept Taureaux à Jeti-Oguz", it: "Le rocce dei Sette Tori a Jeti-Oguz" } },
  ...dayPhotos,
];

const commons = [
  [1, "Burana_Tower,_Kyrgyzstan_01.jpg", "Bgag", "CC0", "publicdomain/zero/1.0"],
  [3, "Tash_Rabat_September_2012.jpg", "Martin Jung", "CC BY-SA 3.0", "licenses/by-sa/3.0"],
  [4, "Chatyr_kul_lake.JPG", "Nurdjen", "Public domain", "publicdomain/mark/1.0"],
  [8, "K160483_Juergen_Groesel_Kirgisistan_2016.jpg", "Jürgen Grösel", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
  [9, "Karkara_River_valley,_Khan_Tengri_Nature_Park.jpg", "Maryliflower", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
  [10, "Чон_Ак-Суу.jpg", "Marat Nadjibaev", "CC BY-SA 4.0", "licenses/by-sa/4.0"],
] as const;

export default function HighlandLoop({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const route = getTourRoute("highland-loop")!;
  const offer = offers["highland-loop"][lang];
  const duration = route.days.length;
  const distance = route.days.reduce((sum, day) => sum + (day.km ?? 0), 0);
  const kilometres = new Intl.NumberFormat(lang).format(Math.round(distance / 10) * 10);
  function enquiry(agency = false) {
    const params = new URLSearchParams({
      from: `/${lang}/tours/${route.id}`, source: offer.source, duration: String(duration),
      trip: (agency ? t("Сотрудничество B2B · ", "B2B partnership · ", "Collaborazione B2B · ", "Partenariat B2B · ") : "") + route.title[lang],
    });
    return `/${lang}/plan-your-trip?${params}`;
  }
  const albumTitle = t("Фотографии с маршрута", "Along the route", "Lungo il percorso", "Le circuit en images");
  return <main className="k360-home k360-landing highland group-expedition flagship">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours", "Tutti i tour estivi", "Tous les circuits d’été")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Флагманский тур · до 4 гостей", "Signature private tour · up to 4 guests", "Il nostro tour di punta · fino a 4 ospiti", "Notre circuit privé phare · jusqu’à 4 personnes")}</p>
          <h1>{route.title[lang]}</h1>
          <p>{t("Начнём с конной прогулки в Чон-Кемине и ночи в юрте на Сон-Куле. Пройдём на катере между скалами Кель-Суу, а за Караколом свернём с привычного пути к горячим источникам Энильчека и горным пастбищам Каркыры.",
            "Ride through Chon-Kemin and sleep in a yurt at Song-Kul. Take a boat between the cliffs of Kel-Suu, then head beyond Karakol to the hot springs of Enilchek and the high pastures of Karkyra.", "Cominceremo con una cavalcata nella valle di Chon-Kemin e una notte in yurta sul Song-Kul. In barca ci infileremo fra le pareti di roccia del Kel-Suu. Oltre Karakol lasceremo la strada più battuta per raggiungere le sorgenti calde di Enilchek e i pascoli d’alta quota di Karkyra.", "À cheval, vous traverserez la vallée de Chon-Kemin. Vous dormirez sous une yourte au bord du lac Son-Koul, puis naviguerez entre les falaises de Kel-Suu. Au-delà de Karakol, la route vous mènera aux sources chaudes d’Enilchek et aux alpages de Karkyra.")}</p>
          <ul className="hl-facts">
            <li>{duration} {t("дней", "days", "giorni", "jours")}</li><li>{duration - 1} {t("ночей", "nights", "notti", "nuits")}</li>
            <li>≈ {kilometres} {t("км", "km", "km", "km")}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#tour-map">{t("Карта и программа", "Map and itinerary", "Mappa e itinerario", "Carte et itinéraire")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Условия и заявка", "Price and enquiry", "Condizioni e preventivo", "Tarif et devis")} →</a>
          </div>
        </div>
        <JourneyPhotoAlbum cover locale={lang} images={coverPhotos} heading={albumTitle} />
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections", "Sezioni del tour", "Rubriques du circuit")}>
        <a href="#tour-map">{t("Карта", "Map", "Mappa", "Carte")}</a>
        <a href="#itinerary">{t("По дням", "Daily itinerary", "Giorno per giorno", "Jour par jour")}</a>
        <a href="#video">{t("Видео", "Videos", "Video", "Vidéos")}</a>
        <a href="#booking">{t("Что входит", "What’s included", "Cosa è incluso", "Ce qui est inclus")}</a>
        <a href={enquiry()}>{t("Оставить заявку", "Enquire", "Invia una richiesta", "Nous contacter")} →</a>
      </nav>
    </div>
    <TourRouteMap route={route} lang={lang} dayMedia={route.days.map((day, i) =>
      <JourneyPhotoAlbum key={day.title.en} images={dayPhotos} thumbnailIndex={i} locale={lang} heading={day.title[lang]} />
    )} />
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("Кель-Суу, Сон-Куль и Джеты-Огуз", "Kel-Suu, Song-Kul and Jeti-Oguz", "Kel-Suu, Song-Kul e Jeti-Oguz", "Kel-Suu, Son-Koul et Jeti-Oguz")} /></div>
    <section id="booking" className="k360-container hl-booking">
      <div>
        <p className="k360-kicker">{t("Индивидуальный тур · до 4 гостей", "Private 4×4 tour · up to 4 guests", "Tour privato in 4×4 · fino a 4 ospiti", "Circuit privé en 4×4 · jusqu’à 4 personnes")}</p>
        <h2>{offer.amount}</h2>
        <p>{t("Укажите даты и сколько вас будет. Эмиль проверит проезд по горным дорогам и пришлёт расчёт в сомах за один внедорожник на вашу компанию. До бронирования вы увидите, что входит в сумму и какие расходы оплачиваются отдельно.",
          "Send your dates and group size. Emil will check the mountain roads and prepare a quote in Kyrgyz som for your group in one 4×4. You’ll see what’s included and which expenses are extra before booking.", "Indicaci le date e il numero di partecipanti. Emil verificherà la percorribilità delle strade di montagna e preparerà un preventivo in som kirghisi per tutto il gruppo su un unico fuoristrada. Prima di prenotare saprai quali servizi sono inclusi e quali spese restano a parte.", "Indiquez vos dates et le nombre de voyageurs. Emil vérifiera l’état des routes de montagne et vous proposera un devis en soms kirghiz pour votre groupe à bord d’un seul 4×4. Vous connaîtrez les prestations incluses et les éventuels suppléments avant de réserver.")}</p>
        <div className="hl-links">
          <a href={enquiry()} className="k360-primary-button">{t("Узнать стоимость тура", "Request a tour quote", "Richiedi un preventivo", "Demander un devis")} <span aria-hidden="true">→</span></a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что входит в стоимость", "What’s included", "Cosa è incluso nel prezzo", "Ce qui est inclus")}</h3>
        <ul>
          <li><b>{t("Прогулка на катере по Кель-Суу включена.", "The Kel-Suu boat ride is included.", "Il giro in barca sul lago Kel-Suu è incluso.", "La promenade en bateau sur le lac Kel-Suu est comprise dans le tarif.")}</b>{" "}
            {t("Выход на воду зависит от погоды и уровня озера.", "The trip on the water depends on weather and lake levels.", "Usciremo in barca se il tempo e il livello dell’acqua lo permetteranno.", "La sortie dépend de la météo et du niveau du lac.")}</li>
          <li>{t("Условия по машине с гидом, топливу, ночлегу, питанию, пропускам, билетам, прогулкам верхом, встрече с беркутчи и спецтранспорту к озеру согласуем отдельно.",
            "We’ll agree on the vehicle and driver-guide, fuel, stays, meals, permits, entrance fees, horse rides, the eagle demonstration and local transport to the lake separately.", "Concorderemo separatamente le condizioni per il fuoristrada con autista-guida, il carburante, gli alloggi, i pasti, i permessi, i biglietti d’ingresso, le cavalcate, l’incontro con il berkutchi e il trasferimento locale verso il lago.", "Nous conviendrons séparément avec vous du véhicule et du chauffeur-guide, du carburant, des hébergements, des repas, des permis, des droits d’entrée, des balades à cheval, de la démonstration de chasse à l’aigle et du transport local jusqu’au lac.")}</li>
          <li>{t("Для поездки в погранзоны нужны пропуска. Напишите Эмилю минимум за две недели до старта. Ссылки на Booking.com в программе помогут посмотреть варианты жилья.",
            "The route enters border zones. Contact Emil at least two weeks ahead to arrange permits. The Booking.com links in the itinerary let you explore places to stay.", "Il percorso attraversa zone di frontiera per le quali occorre un permesso. Scrivi a Emil almeno due settimane prima della partenza per organizzare le pratiche. Nel programma trovi i link a Booking.com per confrontare gli alloggi.", "Le circuit traverse des zones frontalières. Contactez Emil au moins deux semaines avant le départ pour organiser les demandes de permis. Les liens Booking.com du programme vous permettent de consulter les hébergements disponibles.")}</li>
        </ul>
      </div>
    </section>
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We partner with travel agencies and tour operators.", "Collaboriamo con agenzie di viaggio e tour operator.", "Nous travaillons avec les agences de voyages et les voyagistes.")}{" "}
      <a href={enquiry(true)}>{t("Обсудить сотрудничество B2B", "Discuss a B2B partnership", "Parliamo di una collaborazione B2B", "Discuter d’un partenariat B2B")} →</a>
    </p>
    <ReadingLinks lang={lang} items={["songKul", "lake", "seasons", "week"]} />
    <details className="k360-container flagship-credits">
      <summary>{t("Авторы фотографий и источники", "Photo credits and sources", "Crediti fotografici e fonti", "Crédits photographiques et sources")}</summary>
      <ul>{commons.map(([day, file, author, licence, licensePath]) => <li key={file}>
        {t("День", "Day", "Giorno", "Jour")} {day} · <a href={"https://commons.wikimedia.org/wiki/File:" + file}>{author}</a>
        {" · "}<a href={"https://creativecommons.org/" + licensePath + "/"}>{licence}</a>
      </li>)}</ul>
      <p>
        <a href="https://whc.unesco.org/en/tentativelists/5518/">{t("Шёлковый путь", "Silk Roads", "Via della Seta", "Routes de la soie")} · UNESCO</a>{" · "}
        <a href="https://www.ramsar.org/news/second-ramsar-site-kyrgyz-republic">{t("Чатыр-Куль", "Chatyr-Kul", "Chatyr-Kul", "Chatyr-Kul")} · Ramsar</a>{" · "}
        <a href="https://visitkarakol.com/engilchek_ghost_town">{t("Энильчек", "Enilchek", "Enilchek", "Enilchek")} · Visit Karakol</a>{" · "}
        <a href="https://www.bishkek.gov.kg/ru/post/34333">{t("Кырчын на Играх кочевников", "Kyrchyn at the World Nomad Games", "Kyrchyn ai Giochi mondiali dei nomadi", "Kyrchyn aux Jeux mondiaux nomades")}</a>
      </p>
    </details>
  </main>;
}
