import EmilContact from "../EmilContact";
import Image from "next/image";
import { expeditionEditions, type ExpeditionSlug } from "@/lib/expedition-highlights";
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

type Slug = ExpeditionSlug;

function programme(lang: Locale, slug: Slug) {
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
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
    videoTitle: t("По Кыргызстану от Барскоона до Алтын-Арашана", "In Kyrgyzstan, from Barskoon to Altyn Arashan", "In Kirghizistan, da Barskoon a Altyn Arashan", "Au Kirghizistan, de Barskoon à Altyn Arashan"),
    kicker: t("Центральная Азия · Индивидуальная экспедиция с Эмилем", "Central Asia · Private expedition with Emil", "Asia Centrale · Spedizione privata con Emil", "Asie centrale · Expédition privée avec Emil"),
    title: t("Из Ташкента в Алматы через четыре страны", "25-day private Central Asia tour", "Tour privato di 25 giorni in Asia centrale", "Circuit privé de 25 jours en Asie centrale"),
    intro: t("Из Ташкента поедем к Семи озёрам Таджикистана. Вернёмся в Узбекистан ради Самарканда, Бухары, Хивы и кораблей на дне Арала. Через перевалы Кыргызстана выйдем к Иссык-Кулю, а в Казахстане пройдём по Чарынскому каньону.",
      "Travel from Tashkent to Almaty with your own driver-guide. Visit the Seven Lakes in Tajikistan and the Silk Road cities of Uzbekistan, then cross Kyrgyzstan’s high pastures and finish in Kazakhstan with a walk through Charyn Canyon.", "Vi accompagno da Tashkent ad Almaty. In Tagikistan saliamo ai Sette Laghi, poi torniamo in Uzbekistan per visitare Samarcanda, Bukhara e Khiva. Dopo i pascoli d’alta quota del Kirghizistan, ci aspetta una passeggiata nel canyon di Charyn, in Kazakistan.", "Je vous accompagne de Tachkent à Almaty. Notre première escapade nous mène aux Sept Lacs du Tadjikistan. De retour en Ouzbékistan, nous visiterons Samarcande, Boukhara et Khiva, puis nous marcherons entre les épaves sur l’ancien lit de la mer d’Aral. Nous traverserons les montagnes du Kirghizistan jusqu’au lac Issyk-Koul avant de randonner dans le canyon de Charyn, au Kazakhstan."),
    fact: t("4 страны", "4 countries", "4 paesi", "4 pays"),
    storyPhoto: "/journeys/25-days/central-asia-group-bridge.jpg",
    storyAlt: t("Семья путешественников на мосту над горной рекой", "Travellers on a bridge over a mountain river", "Viaggiatori su un ponte su un fiume di montagna", "Voyageurs sur un pont au-dessus d’une rivière de montagne"),
    storyTitle: t("Четыре страны глазами гида", "One family’s journey across four countries", "Un viaggio di famiglia in quattro paesi", "Quatre pays en famille"),
    story: t("На этом маршруте я сопровождал семью из четырёх человек как гид и водитель. Мы гуляли по Самарканду, прошли между кораблями на песке в Муйнаке и поднялись к горным озёрам. В рассказе я собрал фотографии и заметки из каждой страны.",
      "I guided a family of four from Tashkent to Almaty. We explored Samarkand, walked between ships stranded in the sand at Muynak and headed up to the mountain lakes. I’ve put together photos and notes from each country.", "Ho accompagnato una famiglia di quattro persone da Tashkent ad Almaty. Abbiamo girato a piedi per Samarcanda, camminato tra i relitti di Muynak e raggiunto i laghi di montagna. Nel diario ho raccolto foto e appunti di ogni tappa.", "J’ai accompagné une famille de quatre personnes de Tachkent à Almaty. Nous avons exploré Samarcande, marché entre les épaves échouées dans le sable à Mouynak et rejoint les lacs de montagne. J’ai rassemblé ici les photos et les notes de chaque pays."),
    storyLink: t("Читать историю экспедиции", "Read the expedition story", "Leggi la storia della spedizione", "Lire le récit de l’expédition"),
    priceIntro: t("Ориентир за 25 дней для группы до 4 человек", "Estimated total for 25 days for up to 4 guests", "Totale stimato per 25 giorni fino a 4 persone", "Budget estimé pour 25 jours · jusqu’à 4 personnes"),
    booking: t("Напишите, когда вы хотите прилететь в Ташкент, сколько вас будет и где хочется задержаться. Я подберу транспорт и жильё, пришлю расчёт в сомах и отдельно укажу, какие расходы вы оплачиваете на месте.",
      "Tell me when you’d like to arrive in Tashkent, how many of you are coming and where you’d like more time. I’ll suggest transport and accommodation and send you a quote in Kyrgyz som, including a list of expenses to pay locally.", "Scrivetemi quando pensate di arrivare a Tashkent, in quanti siete e dove vorreste fermarvi più a lungo. Vi proporrò i mezzi di trasporto e gli alloggi e vi invierò un preventivo in som kirghisi con le spese da pagare sul posto.", "Précisez votre date d’arrivée à Tachkent, le nombre de voyageurs et les étapes où vous aimeriez prendre davantage de temps. Je vous proposerai des options de transport et d’hébergement, puis vous enverrai un devis en soms kirghiz avec le détail des frais à régler sur place."),
    extras: <>
      <li><b>{t("Прилёт и вылет.", "Flights.", "Voli.", "Vols.")}</b>{" "}
        {t("Встречаемся в аэропорту Ташкента. Обратный билет берите из Алматы. Перед вылетом оставим день в запасе на случай задержек в пути.",
          "We meet at Tashkent Airport. Plan to fly home from Almaty. We keep a spare day before your flight in case of delays.", "Ci vediamo all’aeroporto di Tashkent. Per il ritorno prenotate un volo da Almaty. Teniamo un giorno di margine per eventuali ritardi.", "Nous nous retrouverons à l’aéroport de Tachkent. Prévoyez votre vol retour au départ d’Almaty. Nous gardons une journée de marge avant le vol en cas de retard.")}</li>
      <li><b>{t("Ночёвки.", "Accommodation.", "Alloggio.", "Hébergement.")}</b>{" "}
        {t("В городах подберём отели, а в Фанских горах остановимся в гостевом доме. Две ночи в Нукусе позволят съездить в Муйнак налегке.",
          "We’ll choose city hotels and stay at a guesthouse in the Fann Mountains. With two nights in Nukus, you can leave your bags there for the day trip to Muynak.", "In città scegliamo insieme gli hotel, sui monti Fann dormiamo in una casa per gli ospiti. Con due notti a Nukus possiamo lasciare i bagagli in albergo durante l’escursione a Muynak.", "Nous choisirons ensemble les hôtels en ville et séjournerons en maison d’hôtes dans les monts Fan. Les deux nuits à Noukous vous permettront d’y laisser vos bagages le temps de l’excursion à Mouynak.")}</li>
      <li><b>{t("Темп.", "Pace.", "Ritmo di viaggio.", "Rythme.")}</b>{" "}
        {t("Из Нукуса до Навои около 700 км за день. Если хочется сократить переезды или провести больше времени в Самарканде, обсудим, как изменить программу.",
          "The drive from Nukus to Navoi covers about 700 km in a day. We can adapt the itinerary if you’d prefer shorter drives or more time in Samarkand.", "Da Nukus a Navoi percorriamo circa 700 km in un giorno. Possiamo modificare l’itinerario se preferite tappe più brevi o volete fermarvi più a lungo a Samarcanda.", "Entre Noukous et Navoï, nous parcourrons environ 700 km en une journée. Nous pouvons adapter le programme si vous préférez des étapes plus courtes ou souhaitez passer plus de temps à Samarcande.")}</li>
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
    videoTitle: t("Кёль-Суу, Сон-Куль и Жети-Огуз", "Kel-Suu, Song-Kul and Jeti-Oguz", "Kel-Suu, Song-Kul e Jeti-Oguz", "Kel-Suu, Son-Koul et Jeti-Oguz"),
    kicker: t("Индивидуальный джип-тур с Эмилем", "Private 4×4 tour with Emil", "Tour privato 4×4 con Emil", "Circuit privé en 4×4 avec Emil"),
    title: t("Из Оша в Бишкек через горные озёра", "12-day Kyrgyzstan jeep tour from Osh to Bishkek", "Tour in 4×4 in Kirghizistan, 12 giorni da Osh a Bishkek", "Circuit de 12 jours en 4×4 au Kirghizistan, d’Osh à Bichkek"),
    intro: t("Проснёмся в палатке у Сары-Челека, проедем через ореховые леса Кара-Алмы и встретим закат у юрт на Сон-Куле. В долине Кок-Кыя останемся на две ночи, чтобы провести целый день у Кёль-Суу.",
            "Wake up in a tent by Sary-Chelek, drive through the walnut groves of Kara-Alma and watch the sun set over the yurts at Song-Kul. Two nights in the Kok-Kiya Valley give us a full day to explore Kel-Suu.", "Apriamo la tenda sul lago Sary-Chelek, attraversiamo i boschi di noci di Kara-Alma e guardiamo il sole calare dietro le yurte di Song-Kul. Dormiamo due notti nella valle di Kok-Kiya per dedicare una giornata intera a Kel-Suu.", "Au réveil, ouvrez votre tente sur le lac Sary-Chelek. Traversez les forêts de noyers de Kara-Alma et admirez le coucher du soleil sur les yourtes du lac Son-Koul. Deux nuits dans la vallée de Kok-Kiya nous laisseront une journée entière pour explorer le lac Kel-Suu."),
    fact: t("≈ 3 000 км", "≈ 3,000 km", "≈ 3.000 km", "≈ 3 000 km"),
    storyPhoto: "/journeys/12-days/route-planning.jpeg",
    storyAlt: t("Эмиль и Даниэль сверяют маршрут по карте", "Emil and Daniel checking their route on a map", "Emil e Daniel consultano la mappa del percorso", "Emil et Daniel vérifient leur itinéraire sur une carte"),
    storyTitle: t("Как началось это путешествие", "How this trip came about", "Com’è nato il viaggio con Daniel", "Comment est né ce voyage"),
    story: t("Даниэль из Швейцарии мечтал переночевать у горного озера. Я предложил Сары-Челек. Едва мы поставили палатку, пошёл дождь. А утром я расстегнул молнию и увидел, как в озере отражаются горы.",
          "Daniel came from Switzerland with a wish to camp beside a mountain lake. I suggested Sary-Chelek. Rain began just as we pitched our tent. The next morning I unzipped the door to see the mountains reflected in the lake.", "Daniel è arrivato dalla Svizzera con un desiderio preciso, dormire sulla riva di un lago di montagna. Gli ho proposto Sary-Chelek. Ha iniziato a piovere proprio mentre montavamo la tenda. La mattina dopo, aprendo la cerniera, ho visto le montagne riflesse nel lago.", "Daniel est venu de Suisse avec une envie bien précise, camper au bord d’un lac de montagne. Je lui ai proposé Sary-Chelek. La pluie s’est mise à tomber au moment où nous montions la tente. Le lendemain matin, en ouvrant la tente, j’ai vu les montagnes se refléter dans le lac."),
    storyLink: t("Читать историю Даниэля", "Read Daniel’s story", "Leggi la storia di Daniel", "Lire le récit de Daniel"),
    priceIntro: t("Ориентир за всю поездку для вашей группы", "Estimated total for your private group", "Totale stimato per il vostro gruppo privato", "Budget total estimé pour votre groupe"),
    booking: t("Даты выбираете вы. Укажите, когда хотите выехать из Оша и сколько вас будет. Я уточню условия проезда и пришлю расчёт в сомах с перечнем услуг и отдельных расходов.",
          "Choose your dates and tell me how many people will be travelling from Osh. I’ll check road conditions and send a quote in Kyrgyz som listing what’s included and which costs are extra.", "Scegliete voi le date. Scrivetemi quando volete partire da Osh e in quanti siete. Verificherò le condizioni delle strade e vi invierò un preventivo in som kirghisi con le voci incluse e le spese extra.", "Choisissez vos dates et précisez le nombre de voyageurs au départ d’Osh. Je vérifierai l’état des routes et vous enverrai un devis en soms kirghiz détaillant les prestations incluses et les suppléments."),
    extras: <>
      <li><b>{t("Ночёвки.", "Where to sleep.", "Dove dormire.", "Hébergement.")}</b>{" "}
        {t("Палатка у Сары-Челека, гостевой дом в Кара-Алме, юрты на Сон-Куле, у Таш-Рабата и в Кок-Кые. Подберём жильё в Караколе и Энылчеке.",
          "Camp at Sary-Chelek, stay in a guesthouse in Kara-Alma and sleep in yurts at Song-Kul, Tash Rabat and Kok-Kiya. We’ll choose accommodation in Karakol and Enilchek.", "Dormiamo in tenda a Sary-Chelek, in una pensione a Kara-Alma e in yurta a Song-Kul, Tash Rabat e Kok-Kiya. A Karakol ed Enilchek scegliamo insieme dove pernottare.", "Nous camperons au bord du lac Sary-Chelek, dormirons en maison d’hôtes à Kara-Alma et sous la yourte à Son-Koul, Tach Rabat et Kok-Kiya. Nous choisirons ensemble les hébergements à Karakol et à Enilchek.")}</li>
      <li><b>{t("Темп поездки.", "Pace.", "Ritmo di viaggio.", "Rythme.")}</b>{" "}
        {t("Самый длинный переезд ведёт от Кёль-Суу в Каракол через каньоны Ак-Сай. Заранее решим, где сделать остановки и сколько времени оставить на прогулку.",
          "The longest drive takes us from Kel-Suu to Karakol via the Ak-Sai canyons. We’ll plan where to stop and how long to spend walking there.", "La tappa più lunga va da Kel-Suu a Karakol passando per i canyon di Ak-Sai. Decidiamo insieme dove fermarci e quanto tempo dedicare alle passeggiate.", "La plus longue étape relie Kel-Suu à Karakol en passant par les canyons d’Ak-Sai. Nous choisirons ensemble où nous arrêter et combien de temps consacrer à la marche.")}</li>
      <li><b>{t("Прогулки.", "Activities.", "Attività.", "Activités.")}</b>{" "}
        {t("К Кёль-Суу можно пройти пешком или поехать верхом. Возможность выйти на лодке зависит от погоды и уровня воды.",
          "Walk or ride a horse to Kel-Suu. A boat trip depends on the weather and lake level.", "A Kel-Suu si arriva a piedi o a cavallo. La gita in barca dipende dal meteo e dal livello dell’acqua.", "Vous pouvez rejoindre le lac Kel-Suu à pied ou à cheval. La promenade en bateau dépend de la météo et du niveau du lac.")}</li>
    </>,
  };
}

