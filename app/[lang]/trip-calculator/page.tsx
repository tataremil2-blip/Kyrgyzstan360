import { notFound } from "next/navigation";
import { LocalizedAnchor } from "@/app/LocalizedLink";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import { accountPath } from "@/lib/travel/map-intent";
import { exampleBudget, lakeDrive } from "@/lib/road-trip-examples";
import LandingHeader from "../LandingHeader";
import SeoJsonLd from "../SeoJsonLd";
import Comparison from "./Comparison";
import "../phase4-home.css";
import "../landing.css";
import "../guides/guides.css";
import "../guides/guide-cards.css";
import "../road-trip-planner/planning.css";

type Props = PageProps<"/[lang]/trip-calculator">;
const path = "/trip-calculator";
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, path);
}

export default async function Calculator({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const intent = lakeDrive.intent + "&tool=budget";
  return <main className="k360-home k360-landing advice planning">
    <SeoJsonLd data={pageSchema(lang, path)} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={ru ? "Навигация" : "Breadcrumb"}>
        <LocalizedAnchor href="/road-trip-planner#lake">← {ru ? "Маршрут по дням" : "Daily itinerary"}</LocalizedAnchor>
      </nav>
      <div className="cost-intro">
        <div>
          <span className="advice-tag">KyrgyzMap · {ru ? "Пример на 5 дней" : "5-day example"}</span>
          <h1>{ru ? "Калькулятор поездки по Кыргызстану" : "Kyrgyzstan travel cost calculator"}</h1>
          <p className="advice-intro">{ru
            ? "Из Бишкека через Чолпон-Ату и Каракол к скалам «Семь Быков» и обратно. Сравните аренду внедорожника и джип-тур с гидом на одном маршруте."
            : "Drive from Bishkek via Cholpon-Ata and Karakol to the Seven Bulls and back. Compare renting a 4×4 with a guided jeep tour on the same roads."}</p>
          <p className="cost-trip">{Math.round(lakeDrive.meters / 1000)} {ru ? "км · 4 ночи · 1 машина" : "km · 4 nights · 1 vehicle"}</p>
          <LocalizedAnchor className="k360-text-link" href={"/map?" + lakeDrive.intent}>{ru ? "Посмотреть остановки на карте" : "View the stops on the map"} →</LocalizedAnchor>
        </div>
        <Comparison lang={lang} samples={{ 2: exampleBudget(2), 4: exampleBudget(4) }} />
      </div>
      <section className="cost-info">
        <div>
          <h2>{ru ? "Откуда берутся суммы" : "How we calculated the costs"}</h2>
          <p>{ru
            ? "Для примера взяли базовые ставки KyrgyzMap за декабрь 2026 года. Жильё обходится в 30 USD за ночь на человека, питание в 25 USD в день. Аренда машины стоит 140 USD в день. На дорогу заложили 20 сомов за километр при расчётном курсе 87,5 сома за доллар."
            : "This example uses KyrgyzMap’s December 2026 baseline. Allow $30 per person per night for lodging, $25 a day each for meals and $140 a day for the rental. Driving costs use 20 som per kilometre and an illustrative rate of 87.5 som to the dollar."}</p>
          <p>{ru
            ? "В туре учтены пробег джипа, работа, питание и проживание водителя-гида. Перелёты, билеты, дополнительные страховки и экскурсии в пример не входят. Стоимость на ваши даты уточняем отдельно."
            : "The guided price covers the jeep’s mileage and the driver-guide’s work, meals and lodging. Both examples exclude flights, admission, extra insurance and excursions. Ask for a quote for your dates."}</p>
          <LocalizedAnchor className="drive-reading" href="/guides/kyrgyzstan-self-drive-or-guided">{ru ? "Когда стоит ехать с гидом" : "When a guide is worth it"} →</LocalizedAnchor>
        </div>
        <div className="advice-note">
          <h2>{ru ? "Смета на ваши даты" : "Estimate your own trip"}</h2>
          <p>{ru
            ? "Перенесите остановки в личный калькулятор. Укажите число гостей и даты, распределите четыре ночи и проверьте цены на жильё. Смету можно скачать вместе с маршрутом в PDF."
            : "Open these stops in your personal calculator. Set your group size and dates, assign the four nights and check room rates. Download the estimate and itinerary in one PDF."}</p>
          <div className="advice-links"><a className="k360-primary-button" href={accountPath(lang, intent)}>{ru ? "Настроить смету" : "Customise the estimate"} →</a></div>
          <p className="cost-fine">{ru
            ? "После первого подтверждения почты полная карта доступна бесплатно месяц. Без автопродления."
            : "Verify your email for your first month of full map access free. No automatic renewal."}</p>
        </div>
      </section>
      <div className="advice-links">
        <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-car-rental">{ru ? "Условия аренды" : "Rental terms to check"} →</LocalizedAnchor>
        <LocalizedAnchor className="k360-text-link" href="/kyrgyzmap">{ru ? "Что умеет KyrgyzMap" : "Explore KyrgyzMap"} →</LocalizedAnchor>
        <LocalizedAnchor className="k360-text-link" href="/guide-book">{ru ? "Гайдбук по Кыргызстану" : "Kyrgyzstan guidebook"} →</LocalizedAnchor>
      </div>
    </div>
  </main>;
}
