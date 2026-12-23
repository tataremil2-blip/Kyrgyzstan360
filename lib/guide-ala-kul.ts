import type { TravelGuide } from "./travel-guides";

const arashanYurts = {
  src: "/map-photos/97383962.jpg",
  position: "50% 55%",
  credit: {
    name: "Adam Harangozó",
    url: "https://commons.wikimedia.org/wiki/File:Yurts_in_Altyn_Arashan,_Kyrgyzstan.jpg",
    license: "CC BY-SA 4.0",
    terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const alaKulGuide: TravelGuide = {
  slug: "ala-kul-trek-karakol",
  published: "2026-12-23",
  updated: "2026-12-23",
  image: "/map-photos/24275046.jpg",
  imagePosition: "50% 42%",
  credit: {
    name: "Malcolm Manners",
    url: "https://commons.wikimedia.org/wiki/File:Karakol_River_Canyon_(2563555477).jpg",
    license: "CC BY 2.0",
    terms: "https://creativecommons.org/licenses/by/2.0/",
  },
  map: "/map?place=karakol",
  related: "/guides/altyn-arashan-from-karakol",
  inquiry: {
    ru: {
      label: "Обсудить поход на Ала-Куль",
      context: "Хотим пройти из Каракольского ущелья через Ала-Куль в Алтын-Арашан. Помогите оценить маршрут для нашей группы и подобрать горного гида, ночёвки и трансферы на наши даты.",
    },
    en: {
      label: "Ask Emil about the Ala-Kul trek",
      context: "We’d like to trek from Karakol Gorge to Altyn Arashan via Ala-Kul. Would the crossing suit our group? Please suggest options for a mountain guide, overnight stays and transfers on our dates.",
    },
    fr: {
      label: "Parler du trek à Ala-Kul avec Emil",
      context: "Nous aimerions rejoindre Altyn Arashan depuis les gorges de Karakol en passant par le lac Ala-Kul. Cette traversée convient-elle à notre groupe ? Quelles sont les possibilités pour le guide, les nuitées et les transferts à nos dates ?",
    },
    it: {
      label: "Chiedi a Emil del trekking ad Ala-Kul",
      context: "Vorremmo raggiungere Altyn Arashan dalla gola di Karakol passando per il lago Ala-Kul. La traversata è adatta al nostro gruppo? Quali sono le opzioni per la guida, i pernottamenti e i trasferimenti nelle nostre date?",
    },
  },
  sources: [
    { label: "Destination Karakol · Ala-Kul", href: "https://destinationkarakol.com/tours/hiking-trekking/the-pearl-ala-kul-lake/" },
    { label: "Visit Karakol · Sirota – Keldike – Altyn Arashan", href: "https://visitkarakol.com/4_days_ala-kol_tour" },
    { label: "CBT Karakol · FAQ", href: "https://www.cbtkarakol.com/faq" },
    { label: "МЧС КР · Mountain safety", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-toodo-zhuruu-koopsuzduk-erezhesin-saktaily3183/" },
    { label: "FCDO · Trekking in Kyrgyzstan", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security#outdoor-activities-and-adventure-tourism" },
  ],
  ru: {
    title: "Поход на Ала-Куль из Каракола за четыре дня",
    category: "Пешие маршруты",
    description: "Переход из Каракольского ущелья через озеро Ала-Куль в Алтын-Арашан. Где ночевать, сколько идти в день перевала и когда выбрать маршрут пониже.",
    alt: "Лесистые склоны Каракольского ущелья и заснеженные вершины вдали",
    lead: "Если вы мечтаете увидеть с высоты бирюзовое озеро и ледник на дальнем берегу, оставьте четыре дня на переход через Ала-Куль. Мне нравится заканчивать его в Алтын-Арашане. После двух ночей в горах можно отложить рюкзак и провести вечер у горячих источников.",
    tableTitle: "Четыре дня и три ночи",
    rows: [
      ["День 1", "Заброска в Каракольское ущелье и подъём к стоянке «Сирота»."],
      ["День 2", "Озеро Ала-Куль на высоте около 3 530 м, перевал около 3 860 м и ночёвка в долине Кельдике."],
      ["День 3", "Спуск в Алтын-Арашан, примерно 3–4 часа пешком. Ночёвка в долине."],
      ["День 4", "Выход в сторону Ак-Суу и возвращение на машине в Каракол."],
    ],
    sections: [
      {
        heading: "Можно ли доехать до озера на горном такси?",
        paragraphs: [
          "Горное такси со стороны Ак-Суу идёт к источникам в Алтын-Арашане. Оттуда до вида на озеро ещё предстоит подняться по долине Кельдике на высокий перевал. Если в запасе один день и хочется погулять у реки, я бы выбрал поездку к источникам и оставил озеро на другой раз.",
          "Для сквозного похода я начинаю с другой стороны, из Каракольского ущелья. Уточните у водителя, до какого моста он сможет довезти группу. От этого зависит, сколько часов вы будете идти до первой ночёвки. Обратный трансфер согласуйте отдельно. Вас нужно будет забрать со стороны Ак-Суу.",
        ],
      },
      {
        heading: "Почему на перевал я оставляю целый день",
        paragraphs: [
          "От «Сироты» до берега обычно закладывают 2–3 часа на подъём. Там легко увлечься фотографиями. Но в этот день впереди ещё подъём над озером и спуск на другую сторону хребта. Для всего перехода от «Сироты» до Кельдике местные гиды указывают 5–7 часов ходьбы. На привалы и темп группы оставьте запас.",
          "Я бы заранее договорился о второй ночёвке в Кельдике. Тогда в день перевала не придётся торопиться к ужину в Алтын-Арашане. До источников остаётся ещё несколько часов спуска, которые мы отводим на третье утро.",
        ],
      },
      {
        heading: "Где ночевать и что взять с собой",
        paragraphs: [
          "У «Сироты» летом можно уточнить наличие мест в юрте и заказать еду. Для Кельдике в этом варианте нужна палатка. Ещё в Караколе выясните, кто несёт палатку, коврики, спальники и продукты. Место в юрте на первую ночь решает только часть вопроса.",
          "В Алтын-Арашане на третью ночь можно запросить юрту или гостевой дом. До выхода уточните, где и когда вас заберут на четвёртый день. На связь в горах рассчитывать не стоит.",
        ],
        photo: {
          ...arashanYurts,
          alt: "Белые юрты на лугу в долине Алтын-Арашан",
          caption: "Алтын-Арашан на третий день похода. Здесь уже можно договориться о ночлеге рядом с источниками.",
        },
        map: "/map?place=altyn-arashan",
        mapLabel: "Найти Алтын-Арашан на карте",
      },
      {
        heading: "Когда идти и когда менять план",
        paragraphs: [
          "Для начала я бы посмотрел даты в июле или августе и отдельно заложил время на акклиматизацию до старта. Даже летом наверху бывает снег. Накануне спросите у местного горного гида, когда в последний раз прошли перевал и что сейчас со спуском в Кельдике.",
          "Если прошёл сильный снегопад, стоит туман или гид советует отложить переход, перенесите поход. Когда погода позволяет гулять ниже, можно отдельно съездить в Алтын-Арашан. В горы идите с группой, оставьте близким маршрут и время возвращения. Проверьте, что страховка покрывает поход на высоте перевала.",
        ],
      },
      {
        heading: "Подойдёт ли переход вашей группе?",
        paragraphs: [
          "Если это ваш первый многодневный поход на такой высоте или у участников разный опыт, напишите мне до бронирования. Укажите даты, сколько вас, как долго вы уже ходили с рюкзаком и на какой высоте ночевали. Так я смогу предложить подходящий вариант. Услуги гида, заброску и места на ночь нужно согласовать на ваши даты.",
        ],
      },
    ],
    tip: "Оставьте вечер после возвращения в Каракол свободным. Я бы спокойно поужинал в городе, а дальний переезд вдоль Иссык-Куля запланировал на следующее утро.",
    relatedLabel: "К источникам без перевала",
    mapLabel: "Каракол на карте",
  },
  en: {
    title: "Ala-Kul trek from Karakol to Altyn Arashan in 4 days",
    category: "Trekking",
    description: "Plan a four-day trek to Ala-Kul Lake in Kyrgyzstan. Compare the pass crossing with a ride to the hot springs, choose camps and allow time for the descent.",
    alt: "Forested slopes of Karakol Gorge with snowy peaks in the distance",
    lead: "For that view of a turquoise lake with a glacier at the far end, I’d set aside four days to cross Ala-Kul Pass. I like finishing in Altyn Arashan. After two nights up in the mountains, you can put down your pack and spend an evening at the hot springs.",
    tableTitle: "Four days, three nights",
    rows: [
      ["Day 1", "Transfer into Karakol Gorge and hike up to Sirota camp."],
      ["Day 2", "Ala-Kul Lake at about 3,530 m, the pass at roughly 3,860 m and a night in the Keldike Valley."],
      ["Day 3", "Allow about 3–4 hours to walk down to Altyn Arashan. Stay overnight in the valley."],
      ["Day 4", "Walk down towards Ak-Suu and meet your driver for the ride back to Karakol."],
    ],
    sections: [
      {
        heading: "Can a mountain taxi take you to Ala-Kul Lake?",
        paragraphs: [
          "The mountain taxi from Ak-Suu takes you to the hot springs in Altyn Arashan. From there, the view of the lake still requires a steep climb through the Keldike Valley to the pass. If you have a day to spare and fancy a riverside walk, I’d visit the springs and save the lake for another trip.",
          "For the full crossing I start on the other side, in Karakol Gorge. Ask your driver which bridge they can reach. The drop-off point makes a big difference to the length of your first day on foot. Arrange the return pickup separately, on the Ak-Suu side of the mountains.",
        ],
      },
      {
        heading: "How long does it take to cross Ala-Kul Pass?",
        paragraphs: [
          "The climb from Sirota to the lakeshore alone can take 2–3 hours. It’s tempting to linger with your camera, but you still have the climb above the lake and the descent on the far side of the ridge. Local guides allow 5–7 hours of walking for the full day from Sirota to Keldike. Give your group extra time for breaks.",
          "I’d plan to camp in Keldike on the second night. That way you can spend time looking out over the lake without racing to Altyn Arashan for dinner. The last few hours downhill to the springs can wait until the third morning.",
        ],
      },
      {
        heading: "Can you stay in yurts every night?",
        paragraphs: [
          "In summer, ask about a yurt and a meal at Sirota. For the second night in Keldike, this itinerary calls for a tent. Before you leave Karakol, agree who will carry the tent, sleeping mats, sleeping bags and food. Booking the first yurt still leaves a night to plan for in the mountains.",
          "For the third night, check availability at a guesthouse or yurt camp in Altyn Arashan. Confirm the next day’s meeting point and pickup time before starting the trek. Mobile coverage is patchy at best.",
        ],
        photo: {
          ...arashanYurts,
          alt: "White yurts in a meadow in the Altyn Arashan Valley",
          caption: "Altyn Arashan on day three, where you can ask about a night near the springs.",
        },
        map: "/map?place=altyn-arashan",
        mapLabel: "Find Altyn Arashan on the map",
      },
      {
        heading: "When to go and when to change plans",
        paragraphs: [
          "I’d start by looking at July or August and allow time to acclimatise before the four-day trek. Snow is possible at the pass even in summer. The day before you set out, ask a local mountain guide when a group last crossed and what the descent into Keldike is like now.",
          "Postpone the crossing after heavy snow, in fog or if a guide advises against it. If conditions lower down allow, consider a separate trip to Altyn Arashan. Trek with others, leave your route and expected return time with someone and check your insurance covers trekking at the height of the pass.",
        ],
      },
      {
        heading: "Would this trek suit your group?",
        paragraphs: [
          "If this is your first multi-day trek at altitude or your group has mixed experience, write to me before you book. Tell me your dates, group size, longest days walking with a pack and the highest place you’ve slept. I can help you weigh up the options. Guides, transfers and overnight stays need to be confirmed for your dates.",
        ],
      },
    ],
    tip: "Keep your evening back in Karakol free. I’d have dinner in town and leave the long drive along Lake Issyk-Kul for the next morning.",
    relatedLabel: "Visit the springs without crossing the pass",
    mapLabel: "See Karakol on the map",
  },
  fr: {
    title: "Trek au lac Ala-Kul en 4 jours de Karakol à Altyn Arashan",
    category: "Randonnée",
    description: "Du lac Ala-Kul aux sources d’Altyn Arashan, préparez vos étapes au départ de Karakol. Temps de marche, nuits en altitude et conditions au col.",
    alt: "Versants boisés des gorges de Karakol et sommets enneigés au loin",
    lead: "Pour voir d’en haut le lac turquoise et le glacier qui le borde à l’autre bout, je vous conseille de prévoir quatre jours pour la traversée du col d’Ala-Kul. J’aime finir par Altyn Arashan. Après deux nuits en montagne, quel plaisir de poser son sac et de passer la soirée aux sources chaudes !",
    tableTitle: "Quatre jours et trois nuits",
    rows: [
      ["Jour 1", "Transfert dans les gorges de Karakol et montée à pied au camp de Sirota."],
      ["Jour 2", "Lac Ala-Kul à environ 3 530 m, passage du col vers 3 860 m et nuit dans la vallée de Keldike."],
      ["Jour 3", "Environ 3 à 4 h de descente jusqu’à Altyn Arashan. Nuit dans la vallée."],
      ["Jour 4", "Descente à pied vers Ak-Suu et retour en voiture à Karakol."],
    ],
    sections: [
      {
        heading: "Peut-on rejoindre le lac Ala-Kul en 4×4 ?",
        paragraphs: [
          "Les véhicules qui partent d’Ak-Suu vous conduisent aux sources chaudes d’Altyn Arashan. De là, pour apercevoir le lac, il reste une montée raide par la vallée de Keldike jusqu’au col. Si vous avez une seule journée et envie de flâner au bord de la rivière, je choisirais les sources et garderais le lac pour un prochain voyage.",
          "Pour la traversée, je pars de l’autre versant, dans les gorges de Karakol. Demandez au chauffeur jusqu’à quel pont il pourra vous emmener. La durée de marche du premier jour en dépend. Au retour, il faudra prévoir un autre rendez-vous, du côté d’Ak-Suu.",
        ],
      },
      {
        heading: "Combien de temps faut-il pour franchir le col ?",
        paragraphs: [
          "Depuis Sirota, il faut déjà 2 à 3 h de montée pour atteindre la rive. On s’attarderait volontiers à prendre des photos, mais il reste à monter au-dessus du lac, puis à redescendre de l’autre côté de la crête. Les guides locaux comptent 5 à 7 h de marche pour toute l’étape de Sirota à Keldike. Prévoyez une marge pour les pauses et le rythme du groupe.",
          "Je conseille de camper à Keldike le deuxième soir. Vous aurez ainsi le temps de profiter de la vue sans vous presser pour arriver à Altyn Arashan à l’heure du dîner. Vous pourrez faire les dernières heures de descente vers les sources le troisième matin.",
        ],
      },
      {
        heading: "Peut-on passer les trois nuits en yourte ?",
        paragraphs: [
          "En été, renseignez-vous sur les places en yourte et les repas à Sirota. Pour la deuxième nuit à Keldike, cet itinéraire prévoit de dormir sous tente. Avant de quitter Karakol, répartissez entre vous la tente, les matelas, les sacs de couchage et les provisions.",
          "Pour la troisième nuit, demandez s’il reste de la place en maison d’hôtes ou en yourte à Altyn Arashan. Fixez le lieu et l’heure du rendez-vous avec le chauffeur du quatrième jour avant de partir en montagne. La couverture mobile est très limitée.",
        ],
        photo: {
          ...arashanYurts,
          alt: "Yourtes blanches dans une prairie de la vallée d’Altyn Arashan",
          caption: "Le troisième jour, on rejoint Altyn Arashan, où l’on peut réserver une nuit près des sources.",
        },
        map: "/map?place=altyn-arashan",
        mapLabel: "Situer Altyn Arashan sur la carte",
      },
      {
        heading: "Quand partir et quand reporter la traversée ?",
        paragraphs: [
          "Je privilégierais juillet ou août, en prévoyant aussi du temps pour s’acclimater avant les quatre jours de trek. Il peut neiger au col même en été. La veille du départ, demandez à un guide de montagne local quand le dernier groupe a franchi le col et dans quel état se trouve la descente vers Keldike.",
          "Après de fortes chutes de neige, en cas de brouillard ou si le guide le déconseille, reportez la traversée. Si les conditions le permettent plus bas, vous pouvez envisager une sortie à Altyn Arashan. Partez à plusieurs, communiquez à un proche votre itinéraire et l’heure de retour prévue et vérifiez que votre assurance couvre la randonnée à l’altitude du col.",
        ],
      },
      {
        heading: "Cette traversée convient-elle à votre groupe ?",
        paragraphs: [
          "Si c’est votre premier trek de plusieurs jours en altitude ou si vous avez des niveaux différents, écrivez-moi avant de réserver. Indiquez vos dates, le nombre de participants, la durée de vos plus longues marches avec un sac et l’altitude la plus élevée à laquelle vous avez dormi. Je pourrai vous orienter. Les disponibilités du guide, des chauffeurs et des hébergements restent à confirmer pour vos dates.",
        ],
      },
    ],
    tip: "Gardez la soirée libre à votre retour à Karakol. Je prendrais le temps de dîner en ville et j’attendrais le lendemain matin pour faire la longue route le long du lac Issyk-Koul.",
    relatedLabel: "Les sources sans passer par le col",
    mapLabel: "Voir Karakol sur la carte",
  },
  it: {
    title: "Trekking al lago Ala-Kul in 4 giorni da Karakol ad Altyn Arashan",
    category: "Trekking",
    description: "Dalla gola di Karakol al lago Ala-Kul e alle sorgenti di Altyn Arashan. Come dividere le tappe, dove dormire e quando rinviare la traversata.",
    alt: "Pendii boscosi della gola di Karakol con cime innevate in lontananza",
    lead: "Se vuoi vedere dall’alto il lago turchese e il ghiacciaio sulla sponda opposta, ti consiglio di dedicare quattro giorni alla traversata del passo di Ala-Kul. A me piace arrivare ad Altyn Arashan alla fine del trekking. Dopo due notti in montagna, è un piacere posare lo zaino e passare la serata alle sorgenti termali.",
    tableTitle: "Quattro giorni e tre notti",
    rows: [
      ["Giorno 1", "Trasferimento nella gola di Karakol e salita a piedi al campo di Sirota."],
      ["Giorno 2", "Lago Ala-Kul a circa 3.530 m, passo a circa 3.860 m e notte nella valle di Keldike."],
      ["Giorno 3", "Circa 3–4 ore di discesa fino ad Altyn Arashan. Pernottamento in valle."],
      ["Giorno 4", "Discesa a piedi verso Ak-Suu e rientro in auto a Karakol."],
    ],
    sections: [
      {
        heading: "Si può arrivare al lago Ala-Kul in fuoristrada?",
        paragraphs: [
          "I mezzi che partono da Ak-Suu portano alle sorgenti termali di Altyn Arashan. Per vedere il lago da lì resta una ripida salita lungo la valle di Keldike fino al passo. Se hai una sola giornata e vuoi passeggiare lungo il fiume, sceglierei le sorgenti e terrei il lago per un altro viaggio.",
          "Per la traversata parto dall’altro versante, nella gola di Karakol. Chiedi all’autista fino a quale ponte può accompagnarti. Da questo dipendono le ore di cammino del primo giorno. Per il rientro dovrai concordare un altro punto d’incontro, sul versante di Ak-Suu.",
        ],
      },
      {
        heading: "Quanto tempo ci vuole per superare il passo?",
        paragraphs: [
          "Da Sirota servono già 2–3 ore di salita per arrivare sulla riva. È facile perdere la cognizione del tempo scattando foto, ma restano la salita sopra il lago e la discesa sull’altro versante. Le guide locali calcolano 5–7 ore di cammino per l’intera tappa da Sirota a Keldike. Lascia un po’ di margine per le soste e il passo del gruppo.",
          "Consiglio di passare la seconda notte in tenda a Keldike. Così puoi goderti il panorama senza correre per arrivare a cena ad Altyn Arashan. Le ultime ore di discesa verso le sorgenti possono aspettare la mattina del terzo giorno.",
        ],
      },
      {
        heading: "Si può dormire sempre in yurta?",
        paragraphs: [
          "D’estate puoi chiedere se a Sirota c’è posto in yurta e se è possibile cenare al campo. Per la seconda notte a Keldike questo itinerario prevede la tenda. Prima di lasciare Karakol mettetevi d’accordo su chi porta la tenda, i materassini, i sacchi a pelo e le provviste.",
          "Per la terza notte verifica la disponibilità di una camera o di una yurta ad Altyn Arashan. Prima di partire concorda con l’autista dove e a che ora verrà a prenderti il quarto giorno. In montagna il telefono spesso non prende.",
        ],
        photo: {
          ...arashanYurts,
          alt: "Yurte bianche su un prato nella valle di Altyn Arashan",
          caption: "Il terzo giorno si arriva ad Altyn Arashan, dove si può prenotare una notte vicino alle sorgenti.",
        },
        map: "/map?place=altyn-arashan",
        mapLabel: "Trova Altyn Arashan sulla mappa",
      },
      {
        heading: "Quando partire e quando cambiare programma",
        paragraphs: [
          "Valuterei prima di tutto luglio e agosto, prevedendo del tempo per acclimatarsi prima dei quattro giorni di trekking. Al passo può nevicare anche d’estate. Alla vigilia della partenza chiedi a una guida locale quando è passato l’ultimo gruppo e in che condizioni si trova la discesa verso Keldike.",
          "Dopo una forte nevicata, in caso di nebbia o se la guida lo sconsiglia, rimanda la traversata. Se a quote più basse le condizioni lo permettono, puoi valutare una gita ad Altyn Arashan. Parti in compagnia, lascia a qualcuno l’itinerario e l’orario previsto per il rientro e verifica che la tua assicurazione copra il trekking alla quota del passo.",
        ],
      },
      {
        heading: "La traversata è adatta al tuo gruppo?",
        paragraphs: [
          "Se è il tuo primo trekking di più giorni in alta quota o se nel gruppo avete esperienze diverse, scrivimi prima di prenotare. Dimmi le date, quanti siete, quante ore avete già camminato con lo zaino in una giornata e a che quota massima avete dormito. Ti aiuterò a valutare le alternative. La disponibilità di guide, trasferimenti e alloggi va confermata per le date scelte.",
        ],
      },
    ],
    tip: "Tieni libera la serata del rientro a Karakol. Io cenerei con calma in città e ripartirei la mattina successiva per costeggiare il lago Issyk-Kul.",
    relatedLabel: "Alle sorgenti senza valicare il passo",
    mapLabel: "Vedi Karakol sulla mappa",
  },
};
