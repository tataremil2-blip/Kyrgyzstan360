import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { getTranslator } from "@/lib/server-translations";
import { getTourRoute } from "@/lib/trip-pdf/tour-routes";
import offers from "@/lib/travel/tour-offers.json";
import { tourClips } from "@/lib/field-clips";
import FieldClips from "../FieldClips";
import GroupDepartureCalendar from "../GroupDepartureCalendar";
import InquiryForm from "../InquiryForm";
import LandingHeader from "../LandingHeader";
import TourPaymentNote from "../TourPaymentNote";
import TourRouteMap from "../TourRouteMap";
import TripCallout from "../TripCallout";
import JourneyPhotoAlbum from "../journeys/[slug]/JourneyPhotoAlbum";
import JeepTourQuestions from "./JeepTourQuestions";
import { tourPhotos } from "./TourPhotos";
import "../phase4-home.css";
import "../landing.css";
import "./highland-loop.css";
import "./group-tour.css";

const groupIncluded = ["4×4 group transport and fuel", "Experienced local driver-guide", "Accommodation according to the program", "Cultural stops and route coordination", "Kel-Suu border-zone permit support"];

const groupDepartures = [
  { month: "May", dates: ["01 — 07", "12 — 18", "24 — 30"] },
  { month: "June", dates: ["05 — 11", "19 — 25", "30 Jun — 06 Jul"] },
  { month: "July", dates: ["13 — 19", "24 — 30"] },
  { month: "August", dates: ["03 — 09", "20 — 26", "31 Aug — 06 Sep"] },
  { month: "September", dates: ["10 — 16", "21 — 27"] },
];

const photos = [
  tourPhotos.jeep, tourPhotos.cliffs, tourPhotos.songKul,
  tourPhotos.trail, tourPhotos.issykKul, tourPhotos.skazka, tourPhotos.falls,
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { en: "Yurts on the shore of Song-Kul", fr: "Yourtes au bord du lac Son-Koul", it: "Yurte sulla riva del lago Song-Kul", ru: "Юрты на берегу Сон-Куля" } },
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { en: "A winding mountain road in Kyrgyzstan", fr: "Une route de montagne sinueuse au Kirghizistan", it: "Una strada di montagna a tornanti in Kirghizistan", ru: "Извилистая горная дорога в Кыргызстане" } },
  { src: "/journeys/birthday-45/eagle-show.jpeg", alt: { en: "A golden eagle demonstration with a local berkutchi", fr: "Démonstration d’un berkoutchi de la région avec son aigle royal", it: "Un berkutchi del posto mostra come lavora con la sua aquila reale", ru: "Показательное выступление беркутчи с орлом" } },
];

const expeditionVehicles = [
  { name: "Land Cruiser 100", description: "A proven 4×4 platform, prepared for long mountain roads and remote terrain.", image: "/vehicles/land-cruiser-100.jpg" },
  { name: "Lexus LX 470", description: "Comfort and 4×4 capability for a calm, confident ride far beyond the main roads.", image: "/vehicles/lexus-lx-470.jpg" },
];

