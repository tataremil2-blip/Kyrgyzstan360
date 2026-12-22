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
import JeepTourQuestions from "./JeepTourQuestions";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";
import "./individual-tour.css";

const photos = [
  tourPhotos.songKul, tourPhotos.cliffs, tourPhotos.skazka,
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { ru: "Юрты на берегу Сон-Куля", en: "Yurts on the shore of Song-Kul", fr: "Yourtes au bord du lac Son-Koul", it: "Yurte sulla riva del lago Song-Kul" } },
  tourPhotos.trail, tourPhotos.issykKul, tourPhotos.falls,
  { src: "/field/seven-bulls.webp", alt: { ru: "Красные скалы «Семь быков» в Джеты-Огузе", en: "The red cliffs of the Seven Bulls in Jeti-Oguz", fr: "Les falaises rouges des Sept Taureaux à Jeti-Oguz", it: "Le pareti rosse dei Sette Tori a Jeti-Oguz" } },
];

export default function IndividualTour({ lang }: { lang: Locale }) {
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const route = getTourRoute("individual")!;
  const bill = privateTourExample(route.days);
  const inquiry = new URLSearchParams({
    from: "/" + lang + "/tours/individual", source: route.id, trip: route.title[lang], duration: String(route.days.length),
  });
  const request = "/" + lang + "/plan-your-trip?" + inquiry;
  const agency = new URLSearchParams(inquiry);
  agency.set("trip", t("Запрос B2B · ", "B2B enquiry · ", "Richiesta B2B · ", "Demande de partenariat B2B · ") + route.title[lang]);
  const number = new Intl.NumberFormat(t("ru-RU", "en-US", "it-IT", "fr-FR"), { maximumFractionDigits: 0 });
  const price = (usd: number) => number.format(Math.round(usd * bill.fx / 100) * 100) + t(" сом", " KGS", " KGS", " KGS");
  const options = [
    {
      name: t("С гидом на джипе", "Guided 4×4 tour", "Tour in fuoristrada con guida", "Circuit en 4×4 avec guide"),
      amount: bill.guided,
      intro: t("Я веду маршрут, бронирую все пять ночей и договариваюсь с хозяевами лагерей. Подстроим остановки и темп под вашу группу.",
        "I’ll guide the trip, book all five nights and coordinate with the camps. We can adjust the stops and pace for your group.", "Ti accompagno lungo il percorso, prenoto tutte e cinque le notti e prendo accordi con chi gestisce i campi. Possiamo adattare le soste e il ritmo agli interessi del tuo gruppo.", "Je vous accompagne pendant tout le circuit, je réserve les cinq nuits et je m’occupe de l’organisation avec les campements. Nous pouvons adapter les étapes et le rythme à votre groupe."),
      transport: t("Джип, водитель-гид и топливо", "4×4, driver-guide and fuel", "Fuoristrada, autista-guida e carburante", "4×4, chauffeur-guide et carburant"),
      cost: bill.guidedTransport,
      action: t("Запросить цену на свои даты", "Get a quote for my dates", "Richiedi un preventivo per le tue date", "Demander un devis pour mes dates"), href: request,
    },
    {
      name: t("На арендованном 4×4", "Self-drive in a rental 4×4", "In autonomia con un 4×4 a noleggio", "Au volant d’un 4×4 de location"),
      amount: bill.self,
      intro: t("Вы сами бронируете жильё по ссылкам в программе. Уточните у проката допуск на Тосор и заранее согласуйте сопровождение к Кель-Суу.",
        "Book your stays using the links in the itinerary. Check that your rental allows Tosor Pass and arrange a local escort for Kel-Suu in advance.", "Prenota gli alloggi dai link nel programma. Verifica che il noleggiatore consenta di attraversare il passo Tosor e organizzati in anticipo con una guida locale per Kel-Suu.", "Réservez vos hébergements grâce aux liens du programme. Vérifiez auprès du loueur que vous pouvez franchir le col de Tosor et prévoyez à l’avance un accompagnateur local pour Kel-Suu."),
      transport: t("Аренда на 6 дней и топливо", "6 days of rental and fuel", "6 giorni di noleggio e carburante", "Location du 4×4 et carburant pour 6 jours"),
      cost: bill.rent + bill.fuel,
      action: t("Пересчитать в KyrgyzMap", "Adjust in KyrgyzMap", "Ricalcola le spese su KyrgyzMap", "Ajuster dans KyrgyzMap"), href: accountPath(lang, "tour=individual&tool=budget"),
    },
  ];
  return <main className="k360-home k360-landing highland group-expedition private-expedition">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container" id="overview">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours", "Tutti i tour estivi", "Tous les circuits d’été")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Индивидуальный джип-тур · от 1 гостя", "Bishkek round trip · 1 or more guests", "Tour privato in 4×4 · anche per una persona", "Dès 1 voyageur · Départ de Bichkek")}</p>
          <h1>{t("Горы и озёра Кыргызстана", "Private jeep tour in Kyrgyzstan", "Montagne e laghi del Kirghizistan", "Circuit privé en 4×4 au Kirghizistan")}</h1>
          <p>{t("За шесть дней мы проедем из Бишкека к трём озёрам. Встретим закат у юрт на Сон-Куле, заглянем за поворот скал на Кель-Суу и через перевал Тосор спустимся к Иссык-Кулю. Обратно поедем по северному берегу.",
            "Choose your dates and travel with your own driver-guide. From Bishkek we’ll climb to the yurts at Song-Kul, follow the hairpin bends of 33 Parrots Pass to Naryn and walk to Kel-Suu. We’ll return along the shores of Issyk-Kul.", "Partiamo da Bishkek per un giro di sei giorni fra tre laghi. Vedremo il tramonto dalle yurte del Song-Kul, esploreremo le insenature fra le pareti di roccia del Kel-Suu e scenderemo dal passo Tosor fino all’Issyk-Kul. Al ritorno seguiremo la sponda nord fino a Bishkek.", "Choisissez vos dates pour une boucle de six jours avec votre chauffeur-guide. Après une nuit sous la yourte au Son-Koul, nous descendrons les lacets du col des 33 Perroquets. À pied, nous rejoindrons le lac Kel-Suu avant de rentrer à Bichkek par l’Issyk-Koul.")}</p>
          <ul className="hl-facts">
            <li>{t("6 дней · 5 ночей", "6 days · 5 nights", "6 giorni · 5 notti", "6 jours · 5 nuits")}</li>
            <li>≈ {number.format(bill.km)} {t("км", "km", "km", "km")}</li><li>{t("Май — август", "May – August", "Da maggio ad agosto", "De mai à août")}</li>
          </ul>
          {(lang === "en" || lang === "fr") && <div className="gt-price">
            <strong>≈ {price(bill.guided)}</strong>{" "}
            <span>{lang === "fr" ? "pour deux avec chauffeur-guide" : "guided trip · total for two"}</span>
          </div>}
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary", "Mappa e itinerario", "Carte et itinéraire")} <span aria-hidden="true">↓</span></a>
            <a href="#prices">{t("Сравнить цены", "Guided vs self-drive", "Confronta i costi", "Comparer les budgets")} ↓</a>
          </div>
        </div>
        <div id="experience">
          <JourneyPhotoAlbum cover locale={lang} images={photos} heading={t("Фотографии с маршрута", "Along the route", "Lungo il percorso", "Le circuit en images")} />
        </div>
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections", "Sezioni del tour", "Rubriques du circuit")}>
        <a href="#route">{t("По дням", "Day by day", "Giorno per giorno", "Jour par jour")}</a>
        {(lang === "en" || lang === "fr") && <a href="#faq">FAQ</a>}
        <a href="#video">{t("Видео", "Clips", "Video", "Vidéos")}</a>
        <a href="#prices">{t("Стоимость", "Costs", "Costi", "Budget")}</a>
        <a href={request} data-build-adventure>{t("Оставить заявку", "Enquire", "Invia una richiesta", "Devis")} →</a>
      </nav>
    </div>

    <div id="program"><div id="route"><TourRouteMap route={route} lang={lang} /></div></div>
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("Кадры из поездок", "On the road with Emil", "In viaggio con Emil", "Sur la route avec Emil")} /></div>

    <section className="k360-container gt-section" id="prices">
      <p className="k360-kicker">{t("Пример расчёта KyrgyzMap", "KyrgyzMap sample budget", "Esempio di spesa con KyrgyzMap", "Exemple de budget avec KyrgyzMap")}</p>
      <h2>{t("Сколько стоит поездка вдвоём", "Guided vs self-drive costs for two", "Quanto costa il viaggio per due persone", "Avec ou sans chauffeur-guide, quel budget pour deux ?")}</h2>
      <p>{t("Ориентир за двоих на все шесть дней с пятью ночёвками. В обоих вариантах идём к Кель-Суу пешком. Точную стоимость согласуем до бронирования.",
        "Estimates for two people sharing the full six-day trip, including five nights. Both assume you walk to Kel-Suu. We’ll confirm the final price before booking.", "Le due stime coprono sei giorni e cinque notti per due persone. In entrambi i casi l’ultimo tratto fino al lago Kel-Suu si percorre a piedi. Confermeremo il prezzo finale prima della prenotazione.", "Les deux estimations couvrent six jours et cinq nuits pour deux personnes. Dans les deux cas, vous rejoignez le lac Kel-Suu à pied. Nous confirmerons le tarif définitif avant la réservation.")}</p>
      <div className="gt-pair">
        {options.map(option => <article className="price-tier" key={option.href}>
          <h3>{option.name}</h3>
          <div className="private-total">≈ {price(option.amount)} <span>({number.format(option.amount)} USD)</span></div>
          <p>{option.intro}</p>
          <dl>{([
            [option.transport, option.cost],
            [t("Жильё · 5 ночей", "Accommodation · 5 nights", "Alloggio · 5 notti", "Hébergement · 5 nuits"), bill.lodging],
            [t("Питание · 6 дней", "Meals · 6 days", "Pasti · 6 giorni", "Repas · 6 jours"), bill.meals],
            [t("Пропуска на двоих", "Two border permits", "Permessi per la zona di frontiera · 2 persone", "Deux permis d’accès à la zone frontalière"), bill.activities],
          ] as const).map(([label, amount]) => <div key={label}><dt>{label}</dt><dd>{number.format(amount)} USD</dd></div>)}</dl>
          <a className="k360-primary-button" href={option.href} data-build-adventure={option.href === request || undefined}>{option.action} <span aria-hidden="true">→</span></a>
        </article>)}
      </div>
      <div className="private-terms" id="details">
        <div>
          <h3>{t("Бронирование с гидом", "Booking a guided trip", "Prenotare il tour con guida", "Réserver un circuit avec guide")}</h3>
          <p className="route-price">{t("Индивидуальные программы начинаются от 157 400 сом. Сроки, жильё и состав группы влияют на итоговую цену.",
            "Our private trips start at 157,400 KGS. For this six-day route, I’ll quote your group based on your dates, accommodation and number of travellers.", "Il prezzo dei tour privati parte da 157.400 KGS. Il preventivo dipende dalle date, dalla sistemazione e dal numero di partecipanti.", "Nos circuits privés commencent à 157 400 KGS. Pour cette boucle de six jours, je vous propose un devis selon vos dates, vos hébergements et le nombre de voyageurs.")}</p>
          <TourPaymentNote lang={lang} />
        </div>
        <div>
          <h3>{t("Отдельные расходы", "Extra costs", "Costi extra", "Frais supplémentaires")}</h3>
          <p>{t("При аренде нужен возвратный залог", "Rental requires a refundable deposit of", "Per il noleggio è richiesta una cauzione rimborsabile di", "Pour la location, prévoyez une caution remboursable de")} {number.format(bill.deposit)} USD. {t(
            "В примеры не входят страховка, перелёт, лошади, вездеход и лодка. Уточните стоимость местного сопровождения и наличие мест в юртах до выезда. Некоторые лагеря не представлены на Booking.com.",
            "Insurance, flights, horse rides, truck transfers and the boat ride are extra. Check local escort fees and yurt availability in advance. Some camps aren’t listed on Booking.com.", "Le stime escludono assicurazione, voli, cavalcate, trasferimento su camion fuoristrada e giro in barca. Prima di partire verifica il costo dell’accompagnamento locale e la disponibilità delle yurte. Alcuni campi non compaiono su Booking.com.", "L’assurance, les vols, les balades à cheval, les transferts en camion et la promenade en bateau sont en supplément. Vérifiez à l’avance le tarif de l’accompagnateur local et la disponibilité des yourtes. Certains campements ne figurent pas sur Booking.com.")}</p>
        </div>
      </div>
      <p className="private-agency">{t("Работаем с турагентствами. Подготовим программу и условия для вашей группы.", "We partner with travel agencies. Ask for an itinerary and terms for your group.", "Collaboriamo con le agenzie di viaggio. Possiamo preparare un programma e un’offerta per il tuo gruppo.", "Nous travaillons avec les agences de voyages. Contactez-nous pour obtenir un itinéraire et des conditions adaptés à votre groupe.")}{" "}
        <a href={"/" + lang + "/plan-your-trip?" + agency}>{t("Обсудить сотрудничество", "Discuss a partnership", "Parliamo di collaborazione", "Discuter d’un partenariat")} →</a>
      </p>
    </section>
    {(lang === "en" || lang === "fr") && <JeepTourQuestions lang={lang} tour="individual" />}
  </main>;
}
