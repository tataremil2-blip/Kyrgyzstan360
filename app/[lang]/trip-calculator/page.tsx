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
import "./calculator.css";

type Props = PageProps<"/[lang]/trip-calculator">;
const path = "/trip-calculator";
export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, path);
}

function CostSnapshot({ lang, samples }: {
  lang: "en" | "fr" | "it";
  samples: Record<2 | 4, ReturnType<typeof exampleBudget>>;
}) {
  const text = (en: string, fr: string, it: string) => ({ en, fr, it })[lang];
  const money = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format;
  const saving = money(samples[2].self / 2 - samples[4].self / 4);
  return <>
    <table className="lake-costs">
      <caption>{text("Cost per person for 5 days · USD", "Budget par personne pour 5 jours · USD", "Costo a persona per 5 giorni · USD")}</caption>
      <thead><tr>
        <th scope="col">{text("Group", "Groupe", "Gruppo")}</th>
        <th scope="col">{text("Self-drive", "En autonomie", "In autonomia")}</th>
        <th scope="col">{text("Guided", "Avec guide", "Con guida")}</th>
      </tr></thead>
      <tbody>{([2, 4] as const).map(n => <tr key={n}>
        <th scope="row">{n} {text("people", "personnes", "persone")}</th>
        {(["self", "guided"] as const).map(mode => <td key={mode}>
          <strong>{money(samples[n][mode] / n)}</strong>
          <span>{text("Total", "Total", "Totale")} {money(samples[n][mode])}</span>
        </td>)}
      </tr>)}</tbody>
    </table>
    <p className="lake-savings">{text(
      `With four people sharing the rental instead of two, each of you saves $${saving} on the trip. The cost of rooms and meals per person stays the same.`,
      `À quatre plutôt qu’à deux, chacun économise ${saving} $ en partageant la location et le carburant. Le budget par personne pour les repas et les nuits reste le même.`,
      `Dividendo noleggio e carburante in quattro anziché in due, risparmi ${saving} $ a testa. La spesa per pasti e pernottamenti a persona resta uguale.`
    )}</p>
  </>;
}

