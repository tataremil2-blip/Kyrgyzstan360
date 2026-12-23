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
    title: "Altyn Arashan depuis Karakol, à pied ou en taxi de montagne ?",
    category: "Randonnées à la journée",
    description: "Depuis Ak-Suu, combien de temps faut-il à pied ou en taxi pour rejoindre les sources chaudes d’Altyn Arashan ? Voici comment prévoir le retour à Karakol.",
    alt: "La rivière serpente entre les versants couverts d’épicéas à Altyn Arashan",
    lead: "Là où la route laisse place à la piste, les sources chaudes semblent toutes proches sur la carte. Pourtant, pour les dix derniers kilomètres à partir de l’endroit où notre chauffeur nous dépose, je compte quatre heures à pied ou deux heures en taxi de montagne. Et ce, rien que pour la montée.",
    tableTitle: "Combien de temps prévoir ?",
    rows: [
      ["Depuis Karakol", "Prévoyez un premier trajet jusqu’au début de la piste, du côté d’Ak-Suu."],
      ["À pied", "Environ 4 heures de montée depuis notre point de départ, sans compter les pauses au bord de la rivière."],
      ["Taxi de montagne", "Environ 2 heures par trajet. Convenez à l’avance de l’heure et du lieu de rendez-vous pour le retour."],
      ["Après la descente", "Sur notre boucle de huit jours, on dort à Karakol avant de repartir pour Bichkek le lendemain matin."],
    ],
    sections: [
      { heading: "Laissez les gros sacs à Karakol", paragraphs: [
        "Si vous montez à pied, passez d’abord à votre hébergement à Karakol. Demandez à vos hôtes de garder vos bagages et emportez juste un petit sac pour la journée. À la descente, vous saurez déjà où rentrer pour retrouver vos affaires et dîner.",
        "Avant de quitter la ville, demandez au chauffeur de marquer sur votre carte l’endroit où il vous déposera près d’Ak-Suu. Vérifiez aussi où il viendra vous chercher. Les distances annoncées pour la marche varient car plusieurs kilomètres peuvent séparer deux points de départ.",
      ] },
      { heading: "À pied le long de la rivière ou en taxi de montagne ?",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Un randonneur sur le sentier rocailleux au bord de l’Arashan",
          caption: "À pied, vous pouvez faire une pause au bord de la rivière.",
        },
        paragraphs: [
        "Si vous rêvez d’une longue marche au bord de l’eau avec des arrêts photo quand la vallée s’élargit, partez à pied dès le matin. Fixez votre heure de départ des sources avant même de monter. Gardez assez de temps pour redescendre et retrouver votre chauffeur.",
        "Après un long trajet depuis la rive sud d’Issyk-Koul, je réserverais le taxi de montagne à l’avance. Demandez jusqu’où il monte, combien de temps le chauffeur peut attendre et si le prix correspond à une place, au véhicule entier ou à un aller-retour.",
      ] },
      { heading: "Où dormir après les sources chaudes ?", paragraphs: [
        "Sur notre boucle de huit jours, nous montons à Altyn Arashan l’avant-dernier jour et rentrons dormir à Karakol le soir même. Il reste environ 450 km jusqu’à Bichkek. Je garde la dernière journée pour ce trajet qui prend près de sept heures avec les pauses.",
        "Sur le circuit de 25 jours en Asie centrale, on passe la nuit du 19ᵉ jour à Altyn Arashan et on redescend à Karakol le lendemain.",
      ] },
    ],
    tip: "Zoomez sur les sources. Les pointillés indiquent la distance qui sépare la fin du trajet routier du repère sur la carte. À Ak-Suu, renseignez-vous sur le tracé du sentier et son état avant de partir.",
    mapLabel: "Voir l’accès depuis Karakol sur la carte",
    relatedLabel: "Quel budget prévoir pour passer par Altyn Arashan ?",
  },
  it: {
    title: "Da Karakol ad Altyn Arashan a piedi o in taxi di montagna?",
    category: "Escursioni in giornata",
    description: "Quanto ci vuole da Ak-Suu alle sorgenti termali di Altyn Arashan? Confronta la salita a piedi e in taxi di montagna e organizza il rientro a Karakol.",
    alt: "Il fiume serpeggia tra i versanti coperti di abeti ad Altyn Arashan",
    lead: "Dove finisce la strada e comincia la pista, sulla mappa le sorgenti termali sembrano vicinissime. Eppure per gli ultimi dieci chilometri da dove ci lascia l’autista calcolo circa quattro ore a piedi o due in taxi di montagna. E questi sono i tempi della sola salita.",
    tableTitle: "Quanto tempo serve per ogni tratto?",
    rows: [
      ["Da Karakol", "Organizza un primo trasferimento fino all’inizio della pista, dal lato di Ak-Suu."],
      ["A piedi", "Circa 4 ore di salita dal nostro punto di partenza, più le pause lungo il fiume."],
      ["Taxi di montagna", "Di solito 2 ore a tratta. Concorda in anticipo orario e luogo di ritrovo per il ritorno."],
      ["Dopo la discesa", "Nel giro di otto giorni dormiamo a Karakol e partiamo per Bishkek la mattina dopo."],
    ],
    sections: [
      { heading: "Lascia i bagagli a Karakol", paragraphs: [
        "Se vuoi salire a piedi, passa prima dal tuo alloggio a Karakol. Chiedi a chi ti ospita di custodire i bagagli e porta con te solo uno zaino per la giornata. Al ritorno saprai già dove andare a recuperare le tue cose e a cenare.",
        "Prima di lasciare la città, chiedi all’autista di segnare sulla mappa dove ti lascerà vicino ad Ak-Suu e dove verrà a riprenderti. Le distanze a piedi che senti citare variano perché due punti di partenza possono distare diversi chilometri l’uno dall’altro.",
      ] },
      { heading: "A piedi lungo il fiume o in taxi di montagna?",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Un escursionista sul sentiero roccioso lungo il fiume Arashan",
          caption: "A piedi puoi fermarti per una pausa in riva al fiume.",
        },
        paragraphs: [
        "Se hai voglia di camminare lungo il fiume e fermarti a scattare foto dove la valle si apre, parti a piedi al mattino. Prima di salire, decidi a che ora lasciare le sorgenti. Tieni conto del tempo per la discesa e dell’appuntamento con l’autista.",
        "Dopo un lungo viaggio dalla sponda sud dell’Issyk-Kul, prenoterei in anticipo un taxi di montagna. Chiedi fin dove arriva, quanto può aspettare l’autista e se il prezzo si riferisce a un posto, all’intero veicolo o al viaggio di andata e ritorno.",
      ] },
      { heading: "Dove dormire dopo la visita alle sorgenti?", paragraphs: [
        "Nel nostro giro di otto giorni saliamo ad Altyn Arashan il penultimo giorno e torniamo a dormire a Karakol la sera stessa. Mancano ancora circa 450 km per arrivare a Bishkek. Calcolo circa sette ore di viaggio con le soste e tengo libera l’intera giornata finale per il rientro.",
        "Nel tour di 25 giorni in Asia centrale, la sera del 19º giorno dormiamo ad Altyn Arashan e scendiamo a Karakol il giorno dopo.",
      ] },
    ],
    tip: "Ingrandisci la mappa vicino alle sorgenti. La linea tratteggiata indica il tratto tra la fine del percorso in auto e il punto segnato sulla mappa. Prima di partire, informati ad Ak-Suu sul tracciato e sulle condizioni del sentiero.",
    mapLabel: "Vedi sulla mappa come arrivare da Karakol",
    relatedLabel: "Quanto costa il viaggio con tappa ad Altyn Arashan?",
  },
};
