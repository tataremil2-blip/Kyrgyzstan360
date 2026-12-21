import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { eastClips, tourClips } from "@/lib/field-clips";
import { centralAsiaExpeditionImages, twelveDayExpeditionImages } from "@/lib/journeys";
import { kyrgyzstanDays, kyrgyzstanStages } from "@/lib/kyrgyzstan-12-days";
import { centralAsiaSummerDays, expeditionStages } from "@/lib/central-asia-days";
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
import "./expedition-tour.css";

type Slug = "osh-to-bishkek" | "central-asia-25-days";

function programme(lang: Locale, slug: Slug) {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  if (slug === "central-asia-25-days") return {
    journey: "25-days-central-asia" as const,
    days: centralAsiaSummerDays(lang),
    stages: expeditionStages,
    stagePhotos: [
      "/journeys/25-days/central-asia-lakeside-cliff-road.jpg",
      "/journeys/25-days/central-asia-tiled-arch-entrance.jpg",
      "/journeys/25-days/central-asia-mountain-panorama.jpg",
      "/field/seven-bulls.webp",
      "/map-photos/149695517.jpg",
    ],
    images: centralAsiaExpeditionImages,
    clips: eastClips,
    videoTitle: t("По Кыргызстану от Барскоона до Алтын-Арашана", "In Kyrgyzstan, from Barskoon to Altyn Arashan"),
    kicker: t("Центральная Азия · Индивидуальная экспедиция с Эмилем", "Central Asia · Private expedition with Emil"),
    title: t("Из Ташкента в Алматы через четыре страны", "Four countries from Tashkent to Almaty"),
    intro: t("Из Ташкента поедем к Семи озёрам Таджикистана. Вернёмся в Узбекистан ради Самарканда, Бухары, Хивы и кораблей на дне Арала. Через перевалы Кыргызстана выйдем к Иссык-Кулю, а в Казахстане пройдём по Чарынскому каньону.",
      "From Tashkent we’ll head to the Seven Lakes of Tajikistan. Back in Uzbekistan, we’ll explore Samarkand, Bukhara and Khiva, then walk among ships on the Aral seabed. We’ll cross the mountains of Kyrgyzstan to Issyk-Kul and hike through Charyn Canyon in Kazakhstan."),
    fact: t("4 страны", "4 countries"),
    storyPhoto: "/journeys/25-days/central-asia-group-bridge.jpg",
    storyAlt: t("Семья путешественников на мосту над горной рекой", "Travellers on a bridge over a mountain river"),
    storyTitle: t("Четыре страны глазами гида", "One family’s journey across four countries"),
    story: t("На этом маршруте я сопровождал семью из четырёх человек как гид и водитель. Мы гуляли по Самарканду, прошли между кораблями на песке в Муйнаке и поднялись к горным озёрам. В рассказе я собрал фотографии и заметки из каждой страны.",
      "I guided a family of four from Tashkent to Almaty. We explored Samarkand, walked between ships stranded in the sand at Muynak and headed up to the mountain lakes. I’ve put together photos and notes from each country."),
    storyLink: t("Читать историю экспедиции", "Read the expedition story"),
    priceIntro: t("Ориентир за 25 дней для группы до 4 человек", "Estimated total for 25 days for up to 4 guests"),
    booking: t("Напишите, когда вы хотите прилететь в Ташкент, сколько вас будет и где хочется задержаться. Я подберу транспорт и жильё, пришлю расчёт в сомах и отдельно укажу, какие расходы вы оплачиваете на месте.",
      "Tell me when you’d like to arrive in Tashkent, how many of you are coming and where you’d like more time. I’ll suggest transport and accommodation and send you a quote in Kyrgyz som, including a list of expenses to pay locally."),
    extras: <>
      <li><b>{t("Прилёт и вылет.", "Flights.")}</b>{" "}
        {t("Встречаемся в аэропорту Ташкента. Обратный билет берите из Алматы. Перед вылетом оставим день в запасе на случай задержек в пути.",
          "We meet at Tashkent Airport. Plan to fly home from Almaty. We keep a spare day before your flight in case of delays.")}</li>
      <li><b>{t("Ночёвки.", "Accommodation.")}</b>{" "}
        {t("В городах подберём отели, а в Фанских горах остановимся в гостевом доме. Две ночи в Нукусе позволят съездить в Муйнак налегке.",
          "We’ll choose city hotels and stay at a guesthouse in the Fann Mountains. With two nights in Nukus, you can leave your bags there for the day trip to Muynak.")}</li>
      <li><b>{t("Темп.", "Pace.")}</b>{" "}
        {t("Из Нукуса до Навои около 700 км за день. Если хочется сократить переезды или провести больше времени в Самарканде, обсудим, как изменить программу.",
          "The drive from Nukus to Navoi covers about 700 km in a day. We can adapt the itinerary if you’d prefer shorter drives or more time in Samarkand.")}</li>
    </>,
  };

  return {
    journey: "12-days-kyrgyzstan" as const,
    days: kyrgyzstanDays.map(({ day, km, ...copy }) => ({ day, km, ...copy[lang] })),
    stages: kyrgyzstanStages,
    stagePhotos: [
      "/journeys/12-days/sary-chelek-lake.jpeg",
      "/journeys/12-days/son-kul-lake.jpeg",
      "/field/kel-suu-cliffs.webp",
      "/journeys/12-days/mountain-overlook.jpeg",
    ],
    images: twelveDayExpeditionImages,
    clips: tourClips,
    videoTitle: t("Кёль-Суу, Сон-Куль и Жети-Огуз", "Kel-Suu, Song-Kul and Jeti-Oguz"),
    kicker: t("Индивидуальный джип-тур с Эмилем", "Private 4×4 tour with Emil"),
    title: t("Из Оша в Бишкек через горные озёра", "Osh to Bishkek via the mountain lakes"),
    intro: t("Проснёмся в палатке у Сары-Челека, проедем через ореховые леса Кара-Алмы и встретим закат у юрт на Сон-Куле. В долине Кок-Кыя останемся на две ночи, чтобы провести целый день у Кёль-Суу.",
            "Wake up in a tent by Sary-Chelek, drive through the walnut groves of Kara-Alma and watch the sun set over the yurts at Song-Kul. Two nights in the Kok-Kiya Valley give us a full day to explore Kel-Suu."),
    fact: t("≈ 3 000 км", "≈ 3,000 km"),
    storyPhoto: "/journeys/12-days/route-planning.jpeg",
    storyAlt: t("Эмиль и Даниэль сверяют маршрут по карте", "Emil and Daniel checking their route on a map"),
    storyTitle: t("Как началось это путешествие", "How this trip came about"),
    story: t("Даниэль из Швейцарии мечтал переночевать у горного озера. Я предложил Сары-Челек. Едва мы поставили палатку, пошёл дождь. А утром я расстегнул молнию и увидел, как в озере отражаются горы.",
          "Daniel came from Switzerland with a wish to camp beside a mountain lake. I suggested Sary-Chelek. Rain began just as we pitched our tent. The next morning I unzipped the door to see the mountains reflected in the lake."),
    storyLink: t("Читать историю Даниэля", "Read Daniel’s story"),
    priceIntro: t("Ориентир за всю поездку для вашей группы", "Estimated total for your private group"),
    booking: t("Даты выбираете вы. Укажите, когда хотите выехать из Оша и сколько вас будет. Я уточню условия проезда и пришлю расчёт в сомах с перечнем услуг и отдельных расходов.",
          "Choose your dates and tell me how many people will be travelling from Osh. I’ll check road conditions and send a quote in Kyrgyz som listing what’s included and which costs are extra."),
    extras: <>
      <li><b>{t("Ночёвки.", "Where to sleep.")}</b>{" "}
        {t("Палатка у Сары-Челека, гостевой дом в Кара-Алме, юрты на Сон-Куле, у Таш-Рабата и в Кок-Кые. Подберём жильё в Караколе и Энылчеке.",
          "Camp at Sary-Chelek, stay in a guesthouse in Kara-Alma and sleep in yurts at Song-Kul, Tash Rabat and Kok-Kiya. We’ll choose accommodation in Karakol and Enilchek.")}</li>
      <li><b>{t("Темп поездки.", "Pace.")}</b>{" "}
        {t("Самый длинный переезд ведёт от Кёль-Суу в Каракол через каньоны Ак-Сай. Заранее решим, где сделать остановки и сколько времени оставить на прогулку.",
          "The longest drive takes us from Kel-Suu to Karakol via the Ak-Sai canyons. We’ll plan where to stop and how long to spend walking there.")}</li>
      <li><b>{t("Прогулки.", "Activities.")}</b>{" "}
        {t("К Кёль-Суу можно пройти пешком или поехать верхом. Возможность выйти на лодке зависит от погоды и уровня воды.",
          "Walk or ride a horse to Kel-Suu. A boat trip depends on the weather and lake level.")}</li>
    </>,
  };
}

