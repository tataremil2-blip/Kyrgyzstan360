import type { Locale } from "@/lib/i18n";
import { tourClips } from "@/lib/field-clips";
import { privateTourExample } from "@/lib/road-trip-examples";
import { accountPath } from "@/lib/travel/map-intent";
import { getTourRoute } from "@/lib/trip-pdf/tour-routes";
import FieldClips from "../FieldClips";
import LandingHeader from "../LandingHeader";
import TourPaymentNote from "../TourPaymentNote";
import TourRouteMap from "../TourRouteMap";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";
import "./individual-tour.css";

const photos = [
  tourPhotos.songKul, tourPhotos.cliffs, tourPhotos.skazka,
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { ru: "Юрты на берегу Сон-Куля", en: "Yurts on the shore of Song-Kul" } },
  tourPhotos.trail, tourPhotos.issykKul, tourPhotos.falls,
  { src: "/field/seven-bulls.webp", alt: { ru: "Красные скалы «Семь быков» в Джеты-Огузе", en: "The red cliffs of the Seven Bulls in Jeti-Oguz" } },
];

export default function IndividualTour({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const route = getTourRoute("individual")!;
  const bill = privateTourExample(route.days);
  const inquiry = new URLSearchParams({
    from: "/" + lang + "/tours/individual", source: route.id, trip: route.title[lang], duration: String(route.days.length),
  });
  const request = "/" + lang + "/plan-your-trip?" + inquiry;
  const agency = new URLSearchParams(inquiry);
  agency.set("trip", t("Запрос B2B · ", "B2B enquiry · ") + route.title[lang]);
  const number = new Intl.NumberFormat(t("ru-RU", "en-US"), { maximumFractionDigits: 0 });
  const price = (usd: number) => number.format(Math.round(usd * bill.fx / 100) * 100) + t(" сом", " KGS");
  const options = [
    {
      name: t("С гидом на джипе", "Guided 4×4 tour"),
      amount: bill.guided,
      intro: t("Я веду маршрут, бронирую все пять ночей и договариваюсь с хозяевами лагерей. Подстроим остановки и темп под вашу группу.",
        "I’ll guide the trip, book all five nights and coordinate with the camps. We can adjust the stops and pace for your group."),
      transport: t("Джип, водитель-гид и топливо", "4×4, driver-guide and fuel"),
      cost: bill.guidedTransport,
      action: t("Запросить цену на свои даты", "Get a quote for my dates"), href: request,
    },
    {
      name: t("На арендованном 4×4", "Self-drive in a rental 4×4"),
      amount: bill.self,
      intro: t("Вы сами бронируете жильё по ссылкам в программе. Уточните у проката допуск на Тосор и заранее согласуйте сопровождение к Кель-Суу.",
        "Book your stays using the links in the itinerary. Check that your rental allows Tosor Pass and arrange a local escort for Kel-Suu in advance."),
      transport: t("Аренда на 6 дней и топливо", "6 days of rental and fuel"),
      cost: bill.rent + bill.fuel,
      action: t("Пересчитать в KyrgyzMap", "Adjust in KyrgyzMap"), href: accountPath(lang, "tour=individual&tool=budget"),
    },
  ];
  return <main className="k360-home k360-landing highland group-expedition private-expedition">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container" id="overview">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Индивидуальный джип-тур · от 1 гостя", "Private 4×4 tour · from 1 guest")}</p>
          <h1>{t("Горы и озёра Кыргызстана", "Kyrgyzstan’s mountains and lakes")}</h1>
          <p>{t("За шесть дней мы проедем из Бишкека к трём озёрам. Встретим закат у юрт на Сон-Куле, заглянем за поворот скал на Кель-Суу и через перевал Тосор спустимся к Иссык-Кулю. Обратно поедем по северному берегу.",
            "Six days, three lakes and a loop from Bishkek. Watch the sun set over the yurts at Song-Kul, explore the hidden bends of Kel-Suu and descend from Tosor Pass to Issyk-Kul. We’ll follow the north shore home.")}</p>
          <ul className="hl-facts">
            <li>{t("6 дней · 5 ночей", "6 days · 5 nights")}</li>
            <li>≈ {number.format(bill.km)} {t("км", "km")}</li><li>{t("Май — август", "May – August")}</li>
          </ul>
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary")} <span aria-hidden="true">↓</span></a>
            <a href="#prices">{t("Сравнить цены", "Compare costs")} ↓</a>
          </div>
        </div>
        <div id="experience">
          <JourneyPhotoAlbum cover locale={lang} images={photos} heading={t("Фотографии с маршрута", "Along the route")} />
        </div>
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections")}>
        <a href="#route">{t("По дням", "Day by day")}</a>
        <a href="#video">{t("Видео", "Clips")}</a>
        <a href="#prices">{t("Стоимость", "Costs")}</a>
        <a href={request} data-build-adventure>{t("Оставить заявку", "Enquire")} →</a>
      </nav>
    </div>

    <div id="program"><div id="route"><TourRouteMap route={route} lang={lang} /></div></div>
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("Кадры из поездок", "On the road with Emil")} /></div>

    <section className="k360-container gt-section" id="prices">
      <p className="k360-kicker">{t("Пример расчёта KyrgyzMap", "KyrgyzMap sample budget")}</p>
      <h2>{t("Сколько стоит поездка вдвоём", "What the trip costs for two")}</h2>
      <p>{t("Ориентир за двоих на все шесть дней с пятью ночёвками. В обоих вариантах идём к Кель-Суу пешком. Точную стоимость согласуем до бронирования.",
        "Estimates for two people sharing the full six-day trip, including five nights. Both assume you walk to Kel-Suu. We’ll confirm the final price before booking.")}</p>
      <div className="gt-pair">
        {options.map(option => <article className="price-tier" key={option.href}>
          <h3>{option.name}</h3>
          <div className="private-total">≈ {price(option.amount)} <span>({number.format(option.amount)} USD)</span></div>
          <p>{option.intro}</p>
          <dl>{([
            [option.transport, option.cost],
            [t("Жильё · 5 ночей", "Accommodation · 5 nights"), bill.lodging],
            [t("Питание · 6 дней", "Meals · 6 days"), bill.meals],
            [t("Пропуска на двоих", "Two border permits"), bill.activities],
          ] as const).map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{number.format(amount)} USD</dd></div>)}</dl>
          <a className="k360-primary-button" href={option.href} data-build-adventure={option.href === request || undefined}>{option.action} <span aria-hidden="true">→</span></a>
        </article>)}
      </div>
      <div className="private-terms" id="details">
        <div>
          <h3>{t("Бронирование с гидом", "Booking a guided trip")}</h3>
          <p className="route-price">{t("Индивидуальные программы начинаются от 157 400 сом. Сроки, жильё и состав группы влияют на итоговую цену.",
            "Private itineraries start at 157 400 KGS. Dates, accommodation and group size affect your quote.")}</p>
          <TourPaymentNote lang={lang} />
        </div>
        <div>
          <h3>{t("Отдельные расходы", "Extra costs")}</h3>
          <p>{t("При аренде нужен возвратный залог", "Rental requires a refundable deposit of")} {number.format(bill.deposit)} USD. {t(
            "В примеры не входят страховка, перелёт, лошади, вездеход и лодка. Уточните стоимость местного сопровождения и наличие мест в юртах до выезда. Некоторые лагеря не представлены на Booking.com.",
            "Insurance, flights, horse rides, truck transfers and the boat ride are extra. Check local escort fees and yurt availability in advance. Some camps aren’t listed on Booking.com.")}</p>
        </div>
      </div>
      <p className="private-agency">{t("Работаем с турагентствами. Подготовим программу и условия для вашей группы.", "We partner with travel agencies. Ask for an itinerary and terms for your group.")}{" "}
        <a href={"/" + lang + "/plan-your-trip?" + agency}>{t("Обсудить сотрудничество", "Discuss a partnership")} →</a>
      </p>
    </section>
  </main>;
}
