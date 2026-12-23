import type { TravelGuide } from "./travel-guides";

const juneLoop = "/map?stops=bishkek,burana,chong-kemin,cholpon-ata,karakol,seven-bulls,karakol,cholpon-ata,bishkek";
const cliffs = { src: "/field/kel-suu-cliffs.webp", position: "50% 92%" };
const rocks = { src: "/field/seven-bulls.webp", position: "50% 52%" };

export const summerGuide: TravelGuide = {
  slug: "kyrgyzstan-summer-2027",
  published: "2026-12-23",
  updated: "2026-12-23",
  image: "/field/song-kul-sunset.webp",
  imagePosition: "50% 52%",
  map: "/map?tour=group",
  related: "/tours/group#departures",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/plan-your-trip/when-to-visit/" },
    { label: "CBT Naryn · Kel-Suu", href: "https://www.cbt-naryn.com/permits.html" },
    { label: "Кыргызгидромет · Kyrgyzhydromet", href: "https://www.meteo.kg/" },
  ],
  inquiry: {
    ru: {
      label: "Подобрать даты с Эмилем",
      context: "Планирую поездку по Кыргызстану летом 2027 года. Помогите сверить даты перелёта с выездами группы, уточнить свободные места и сроки оформления пропуска к Кель-Суу.",
    },
    en: {
      label: "Ask Emil about summer dates",
      context: "I’m planning a trip to Kyrgyzstan in summer 2027. Can you help me match my flights to a group departure, check availability and work out when to arrange the Kel-Suu permit?",
    },
    fr: {
      label: "Choisir mes dates avec Emil",
      context: "Je prépare un voyage au Kirghizistan pour l’été 2027. Pourriez-vous m’aider à choisir un départ en groupe en fonction de mes vols, vérifier les places disponibles et me préciser quand demander le permis pour Kel-Suu ?",
    },
    it: {
      label: "Scegli le date con Emil",
      context: "Sto organizzando un viaggio in Kirghizistan per l’estate 2027. Mi aiuti a scegliere una partenza di gruppo in base ai voli, a verificare i posti disponibili e a capire quando richiedere il permesso per Kel-Suu?",
    },
  },
  ru: {
    title: "Кыргызстан летом 2027 года — июнь, июль или август?",
    description: "Даты летних джип-туров по Кыргызстану в 2027 году. Как уложить Сон-Куль и Кель-Суу в неделю, выбрать рейсы и куда поехать, если есть только пять дней.",
    category: "Выбор дат",
    alt: "Вечернее солнце над горами отражается в озере Сон-Куль",
    lead: "На пять дней в июне я бы выбрал Чон-Кемин и прогулки из Каракола. Чтобы увидеть и Сон-Куль, и Кель-Суу, присмотритесь к недельному туру с 24 июля. Если хочется ещё и отдохнуть на пляже, оставьте пару дней на Иссык-Куле перед августовским выездом.",
    tableTitle: "Летние выезды группы из Бишкека в 2027 году",
    rows: [
      ["Июнь", "5–11 июня, 19–25 июня и 30 июня – 6 июля."],
      ["Июль", "13–19 и 24–30 июля."],
      ["Август", "3–9 августа, 20–26 августа и 31 августа – 6 сентября."],
      ["Каждый заезд", "7 дней и 6 ночей. Перед покупкой билетов уточните у меня, есть ли места на ваши даты."],
    ],
    sections: [
      {
        heading: "Июнь. Пять дней от Бураны до Каракола",
        paragraphs: [
          "Если даты жёсткие, мне нравится маршрут по Чуйской долине и северному берегу Иссык-Куля. В первый день поднимитесь на башню Бурана и остановитесь на ночь в Чон-Кемине. На второй день устройте длинный обед у воды в Чолпон-Ате и к вечеру приезжайте в Каракол.",
          "На третий день съездите к скалам «Семь быков» в Джети-Огузе. На четвёртый погуляйте по Караколу и после обеда вернитесь в Чолпон-Ату на ночь. Если с утра горы затянуло, поменяйте две прогулки местами. На пятый день останется дорога до Бишкека.",
        ],
        photo: { ...rocks, alt: "Красные скалы «Семь быков» в Джети-Огузе", caption: "На поездку к «Семи быкам» я бы выбрал утро с хорошей видимостью." },
        map: juneLoop,
        mapLabel: "Пять дней через Чон-Кемин и Иссык-Куль",
      },
      {
        heading: "Июль. Как выбрать рейсы для поездки на Сон-Куль и Кель-Суу",
        paragraphs: [
          "Возьмём заезд 24–30 июля. Я бы прилетел в Бишкек 23-го, выспался и с утра 24-го выехал с группой к каньонам Конорчек. К вечеру мы уже на Сон-Куле. На следующий день едем в Таш-Рабат, а на третий ночуем в долине Кок-Кыя.",
          "Утром 27 июля по плану идём к Кель-Суу. Для доступа в погранзону нужен пропуск. Свяжитесь со мной хотя бы за две недели до выезда, чтобы уточнить сроки оформления для каждого участника. В самой долине до озера можно дойти пешком или заранее договориться о лошадях.",
        ],
        photo: { ...cliffs, alt: "Отвесные скалы над водой Кель-Суу", caption: "Кель-Суу запланирован на четвёртый день. Накануне ночуем в Кок-Кые, поближе к началу тропы." },
      },
      {
        heading: "Август. Что меняется у выезда 31-го числа",
        paragraphs: [
          "Если нужно вернуться домой до сентября, последний подходящий заезд заканчивается 26 августа. При старте 31 августа на Кель-Суу мы попадём уже 3 сентября, а переезд из Нарына в Тосор придётся на 4-е.",
          "Дорогу к Иссык-Кулю выбираем по погоде и состоянию перевала Тосор. Если проезд под вопросом, согласуем объезд. Долгий переезд может занять весь день. Для спокойного отдыха у озера я бы запланировал отдельные дни на берегу до встречи с группой.",
        ],
      },
      {
        heading: "Когда бронировать обратный билет",
        paragraphs: [
          "В последний день едем из Каракола через Кырчын и возвращаемся в Бишкек вечером. Для июльского примера я бы смотрел рейсы с 31 июля. Для выезда 31 августа — с 7 сентября.",
          "Ночёвки в Бишкеке до и после тура, а также встречу в аэропорту согласуем отдельно. Пришлите мне время прилёта и вылета по местному времени и число гостей. Я проверю, к какой группе вы успеваете и где лучше оставить запас.",
        ],
      },
    ],
    tip: "Перед покупкой билетов посмотрите, на какое число приходится посадка в Бишкеке. Если вылетаете из дома 23 июля, а прилетаете утром 24-го, группа уже может быть по дороге в каньоны.",
    relatedLabel: "Проверить даты и оставить заявку",
    mapLabel: "Семидневный маршрут группы на карте",
  },
  en: {
    title: "Kyrgyzstan in summer 2027 — June, July or August?",
    description: "Compare summer 2027 group departures in Kyrgyzstan. Fit Song-Kul and Kel-Suu into a week by 4×4 or plan a five-day trip to Issyk-Kul and Karakol.",
    category: "Choosing dates",
    alt: "The evening sun above the mountains reflected in Lake Song-Kul",
    lead: "For five days in June, I’d head to Chong-Kemin and take day trips from Karakol. To see both Song-Kul and Kel-Suu, I’d pick the week starting 24 July. If you’d like a beach break too, spend a couple of days on Lake Issyk-Kul before joining an August departure.",
    tableTitle: "Summer 2027 group departures from Bishkek",
    rows: [
      ["June", "5–11 June, 19–25 June and 30 June – 6 July."],
      ["July", "13–19 and 24–30 July."],
      ["August", "3–9 August, 20–26 August and 31 August – 6 September."],
      ["Each trip", "7 days and 6 nights. Check with me for available places before booking flights."],
    ],
    sections: [
      {
        heading: "June · Five days from Burana to Karakol",
        paragraphs: [
          "For a short trip with fixed dates, I like the route through the Chuy Valley and along the north shore of Issyk-Kul. Climb Burana Tower on day one and stay in Chong-Kemin. Next day, take a long lunch by the water in Cholpon-Ata and carry on to Karakol for the evening.",
          "Spend the third morning at the Seven Bulls rock formation in Jeti-Oguz. On day four, explore Karakol and head back to Cholpon-Ata after lunch for your last night. If the mountains are hidden in cloud, swap those two mornings around. Drive back to Bishkek on day five.",
        ],
        photo: { ...rocks, alt: "The red cliffs of the Seven Bulls at Jeti-Oguz", caption: "I’d save the clearer of the two mornings for the Seven Bulls." },
        map: juneLoop,
        mapLabel: "Five days via Chong-Kemin and Issyk-Kul",
      },
      {
        heading: "July · Choosing flights for Song-Kul and Kel-Suu",
        paragraphs: [
          "Take the 24–30 July trip. I’d arrive in Bishkek on 23 July, sleep in town and leave with the group early on the 24th for Konorchek Canyons. We spend that first evening at Song-Kul. Next we head to Tash Rabat, then on to the Kok-Kyya Valley for our third night.",
          "On the morning of 27 July we plan to walk to Kel-Suu. You need a permit to enter the border zone. Get in touch at least two weeks before departure so we can check processing times for everyone in the group. From the valley you can walk to the lake or arrange to ride on horseback in advance.",
        ],
        photo: { ...cliffs, alt: "Steep cliffs rising out of Lake Kel-Suu", caption: "Kel-Suu is our goal on day four. We sleep close to the trailhead in Kok-Kyya the night before." },
      },
      {
        heading: "August · What changes if you leave on the 31st?",
        paragraphs: [
          "If you need to be home before September, the last trip to consider ends on 26 August. On the 31 August departure, our day at Kel-Suu falls on 3 September and the drive from Naryn to Tosor on the 4th.",
          "We choose the road to Issyk-Kul based on the weather and conditions on Tosor Pass. If the crossing looks doubtful, we’ll agree on a detour. The drive may take all day. If you’d like a few lazy afternoons by the lake, I’d spend a couple of days there before joining the group.",
        ],
      },
      {
        heading: "When to fly home",
        paragraphs: [
          "We leave Karakol on the last morning and travel via Kyrchyn, reaching Bishkek in the evening. For the July example, I’d look at flights from 31 July onwards. For the 31 August departure, I’d fly on 7 September or later.",
          "We can arrange airport pickup and nights in Bishkek either side of the tour separately. Send me both flight times in local time and the number of people travelling. I’ll check which departure works and where you might want extra time.",
        ],
      },
    ],
    tip: "Check the date your plane lands in Bishkek. If you fly out on 23 July and land on the morning of the 24th, the group could already be on the road to the canyons.",
    relatedLabel: "Check dates and request a place",
    mapLabel: "See the seven-day group route on the map",
  },
  fr: {
    title: "Kirghizistan à l’été 2027 — juin, juillet ou août ?",
    description: "Les départs en 4×4 au Kirghizistan à l’été 2027. Prévoyez une semaine pour les lacs Son-Koul et Kel-Suu ou cinq jours entre Issyk-Koul et Karakol.",
    category: "Quand partir",
    alt: "Le soleil couchant se reflète dans le lac Son-Koul au pied des montagnes",
    lead: "Pour cinq jours en juin, je vous conseille la vallée de Tchon-Kemin et quelques balades au départ de Karakol. Pour voir les lacs Son-Koul et Kel-Suu, je choisirais le circuit d’une semaine qui commence le 24 juillet. Envie de profiter aussi de la plage ? Passez deux jours au bord de l’Issyk-Koul avant de rejoindre le groupe en août.",
    tableTitle: "Départs en groupe de Bichkek à l’été 2027",
    rows: [
      ["Juin", "Du 5 au 11 juin, du 19 au 25 juin et du 30 juin au 6 juillet."],
      ["Juillet", "Du 13 au 19 et du 24 au 30 juillet."],
      ["Août", "Du 3 au 9 août, du 20 au 26 août et du 31 août au 6 septembre."],
      ["Chaque circuit", "7 jours et 6 nuits. Vérifiez avec moi les places disponibles avant de réserver vos vols."],
    ],
    sections: [
      {
        heading: "Juin · Cinq jours de Bourana à Karakol",
        paragraphs: [
          "Si vos dates sont fixes, je vous propose de traverser la vallée du Tchouï et de longer la rive nord du lac Issyk-Koul. Le premier jour, montez en haut de la tour de Bourana et passez la nuit à Tchon-Kemin. Le lendemain, prenez le temps de déjeuner au bord de l’eau à Tcholpon-Ata avant de rejoindre Karakol en soirée.",
          "Le troisième matin, partez voir les rochers des Sept Taureaux à Jeti-Oguz. Le quatrième jour, flânez dans Karakol, puis reprenez la route après le déjeuner pour passer la nuit à Tcholpon-Ata. Si les nuages cachent les sommets, intervertissez les deux matinées. Le cinquième jour, rentrez à Bichkek.",
        ],
        photo: { ...rocks, alt: "Les falaises rouges des Sept Taureaux à Jeti-Oguz", caption: "Je réserverais la matinée la plus dégagée aux Sept Taureaux." },
        map: juneLoop,
        mapLabel: "Cinq jours par Tchon-Kemin et le lac Issyk-Koul",
      },
      {
        heading: "Juillet · Quels vols choisir pour voir Son-Koul et Kel-Suu ?",
        paragraphs: [
          "Prenons le circuit du 24 au 30 juillet. Je vous conseille d’arriver à Bichkek le 23 pour y dormir. Le 24, nous partons tôt pour les canyons de Konorchek et passons la soirée au bord du Son-Koul. Le lendemain, nous rejoignons Tach Rabat. La troisième nuit, nous dormons dans la vallée de Kok-Kyya.",
          "La marche vers le lac Kel-Suu est prévue le 27 juillet au matin. Il faut un permis pour entrer dans la zone frontalière. Contactez-moi au moins deux semaines avant le départ pour vérifier les délais d’obtention pour chaque voyageur. Depuis la vallée, on peut aussi rejoindre le lac à cheval en réservant à l’avance.",
        ],
        photo: { ...cliffs, alt: "Les falaises à pic au bord du lac Kel-Suu", caption: "Pour rejoindre Kel-Suu le quatrième jour, nous dormons la veille à Kok-Kyya, près du départ du sentier." },
      },
      {
        heading: "Août · Qu’est-ce qui change avec le départ du 31 ?",
        paragraphs: [
          "Si vous devez rentrer avant septembre, le dernier circuit qui vous convient se termine le 26 août. En partant le 31 août, vous irez à Kel-Suu le 3 septembre et ferez le trajet de Naryn à Tosor le 4.",
          "Nous choisirons la route vers Issyk-Koul en fonction de la météo et de l’état du col de Tosor. Si le passage est incertain, nous conviendrons d’un détour. Le trajet peut prendre la journée. Si vous tenez à profiter de la plage, je vous conseille de passer quelques jours au bord du lac avant de rejoindre le groupe.",
        ],
      },
      {
        heading: "Quel jour prévoir le vol retour ?",
        paragraphs: [
          "Le dernier matin, nous quittons Karakol et passons par Kyrchyn avant de rejoindre Bichkek en soirée. Dans notre exemple de juillet, je chercherais un vol à partir du 31 juillet. Pour le départ du 31 août, prévoyez un retour à partir du 7 septembre.",
          "Nous pouvons organiser séparément l’accueil à l’aéroport et les nuits à Bichkek avant et après le circuit. Indiquez-moi les heures locales de vos vols et le nombre de voyageurs. Je vous dirai quel départ convient le mieux et où prévoir une marge.",
        ],
      },
    ],
    tip: "Vérifiez la date d’atterrissage à Bichkek. Si vous décollez le 23 juillet et arrivez le 24 au matin, le groupe risque d’être déjà en route pour les canyons.",
    relatedLabel: "Voir les dates et demander une place",
    mapLabel: "Voir le circuit de sept jours sur la carte",
  },
  it: {
    title: "Kirghizistan nell’estate 2027 — giugno, luglio o agosto?",
    description: "Partenze in fuoristrada in Kirghizistan per l’estate 2027. Una settimana tra Song-Kul e Kel-Suu o cinque giorni tra il lago Issyk-Kul e Karakol.",
    category: "Quando partire",
    alt: "Il sole al tramonto si riflette sul lago Song-Kul ai piedi delle montagne",
    lead: "Se hai cinque giorni a giugno, ti consiglio la valle di Chong-Kemin e qualche escursione da Karakol. Per vedere sia il Song-Kul sia il Kel-Suu sceglierei il tour di una settimana in partenza il 24 luglio. Se vuoi goderti anche la spiaggia, fermati un paio di giorni sull’Issyk-Kul prima di unirti al gruppo ad agosto.",
    tableTitle: "Partenze di gruppo da Bishkek per l’estate 2027",
    rows: [
      ["Giugno", "Dal 5 all’11 giugno, dal 19 al 25 giugno e dal 30 giugno al 6 luglio."],
      ["Luglio", "Dal 13 al 19 e dal 24 al 30 luglio."],
      ["Agosto", "Dal 3 al 9 agosto, dal 20 al 26 agosto e dal 31 agosto al 6 settembre."],
      ["Ogni tour", "7 giorni e 6 notti. Prima di prenotare i voli, chiedimi conferma dei posti disponibili."],
    ],
    sections: [
      {
        heading: "Giugno · Cinque giorni da Burana a Karakol",
        paragraphs: [
          "Se le date sono fisse, ti suggerisco di attraversare la valle del Chuy e seguire la sponda nord del lago Issyk-Kul. Il primo giorno sali sulla torre di Burana e dormi a Chong-Kemin. Il secondo, concediti un pranzo senza fretta sul lago a Cholpon-Ata e raggiungi Karakol in serata.",
          "La terza mattina vai a vedere le rocce dei Sette Tori a Jeti-Oguz. Il quarto giorno passeggia per Karakol e dopo pranzo riparti per Cholpon-Ata, dove passerai l’ultima notte. Se le nuvole coprono le cime, inverti il programma delle due mattine. Il quinto giorno rientra a Bishkek.",
        ],
        photo: { ...rocks, alt: "Le pareti di roccia rossa dei Sette Tori a Jeti-Oguz", caption: "Sceglierei la mattina più limpida per andare a vedere i Sette Tori." },
        map: juneLoop,
        mapLabel: "Cinque giorni passando per Chong-Kemin e Issyk-Kul",
      },
      {
        heading: "Luglio · Quali voli scegliere per Song-Kul e Kel-Suu?",
        paragraphs: [
          "Prendiamo il tour dal 24 al 30 luglio. Ti consiglio di arrivare a Bishkek il 23 e dormire in città. Il 24 partiamo presto per i canyon di Konorchek e passiamo la serata sul lago Song-Kul. Il giorno dopo raggiungiamo Tash Rabat e la terza notte dormiamo nella valle di Kok-Kyya.",
          "La camminata fino al lago Kel-Suu è prevista per la mattina del 27 luglio. Per entrare nella zona di confine serve un permesso. Scrivimi almeno due settimane prima della partenza per verificare i tempi di rilascio per ogni partecipante. Dalla valle si può raggiungere il lago anche a cavallo, prenotando in anticipo.",
        ],
        photo: { ...cliffs, alt: "Le pareti rocciose a strapiombo sul lago Kel-Suu", caption: "Il quarto giorno raggiungiamo Kel-Suu. La sera prima dormiamo a Kok-Kyya, vicino all’inizio del sentiero." },
      },
      {
        heading: "Agosto · Cosa cambia se parti il 31?",
        paragraphs: [
          "Se devi essere a casa prima di settembre, l’ultimo tour utile termina il 26 agosto. Con la partenza del 31 agosto, la visita a Kel-Suu cade il 3 settembre e il trasferimento da Naryn a Tosor il giorno successivo.",
          "Scegliamo la strada per Issyk-Kul in base al meteo e alle condizioni del passo Tosor. Se il transito è incerto, concordiamo un percorso alternativo. Il viaggio può richiedere l’intera giornata. Se vuoi goderti la spiaggia, ti suggerisco di passare un paio di giorni sul lago prima di unirti al gruppo.",
        ],
      },
      {
        heading: "Quando conviene prenotare il volo di ritorno?",
        paragraphs: [
          "L’ultimo giorno partiamo da Karakol, passiamo per Kyrchyn e torniamo a Bishkek in serata. Per l’esempio di luglio cercherei un volo dal 31 luglio in poi. Se parti il 31 agosto, scegli un volo dal 7 settembre in poi.",
          "Possiamo organizzare a parte l’accoglienza in aeroporto e le notti a Bishkek prima e dopo il tour. Mandami gli orari locali dei voli e il numero di partecipanti. Ti dirò quale partenza si adatta meglio al viaggio e dove lasciare un po’ di margine.",
        ],
      },
    ],
    tip: "Controlla la data di atterraggio a Bishkek. Se decolli il 23 luglio e arrivi la mattina del 24, il gruppo potrebbe già essere in viaggio verso i canyon.",
    relatedLabel: "Vedi le date e richiedi un posto",
    mapLabel: "Vedi sulla mappa i sette giorni con il gruppo",
  },
};
