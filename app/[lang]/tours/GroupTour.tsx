import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getTranslator } from "@/lib/server-translations";
import { getTourRoute } from "@/lib/trip-pdf/tour-routes";
import offers from "@/lib/travel/tour-offers.json";
import GroupDepartureCalendar from "../GroupDepartureCalendar";
import InquiryForm from "../InquiryForm";
import LandingHeader from "../LandingHeader";
import TourPaymentNote from "../TourPaymentNote";
import TourRouteMap from "../TourRouteMap";
import TripCallout from "../TripCallout";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";

const groupIncluded = ["4×4 group transport and fuel", "Experienced local driver-guide", "Accommodation according to the program", "Cultural stops and route coordination", "Kel-Suu border-zone permit support"];
const groupNotIncluded = ["International flights", "Travel & medical insurance", "Meals at city cafés", "Optional horse and boat activities"];

const groupDepartures = [
  { month: "May", dates: ["01 — 08", "12 — 19", "24 — 31"] },
  { month: "June", dates: ["05 — 12", "19 — 26", "30 Jun — 07 Jul"] },
  { month: "July", dates: ["13 — 20", "24 — 31"] },
  { month: "August", dates: ["03 — 10", "20 — 27", "31 Aug — 07 Sep"] },
  { month: "September", dates: ["10 — 17", "21 — 28"] },
];

const photos = [
  tourPhotos.jeep, tourPhotos.cliffs, tourPhotos.songKul,
  tourPhotos.trail, tourPhotos.issykKul, tourPhotos.skazka, tourPhotos.falls,
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { en: "Yurts on the shore of Song-Kul", ru: "Юрты на берегу Сон-Куля" } },
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { en: "A winding mountain road in Kyrgyzstan", ru: "Извилистая горная дорога в Кыргызстане" } },
  { src: "/journeys/birthday-45/arrival-transport.jpeg", alt: { en: "Transport welcoming the group in Kyrgyzstan", ru: "Транспорт для встречи группы в Кыргызстане" } },
];

const expeditionVehicles = [
  { name: "Land Cruiser 100", description: "A proven 4×4 platform, prepared for long mountain roads and remote terrain.", image: "/vehicles/land-cruiser-100.jpg" },
  { name: "Lexus LX 470", description: "Comfort and 4×4 capability for a calm, confident ride far beyond the main roads.", image: "/vehicles/lexus-lx-470.jpg" },
];