export default function ExpeditionTour({ lang, slug }: { lang: Locale; slug: Slug }) {
  const t = (ru: string, en: string, it = en, fr = en) => lang === "fr" ? fr : lang === "it" ? it : lang === "ru" ? ru : en;
  const offer = offers[slug][lang];
  const tour = programme(lang, slug);
  const { days, title } = tour;
  const asia = slug === "central-asia-25-days";
  const edition = lang === "ru" ? undefined : expeditionEditions[lang][slug];
  const stages = edition ? tour.stages.map((stage, i) => ({
    ...stage, [lang]: edition.stages[i].join(" → "),
  })) : tour.stages;
  function enquiry(agency = false) {
    const params = new URLSearchParams({
      from: `/${lang}/tours/${offer.source}`, source: offer.source, duration: String(days.length),
      trip: (agency ? t("Сотрудничество B2B · ", "B2B partnership · ", "Collaborazione B2B · ", "Partenariat B2B · ") : "") + title,
    });
    return `/${lang}/plan-your-trip?${params}`;
  }

  return <main className="k360-home k360-landing highland group-expedition flagship expedition-tour" data-tour={slug}>
    <LandingHeader lang={lang} catalog />
    <div className="k360-container">
      <a className="hl-back" href={`/${lang}/tours#summer`}>← {t("Все летние туры", "All summer tours", "Tutti i tour estivi", "Tous les circuits d’été")}</a>
      <section className="hl-intro">
        <div>
          <p className="k360-kicker">{tour.kicker}</p>
          <h1>{title}</h1>
          <p>{tour.intro}</p>
          <ul className="hl-facts">
            <li>{days.length} {t("дней", "days", "giorni", "jours")}</li>
            <li>{days.length - 1} {t(asia ? "ночи" : "ночей", "nights", "notti", "nuits")}</li>
            <li>{tour.fact}</li>
          </ul>
          <div className="gt-price"><strong>{offer.amount}</strong><span>{offer.unit}</span></div>
          <div className="hl-links">
            <a className="k360-primary-button" href="#program">{t("Карта и программа", "Map and itinerary", "Mappa e itinerario", "Carte et itinéraire")} <span aria-hidden="true">↓</span></a>
            <a href="#booking">{t("Стоимость и заявка", "Price and enquiry", "Prezzo e richiesta", "Tarif et devis")} →</a>
          </div>
        </div>
        <JourneyPhotoAlbum cover locale={lang} images={tour.images} heading={tour.title} />
      </section>
      <nav className="gt-nav" aria-label={t("Разделы тура", "Tour sections", "Sezioni di viaggio", "Rubriques du circuit")}>
        <a href="#program">{t("По дням", "Itinerary", "Itinerario", "Itinéraire")}</a>
        {edition && <a href="#planning">{t("Подготовка", "Trip planning", "In pratica", "Conseils pratiques")}</a>}
        <a href="#video">{t("Видео", "Videos", "Video", "Vidéos")}</a>
        <a href="#story">{t("История поездки", "Trip story", "Diario di viaggio", "Récit de voyage")}</a>
        <a href="#booking">{t("Стоимость", "Price", "Prezzo", "Prix")}</a>
        <a href={enquiry()}>{t("Оставить заявку", "Enquire", "Richiesta", "Nous contacter")} →</a>
      </nav>
      <ExpeditionProgram lang={lang} summerTour journey={tour.journey} stages={stages}
        days={days} stagePhotos={tour.stagePhotos} />
    </div>
    {edition && <section className="k360-container expedition-planning" id="planning">
      <div>
        <p className="k360-kicker">{asia
          ? t("Ташкент — Алматы", "Tashkent to Almaty", "Da Tashkent ad Almaty", "De Tachkent à Almaty")
          : t("Ош — Бишкек", "Osh to Bishkek", "Da Osh a Bishkek", "D’Osh à Bichkek")}</p>
        <h2>{asia
          ? t("Подготовка к поездке", "Planning a trip across four countries", "Come organizzare il viaggio nei quattro Paesi", "Préparer son voyage dans les quatre pays")
          : t("Подготовка к джип-туру", "Planning a jeep tour in Kyrgyzstan", "Il viaggio in fuoristrada in Kirghizistan", "Préparer son circuit en 4×4 au Kirghizistan")}</h2>
        <a href={`/${lang}/tours/${asia ? "osh-to-bishkek" : "central-asia-25-days"}`}>
          {asia
            ? t("12 дней по Кыргызстану", "Prefer 12 days in Kyrgyzstan?", "12 giorni in Kirghizistan", "12 jours au Kirghizistan")
            : t("25 дней по четырём странам", "More time? Explore four countries in 25 days", "Quattro Paesi in 25 giorni", "Quatre pays en 25 jours")} →
        </a>
      </div>
      <div>
        {edition.questions.map(([question, answer]) => <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </section>}
    <div id="video">
      <FieldClips lang={lang} clips={tour.clips} title={tour.videoTitle} />
    </div>
    <aside className="k360-container expedition-story" id="story">
      <Image src={tour.storyPhoto} width={480} height={340}
        sizes="(max-width: 600px) 95vw, 350px"
        alt={tour.storyAlt} />
      <div>
        <p className="k360-kicker">{t("Из дневника Эмиля", "From Emil’s journal", "Dal diario di Emil", "Carnet de voyage d’Emil")}</p>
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
          <a href={enquiry()} className="k360-primary-button">{t("Запросить расчёт тура", "Request a quote", "Richiedi un preventivo", "Demander un devis")} <span aria-hidden="true">→</span></a>
        </div>
        <TourPaymentNote lang={lang} />
      </div>
      <div className="hl-extras">
        <h3>{t("Что обсудим до бронирования", "What we’ll plan together", "Cosa pianificheremo insieme", "À prévoir ensemble")}</h3>
        <ul>{tour.extras}</ul>
      </div>
    </section>
    <EmilContact lang={lang} placement="tour" subject={title} />
    <p className="k360-container gt-agency">{t("Работаем с турагентствами и туроператорами.", "We partner with travel agencies and tour operators.", "Collaboriamo con agenzie di viaggio e tour operator.", "Nous travaillons avec les agences de voyages et les voyagistes.")}{" "}
      <a href={enquiry(true)}>{t("Обсудить сотрудничество B2B", "Discuss a B2B partnership", "Parliamo di collaborazione B2B", "Discuter d’un partenariat B2B")} →</a>
    </p>
    <ReadingLinks lang={lang} items={asia ? ["length", "springs", "lake", "seasons"] : ["songKul", "lake", "seasons", "length"]} />
    {asia && <p className="k360-container expedition-credit">
      {t("Чарынский каньон, фото", "Charyn Canyon, photo by", "Charyn Canyon, foto di", "Canyon de Charyn, photo de")}{" "}
      <a href="https://commons.wikimedia.org/wiki/File:КАМЕННЫЕ_НЕБОСКРЕБЫ.jpg">RS128</a>
      {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
    </p>}
  </main>;
}
