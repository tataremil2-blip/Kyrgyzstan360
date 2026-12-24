import type { TravelGuide } from "./travel-guides";

const road = { src: "/field/flock-on-the-road.webp", position: "50% 50%" };
const trail = { src: "/field/trail-in-the-mist.webp", position: "50% 65%" };

export const safetyGuide: TravelGuide = {
  slug: "kyrgyzstan-travel-safety",
  published: "2026-12-23",
  updated: "2026-12-24",
  image: "/journeys/12-days/mountain-rain.jpeg",
  imagePosition: "50% 52%",
  map: "/map?stops=bishkek,alaarcha,bishkek",
  related: "/guides/hiking-in-kyrgyzstan",
  sources: [
    { label: "МЧС КР · 112", href: "https://www.mchs.gov.kg/ru/" },
    { label: "МЧС КР · В горах", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-toodo-zhuruu-koopsuzduk-erezhesin-saktaily3183/" },
    { label: "МЧС КР · На дороге", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-zhol-kyrsygyna-kubo-bolsonuz-kimdir-biroonun-omurun-saktap-kalyshynyz-mumkun/" },
    { label: "Кыргызгидромет", href: "https://www.meteo.kg/" },
    { label: "Ала-Арча · Trails", href: "https://alaarchapark.com/trails" },
    { label: "France Diplomatie", href: "https://www.diplomatie.gouv.fr/fr/information-par-pays/kirghizstan/conseils-aux-voyageurs-securite" },
    { label: "Viaggiare Sicuri", href: "https://www.viaggiaresicuri.it/find-country/country/KGZ" },
    { label: "UK FCDO", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
    { label: "National Park Service · Trip planning", href: "https://www.nps.gov/subjects/healthandsafety/trip-planning-guide.htm" },
  ],
  inquiry: {
    ru: {
      label: "Обсудить запасной маршрут с Эмилем",
      context: "Планирую самостоятельную поездку по Кыргызстану. Помогите оценить время в дороге и на тропах, выбрать места для остановок и запасной маршрут на случай плохой погоды.",
    },
    en: {
      label: "Plan an alternative with Emil",
      context: "I’m planning an independent trip in Kyrgyzstan. Could you help me check driving and walking times, pick overnight stops and work out a backup route for bad weather?",
    },
    fr: {
      label: "Préparer un itinéraire de repli avec Emil",
      context: "Je prépare un voyage en autonomie au Kirghizistan. Pouvez-vous m’aider à estimer les temps de trajet et de marche, à choisir mes étapes et à prévoir une solution de repli en cas de mauvais temps ?",
    },
    it: {
      label: "Pianifica un’alternativa con Emil",
      context: "Sto organizzando un viaggio in autonomia in Kirghizistan. Mi aiuti a calcolare i tempi in auto e a piedi, scegliere le soste e preparare un itinerario alternativo in caso di maltempo?",
    },
  },
  ru: {
    title: "Безопасно ли путешествовать по Кыргызстану самостоятельно?",
    description: "Что учитывать в Бишкеке, на горных дорогах и тропах. Как решить, когда повернуть назад, кому оставить план и что сообщить диспетчеру 112.",
    category: "Безопасность в поездке",
    alt: "Дождь над зелёной горной долиной в Кыргызстане",
    lead: "По Кыргызстану можно путешествовать самостоятельно. Я бы начал с двух вопросов. Сколько светлого времени останется к концу переезда? Кто знает, где вас искать, если в горах пропадёт связь? Ответы часто меняют даже план на один день из Бишкека.",
    tableTitle: "Когда я меняю планы",
    rows: [
      ["Поздний прилёт", "Заказываю встречу и ночую в городе. В горы выезжаю утром."],
      ["Горная дорога закрыта", "Останавливаюсь до закрытого участка и уточняю проезд у дорожных служб."],
      ["Туман на тропе", "Откладываю выход. Проверяю предупреждения МЧС для этого района."],
      ["Экстренная ситуация", "В Кыргызстане звоните 112. Назовите место, что случилось и скольким людям нужна помощь."],
    ],
    sections: [
      {
        heading: "Бишкек. Вечерний прилёт и прогулка по городу",
        paragraphs: [
          "Закажите такси заранее или договоритесь о встрече через отель. Получите номер машины и контакт водителя. Если у выхода вас встречает другой человек, сначала перезвоните тому, с кем договаривались.",
          "На Ошском базаре бывают карманные кражи. Держите сумку застёгнутой перед собой. Если нужно посмотреть маршрут, отойдите от толпы. Обходите демонстрации и следуйте указаниям местных служб.",
        ],
      },
      {
        heading: "На дороге. Что убрать из плана, если вы опаздываете",
        paragraphs: [
          "На загородных дорогах встречаются плохо освещённые участки, а повреждения покрытия не всегда обозначены. Я бы ещё утром выбрал населённый пункт, где можно остановиться на ночь раньше намеченного.",
          "Допустим, после обеда осталось три часа до темноты, а навигатор показывает три часа за рулём. На заправку, ремонт дороги или отару времени уже нет. Я бы отменил заезд на смотровую и уточнил ночлег поближе. Если дорога перекрыта, не объезжайте ограждение по следу другой машины.",
        ],
        photo: { ...road, alt: "Отара овец заняла горную дорогу", caption: "Даже короткая остановка меняет время прибытия. Дальнюю часть пути лучше пройти засветло." },
      },
      {
        heading: "Ала-Арча. Когда оставить водопад на другой день",
        paragraphs: [
          "Карта ниже показывает дорогу из Бишкека в парк и обратно. На тропу до водопада Ак-Сай и обратно отдельно закладывают 4–6 часов. Если к началу тропы приехали за три часа до заката, я бы отложил водопад.",
          "Проверьте прогноз Кыргызгидромета и предупреждения МЧС именно для горного района. В туман не выходите. Идите с напарником, на незнакомом сложном участке возьмите местного гида. Заранее договоритесь, в какой час повернёте назад, даже если ещё не дошли до цели.",
        ],
        photo: { ...trail, alt: "Двое путешественников спускаются по тропе в тумане", caption: "Видимость в ущелье может сильно отличаться от той, что была утром в городе." },
      },
      {
        heading: "Кому оставить маршрут до выхода из зоны связи",
        paragraphs: [
          "Выберите человека, который сможет поднять тревогу. Передайте ему карту тропы, место стоянки, состав группы и время следующего сообщения. Вот пример для хозяина гостевого дома в Бишкеке, если он согласился быть на связи.",
          "«Нас двое. Идём от стоянки в Ала-Арче к водопаду Ак-Сай и назад той же тропой. Отправляю точку стоянки и номер машины. Напишем до 17 часов по Бишкеку. Если к этому времени нет сообщения и мы не отвечаем, позвоните 112 и передайте наш маршрут».",
          "Подберите время под свой выход и сообщите, когда вернулись. В отдалённых ущельях связи может не быть. До поездки уточните у страховщика, покрывает ли полис поиск, спасение и эвакуацию на высоте вашего маршрута.",
        ],
      },
      {
        heading: "Что сказать диспетчеру 112",
        paragraphs: [
          "При непосредственной опасности звоните сразу. Сначала назовите место. На трассе помогут направление движения и километровый знак, в горах — название ущелья, тропа и ближайший ориентир. Если видите свои координаты, продиктуйте их. Объясните, что случилось, сколько пострадавших и как вам перезвонить. Следуйте указаниям диспетчера.",
          "Форма ниже предназначена для планирования будущей поездки. За экстренной помощью обращайтесь напрямую в службу 112.",
        ],
      },
    ],
    tip: "Накануне выезда ещё раз откройте рекомендации для путешественников от МИД вашей страны. Если предупреждение касается вашего маршрута, пересмотрите именно этот участок до бронирования.",
    mapLabel: "Дорога в Ала-Арчу и обратно",
    relatedLabel: "Сравнить три пеших маршрута",
  },
  en: {
    title: "Is Kyrgyzstan safe for independent travel?",
    description: "Practical safety tips for Bishkek, mountain roads and hiking trails. When to turn back, who to leave your route with and what to tell the 112 operator.",
    category: "Travel safety",
    alt: "Rain falling over a green mountain valley in Kyrgyzstan",
    lead: "You can travel independently in Kyrgyzstan. I’d start with two questions. How much daylight will you have left at the end of the drive? Who will know where to look for you if you lose phone reception? The answers can change even a day trip from Bishkek.",
    tableTitle: "When I’d change the plan",
    rows: [
      ["Late flight", "Arrange a pickup, sleep in town and head into the mountains in the morning."],
      ["Road closed", "Stop before the closure and check with the road authorities."],
      ["Fog on the trail", "Postpone the walk. Check official warnings for the area."],
      ["Emergency", "In Kyrgyzstan call 112. Give your location, what happened and how many people need help."],
    ],
    sections: [
      {
        heading: "Bishkek after dark and at the bazaar",
        paragraphs: [
          "Pre-book a taxi or ask your hotel to arrange a pickup. Get the registration number and the driver’s contact details. If someone else meets you at the airport, call the original contact before getting in.",
          "Pickpockets target visitors at Osh Bazaar. Keep your bag zipped in front of you and step out of the crowd to check directions. Avoid demonstrations and follow instructions from local authorities.",
        ],
      },
      {
        heading: "What to cut when the drive runs late",
        paragraphs: [
          "Many roads outside town are poorly lit and damage to the road surface can be hard to spot. Before setting off, pick a town along the way where you could spend the night if you fall behind.",
          "Say you finish lunch with three hours of daylight left and your navigation app shows a three-hour drive. That leaves no margin for fuel, roadworks or a flock of sheep. I’d skip the viewpoint and call ahead for a room closer by. If the road is closed, don’t follow tyre tracks around a barrier.",
        ],
        photo: { ...road, alt: "A flock of sheep filling a mountain road", caption: "An unplanned stop can cost you the last of the light. I’d tackle the longest stretch early." },
      },
      {
        heading: "Ala-Archa and the decision to turn back",
        paragraphs: [
          "The map here covers the drive from Bishkek to the park and back. Allow another 4–6 hours to walk to Ak-Sai waterfall and return. If you reach the trailhead three hours before sunset, I’d save the waterfall for a different day.",
          "Check the mountain forecast from Kyrgyzhydromet and local warnings from the Ministry of Emergency Situations. Postpone the walk in fog. Hike with a companion and take a local guide on difficult, unfamiliar terrain. Agree on a time to turn back even if you haven’t reached your goal.",
        ],
        photo: { ...trail, alt: "Two hikers descending a misty trail", caption: "A clear morning in town tells you little about visibility higher up the valley." },
      },
      {
        heading: "Who will notice if you’re overdue?",
        paragraphs: [
          "Choose someone who can raise the alarm. Share the trail map, parking spot, names of everyone in the group and your next check-in time. Here’s a message for a guesthouse host in Bishkek who has agreed to help.",
          "“There are two of us. We’re walking from the car park in Ala-Archa to Ak-Sai waterfall and back the same way. I’m sending our parking location and number plate. We’ll message by 5 pm Bishkek time. If we haven’t checked in by then and you can’t reach us, please call 112 and give them our route.”",
          "Set a time that fits your own walk and confirm your return. Phone coverage can disappear in remote valleys. Before the trip ask your insurer whether search, rescue and evacuation are covered at the highest point you plan to reach.",
        ],
      },
      {
        heading: "What to tell the 112 operator",
        paragraphs: [
          "If anyone is in immediate danger, call straight away. Give your location first. On a road, mention the direction of travel and kilometre marker. On a trail, give the valley name, path and nearest landmark. Read out your coordinates if you have them. Explain what happened, how many people are hurt and how to call you back. Follow the operator’s instructions.",
          "The form below is for planning a future trip. For emergency assistance in Kyrgyzstan, call 112 directly.",
        ],
      },
    ],
    tip: "Check your own government’s travel advice again just before you set off. If a warning covers part of your route, review that leg before committing to a booking.",
    mapLabel: "See the drive to Ala-Archa and back",
    relatedLabel: "Compare three hiking routes",
  },
  fr: {
    title: "Est-il sûr de voyager en autonomie au Kirghizistan ?",
    description: "Sécurité à Bichkek, sur les routes et en randonnée. Quand faire demi-tour, à qui confier son itinéraire et que dire aux secours en appelant le 112.",
    category: "Sécurité en voyage",
    alt: "La pluie tombe sur une vallée verdoyante du Kirghizistan",
    lead: "On peut découvrir le Kirghizistan en autonomie. Je commencerais par deux questions. Combien de temps restera-t-il avant la nuit à l’arrivée ? Qui saura où vous chercher si le téléphone ne capte plus ? Même pour une journée au départ de Bichkek, les réponses peuvent changer le programme.",
    tableTitle: "Quand changer de programme",
    rows: [
      ["Arrivée tardive", "Réservez le transfert, dormez en ville et partez en montagne le matin."],
      ["Route fermée", "Arrêtez-vous avant le barrage et renseignez-vous auprès des services routiers."],
      ["Brouillard sur le sentier", "Reportez la sortie et consultez les alertes officielles du secteur."],
      ["Urgence", "Au Kirghizistan, appelez le 112. Précisez le lieu, les faits et le nombre de personnes à secourir."],
    ],
    sections: [
      {
        heading: "Bichkek le soir et au bazar",
        paragraphs: [
          "Réservez un taxi à l’avance ou demandez à votre hôtel d’organiser le transfert. Notez l’immatriculation et le numéro du chauffeur. Si une autre personne vous accueille à l’aéroport, rappelez votre contact initial avant de monter en voiture.",
          "Des pickpockets ciblent les voyageurs au bazar d’Och. Gardez votre sac fermé devant vous et écartez-vous de la foule pour consulter votre itinéraire. Évitez les manifestations et suivez les consignes des autorités locales.",
        ],
      },
      {
        heading: "Quelle étape raccourcir si vous prenez du retard ?",
        paragraphs: [
          "Hors des villes, l’éclairage est souvent insuffisant et les dégradations de la chaussée sont parfois difficiles à repérer. Le matin, je choisirais une localité en chemin où dormir en cas de retard.",
          "Au sortir du déjeuner, il reste trois heures de jour et le GPS annonce trois heures de conduite. Le plein, des travaux ou un troupeau suffiront à vous faire rouler de nuit. Je renoncerais au détour par le belvédère et chercherais une chambre plus proche. Sur une route fermée, ne suivez pas les traces de pneus qui contournent une barrière.",
        ],
        photo: { ...road, alt: "Un troupeau de moutons occupe la route de montagne", caption: "Un arrêt imprévu peut vous faire perdre les dernières heures de jour. Je partirais tôt pour la plus longue étape." },
      },
      {
        heading: "Ala-Archa. Quand remettre la cascade à un autre jour ?",
        paragraphs: [
          "La carte indique le trajet aller-retour en voiture entre Bichkek et le parc. Ajoutez 4 à 6 heures de marche pour rejoindre la cascade d’Ak-Saï et revenir. S’il ne reste que trois heures avant la nuit au départ du sentier, je reporterais la randonnée.",
          "Consultez les prévisions de Kyrgyzhydromet en montagne et les alertes du ministère des Situations d’urgence. Renoncez à partir dans le brouillard. Partez à plusieurs et faites appel à un guide local en terrain difficile et inconnu. Fixez une heure pour faire demi-tour, même si vous n’avez pas atteint votre objectif.",
        ],
        photo: { ...trail, alt: "Deux marcheurs descendent un sentier dans la brume", caption: "Un ciel dégagé en ville le matin ne garantit pas une bonne visibilité dans la vallée." },
      },
      {
        heading: "Qui s’inquiétera si vous tardez à rentrer ?",
        paragraphs: [
          "Confiez à une personne capable de donner l’alerte le tracé du sentier, le lieu de stationnement, les noms des marcheurs et l’heure du prochain message. Voici un exemple pour votre hôte à Bichkek, après avoir obtenu son accord.",
          "« Nous sommes deux. Nous partons du parking d’Ala-Archa pour la cascade d’Ak-Saï, avec retour par le même sentier. Je vous envoie la position du parking et l’immatriculation. Nous vous écrirons avant 17 h, heure de Bichkek. Sans nouvelles à cette heure et si vous n’arrivez pas à nous joindre, appelez le 112 et transmettez notre itinéraire. »",
          "Adaptez l’horaire à votre sortie et prévenez dès votre retour. Le réseau peut manquer dans les vallées isolées. Vérifiez auprès de votre assureur que les recherches, les secours et l’évacuation sont couverts à l’altitude maximale prévue.",
        ],
      },
      {
        heading: "Que dire au 112 ?",
        paragraphs: [
          "En cas de danger immédiat, appelez sans attendre. Donnez d’abord votre position. Sur la route, indiquez le sens de circulation et la borne kilométrique. En montagne, précisez la vallée, le sentier et le repère le plus proche. Si vous avez vos coordonnées GPS, dictez-les. Décrivez les faits, le nombre de blessés et donnez un numéro de rappel. Suivez les consignes des secours.",
          "Le formulaire ci-dessous sert à préparer un futur voyage. Pour une urgence au Kirghizistan, appelez directement le 112.",
        ],
      },
    ],
    tip: "Consultez de nouveau les conseils aux voyageurs de votre pays juste avant le départ. Si une alerte concerne une partie du circuit, réexaminez cette étape avant de réserver.",
    mapLabel: "Trajet aller-retour vers Ala-Archa",
    relatedLabel: "Comparer trois randonnées",
  },
  it: {
    title: "È sicuro viaggiare in Kirghizistan in autonomia?",
    description: "Sicurezza a Bishkek, sulle strade di montagna e sui sentieri. Quando tornare indietro, a chi lasciare il percorso e cosa dire a chi risponde al 112.",
    category: "Sicurezza in viaggio",
    alt: "Pioggia su una valle verde tra le montagne del Kirghizistan",
    lead: "Si può viaggiare in Kirghizistan in autonomia. Partirei da due domande. Quante ore di luce ti resteranno dopo il tragitto in auto? Chi saprà dove cercarti se il telefono non prende? Le risposte possono cambiare anche il programma di una giornata da Bishkek.",
    tableTitle: "Quando cambiare programma",
    rows: [
      ["Arrivo in tarda serata", "Prenota il trasferimento, dormi in città e parti per la montagna al mattino."],
      ["Strada chiusa", "Fermati prima dello sbarramento e chiedi informazioni alle autorità stradali."],
      ["Nebbia sul sentiero", "Rimanda l’uscita e controlla le allerte ufficiali per la zona."],
      ["Emergenza", "In Kirghizistan chiama il 112. Indica il luogo, cosa è successo e quante persone hanno bisogno di aiuto."],
    ],
    sections: [
      {
        heading: "Bishkek di sera e al bazar",
        paragraphs: [
          "Prenota un taxi in anticipo o chiedi all’hotel di organizzare il trasferimento. Fatti dare la targa e il contatto dell’autista. Se in aeroporto si presenta un’altra persona, richiama chi ha organizzato il servizio prima di salire.",
          "Al bazar di Osh i borseggiatori prendono di mira i visitatori. Tieni la borsa chiusa davanti a te e spostati fuori dalla folla per controllare la mappa. Evita le manifestazioni e segui le indicazioni delle autorità locali.",
        ],
      },
      {
        heading: "A cosa rinunciare se sei in ritardo sulla strada",
        paragraphs: [
          "Fuori città molte strade sono poco illuminate e i danni al fondo stradale si vedono a fatica. Al mattino sceglierei anche un paese dove fermarmi a dormire prima della meta in caso di ritardo.",
          "Immagina di finire il pranzo con tre ore di luce davanti e il navigatore che indica tre ore di guida. Basta una sosta per il pieno, un cantiere o un gregge per arrivare al buio. Salterei la deviazione al belvedere e cercherei una camera più vicina. Se la strada è chiusa, evita di seguire le tracce di chi ha aggirato la barriera.",
        ],
        photo: { ...road, alt: "Un gregge di pecore occupa la strada di montagna", caption: "Una sosta imprevista può costarti l’ultima luce del giorno. Affronterei la tappa più lunga di buon mattino." },
      },
      {
        heading: "Ala-Archa. Quando rimandare la salita alla cascata?",
        paragraphs: [
          "La mappa mostra l’andata e il ritorno in auto da Bishkek al parco. Aggiungi 4–6 ore a piedi per raggiungere la cascata di Ak-Sai e tornare al punto di partenza. Se all’inizio del sentiero mancano tre ore al tramonto, rimanderei l’escursione.",
          "Controlla le previsioni in montagna di Kyrgyzhydromet e le allerte del Ministero delle situazioni di emergenza. Rinvia l’uscita in caso di nebbia. Cammina in compagnia e affidati a una guida locale sui tratti difficili che non conosci. Decidete prima a che ora tornare indietro, anche se la meta è ancora lontana.",
        ],
        photo: { ...trail, alt: "Due escursionisti scendono lungo un sentiero nella nebbia", caption: "Il cielo sereno in città al mattino dice poco sulla visibilità più in alto nella valle." },
      },
      {
        heading: "Chi si accorgerà di un ritardo al rientro?",
        paragraphs: [
          "Lascia a una persona che possa dare l’allarme la mappa del sentiero, la posizione dell’auto, i nomi dei partecipanti e l’ora del prossimo messaggio. Ecco un esempio per chi ti ospita a Bishkek, dopo aver chiesto la sua disponibilità.",
          "«Siamo in due. Partiamo dal parcheggio di Ala-Archa per la cascata di Ak-Sai e torniamo sullo stesso sentiero. Ti mando la posizione del parcheggio e la targa. Ti scriveremo entro le 17, ora di Bishkek. Se a quell’ora non hai notizie e non riesci a contattarci, chiama il 112 e comunica il nostro percorso».",
          "Scegli un orario adatto alla tua uscita e avvisa al rientro. Nelle valli più isolate il telefono può perdere il segnale. Prima del viaggio chiedi all’assicurazione se copre ricerca, soccorso ed evacuazione alla quota massima prevista.",
        ],
      },
      {
        heading: "Cosa dire al 112",
        paragraphs: [
          "In caso di pericolo immediato chiama subito. Indica prima di tutto dove ti trovi. Su strada specifica la direzione di marcia e il chilometro. In montagna indica la valle, il sentiero e il punto di riferimento più vicino. Se hai le coordinate GPS, dettale. Spiega cosa è successo, quante persone sono ferite e a quale numero possono richiamarti. Segui le indicazioni dell’operatore.",
          "Il modulo qui sotto serve a organizzare un viaggio futuro. Per le emergenze in Kirghizistan chiama direttamente il 112.",
        ],
      },
    ],
    tip: "Prima di partire, rileggi gli avvisi di viaggio del tuo Paese. Se un’allerta riguarda un tratto dell’itinerario, rivedi quella tappa prima di prenotare.",
    mapLabel: "Da Bishkek ad Ala-Archa e ritorno",
    relatedLabel: "Confronta tre escursioni",
  },
};