export default async function GroupTour({ lang }: { lang: Locale }) {
  const translate = await getTranslator();
  const t = (ru: string, en: string) => lang === "ru" ? ru : en;
  const offer = offers.group[lang];
  const route = getTourRoute("group")!;
  return <main className="k360-home k360-landing highland group-expedition">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container" id="overview">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Групповой тур · от 3 гостей", "Group tour · 3 or more guests")}</p>
          <h1>{t("По Кыргызстану на внедорожниках", "Kyrgyzstan by 4×4")}</h1>
          <p>{t("Из Бишкека едем к юртам на Сон-Куле и караван-сараю Таш-Рабат. У Кель-Суу подойдём к отвесным скалам у воды, а на обратном пути заглянем в каньон Сказка на южном берегу Иссык-Куля.",
            "From Bishkek we’ll head for the yurts of Song-Kul and the Silk Road caravanserai at Tash Rabat. We’ll visit the cliffs of Kel-Suu and explore the red ridges of Skazka Canyon on Issyk-Kul’s south shore.")}</p>
          <ul className="hl-facts">
            <li>{t("8 дней", "8 days")}</li><li>{t("Май — октябрь", "May – October")}</li><li>{t("Старт в Бишкеке", "From Bishkek")}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#departures">{t("Выбрать даты", "Choose dates")} <span aria-hidden="true">↓</span></a>
            <a href="#program">{t("Карта и программа", "Map and itinerary")} ↓</a>
          </div>
        </div>
        <div id="experience">
          <JourneyPhotoAlbum cover locale={lang} images={photos} heading={t("Фотографии с маршрута", "Along the route")} />
        </div>
      </section>
      <nav className="gt-nav" aria-label={translate("Group tour sections")}>
        <a href="#program">{t("Маршрут", "Itinerary")}</a>
        <a href="#vehicles">{t("Машины", "Vehicles")}</a>
        <a href="#prices">{t("Цены", "Prices")}</a>
        <a href="#included">{t("Что входит", "What’s included")}</a>
        <a href="#departures">{t("Даты", "Dates")}</a>
        <a href="#extreme">{t("Дополнительный день", "Extra day")}</a>
        <a href="#booking">{t("Оставить заявку", "Enquire")} →</a>
      </nav>
    </div>

    <div id="program"><TourRouteMap route={route} lang={lang} /></div>

    <section className="k360-container gt-section" id="vehicles">
      <h2>{t("На чём поедем", "Our vehicles")}</h2>
      <p>{t("Для перевалов и бродов готовим полноприводные машины. Конкретную модель согласуем при бронировании.",
        "We prepare our 4×4s for mountain passes and river crossings. We’ll confirm the model when you book.")}</p>
      <div className="gt-pair">
        {expeditionVehicles.map(vehicle => <article key={vehicle.name} className="gt-car">
          <Image src={vehicle.image} alt={translate("Example of a {vehicle}", { vehicle: vehicle.name })}
            width={400} height={300} sizes="(max-width: 700px) 32vw, 190px" />
          <div><h3>{vehicle.name}</h3><p>{translate(vehicle.description)}</p></div>
        </article>)}
      </div>
      <small className="gt-credit">{t("На фото примеры моделей.", "Photos show example models.")}{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Toyota-Land-Cruiser.jpg">Toyota · IFCAR</a>
        {" · "}<a href="https://commons.wikimedia.org/wiki/File:Lexus_LX470_with_forest.jpg">Lexus · IFCAR / Altair78</a>
      </small>
    </section>

    <section className="k360-container gt-section" id="prices">
      <h2>{t("Сколько стоит поездка", "Trip prices")}</h2>
      <p>{t("Цена за человека зависит от количества мест в машине и от того, кто за рулём. Итоговую сумму в сомах подтвердим для ваших дат.",
        "The price per guest depends on how many seats you book and who drives. We’ll confirm the final price in KGS for your dates.")}</p>
      <div className="gt-pair">
        <section className="price-tier">
          <h3 id="passenger">{t("С водителем-гидом", "With a driver-guide")}</h3>
          <p>{t("За рулём местный гид. Вы едете пассажиром и можете сосредоточиться на видах за окном.",
            "A local guide takes the wheel so you can sit back and enjoy the views.")}</p>
          <table aria-labelledby="passenger">
            <thead><tr><th scope="col">{t("Места", "Places")}</th><th scope="col">{t("За человека", "Per guest")}</th></tr></thead>
            <tbody>
              <tr><th scope="row">{translate("1 PLACE").toLowerCase()}</th><td>{translate("204 800 KGS (≈ $2,342 / €2,180)")}</td></tr>
              <tr><th scope="row">{translate("2 PLACES").toLowerCase()}</th><td>{translate("180 300 KGS (≈ $2,062 / €1,920)")}</td></tr>
              <tr><th scope="row">{translate("3 PLACES").toLowerCase()}</th><td>{translate("164 400 KGS (≈ $1,880 / €1,750)")}</td></tr>
            </tbody>
          </table>
        </section>
        <section className="price-tier">
          <h3 id="selfdrive">{t("За рулём арендованного 4×4", "Drive a rented 4×4")}</h3>
          <p>{t("От двух гостей. В экипаже до четырёх человек можно меняться за рулём. Наша команда сопровождает вас на маршруте.",
            "For two to four guests. Share the driving with your crew while our team accompanies you on the route.")}</p>
          <table aria-labelledby="selfdrive">
            <thead><tr><th scope="col">{t("Места", "Places")}</th><th scope="col">{t("За человека", "Per guest")}</th></tr></thead>
            <tbody>
              <tr><th scope="row">{translate("2 PLACES").toLowerCase()}</th><td>{translate("180 300 KGS (≈ $2,062 / €1,920)")}</td></tr>
              <tr><th scope="row">{translate("3 PLACES").toLowerCase()}</th><td>{translate("164 400 KGS (≈ $1,880 / €1,750)")}</td></tr>
              <tr><th scope="row">{translate("4 PLACES").toLowerCase()}</th><td>{translate("164 400 KGS (≈ $1,880 / €1,750)")}</td></tr>
            </tbody>
          </table>
        </section>
      </div>
      <div className="gt-pair gt-included" id="included">
        {[groupIncluded, groupNotIncluded].map((items, i) => <div key={items[0]}>
          <h3>{i ? t("Оплачивается отдельно", "Not included") : t("Входит в стоимость", "Included")}</h3>
          <ul>{items.map(item => <li key={item}><span aria-hidden="true">{i ? "–" : "✓"}</span>{translate(item)}</li>)}</ul>
        </div>)}
      </div>
    </section>

    <GroupDepartureCalendar departures={groupDepartures} />
    <TripCallout id="booking" eyebrow={t("Групповой тур · май — октябрь", "Group tour · May – October")}
      heading={t("Обсудим вашу поездку", "Plan your trip with us")}
      inquiry={<InquiryForm groupBooking tour="Group tour" submitLabel={t("Оставить заявку", "Request a quote")} />}>
      <p>{t("Укажите удобные даты, количество гостей и кто будет за рулём. Эмиль проверит свободные места и уточнит стоимость.",
        "Tell us your preferred dates, group size and who will drive. Emil will check availability and confirm the price.")}</p>
      <TourPaymentNote lang={lang} />
    </TripCallout>
    <TripCallout id="extreme" eyebrow={t("По желанию", "Optional add-on")}
      heading={t("Ещё один день в горах", "An extra day in the mountains")}
      inquiry={<InquiryForm groupBooking tour="Extreme add-on request" submitLabel={t("Узнать условия", "Ask about activities")} />}>
      <p>{t("Можно добавить поездку на квадроциклах, прогулку на гидроциклах или эндуро для тех, кто уже ездил по бездорожью. Напишите, что интересно, и мы уточним условия и доступность на ваши даты.",
        "Add a quad bike ride, a jet ski outing or an enduro ride for experienced off-road riders. Tell us which activity you’d like and we’ll check requirements and availability.")}</p>
    </TripCallout>
  </main>;
}
