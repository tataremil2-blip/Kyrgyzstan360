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
  { src: "/map-photos/143150939.jpg", alt: { ru: "Башня Бурана и каменные балбалы", en: "Burana Tower and carved stone figures" } },
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { ru: "Юрты на берегу Сон-Куля", en: "Yurts by Song-Kul" } },
  { src: "/map-photos/28372706.jpg", alt: { ru: "Каменный караван-сарай Таш-Рабат", en: "The stone caravanserai of Tash Rabat" } },
  { src: "/field/chatyr-kul.webp", alt: { ru: "Облака над озером Чатыр-Куль", en: "Clouds above Lake Chatyr-Kul" } },
  tourPhotos.cliffs,
  tourPhotos.issykKul,
  { src: "/journeys/25-days/central-asia-eagle-hunter.jpg", alt: { ru: "Встреча с беркутчи на Иссык-Куле", en: "Meeting a golden eagle hunter at Issyk-Kul" } },
  { src: "/winter/enilchek/enilchek-photo-2.jpg", alt: { ru: "Бывший шахтёрский посёлок Энильчек", en: "The former mining settlement of Enilchek" } },
  { src: "/map-photos/168120903.jpg", alt: { ru: "Река и еловый лес в долине Каркыра", en: "River and spruce forest in Karkyra valley" } },
  { src: "/map-photos/148563794.jpg", alt: { ru: "Поляна среди гор в Григорьевском ущелье", en: "A clearing in Grigoriev Gorge" } },
];
const coverPhotos = [
  { src: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg", alt: { ru: "На лодке между скалами Кель-Суу", en: "A boat among the cliffs of Kel-Suu" } },
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { ru: "Серпантин в горах Кыргызстана", en: "A winding mountain road in Kyrgyzstan" } },
  tourPhotos.songKul, tourPhotos.skazka, tourPhotos.falls, tourPhotos.trail,
  { src: "/field/seven-bulls.webp", alt: { ru: "Скалы «Семь быков» в Джеты-Огузе", en: "Seven Bulls in Jeti-Oguz" } },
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
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const route = getTourRoute("highland-loop")!;
  const offer = offers["highland-loop"][lang];
  const duration = route.days.length;
  const distance = route.days.reduce((sum, day) => sum + (day.km ?? 0), 0);
  const kilometres = new Intl.NumberFormat(lang).format(Math.round(distance / 10) * 10);
  function enquiry(agency = false) {
    const params = new URLSearchParams({
      from: `/${lang}/tours/${route.id}`, source: offer.source, duration: String(duration),
      trip: (agency ? t("Сотрудничество B2B · ", "B2B partnership · ") : "") + route.title[lang],
    });
    return `/${lang}/plan-your-trip?${params}`;
  }
  const albumTitle = t("Фотографии с маршрута", "Along the route");
  return <main className="k360-home k360-landing highland group-expedition flagship">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Флагманский тур · до 4 гостей", "Signature private tour · up to 4 guests")}</p>
          <h1>{route.title[lang]}</h1>
          <p>{t("Начнём с конной прогулки в Чон-Кемине и ночи в юрте на Сон-Куле. Пройдём на катере между скалами Кель-Суу, а за Караколом свернём с привычного пути к горячим источникам Энильчека и горным пастбищам Каркыры.",
            "Ride through Chon-Kemin and sleep in a yurt at Song-Kul. Take a boat between the cliffs of Kel-Suu, then head beyond Karakol to the hot springs of Enilchek and the high pastures of Karkyra.")}</p>
          <ul className="hl-facts">
            <li>{duration} {t("дней", "days")}</li><li>{duration - 1} {t("ночей", "nights")}</li>
            <li>≈ {kilometres} {t("км", "km")}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#tour-map">{t("Карта и программа", "Map and itinerary")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Условия и заявка", "Price and enquiry")} →</a>
          </div>
        </div>
        <JourneyPhotoAlbum cover locale={lang} images={coverPhotos} heading={albumTitle} />
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections")}>
        <a href="#tour-map">{t("Карта", "Map")}</a>
        <a href="#itinerary">{t("По дням", "Daily itinerary")}</a>
        <a href="#video">{t("Видео", "Videos")}</a>
        <a href="#booking">{t("Что входит", "What’s included")}</a>
        <a href={enquiry()}>{t("Оставить заявку", "Enquire")} →</a>
      </nav>
    </div>
    <TourRouteMap route={route} lang={lang} dayMedia={route.days.map((day, i) =>
      <JourneyPhotoAlbum key={day.title.en} images={dayPhotos} thumbnailIndex={i} locale={lang} heading={day.title[lang]} />
    )} />
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("Кель-Суу, Сон-Куль и Джеты-Огуз", "Kel-Suu, Song-Kul and Jeti-Oguz")} /></div>
    <section id="booking" className="k360-container hl-booking">
      <div>
        <p className="k360-kicker">{t("Индивидуальный тур · до 4 гостей", "Private 4×4 tour · up to 4 guests")}</p>
        <h2>{offer.amount}</h2>
        <p>{t("Укажите даты и сколько вас будет. Эмиль проверит проезд по горным дорогам и пришлёт расчёт в сомах за один внедорожник на вашу компанию. До бронирования вы увидите, что входит в сумму и какие расходы оплачиваются отдельно.",
          "Send your dates and group size. Emil will check the mountain roads and prepare a quote in Kyrgyz som for your group in one 4×4. You’ll see what’s included and which expenses are extra before booking.")}</p>
        <div className="hl-links">
          <a href={enquiry()} className="k360-primary-button">{t("Узнать стоимость тура", "Request a tour quote")} <span aria-hidden="true">→</span></a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что входит в стоимость", "What’s included")}</h3>
        <ul>
          <li><b>{t("Прогулка на катере по Кель-Суу включена.", "The Kel-Suu boat ride is included.")}</b>{" "}
            {t("Выход на воду зависит от погоды и уровня озера.", "The trip on the water depends on weather and lake levels.")}</li>
          <li>{t("Условия по машине с гидом, топливу, ночлегу, питанию, пропускам, билетам, прогулкам верхом, встрече с беркутчи и спецтранспорту к озеру согласуем отдельно.",
            "We’ll agree on the vehicle and driver-guide, fuel, stays, meals, permits, entrance fees, horse rides, the eagle demonstration and local transport to the lake separately.")}</li>
          <li>{t("Для поездки в погранзоны нужны пропуска. Напишите Эмилю минимум за две недели до старта. Ссылки на Booking.com в программе помогут посмотреть варианты жилья.",
            "The route enters border zones. Contact Emil at least two weeks ahead to arrange permits. The Booking.com links in the itinerary let you explore places to stay.")}</li>
        </ul>
      </div>
    </section>
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We partner with travel agencies and tour operators.")}{" "}
      <a href={enquiry(true)}>{t("Обсудить сотрудничество B2B", "Discuss a B2B partnership")} →</a>
    </p>
    <ReadingLinks lang={lang} items={["songKul", "lake", "seasons", "week"]} />
    <details className="k360-container flagship-credits">
      <summary>{t("Авторы фотографий и источники", "Photo credits and sources")}</summary>
      <ul>{commons.map(([day, file, author, licence, licensePath]) => <li key={file}>
        {t("День", "Day")} {day} · <a href={"https://commons.wikimedia.org/wiki/File:" + file}>{author}</a>
        {" · "}<a href={"https://creativecommons.org/" + licensePath + "/"}>{licence}</a>
      </li>)}</ul>
      <p>
        <a href="https://whc.unesco.org/en/tentativelists/5518/">{t("Шёлковый путь", "Silk Roads")} · UNESCO</a>{" · "}
        <a href="https://www.ramsar.org/news/second-ramsar-site-kyrgyz-republic">{t("Чатыр-Куль", "Chatyr-Kul")} · Ramsar</a>{" · "}
        <a href="https://visitkarakol.com/engilchek_ghost_town">{t("Энильчек", "Enilchek")} · Visit Karakol</a>{" · "}
        <a href="https://www.bishkek.gov.kg/ru/post/34333">{t("Кырчын на Играх кочевников", "Kyrchyn at the World Nomad Games")}</a>
      </p>
    </details>
  </main>;
}
