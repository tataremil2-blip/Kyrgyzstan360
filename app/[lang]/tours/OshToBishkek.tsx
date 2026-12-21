import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { tourClips } from "@/lib/field-clips";
import { twelveDayExpeditionImages } from "@/lib/journeys";
import { kyrgyzstanDays, kyrgyzstanStages } from "@/lib/kyrgyzstan-12-days";
import offers from "@/lib/travel/tour-offers.json";
import FieldClips from "../FieldClips";
import LandingHeader from "../LandingHeader";
import TourPaymentNote from "../TourPaymentNote";
import ReadingLinks from "../guides/ReadingLinks";
import ExpeditionProgram from "../journeys/[slug]/ExpeditionProgram";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";
import "./flagship.css";
import "./osh-to-bishkek.css";

const stagePhotos = [
  "/journeys/12-days/sary-chelek-lake.jpeg",
  "/journeys/12-days/son-kul-lake.jpeg",
  "/field/kel-suu-cliffs.webp",
  "/journeys/12-days/mountain-overlook.jpeg",
];

export default function OshToBishkek({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const offer = offers["osh-to-bishkek"][lang];
  const days = kyrgyzstanDays.map(({ day, km, ...copy }) => ({ day, km, ...copy[lang] }));
  const title = t("Из Оша в Бишкек через горные озёра", "Osh to Bishkek via the mountain lakes");
  function enquiry(agency = false) {
    const params = new URLSearchParams({
      from: `/${lang}/tours/${offer.source}`, source: offer.source, duration: String(days.length),
      trip: (agency ? t("Сотрудничество B2B · ", "B2B partnership · ") : "") + title,
    });
    return `/${lang}/plan-your-trip?${params}`;
  }

  return <main className="k360-home k360-landing highland group-expedition flagship osh-tour">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Индивидуальный джип-тур с Эмилем", "Private 4×4 tour with Emil")}</p>
          <h1>{title}</h1>
          <p>{t("Проснёмся в палатке у Сары-Челека, проедем через ореховые леса Кара-Алмы и встретим закат у юрт на Сон-Куле. В долине Кок-Кыя останемся на две ночи, чтобы провести целый день у Кёль-Суу.",
            "Wake up in a tent by Sary-Chelek, drive through the walnut groves of Kara-Alma and watch the sun set over the yurts at Song-Kul. Two nights in the Kok-Kiya Valley give us a full day to explore Kel-Suu.")}</p>
          <ul className="hl-facts">
            <li>{days.length} {t("дней", "days")}</li>
            <li>{days.length - 1} {t("ночей", "nights")}</li>
            <li>{t("≈ 3 000 км", "≈ 3,000 km")}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Стоимость и заявка", "Price and enquiry")} →</a>
          </div>
        </div>
        <JourneyPhotoAlbum cover locale={lang} images={twelveDayExpeditionImages}
          heading={t("Из Оша в Бишкек в фотографиях", "Osh to Bishkek in photos")} />
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections")}>
        <a href="#program">{t("По дням", "Itinerary")}</a>
        <a href="#video">{t("Видео", "Videos")}</a>
        <a href="#story">{t("История поездки", "Trip story")}</a>
        <a href="#booking">{t("Стоимость", "Price")}</a>
        <a href={enquiry()}>{t("Оставить заявку", "Enquire")} →</a>
      </nav>
      <ExpeditionProgram lang={lang} journey="12-days-kyrgyzstan" stages={kyrgyzstanStages}
        days={days} stagePhotos={stagePhotos} />
    </div>
    <div id="video">
      <FieldClips lang={lang} clips={tourClips} title={t("Кёль-Суу, Сон-Куль и Жети-Огуз", "Kel-Suu, Song-Kul and Jeti-Oguz")} />
    </div>
    <aside className="k360-container osh-story" id="story">
      <Image src="/journeys/12-days/route-planning.jpeg" width={480} height={340}
        sizes="(max-width: 600px) 95vw, 350px"
        alt={t("Эмиль и Даниэль сверяют маршрут по карте", "Emil and Daniel checking their route on a map")} />
      <div>
        <p className="k360-kicker">{t("Из дневника Эмиля", "From Emil’s journal")}</p>
        <h2>{t("Как началось это путешествие", "How this trip came about")}</h2>
        <p>{t("Даниэль из Швейцарии мечтал переночевать у горного озера. Я предложил Сары-Челек. Едва мы поставили палатку, пошёл дождь. А утром я расстегнул молнию и увидел, как в озере отражаются горы.",
          "Daniel came from Switzerland with a wish to camp beside a mountain lake. I suggested Sary-Chelek. Rain began just as we pitched our tent. The next morning I unzipped the door to see the mountains reflected in the lake.")}</p>
        <a href={`/${lang}/journeys/12-days-kyrgyzstan`}>{t("Читать историю Даниэля", "Read Daniel’s story")} →</a>
      </div>
    </aside>
    <section id="booking" className="k360-container hl-booking">
      <div>
        <p className="k360-kicker">{t("Ориентир за всю поездку для вашей группы", "Estimated total for your private group")}</p>
        <h2>{offer.amount}</h2>
        <p>{t("Даты выбираете вы. Укажите, когда хотите выехать из Оша и сколько вас будет. Я уточню условия проезда и пришлю расчёт в сомах с перечнем услуг и отдельных расходов.",
          "Choose your dates and tell me how many people will be travelling from Osh. I’ll check road conditions and send a quote in Kyrgyz som listing what’s included and which costs are extra.")}</p>
        <div className="hl-links">
          <a href={enquiry()} className="k360-primary-button">{t("Запросить расчёт тура", "Request a quote")} <span aria-hidden="true">→</span></a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что обсудим до бронирования", "What we’ll plan together")}</h3>
        <ul>
          <li><b>{t("Ночёвки.", "Where to sleep.")}</b>{" "}
            {t("Палатка у Сары-Челека, гостевой дом в Кара-Алме, юрты на Сон-Куле, у Таш-Рабата и в Кок-Кые. Подберём жильё в Караколе и Энылчеке.",
              "Camp at Sary-Chelek, stay in a guesthouse in Kara-Alma and sleep in yurts at Song-Kul, Tash Rabat and Kok-Kiya. We’ll choose accommodation in Karakol and Enilchek.")}</li>
          <li><b>{t("Темп поездки.", "Pace.")}</b>{" "}
            {t("Самый длинный переезд ведёт от Кёль-Суу в Каракол через каньоны Ак-Сай. Заранее решим, где сделать остановки и сколько времени оставить на прогулку.",
              "The longest drive takes us from Kel-Suu to Karakol via the Ak-Sai canyons. We’ll plan where to stop and how long to spend walking there.")}</li>
          <li><b>{t("Прогулки.", "Activities.")}</b>{" "}
            {t("К Кёль-Суу можно пройти пешком или поехать верхом. Возможность выйти на лодке зависит от погоды и уровня воды.",
              "Walk or ride a horse to Kel-Suu. A boat trip depends on the weather and lake level.")}</li>
        </ul>
      </div>
    </section>
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We partner with travel agencies and tour operators.")}{" "}
      <a href={enquiry(true)}>{t("Обсудить сотрудничество B2B", "Discuss a B2B partnership")} →</a>
    </p>
    <ReadingLinks lang={lang} items={["songKul", "lake", "seasons", "length"]} />
  </main>;
}
