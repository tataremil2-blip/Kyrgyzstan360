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
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { ru: "Юрты на берегу Сон-Куля", en: "Yurts on the shore of Song-Kul", it: "Yurte sulla riva del lago Song-Kul" } },
  tourPhotos.trail, tourPhotos.issykKul, tourPhotos.falls,
  { src: "/field/seven-bulls.webp", alt: { ru: "Красные скалы «Семь быков» в Джеты-Огузе", en: "The red cliffs of the Seven Bulls in Jeti-Oguz", it: "Le pareti rosse dei Sette Tori a Jeti-Oguz" } },
];

export default function IndividualTour({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string, it = en) => lang === "it" ? it : lang === "ru" ? ru : en;
  const route = getTourRoute("individual")!;
  const bill = privateTourExample(route.days);
  const inquiry = new URLSearchParams({
    from: "/" + lang + "/tours/individual", source: route.id, trip: route.title[lang], duration: String(route.days.length),
  });
  const request = "/" + lang + "/plan-your-trip?" + inquiry;
  const agency = new URLSearchParams(inquiry);
  agency.set("trip", t("Запрос B2B · ", "B2B enquiry · ", "Richiesta B2B · ") + route.title[lang]);
  const number = new Intl.NumberFormat(t("ru-RU", "en-US", "it-IT"), { maximumFractionDigits: 0 });
  const price = (usd: number) => number.format(Math.round(usd * bill.fx / 100) * 100) + t(" сом", " KGS", " KGS");
  const options = [
    {
      name: t("С гидом на джипе", "Guided 4×4 tour", "Tour in fuoristrada con guida"),
      amount: bill.guided,
      intro: t("Я веду маршрут, бронирую все пять ночей и договариваюсь с хозяевами лагерей. Подстроим остановки и темп под вашу группу.",
        "I’ll guide the trip, book all five nights and coordinate with the camps. We can adjust the stops and pace for your group.", "Ti accompagno lungo il percorso, prenoto tutte e cinque le notti e prendo accordi con chi gestisce i campi. Possiamo adattare le soste e il ritmo agli interessi del tuo gruppo."),
      transport: t("Джип, водитель-гид и топливо", "4×4, driver-guide and fuel", "Fuoristrada, autista-guida e carburante"),
      cost: bill.guidedTransport,
      action: t("Запросить цену на свои даты", "Get a quote for my dates", "Richiedi un preventivo per le tue date"), href: request,
    },
    {
      name: t("На арендованном 4×4", "Self-drive in a rental 4×4", "In autonomia con un 4×4 a noleggio"),
      amount: bill.self,
      intro: t("Вы сами бронируете жильё по ссылкам в программе. Уточните у проката допуск на Тосор и заранее согласуйте сопровождение к Кель-Суу.",
        "Book your stays using the links in the itinerary. Check that your rental allows Tosor Pass and arrange a local escort for Kel-Suu in advance.", "Prenota gli alloggi dai link nel programma. Verifica che il noleggiatore consenta di attraversare il passo Tosor e organizzati in anticipo con una guida locale per Kel-Suu."),
      transport: t("Аренда на 6 дней и топливо", "6 days of rental and fuel", "6 giorni di noleggio e carburante"),
      cost: bill.rent + bill.fuel,
      action: t("Пересчитать в KyrgyzMap", "Adjust in KyrgyzMap", "Ricalcola le spese su KyrgyzMap"), href: accountPath(lang, "tour=individual&tool=budget"),
    },
  ];
  return <main className="k360-home k360-landing highland group-expedition private-expedition">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container" id="overview">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours", "Tutti i tour estivi")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Индивидуальный джип-тур · от 1 гостя", "Private 4×4 tour · from 1 guest", "Tour privato in 4×4 · anche per una persona")}</p>
          <h1>{t("Горы и озёра Кыргызстана", "Kyrgyzstan’s mountains and lakes", "Montagne e laghi del Kirghizistan")}</h1>
          <p>{t("За шесть дней мы проедем из Бишкека к трём озёрам. Встретим закат у юрт на Сон-Куле, заглянем за поворот скал на Кель-Суу и через перевал Тосор спустимся к Иссык-Кулю. Обратно поедем по северному берегу.",
            "Six days, three lakes and a loop from Bishkek. Watch the sun set over the yurts at Song-Kul, explore the hidden bends of Kel-Suu and descend from Tosor Pass to Issyk-Kul. We’ll follow the north shore home.", "Partiamo da Bishkek per un giro di sei giorni fra tre laghi. Vedremo il tramonto dalle yurte del Song-Kul, esploreremo le insenature fra le pareti di roccia del Kel-Suu e scenderemo dal passo Tosor fino all’Issyk-Kul. Al ritorno seguiremo la sponda nord fino a Bishkek.")}</p>
          <ul className="hl-facts">
            <li>{t("6 дней · 5 ночей", "6 days · 5 nights", "6 giorni · 5 notti")}</li>
            <li>≈ {number.format(bill.km)} {t("км", "km", "km")}</li><li>{t("Май — август", "May – August", "Da maggio ad agosto")}</li>
          </ul>
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary", "Mappa e itinerario")} <span aria-hidden="true">↓</span></a>
            <a href="#prices">{t("Сравнить цены", "Compare costs", "Confronta i costi")} ↓</a>
          </div>
        </div>
        <div id="experience">
          <JourneyPhotoAlbum cover locale={lang} images={photos} heading={t("Фотографии с маршрута", "Along the route", "Lungo il percorso")} />
        </div>
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections", "Sezioni del tour")}>
        <a href="#route">{t("По дням", "Day by day", "Giorno per giorno")}</a>
        <a href="#video">{t("Видео", "Clips", "Video")}</a>
        <a href="#prices">{t("Стоимость", "Costs", "Costi")}</a>
        <a href={request} data-build-adventure>{t("Оставить заявку", "Enquire", "Invia una richiesta")} →</a>
      </nav>
    </div>

    <div id="program"><div id="route"><TourRouteMap route={route} lang={lang} /></div></div>
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("Кадры из поездок", "On the road with Emil", "In viaggio con Emil")} /></div>

    <section className="k360-container gt-section" id="prices">
      <p className="k360-kicker">{t("Пример расчёта KyrgyzMap", "KyrgyzMap sample budget", "Esempio di spesa con KyrgyzMap")}</p>
      <h2>{t("Сколько стоит поездка вдвоём", "What the trip costs for two", "Quanto costa il viaggio per due persone")}</h2>
      <p>{t("Ориентир за двоих на все шесть дней с пятью ночёвками. В обоих вариантах идём к Кель-Суу пешком. Точную стоимость согласуем до бронирования.",
        "Estimates for two people sharing the full six-day trip, including five nights. Both assume you walk to Kel-Suu. We’ll confirm the final price before booking.", "Le due stime coprono sei giorni e cinque notti per due persone. In entrambi i casi l’ultimo tratto fino al lago Kel-Suu si percorre a piedi. Confermeremo il prezzo finale prima della prenotazione.")}</p>
      <div className="gt-pair">
        {options.map(option => <article className="price-tier" key={option.href}>
          <h3>{option.name}</h3>
          <div className="private-total">≈ {price(option.amount)} <span>({number.format(option.amount)} USD)</span></div>
          <p>{option.intro}</p>
          <dl>{([
            [option.transport, option.cost],
            [t("Жильё · 5 ночей", "Accommodation · 5 nights", "Alloggio · 5 notti"), bill.lodging],
            [t("Питание · 6 дней", "Meals · 6 days", "Pasti · 6 giorni"), bill.meals],
            [t("Пропуска на двоих", "Two border permits", "Permessi per la zona di frontiera · 2 persone"), bill.activities],
          ] as const).map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{number.format(amount)} USD</dd></div>)}</dl>
          <a className="k360-primary-button" href={option.href} data-build-adventure={option.href === request || undefined}>{option.action} <span aria-hidden="true">→</span></a>
        </article>)}
      </div>
      <div className="private-terms" id="details">
        <div>
          <h3>{t("Бронирование с гидом", "Booking a guided trip", "Prenotare il tour con guida")}</h3>
          <p className="route-price">{t("Индивидуальные программы начинаются от 157 400 сом. Сроки, жильё и состав группы влияют на итоговую цену.",
            "Private itineraries start at 157 400 KGS. Dates, accommodation and group size affect your quote.", "Il prezzo dei tour privati parte da 157.400 KGS. Il preventivo dipende dalle date, dalla sistemazione e dal numero di partecipanti.")}</p>
          <TourPaymentNote lang={lang} />
        </div>
        <div>
          <h3>{t("Отдельные расходы", "Extra costs", "Costi extra")}</h3>
          <p>{t("При аренде нужен возвратный залог", "Rental requires a refundable deposit of", "Per il noleggio è richiesta una cauzione rimborsabile di")} {number.format(bill.deposit)} USD. {t(
            "В примеры не входят страховка, перелёт, лошади, вездеход и лодка. Уточните стоимость местного сопровождения и наличие мест в юртах до выезда. Некоторые лагеря не представлены на Booking.com.",
            "Insurance, flights, horse rides, truck transfers and the boat ride are extra. Check local escort fees and yurt availability in advance. Some camps aren’t listed on Booking.com.", "Le stime escludono assicurazione, voli, cavalcate, trasferimento su camion fuoristrada e giro in barca. Prima di partire verifica il costo dell’accompagnamento locale e la disponibilità delle yurte. Alcuni campi non compaiono su Booking.com.")}</p>
        </div>
      </div>
      <p className="private-agency">{t("Работаем с турагентствами. Подготовим программу и условия для вашей группы.", "We partner with travel agencies. Ask for an itinerary and terms for your group.", "Collaboriamo con le agenzie di viaggio. Possiamo preparare un programma e un’offerta per il tuo gruppo.")}{" "}
        <a href={"/" + lang + "/plan-your-trip?" + agency}>{t("Обсудить сотрудничество", "Discuss a partnership", "Parliamo di collaborazione")} →</a>
      </p>
    </section>
  </main>;
}