export default function ExpeditionTour({ lang, slug }: { lang: Locale; slug: Slug }) {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const offer = offers[slug][lang];
  const tour = programme(lang, slug);
  const { days, title } = tour;
  const asia = slug === "central-asia-25-days";
  function enquiry(agency = false) {
    const params = new URLSearchParams({
      from: `/${lang}/tours/${offer.source}`, source: offer.source, duration: String(days.length),
      trip: (agency ? t("Сотрудничество B2B · ", "B2B partnership · ") : "") + title,
    });
    return `/${lang}/plan-your-trip?${params}`;
  }

  return <main className="k360-home k360-landing highland group-expedition flagship expedition-tour" data-tour={slug}>
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{tour.kicker}</p>
          <h1>{title}</h1>
          <p>{tour.intro}</p>
          <ul className="hl-facts">
            <li>{days.length} {t("дней", "days")}</li>
            <li>{days.length - 1} {t(asia ? "ночи" : "ночей", "nights")}</li>
            <li>{tour.fact}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Стоимость и заявка", "Price and enquiry")} →</a>
          </div>
        </div>
        <JourneyPhotoAlbum cover locale={lang} images={tour.images} heading={tour.title} />
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections")}>
        <a href="#program">{t("По дням", "Itinerary")}</a>
        <a href="#video">{t("Видео", "Videos")}</a>
        <a href="#story">{t("История поездки", "Trip story")}</a>
        <a href="#booking">{t("Стоимость", "Price")}</a>
        <a href={enquiry()}>{t("Оставить заявку", "Enquire")} →</a>
      </nav>
      <ExpeditionProgram lang={lang} summerTour journey={tour.journey} stages={tour.stages}
        days={days} stagePhotos={tour.stagePhotos} />
    </div>
    <div id="video">
      <FieldClips lang={lang} clips={tour.clips} title={tour.videoTitle} />
    </div>
    <aside className="k360-container expedition-story" id="story">
      <Image src={tour.storyPhoto} width={480} height={340}
        sizes="(max-width: 600px) 95vw, 350px"
        alt={tour.storyAlt} />
      <div>
        <p className="k360-kicker">{t("Из дневника Эмиля", "From Emil’s journal")}</p>
        <h2>{tour.storyTitle}</h2>
        <p>{tour.story}</p>
        <a href={`/${lang}/journeys/${tour.journey}`}>{tour.storyLink} →</a>
      </div>
    </aside>
    <section id="booking" className="k360-container hl-booking">
      <div>
        <p className="k360-kicker">{tour.priceIntro}</p>
        <h2>{offer.amount}</h2>
        <p>{tour.booking}</p>
        <div className="hl-links">
          <a href={enquiry()} className="k360-primary-button">{t("Запросить расчёт тура", "Request a quote")} <span aria-hidden="true">→</span></a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что обсудим до бронирования", "What we’ll plan together")}</h3>
        <ul>{tour.extras}</ul>
      </div>
    </section>
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We partner with travel agencies and tour operators.")}{" "}
      <a href={enquiry(true)}>{t("Обсудить сотрудничество B2B", "Discuss a B2B partnership")} →</a>
    </p>
    <ReadingLinks lang={lang} items={asia ? ["length", "springs", "lake", "seasons"] : ["songKul", "lake", "seasons", "length"]} />
    {asia && <p className="k360-container expedition-credit">
      {t("Чарынский каньон, фото", "Charyn Canyon, photo by")}{" "}
      <a href="https://commons.wikimedia.org/wiki/File:КАМЕННЫЕ_НЕБОСКРЕБЫ.jpg">RS128</a>
      {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
    </p>}
  </main>;
}
