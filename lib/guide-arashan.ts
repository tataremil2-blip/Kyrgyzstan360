import type { TravelGuide } from "./travel-guides";

export const arashanGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Спланировать выезд в Алтын-Арашан", context: "Хочу попасть из Каракола в Алтын-Арашан. Помогите выбрать между пешим подъёмом и горным такси." },
    en: { label: "Plan my trip to Altyn Arashan", context: "I’d like to visit Altyn Arashan from Karakol. Please help me choose between hiking and a mountain taxi." }, fr: { label: "Prévoyez mon voyage à Altyn Arashan", context: "J’aimerais visiter Altyn Arashan depuis Karakol. Aidez-moi à choisir entre la randonnée et un taxi de montagne." }, it: { label: "Organizza il mio viaggio a Altyn Arashan", context: "Vorrei visitare Altyn Arashan da Karakol. Aiutami a scegliere tra escursioni e taxi di montagna." },
  },
  slug: "altyn-arashan-from-karakol",
  image: "/field/arashan-valley.webp",
  imagePosition: "50% 57%",
  map: "/map?stops=karakol,altyn-arashan",
  related: "/guides/kyrgyzstan-road-trip-cost",
  sources: [{ label: "Karakol.kg", href: "https://karakol.kg/en/places/valley/" }],
  ru: {
    title: "В Алтын-Арашан из Каракола пешком или на горном такси?",
    category: "Пешие маршруты",
    description: "Как спланировать выход из Ак-Суу к горячим источникам Алтын-Арашана, где оставить вещи и сколько времени отвести на подъём и возвращение в Каракол.",
    alt: "Река извивается между еловыми склонами в долине Алтын-Арашан",
    lead: "На карте до горячих источников остаётся всего около десяти километров, когда обычная дорога заканчивается. На этот отрезок я закладываю примерно четыре часа пешком или два на горном такси. Оба ориентира — только на подъём.",
    tableTitle: "Сколько времени заложить",
    rows: [
      ["Из Каракола", "Отдельно договоритесь о подвозе до начала горного участка со стороны Ак-Суу."],
      ["Пеший подъём", "Около 4 часов от нашей точки высадки. На остановки у реки добавьте время."],
      ["Горное такси", "Ориентировочно 2 часа в одну сторону. Заранее уточните место и время обратного выезда."],
      ["После спуска", "Мы ночуем в Караколе и выезжаем в Бишкек следующим утром."],
    ],
    sections: [
      { heading: "Где оставить рюкзаки и машину", paragraphs: [
        "Если идёте пешком, удобнее сначала заселиться в Караколе. Договоритесь с гостевым домом о хранении вещей и возьмите на день небольшой рюкзак. После спуска можно сразу вернуться в знакомое место, забрать вещи и поужинать.",
        "Ещё в городе попросите водителя отметить на карте точку высадки у Ак-Суу. Уточните, до какого места он довезёт и откуда заберёт. От этого зависит длина пешей части. У разных групп маршрут может начинаться в нескольких километрах друг от друга.",
      ] },
      { heading: "Как выбрать способ подъёма",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Путешественник на каменистой тропе у реки Арашан",
          caption: "На пешем подъёме можно свернуть к реке и устроить привал.",
        },
        paragraphs: [
        "Если вам хочется провести день у реки, по пути останавливаться для фотографий и наблюдать, как за поворотами раскрывается долина, выходите пешком с утра. До старта решите, во сколько пора поворачивать назад. Время на спуск и обратный трансфер нужно оставить, даже если вы задержались у источников.",
        "Если едете после длинного переезда с южного берега Иссык-Куля, я бы заранее заказал местное горное такси. Уточните, где заканчивается поездка, сколько водитель ждёт и за что указана цена — за место, за машину или за весь рейс туда и обратно.",
      ] },
      { heading: "Почему я оставляю ещё одну ночь в Караколе", paragraphs: [
        "В восьмидневной поездке Алтын-Арашан приходится на предпоследний день. Вечером мы возвращаемся в Каракол. Впереди ещё около 450 км до Бишкека. На этот участок с остановками я обычно отвожу около семи часов и выделяю для него последний день целиком.",
      ] },
    ],
    tip: "Увеличьте карту возле источников. Пунктир между автомобильной дорогой и меткой обозначает разрыв в автомобильном маршруте. Точный путь и состояние тропы уточните в Ак-Суу перед выходом.",
    mapLabel: "Из Каракола на карте",
    relatedLabel: "Бюджет поездки через Алтын-Арашан",
  },
  en: {
    title: "Altyn Arashan from Karakol — hike or mountain taxi?",
    category: "Day hikes",
    description: "Plan the climb from Ak-Suu to the Altyn Arashan hot springs, compare hiking and local transfers, and leave time for the return to Karakol.",
    alt: "The river winding between spruce-covered slopes in Altyn Arashan",
    lead: "When the regular road ends, the hot springs look tantalisingly close on the map. I allow about four hours on foot or two in a local mountain taxi for the last ten kilometres from our drop-off. Both estimates are for the climb alone.",
    tableTitle: "Time to allow for each part of the day",
    rows: [
      ["From Karakol", "Arrange a separate ride to the start of the mountain track on the Ak-Suu side."],
      ["On foot", "Roughly 4 hours uphill from our drop-off point. Add time for breaks by the river."],
      ["Mountain taxi", "Typically 2 hours each way. Agree on a pickup point and a return time in advance."],
      ["After the descent", "We stay in Karakol and leave for Bishkek the following morning."],
    ],
    sections: [
      { heading: "Leave the big bags in Karakol", paragraphs: [
        "If you plan to hike, check into your accommodation in Karakol first. Ask your guesthouse to store your bags and take a daypack up the valley. After the descent you can head straight back to a familiar place, pick up your gear and have dinner.",
        "Before you leave town, ask your driver to mark the drop-off near Ak-Suu on your map. Find out exactly how far they’ll drive and where they’ll collect you. People quote different walking distances because their starting points can be several kilometres apart.",
      ] },
      { heading: "Choose how to go up the valley",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "A walker on the rocky trail beside the Arashan River",
          caption: "On foot you can stop for a break beside the river.",
        },
        paragraphs: [
        "If the appeal is a long walk by the river, with time to stop for photos as the valley opens up, start on foot in the morning. Decide when you’ll turn back before you set off. Allow time to walk down and catch your ride even if you linger at the springs.",
        "After a long drive from Issyk-Kul’s southern shore, I’d book a local mountain taxi ahead of time. Ask where the ride ends, how long the driver will wait and whether the price covers a seat, a whole vehicle or a return trip.",
      ] },
      { heading: "Why we sleep in Karakol afterwards", paragraphs: [
        "Altyn Arashan falls on the penultimate day of our eight-day loop. We return to Karakol that evening. There are still roughly 450 km to cover to Bishkek. I usually allow about seven hours with stops and keep the entire last day free for that drive.",
      ] },
    ],
    tip: "Zoom in near the springs. The dotted line marks the gap between the driving route and the pin. Check the actual trail and its condition in Ak-Suu before setting out.",
    mapLabel: "Map the approach from Karakol",
    relatedLabel: "Budget for the trip via Altyn Arashan",
  },
  fr: {
    title: "Altyn Arashan depuis Karakol — randonnée ou taxi de montagne ?",
    category: "Randonnées de jour",
    description: "Planifiez la montée d’Ak-Suu vers les sources thermales Altyn Arashan, comparez les randonnées et les transferts locaux, et laissez le temps pour le retour à Karakol.",
    alt: "La rivière serpente entre les pentes couvertes d’épinettes à Altyn Arashan",
    lead: "Lorsque la route régulière se termine, les sources thermales semblent s’approcher de façon stupéfiante sur la carte. Je laisse environ quatre heures à pied ou deux dans un taxi de montagne local pour les dix derniers kilomètres de notre chute. Les deux estimations concernent la seule montée.",
    tableTitle: "Temps nécessaire pour chaque partie de la journée",
    rows: [
      ["De Karakol", "Disposer d’une promenade séparée jusqu’au départ de la piste de montagne du côté Ak-Suu."],
      ["À pied", "Environ 4 heures en amont de notre point de chute. Ajoutez du temps pour les pauses au bord de la rivière."],
      ["Taxi de montagne", "Typiquement 2 heures par chemin. Acceptez un point de ramassage et un temps de retour à l’avance."],
      ["Après la descente", "Nous restons à Karakol et partons pour Bichkek le lendemain matin."],
    ],
    sections: [
      { heading: "Laissez les gros sacs à Karakol", paragraphs: [
        "Si vous prévoyez de faire de la randonnée, vérifiez d’abord votre logement à Karakol. Demandez à votre maison d’hôtes de ranger vos bagages et de prendre un sac de jour dans la vallée. Après la descente, vous pouvez retourner directement à un endroit familier, prendre votre équipement et dîner.",
        "Avant de quitter la ville, demandez à votre chauffeur de marquer le décrochage près d’Ak-Suu sur votre carte. Découvrez exactement jusqu’où ils vont conduire et où ils vont vous recueillir. Les gens citent différentes distances de marche parce que leurs points de départ peuvent être à plusieurs kilomètres d’écart.",
      ] },
      { heading: "Choisissez comment monter dans la vallée",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Un marcheur sur le sentier rocheux près de la rivière Arashan",
          caption: "À pied, vous pouvez vous arrêter pour une pause près de la rivière.",
        },
        paragraphs: [
        "Si l’attrait est une longue promenade au bord de la rivière, avec le temps de s’arrêter pour des photos que la vallée s’ouvre, commencer à pied le matin. Décidez quand vous retournerez avant de partir. Laissez le temps de marcher et de prendre votre tour même si vous vous attardez aux sources.",
        "Après une longue promenade de la rive sud d’Issyk-Koul, I-D réserver un taxi de montagne local à l’avance. Demandez où se termine la course, combien de temps le conducteur attendra et si le prix couvre un siège, un véhicule entier ou un voyage de retour.",
      ] },
      { heading: "Pourquoi on dort à Karakol après", paragraphs: [
        "Altyn Arashan tombe l’avant-dernière journée de notre boucle de huit jours. Nous revenons à Karakol ce soir-là. Il reste environ 450 km à parcourir pour Bichkek. Je laisse généralement environ sept heures avec des arrêts et garde la journée entière libre pour ce disque.",
      ] },
    ],
    tip: "Zoomez près des sources. La ligne pointillée marque l’écart entre le parcours de conduite et l’épingle. Vérifiez le sentier et son état à Ak-Suu avant de partir.",
    mapLabel: "Carte de l’approche de Karakol",
    relatedLabel: "Budget pour le voyage via Altyn Arashan",
  },
  it: {
    title: "Altyn Arashan da Karakol — escursione o taxi di montagna?",
    category: "Escursioni giornaliere",
    description: "Pianifica la salita da Ak-Suu alle sorgenti termali di Altyn Arashan, confronta escursioni e trasferimenti locali, e lascia il tempo per il ritorno a Karakol.",
    alt: "Il fiume che si snoda tra pendici ricoperti di abete ad Altyn Arashan",
    lead: "Quando la strada regolare termina, le sorgenti calde sembrano allettantemente vicino sulla mappa. Permetterò circa quattro ore a piedi o due in un taxi di montagna locale per gli ultimi dieci chilometri dal nostro drop-off. Entrambe le stime sono per la salita da solo.",
    tableTitle: "Tempo di permettere per ogni parte del giorno",
    rows: [
      ["Da Karakol", "Organizza un giro separato per l'inizio della pista di montagna sul lato Ak-Suu."],
      ["A piedi", "Circa 4 ore in salita dal nostro punto di partenza. Aggiungi tempo per le pause vicino al fiume."],
      ["Taxi da montagna", "Tipicamente 2 ore a ogni modo. Acconsentitevi su un punto di pick-up e un tempo di ritorno in anticipo."],
      ["Dopo la discesa", "Restiamo a Karakol e partiamo per Bishkek la mattina seguente."],
    ],
    sections: [
      { heading: "Lascia le borse grandi in Karakol", paragraphs: [
        "Se avete intenzione di fare un'escursione, controllate prima il vostro alloggio a Karakol. Chiedi alla tua pensione di riporre le borse e prendi un pacco di giorno in valle. Dopo la discesa si può tornare direttamente in un luogo familiare, prendere la vostra attrezzatura e cenare.",
        "Prima di lasciare la città, chiedi al tuo autista di segnare il drop-off vicino a Ak-Suu sulla tua mappa. Scopri esattamente quanto lontano guideranno e dove ti raccolgono. La gente cita diverse distanze a piedi perché i loro punti di partenza possono essere diversi chilometri di distanza.",
      ] },
      { heading: "Scegli come andare in valle",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Un camminatore sul sentiero roccioso accanto al fiume Arashan",
          caption: "A piedi si può fermare per una pausa accanto al fiume.",
        },
        paragraphs: [
        "Se l'appello è una lunga passeggiata lungo il fiume, con il tempo di fermarsi per le foto mentre la valle si apre, iniziare a piedi la mattina. Decidi quando tornerai indietro prima di partire. Permettete il tempo di camminare giù e prendere il vostro giro anche se vi soffermate alle sorgenti.",
        "Dopo un lungo viaggio dalla riva meridionale di Issyk-Kul, prenoterei un taxi di montagna locale prima del tempo. Chiedete dove termina la corsa, quanto tempo il conducente aspetterà e se il prezzo copre un sedile, un veicolo intero o un viaggio di ritorno.",
      ] },
      { heading: "Perché dormiamo in Karakol dopo", paragraphs: [
        "Altyn Arashan cade il penultimo giorno del nostro anello di otto giorni. Torniamo a Karakol quella sera. Ci sono ancora circa 450 km per coprire a Bishkek. Di solito permetto circa sette ore con fermate e tengo l'ultimo giorno libero per quell'unità.",
      ] },
    ],
    tip: "Zoom nelle vicinanze delle sorgenti. La linea tratteggiata segna il divario tra la strada di guida e il perno. Controllare il sentiero reale e la sua condizione in Ak-Suu prima di partire.",
    mapLabel: "Mappa l'approccio da Karakol",
    relatedLabel: "Bilancio per il viaggio via Altyn Arashan",
  },
};
