import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getTourRoute } from "@/lib/trip-pdf/tour-routes";
import offers from "@/lib/travel/tour-offers.json";
import LandingHeader from "../LandingHeader";
import ReadingLinks from "../guides/ReadingLinks";
import TourPaymentNote from "../TourPaymentNote";
import TourRouteMap from "../TourRouteMap";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";

export default function HighlandLoop({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const route = getTourRoute("highland-loop")!;
  const offer = offers["highland-loop"][lang];
  const inquiry = new URLSearchParams({ from: `/${lang}/tours/${route.id}`, source: offer.source, trip: route.title[lang], duration: String(route.days.length) });
  const request = "/" + lang + "/plan-your-trip?" + inquiry;
  return <main className="k360-home k360-landing highland">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Индивидуальный тур · до 4 гостей", "Private tour · up to 4 guests")}</p>
          <h1>{route.title[lang].replaceAll("-", "‑")}</h1>
          <p>{t("За восемь дней из Бишкека доедем до пастбищ Сон-Куля, заночуем у старого караван-сарая и пройдём к озеру между отвесными скалами. Обратно поедем вдоль Иссык-Куля с остановкой у горячих источников Алтын-Арашана.",
            "From Bishkek we’ll drive to the pastures of Song-Kul, sleep by a Silk Road caravanserai and walk to a lake hemmed in by cliffs. On the way back we’ll follow Issyk-Kul’s shore and visit the hot springs of Altyn Arashan.")}</p>
          <ul className="hl-facts">
            <li>{t("8 дней", "8 days")}</li><li>{t("7 ночей", "7 nights")}</li><li>{t("≈ 1 726 км", "≈ 1,726 km")}</li>
          </ul>
          <div className="hl-links">
            <a className="k360-primary-button" href="#tour-map">{t("Карта и программа", "Map and itinerary")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Условия и цена", "Cost and booking")} →</a>
          </div>
        </div>
        <div className="hl-album">
          <Image src={tourPhotos.cliffs.src} alt={t("Скалы у воды на озере Кёль-Суу", tourPhotos.cliffs.alt.en)} style={{ objectPosition: tourPhotos.cliffs.position }} width={1440} height={1920} sizes="(max-width: 800px) 58vw, 360px" preload />
          <Image src="/field/arashan-valley.webp" alt={t("Изгибы реки в долине Алтын-Арашан", "A winding river in the Altyn Arashan valley")} width={1440} height={1920} sizes="(max-width: 800px) 36vw, 240px" />
          <Image src={tourPhotos.songKul.src} alt={tourPhotos.songKul.alt[lang]} style={{ objectPosition: tourPhotos.songKul.position }} width={1440} height={1920} sizes="(max-width: 800px) 36vw, 240px" />
        </div>
      </section>
      <aside className="hl-tip">
        <h2>{t("Совет Эмиля", "Emil’s advice")}</h2>
        <p>{t("После прогулки по Кёль-Суу до Нарына ещё около семи часов за рулём. Я заранее договариваюсь с хозяевами лагеря о раннем выходе к озеру. Если не успеваем в Нарын засветло, лучше добавить ночь в Кок-Кие.",
          "After the lake visit, the drive to Naryn still takes around seven hours. I arrange an early start with our hosts. If we can’t make it to Naryn before dark, I recommend an extra night in Kok-Kiya.")}</p>
      </aside>
    </div>
    <TourRouteMap route={route} lang={lang} />
    <ReadingLinks lang={lang} items={["budget", "songKul", "lake", "springs"]} />
    <section id="booking" className="k360-container hl-booking">
      <div>
        <p className="k360-kicker">{t("Один внедорожник на вашу группу", "One 4×4 for your group")}</p>
        <h2>{offer.amount}</h2>
        <p>{t("Напишите, когда хотите поехать и сколько вас будет. Эмиль проверит проезд через Тосор и согласует стоимость в сомах за машину для вашей группы. Если хотите подняться к источникам пешком, укажите это в заявке.",
          "Tell us when you’d like to travel and how many guests are coming. Emil will check access over Tosor Pass and confirm the vehicle price in KGS for your group. Let us know if you’d like to hike to the springs.")}</p>
        <div className="hl-links">
          <a href={request} className="k360-primary-button">{t("Узнать цену за машину", "Request a vehicle quote")} <span aria-hidden="true">→</span></a>
          <a href={`/${lang}/#mini-guide`}>{t("Бесплатный мини-гид по Бишкеку и Ала-Арче", "Free Bishkek and Ala-Archa mini-guide")} →</a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что уточнить до поездки", "What to check before you go")}</h3>
        <ul>
          <li>{t("Для Кёль-Суу нужен пропуск на каждого. В 2026–2027 годах оформление через Эмиля стоит 40 € с человека. Подайте данные минимум за две недели.",
            "Each traveller needs a Kel-Suu permit. In 2026–27 Emil can arrange one for €40 per person. Allow at least two weeks.")}</li>
          <li>{t("У озера на четверых спецтранспорт обойдётся примерно в 150 USD, четыре лошади — в 200 USD. Прогулку на катере и горное такси в Алтын-Арашан обсудим отдельно.",
            "For four guests, a local transfer to the lake is about USD 150 and four horses cost about USD 200. We’ll discuss the boat ride and the Altyn Arashan mountain taxi separately.")}</li>
          <li>{t("Ссылки Booking.com открывают поиск жилья. В горах не все юрты есть на сайте. Место, питание и то, что войдёт в стоимость тура, подтвердим до бронирования.",
            "Booking.com links open accommodation searches. Some yurt camps aren’t listed. We’ll confirm the stays, meals and what’s included before you book.")}</li>
        </ul>
      </div>
    </section>
  </main>;
}