export default async function GroupTour({ lang }: { lang: Locale }) {
  const translate = await getTranslator();
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const offer = offers.group[lang];
  const route = getTourRoute("group")!;
  const duration = route.days.length;
  const seat = t("за человека", "per person", "a persona", "par personne");
  const groupNotIncluded = [
    t("Встреча в аэропорту и проживание в Бишкеке до тура", "Airport pickup and accommodation in Bishkek before the tour", "Trasferimento dall’aeroporto e pernottamento a Bishkek prima del tour", "Accueil à l’aéroport et hébergement à Bichkek avant le départ"),
    translate("International flights"), translate("Travel & medical insurance"), translate("Meals at city cafés"),
    t("Конные прогулки, вездеход к Кель-Суу и лодка", "Horse rides, the truck to Kel-Suu and the boat ride", "Cavalcate, trasferimento in camion verso Kel-Suu e giro in barca", "Balades à cheval, trajet en camion tout-terrain jusqu’à Kel-Suu et promenade en bateau"),
  ];
  return <main className="k360-home k360-landing highland group-expedition group-jeep-tour">
    <LandingHeader lang={lang} catalog />
    <div className="k360-container" id="overview">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours", "Tutti i tour estivi", "Tous les circuits d’été")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{t("Групповой тур · от 3 человек", "Bishkek round trip · 3 or more guests", "Tour di gruppo · da 3 partecipanti", "En groupe · Dès 3 voyageurs · Bichkek")}</p>
          <h1>{t("По Кыргызстану на внедорожниках", "Group jeep tour in Kyrgyzstan", "Il Kirghizistan in fuoristrada", "Circuit en 4×4 au Kirghizistan")}</h1>
          <p>{t("Из Бишкека отправимся к юртам на Сон-Куле. Через два перевала доберёмся до караван-сарая Таш-Рабат, а оттуда поедем к скалам Кель-Суу. На Иссык-Куле познакомимся с беркутчи и встретим закат у красных скал Джеты-Огуза.",
            "Join us in Bishkek for a week by 4×4. Sleep in a yurt at Song-Kul, cross two mountain passes to Tash Rabat and walk to Lake Kel-Suu. On the way back, meet an eagle hunter on the south shore of Issyk-Kul.", "Da Bishkek raggiungeremo le yurte del Song-Kul. Attraverseremo due passi per arrivare al caravanserraglio di Tash Rabat, poi proseguiremo verso le pareti di roccia del Kel-Suu. Sulla sponda sud dell’Issyk-Kul incontreremo un berkutchi, un cacciatore che lavora con l’aquila reale. A Jeti-Oguz vedremo il tramonto sulle rocce rosse.", "Au départ de Bichkek, dormez sous la yourte au bord du Son-Koul. Nous franchirons les cols de Moldo-Ashuu et de Mels pour rejoindre le caravansérail de Tach Rabat, puis le lac Kel-Suu. Sur la rive sud de l’Issyk-Koul, un berkoutchi nous présentera son aigle royal.")}</p>
          <ul className="hl-facts">
            <li>{t("7 дней · 6 ночей", "7 days · 6 nights", "7 giorni · 6 notti", "7 jours · 6 nuits")}</li>
            <li>{t("≈ 1 685 км", "≈ 1,685 km", "≈ 1.685 km", "≈ 1 685 km")}</li>
            <li>{t("Май — сентябрь", "May – September", "Da maggio a settembre", "Mai à septembre")}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong><span>{seat}</span></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#departures">{t("Забронировать место", "See 2027 departures", "Prenota un posto", "Voir les départs de 2027")} <span aria-hidden="true">↓</span></a>
            <a href="#program">{t("Карта и программа", "Map and itinerary", "Mappa e itinerario", "Carte et itinéraire")} ↓</a>
          </div>
        </div>
        <div id="experience">
          <JourneyPhotoAlbum cover locale={lang} images={photos} heading={t("Фотографии с маршрута", "Along the route", "Lungo il percorso", "Le circuit en images")} />
        </div>
      </section>
      <nav className="gt-nav" aria-label={translate("Group tour sections")}>
        <a href="#program">{t("Маршрут", "Itinerary", "Itinerario", "Itinéraire")}</a>
        <a href="#vehicles">{t("Машины", "Vehicles", "Veicoli", "Véhicules")}</a>
        <a href="#prices">{t("Стоимость", "Price", "Prezzo", "Prix")}</a>
        <a href="#included">{t("Что входит", "What’s included", "Cosa è incluso", "Prestations")}</a>
        <a href="#departures">{t("Даты", "Dates", "Date", "Dates")}</a>
        {(lang === "en" || lang === "fr") && <a href="#faq">FAQ</a>}
        <a href="#video">{t("Видео", "Clips", "Video", "Vidéos")}</a>
        <a href="#booking">{t("Оставить заявку", "Enquire", "Invia una richiesta", "Demande")} →</a>
      </nav>
    </div>

    <div id="program">
      <aside className="k360-container hl-tip gt-arrival">
        <h2>{t("До старта", "Before the trip", "Prima del viaggio", "Avant le voyage")}</h2>
        <p>{t("В первый день выезжаем из Бишкека рано утром. Если прилетаете накануне, можем встретить вас в аэропорту Манас и забронировать отель в Бишкеке. Трансфер и ночь в городе оплачиваются отдельно.",
          "We leave Bishkek early on day one. If you arrive the day before, we can meet you at Manas Airport and book a hotel in Bishkek. Both the airport transfer and the night in town cost extra.", "Il primo giorno partiamo da Bishkek la mattina presto. Se arrivi il giorno prima, possiamo venirti a prendere all’aeroporto di Manas e prenotarti una camera a Bishkek. Il trasferimento e la notte in città si pagano a parte.", "Le premier jour, nous partirons de Bichkek tôt le matin. Si vous arrivez la veille, nous pouvons vous accueillir à l’aéroport de Manas et vous réserver une chambre à Bichkek. Le transfert et la nuit en ville sont en supplément.")}</p>
      </aside>
      <TourRouteMap route={route} lang={lang} />
    </div>
    <div id="video"><FieldClips lang={lang} clips={tourClips} title={t("На маршруте с Эмилем", "On the road with Emil", "In viaggio con Emil", "Sur la route avec Emil")} /></div>

    <section className="k360-container gt-section" id="vehicles">
      <h2>{t("На чём поедем", "Our vehicles", "I nostri veicoli", "Nos véhicules")}</h2>
      <p>{t("Для перевалов и бродов готовим полноприводные машины. Конкретную модель согласуем при бронировании.",
        "We prepare our 4×4s for mountain passes and river crossings. We’ll confirm the model when you book.", "Prepariamo i nostri fuoristrada per i passi di montagna e i guadi. Concorderemo il modello al momento della prenotazione.", "Nous préparons nos 4×4 pour franchir les cols et traverser les rivières à gué. Nous conviendrons du modèle à la réservation.")}</p>
      <div className="gt-pair">
        {expeditionVehicles.map(vehicle => <article key={vehicle.name} className="gt-car">
          <Image src={vehicle.image} alt={translate("Example of a {vehicle}", { vehicle: vehicle.name })}
            width={400} height={300} sizes="(max-width: 700px) 32vw, 190px" />
          <div><h3>{vehicle.name}</h3><p>{translate(vehicle.description)}</p></div>
        </article>)}
      </div>
      <small className="gt-credit">{t("На фото примеры моделей.", "Photos show example models.", "I modelli nelle foto sono indicativi.", "Les modèles en photo sont donnés à titre d’exemple.")}{" "}
        <a href="https://commons.wikimedia.org/wiki/File:Toyota-Land-Cruiser.jpg">Toyota · IFCAR</a>
        {" · "}<a href="https://commons.wikimedia.org/wiki/File:Lexus_LX470_with_forest.jpg">Lexus · IFCAR / Altair78</a>
      </small>
    </section>

    <section className="k360-container gt-section" id="prices">
      <div className="gt-reserve">
        <div>
          <p className="k360-kicker">{t("7 дней · группа от 3 человек", "7 days · groups of 3 or more", "7 giorni · da 3 partecipanti", "7 jours · Groupe à partir de 3 personnes")}</p>
          <h2>{offer.amount} <span>{seat}</span></h2>
          <p>{t("Можно ехать пассажиром или сесть за руль арендованного внедорожника. Обсудим это после заявки. Стоимость места одинакова для всех.",
            "Join as a passenger or drive a rented 4×4. We’ll talk through your preference after you enquire. The price per person is the same either way.", "Puoi viaggiare come passeggero o guidare un 4×4 a noleggio. Ne parleremo insieme dopo aver ricevuto la tua richiesta. Il prezzo a persona resta lo stesso in entrambi i casi.", "Vous pouvez voyager comme passager ou prendre le volant d’un 4×4 de location. Nous en discuterons après réception de votre demande. Le tarif par personne reste le même dans les deux cas.")}</p>
        </div>
        <a className="k360-primary-button" href="#departures">{t("Забронировать место", "Choose a departure", "Prenota un posto", "Choisir une date")} <span aria-hidden="true">↓</span></a>
      </div>
      <div className="gt-pair gt-included" id="included">
        {[groupIncluded.map(item => translate(item)), groupNotIncluded].map((items, i) => <div key={items[0]}>
          <h3>{i ? t("Оплачивается отдельно", "Not included", "Da pagare a parte", "Non inclus") : t("Входит в стоимость", "Included", "Incluso nel prezzo", "Inclus")}</h3>
          <ul>{items.map(item => <li key={item}><span aria-hidden="true">{i ? "–" : "✓"}</span>{item}</li>)}</ul>
        </div>)}
      </div>
    </section>

    {(lang === "en" || lang === "fr") && <JeepTourQuestions lang={lang} tour="group" />}
    <GroupDepartureCalendar departures={groupDepartures} duration={duration} amount={offer.amount} />
    <TripCallout id="booking" eyebrow={t("Групповой тур · май — сентябрь 2027", "Group tour · May – September 2027", "Tour di gruppo · maggio – settembre 2027", "Circuit en groupe · de mai à septembre 2027")}
      heading={t("Оставить заявку", "Request a place", "Richiedi un posto", "Demander une place")}
      inquiry={<InquiryForm groupBooking tour="Group tour" duration={duration} submitLabel={t("Оставить заявку", "Enquire now", "Invia la richiesta", "Envoyer ma demande")} />}>
      <p>{t("Напишите, сколько вас и когда хотите поехать. Если нужны встреча в аэропорту и отель в Бишкеке, укажите это в заявке. Эмиль проверит свободные места и до предоплаты подтвердит сумму в сомах.",
        "Tell us when you’d like to travel, how many of you are coming and whether you need airport pickup or a hotel in Bishkek. Emil will check availability and confirm the amount in Kyrgyz som before you pay.", "Indicaci le date, il numero di partecipanti e se ti servono il trasferimento dall’aeroporto o un hotel a Bishkek. Emil verificherà i posti disponibili e ti confermerà l’importo in som kirghisi prima del versamento dell’acconto.", "Indiquez votre date de départ et le nombre de voyageurs. Si vous souhaitez un transfert depuis l’aéroport ou une nuit à Bichkek, précisez-le dans votre demande. Emil vérifiera les disponibilités et vous confirmera le montant en soms kirghiz avant le versement de l’acompte.")}</p>
      <TourPaymentNote lang={lang} />
    </TripCallout>
    <TripCallout id="extreme" eyebrow={t("По желанию · за отдельную плату", "Optional · extra cost", "Attività facoltative a pagamento", "En option · avec supplément")}
      heading={t("Ещё один день в горах", "An extra day in the mountains", "Una giornata in più in montagna", "Une journée supplémentaire dans les montagnes")}
      inquiry={<InquiryForm groupBooking tour="Extreme add-on request" submitLabel={t("Узнать условия", "Ask about activities", "Chiedi informazioni", "Se renseigner sur les activités")} />}>
      <p>{t("Можно добавить поездку на квадроциклах, прогулку на гидроциклах или эндуро для тех, кто уже ездил по бездорожью. Напишите, что интересно, и мы уточним условия и доступность на ваши даты.",
        "Add a quad bike ride, a jet ski outing or an enduro ride for experienced off-road riders. Tell us which activity you’d like and we’ll check requirements and availability.", "Puoi aggiungere un giro in quad o in moto d’acqua. Se hai già esperienza di guida in fuoristrada, puoi anche provare l’enduro. Scrivici quale attività ti interessa e verificheremo i requisiti e la disponibilità per le tue date.", "Ajoutez une balade en quad, une sortie en jet-ski ou, pour les motards expérimentés, une randonnée en moto enduro. Précisez l’activité qui vous intéresse pour que nous puissions vérifier les conditions de participation et les disponibilités.")}</p>
    </TripCallout>
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We welcome travel agency and tour operator partners.", "Collaboriamo con agenzie di viaggio e tour operator.", "Nous proposons des partenariats aux agences de voyages et aux voyagistes.")}{" "}
      <a href={`/${lang}/plan-your-trip?` + new URLSearchParams({
        source: route.id, duration: String(duration), from: `/${lang}/tours/group`,
        trip: t("Сотрудничество B2B · ", "B2B partnership · ", "Collaborazione B2B · ", "Partenariat B2B · ") + route.title[lang],
      })}>{t("Обсудить сотрудничество", "Discuss a partnership", "Parliamo di collaborazione", "Discuter d’un partenariat")} →</a>
    </p>
  </main>;
}