export default async function Calculator({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ru = lang === "ru";
  const intent = lakeDrive.intent + "&tool=budget";
  const samples = { 2: exampleBudget(2), 4: exampleBudget(4) };
  return <main className="k360-home k360-landing advice planning">
    <SeoJsonLd data={pageSchema(lang, path)} />
    <LandingHeader lang={lang} guides />
    <div className="k360-container">
      <nav className="advice-crumbs" aria-label={ru ? "Навигация" : lang === "fr" ? "Fil d’Ariane" : lang === "it" ? "Percorso di navigazione" : "Breadcrumb"}>
        <LocalizedAnchor href="/road-trip-planner#lake">← {ru ? "Маршрут по дням" : lang === "fr" ? "Itinéraire jour par jour" : lang === "it" ? "Programma giorno per giorno" : "Daily itinerary"}</LocalizedAnchor>
      </nav>
      <div className="cost-intro">
        <div>
          <span className="advice-tag">KyrgyzMap · {ru ? "Пример на 5 дней" : lang === "fr" ? "Exemple sur 5 jours" : lang === "it" ? "Esempio di 5 giorni" : "5-day example"}</span>
          <h1>{ru ? "Калькулятор поездки по Кыргызстану" : lang === "fr" ? "Quel budget prévoir pour un voyage au Kirghizistan ?" : lang === "it" ? "Quanto costa un viaggio in Kirghizistan?" : "Kyrgyzstan travel cost calculator"}</h1>
          <p className="advice-intro">{ru
            ? "Из Бишкека через Чолпон-Ату и Каракол к скалам «Семь Быков» и обратно. Сравните аренду внедорожника и джип-тур с гидом на одном маршруте."
            : lang === "fr" ? "Cinq jours au lac Issyk-Koul au départ de Bichkek. Comparez la location d’un 4×4 et un circuit avec chauffeur-guide sur le même trajet aller-retour." : lang === "it" ? "Cinque giorni sul lago Issyk-Kul con partenza e rientro a Bishkek. Confronta la spesa per un 4×4 a noleggio con quella per un tour con autista e guida." : "Planning five days at Lake Issyk-Kul? Compare a 4×4 rental with a private driver-guide on the same round trip from Bishkek."}</p>
          <p className="cost-trip">{Math.round(lakeDrive.meters / 1000)} {ru ? "км · 4 ночи · 1 машина" : lang === "fr" ? "km · 4 nuits · 1 véhicule" : lang === "it" ? "km · 4 notti · 1 veicolo" : "km · 4 nights · 1 vehicle"}</p>
          {!ru && <CostSnapshot lang={lang} samples={samples} />}
          <LocalizedAnchor className="k360-text-link" href={"/map?" + lakeDrive.intent}>{ru ? "Посмотреть остановки на карте" : lang === "fr" ? "Voir les étapes sur la carte" : lang === "it" ? "Vedi le tappe sulla mappa" : "View the stops on the map"} →</LocalizedAnchor>
        </div>
        <Comparison lang={lang} samples={samples} />
      </div>
      <section className="cost-info">
        <div>
          <h2>{ru ? "Откуда берутся суммы" : lang === "fr" ? "Comment nous avons calculé les coûts" : lang === "it" ? "Come abbiamo calcolato i costi" : "How we calculated the costs"}</h2>
          <p>{ru
            ? "Для примера взяли базовые ставки KyrgyzMap за декабрь 2026 года. Жильё обходится в 30 USD за ночь на человека, питание в 25 USD в день. Аренда машины стоит 140 USD в день. На дорогу заложили 20 сомов за километр при расчётном курсе 87,5 сома за доллар."
            : lang === "fr" ? "Cet exemple utilise les tarifs de référence de KyrgyzMap de décembre 2026. Comptez 30 $ par personne et par nuit pour l’hébergement, 25 $ par personne et par jour pour les repas et 140 $ par jour pour la location. Le trajet est estimé à 20 soms par kilomètre, au taux indicatif de 87,5 soms pour un dollar." : lang === "it" ? "Questo esempio usa le tariffe di riferimento di KyrgyzMap di dicembre 2026. Considera 30 $ a persona per notte, 25 $ a persona al giorno per i pasti e 140 $ al giorno per il noleggio. Per i costi di percorrenza abbiamo usato 20 som al chilometro e un cambio indicativo di 87,5 som per dollaro." : "This example uses KyrgyzMap’s December 2026 baseline. Allow $30 per person per night for lodging, $25 a day each for meals and $140 a day for the rental. Driving costs use 20 som per kilometre and an illustrative rate of 87.5 som to the dollar."}</p>
          <p>{ru
            ? "В туре учтены пробег джипа, работа, питание и проживание водителя-гида. Перелёты, билеты, дополнительные страховки и экскурсии в пример не входят. Стоимость на ваши даты уточняем отдельно."
            : lang === "fr" ? "Le prix du circuit comprend le kilométrage du 4×4, le travail, les repas et l’hébergement du chauffeur-guide. Les deux budgets excluent les vols, les entrées, les assurances supplémentaires et les excursions. Demandez un devis pour vos dates." : lang === "it" ? "Il tour con guida include i chilometri del fuoristrada e il compenso, il vitto e l’alloggio dell’autista che fa anche da guida. Entrambi gli esempi escludono voli, ingressi, assicurazioni extra ed escursioni. Chiedi un preventivo per le tue date." : "The guided price covers the jeep’s mileage and the driver-guide’s work, meals and lodging. Both examples exclude flights, admission, extra insurance and excursions. Ask for a quote for your dates."}</p>
          <LocalizedAnchor className="drive-reading" href="/guides/kyrgyzstan-self-drive-or-guided">{ru ? "Когда стоит ехать с гидом" : lang === "fr" ? "Quand faire appel à un guide" : lang === "it" ? "Quando conviene una guida" : "When a guide is worth it"} →</LocalizedAnchor>
        </div>
        <div className="advice-note">
          <h2>{ru ? "Смета на ваши даты" : lang === "fr" ? "Estimez votre propre voyage" : lang === "it" ? "Calcola il costo del tuo viaggio" : "Estimate your own trip"}</h2>
          <p>{ru
            ? "Перенесите остановки в личный калькулятор. Укажите число гостей и даты, распределите четыре ночи и проверьте цены на жильё. Смету можно скачать вместе с маршрутом в PDF."
            : lang === "fr" ? "Prévoyez la première et la dernière nuit à Cholpon-Ata. Avec deux nuits à Karakol, vous pouvez partir voir les falaises des Sept Taureaux à Jeti-Oguz sans changer d’hôtel." : lang === "it" ? "Dormi a Cholpon-Ata la prima e l’ultima notte. Con due notti a Karakol puoi visitare le rocce dei Sette Tori a Jeti-Oguz senza cambiare albergo." : "Spend the first and last nights in Cholpon-Ata. Two nights in Karakol give you a full day to visit the Seven Bulls rock formations in Jeti-Oguz without changing hotels."}</p>
          {!ru && <p>{lang === "fr"
            ? "Dans KyrgyzMap, indiquez vos dates et le nombre de voyageurs. Vérifiez les tarifs des chambres à chaque étape, puis téléchargez le budget et l’itinéraire en PDF."
            : lang === "it" ? "Inserisci in KyrgyzMap le date e il numero di persone. Controlla i prezzi delle camere per ogni tappa e scarica il PDF con itinerario e preventivo di spesa."
            : "Set your dates and group size in KyrgyzMap. Check room rates at each overnight stop, then download the itinerary and budget together as a PDF."}</p>}
          <div className="advice-links"><a className="k360-primary-button" href={accountPath(lang, intent)}>{ru ? "Настроить смету" : lang === "fr" ? "Personnaliser le budget" : lang === "it" ? "Personalizza la stima" : "Customise the estimate"} →</a></div>
          <p className="cost-fine">{ru
            ? "После первого подтверждения почты полная карта доступна бесплатно месяц. Без автопродления."
            : lang === "fr" ? "Confirmez votre adresse e-mail pour bénéficier d’un mois offert sur la carte complète. Sans renouvellement automatique." : lang === "it" ? "Conferma l’email per avere un mese gratuito di accesso alla mappa completa. Nessun rinnovo automatico." : "Verify your email for your first month of full map access free. No automatic renewal."}</p>
        </div>
      </section>
      <div className="advice-links">
        {!ru && <>
          <LocalizedAnchor className="k360-text-link" href="/rent">{lang === "fr" ? "Louer un 4×4 à Bichkek" : lang === "it" ? "Noleggia un 4×4 a Bishkek" : "Rent a 4×4 in Bishkek"} →</LocalizedAnchor>
          <LocalizedAnchor className="k360-text-link" href="/tours/individual">{lang === "fr" ? "Circuit privé en 4×4 avec guide" : lang === "it" ? "Tour privato in 4×4 con guida" : "Private guided jeep tour"} →</LocalizedAnchor>
        </>}
        <LocalizedAnchor className="k360-text-link" href="/guides/kyrgyzstan-car-rental">{ru ? "Условия аренды" : lang === "fr" ? "Conditions de location à vérifier" : lang === "it" ? "Condizioni di noleggio da verificare" : "Rental terms to check"} →</LocalizedAnchor>
        <LocalizedAnchor className="k360-text-link" href="/kyrgyzmap">{ru ? "Что умеет KyrgyzMap" : lang === "fr" ? "Découvrir KyrgyzMap" : lang === "it" ? "Esplora KyrgyzMap" : "Explore KyrgyzMap"} →</LocalizedAnchor>
        <LocalizedAnchor className="k360-text-link" href="/guide-book">{ru ? "Гайдбук по Кыргызстану" : lang === "fr" ? "Guide du Kirghizistan" : lang === "it" ? "Guida del Kirghizistan" : "Kyrgyzstan guidebook"} →</LocalizedAnchor>
      </div>
    </div>
  </main>;
}
