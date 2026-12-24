import type { TravelGuide } from "./travel-guides";

const sevenBulls = "/map?stops=karakol,seven-bulls,karakol";
const jyrgalan = "/map?stops=karakol,jyrgalan,karakol";
const forest = {
  src: "/map-photos/83486132.jpg", position: "50% 49%",
  credit: {
    name: "Davide Mauro", url: "https://commons.wikimedia.org/wiki/File:Ala_Archa_trek_03.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const hikingGuide: TravelGuide = {
  slug: "hiking-in-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Подобрать летний поход", context: "Помогите выбрать однодневный поход в Кыргызстане на наши даты и по силам всей группе. Интересуют «Семь Быков», водопад Ак-Сай или пик Эмиля. Нужен расчёт с гидом и дорогой до старта и обратно." },
    en: { label: "Find a summer day hike", context: "Please help us choose between the Seven Bulls, Ak-Sai waterfall and Emil’s Peak for our dates and the experience of our group. Could you quote for a local guide and transport to and from the trailhead?" }, fr: { label: "Trouvez une randonnée estivale", context: "Aidez-nous à choisir entre les Sept Bulls, la cascade Ak-Sai et Emil, pour nos dates et l’expérience de notre groupe. Pourriez-vous citer un guide local et le transport vers et depuis le sentier ?" }, it: { label: "Scopri un'escursione estiva", context: "Aiutaci a scegliere tra le Seven Bulls, la cascata Ak-Sai e il picco di Emil per le nostre date e l'esperienza del nostro gruppo. Potrebbe citare per una guida locale e il trasporto da e per la pista?" },
  },
  image: "/map-photos/149563284.jpg",
  credit: {
    name: "Arzybek Mallabaev", url: "https://commons.wikimedia.org/wiki/File:Жети-Өгүз_жай_айында_июнь.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,alaarcha,bishkek",
  related: "/kyrgyzmap",
  sources: [
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
    { label: "I Love KG · Seven Bulls", href: "https://ilovekg.com/en/routes/jetioguz/" },
    { label: "Ала-Арча · Trails", href: "https://alaarchapark.com/trails" },
    { label: "Destination Jyrgalan · Robber’s Canyon", href: "https://jyrgalan.com/what-to-do/trekking/" },
    { label: "МЧС КР · Group registration", href: "https://www.mchs.gov.kg/ru/registration_tourist_groups/" },
    { label: "МЧС КР · Mountain safety", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-toodo-zhuruu-koopsuzduk-erezhesin-saktaily3183/" },
    { label: "МЧС КР · Alerts", href: "https://www.mchs.gov.kg/ru/" },
  ],
  ru: {
    title: "Три летних маршрута в горах Кыргызстана",
    description: "Сравните прогулку к «Семи Быкам», подъём к водопаду Ак-Сай и поход на пик Эмиля. Где начать, сколько идти и когда лучше сократить маршрут.",
    category: "Пешие маршруты",
    alt: "Красные скалы «Семь Быков» над зелёным лугом в ущелье Джети-Огуз",
    lead: "Сколько сил у вас обычно остаётся на спуск после двух часов в гору? Если пока трудно ответить, начните со смотровой напротив «Семи Быков». Если после двух часов подъёма вы готовы идти дальше, присмотритесь к водопаду Ак-Сай. Для тех, кто привык проводить целый день на тропе, есть длинное кольцо из Жыргалана.",
    tableTitle: "Сколько времени оставить на тропу",
    rows: [
      ["Короткий подъём", "Джети-Огуз. На две скалы, смотровую и фотографии оставьте 1–1,5 часа."],
      ["Средняя нагрузка", "Ала-Арча. До водопада Ак-Сай и обратно 4–6 часов, набор высоты около 700 м."],
      ["Длинный поход", "Жыргалан. Кольцо через пик Эмиля занимает весь день. 19 км, высшая точка 3 117 м."],
      ["Как читать карту", "KyrgyzMap показывает дорогу к месту старта. Время в пути на машине добавляйте отдельно. Для похода нужен пеший трек."],
    ],
    sections: [
      {
        heading: "1. Из Каракола к скалам «Семь Быков»",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "Красная гряда «Семь Быков» в Джети-Огузе",
          caption: "С противоположного склона видно, как одна за другой тянутся красные скалы.",
        },
        paragraphs: [
          "Попросите водителя довезти вас до скал у курорта Джети-Огуз. Одноимённое село встретится раньше. По пути к курорту остановитесь у «Разбитого сердца» и найдите трещину, которая делит скалу надвое.",
          "У «Семи Быков» перейдите к тропе на противоположном склоне. Снизу красные выступы заслоняют друг друга. Чуть подниметесь, и весь гребень поместится в кадр. Подъём короткий, местами крутой. Если после дождя скользко, полюбуйтесь скалами снизу.",
          "Спускайтесь тем же путём к месту встречи с водителем. Если планируете дойти до цветущих лугов Кок-Жайыка выше курорта, отведите на ущелье отдельный день и заново договоритесь об обратной дороге.",
        ],
        map: sevenBulls, mapLabel: "Из Каракола к скалам и обратно",
      },
      {
        heading: "2. Водопад Ак-Сай в Ала-Арче",
        paragraphs: [
          "Из Бишкека выезжайте утром. Если вы на бензиновой или дизельной машине, оставьте её у КПП. До альплагеря, откуда считают пешие километры, ходит электротранспорт парка. Уточните время последнего рейса назад.",
          "От альплагеря до водопада примерно 4–5 км в одну сторону. На подъём обычно уходит 2–3 часа. Сначала пройдёте мимо ещё одной скалы с названием «Разбитое сердце», затем выйдете на плато Тепши с видом на долину. Здесь удобно сделать привал и решить, идти ли выше.",
          "Если на плато группа уже устала, возвращайтесь. На путь до Тепши и обратно парк отводит 3–4 часа. Если идёте к водопаду, оставьте время на спуск по камням. Хижина Рацека находится ещё примерно на 500 м выше водопада. До неё я бы планировал отдельный поход.",
        ],
        photo: {
          ...forest,
          alt: "Каменистая тропа под елями в национальном парке Ала-Арча",
          caption: "Тропа в Ала-Арче. Для спуска по камням пригодится обувь с цепкой подошвой.",
        },
      },
      {
        heading: "3. Кольцо через пик Эмиля из Жыргалана",
        paragraphs: [
          "На востоке от Каракола я бы забронировал две ночи в Жыргалане. В день приезда встретьтесь с местным гидом и сверьте трек. В описании Destination Jyrgalan маршрут называется Robber’s Canyon, или Каньон Разбойников. Наутро можно выйти пораньше и вечером вернуться в тот же дом.",
          "Из села путь ведёт к летним пастбищам Эки-Чата. Дальше начинается крутой подъём через каньон к пику Эмиля. С вершины видна долина Жыргалана, а на обратном пути предстоит ещё пройти по гребню. На всё кольцо приходится 19 км.",
          "Этот вариант я бы выбрал для опытной группы, уже привыкшей к высоте. До выхода договоритесь с гидом, где оцените погоду и сколько времени оставите на возвращение. Если прогноз обещает грозу или есть предупреждение о селях, отложите поход.",
        ],
        map: jyrgalan, mapLabel: "Дорога из Каракола в Жыргалан",
      },
      {
        heading: "Что проверить до выхода",
        paragraphs: [
          "Ещё при планировании сверьтесь с правилами МЧС Кыргызстана для туристских групп. Ведомство указывает срок уведомления за 10 рабочих дней до путешествия. Уточните, как это относится к вашему маршруту и кто сообщит о старте и возвращении.",
          "Накануне и утром проверьте предупреждения МЧС и уточните состояние тропы на месте. Скачайте трек и карту для работы без сети. Возьмите воду, еду, тёплую одежду, дождевик, аптечку, защиту от солнца и заряженный телефон. В экстренной ситуации звоните 112.",
        ],
      },
    ],
    tip: "Считайте время от обратного рейса. Если машина ждёт у альплагеря в 16:00, на спуск вы оставляете два часа и ещё час в запасе, в 13:00 уже пора поворачивать назад. Поставьте будильник, пока есть время спокойно обсудить разворот со всей группой.",
    mapLabel: "Из Бишкека в Ала-Арчу и обратно",
    relatedLabel: "Как спланировать дорогу в KyrgyzMap",
  },
  en: {
    title: "Hiking in Kyrgyzstan — three summer day walks",
    description: "Choose a summer walk to the Seven Bulls, Ak-Sai waterfall or Emil’s Peak. Compare trailheads, walking times and options for turning back early.",
    category: "Day hikes",
    alt: "The red cliffs of the Seven Bulls above green summer pastures in Jeti-Oguz Gorge",
    lead: "After two hours of climbing, how much energy do you usually have left for the descent? If you’re still finding out, try the viewpoint opposite the Seven Bulls. If you’re usually keen to keep climbing, consider Ak-Sai waterfall. For hikers used to a long day on the trail, there’s a ridge walk from Jyrgalan.",
    tableTitle: "How long to allow on foot",
    rows: [
      ["Short climb", "Jeti-Oguz. Allow 1 to 1½ hours for both rock formations, the viewpoint and photos."],
      ["Moderate hike", "Ala-Archa. Allow 4–6 hours for the return walk to Ak-Sai waterfall, with about 700 m of ascent."],
      ["Long day out", "Jyrgalan. The 19 km loop over Emil’s Peak takes a full day and reaches 3,117 m."],
      ["Using the map", "KyrgyzMap shows the drive to each starting area. Allow extra time for the drive and take a separate trail map for the hike."],
    ],
    sections: [
      {
        heading: "1. The Seven Bulls viewpoint from Karakol",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "The Seven Bulls ridge at Jeti-Oguz",
          caption: "Look back from the opposite slope to see the line of red cliffs.",
        },
        paragraphs: [
          "Ask your driver for the cliffs near Jeti-Oguz Resort. You’ll pass through a village of the same name first. On the approach to the resort, stop at Broken Heart rock and look for the cleft splitting it in two.",
          "At the Seven Bulls, take the path up the opposite hillside. From below, the red outcrops overlap. A short way up, you can fit the whole ridge into one photo. The path is steep in places. If rain has left it slippery, enjoy the view from below.",
          "Retrace your steps to meet your driver. If you’re tempted by the flower meadows of Kok-Jaiyk further up the valley, give the gorge a day of its own and plan your return transport accordingly.",
        ],
        map: sevenBulls, mapLabel: "The drive from Karakol to the cliffs and back",
      },
      {
        heading: "2. Ak-Sai waterfall in Ala-Archa",
        paragraphs: [
          "Leave Bishkek in the morning. Park petrol or diesel cars at the checkpoint and take the park’s electric shuttle to Alplager, the mountaineering camp where the walking distances begin. Check when the last shuttle runs back.",
          "It’s roughly 4–5 km each way from the camp to the waterfall. The climb usually takes 2–3 hours. You’ll pass another rock called Broken Heart before reaching the Tepshi plateau overlooking the valley. Pause here to decide whether to keep climbing.",
          "If anyone is already tired, turn back. The park allows 3–4 hours for the return walk to Tepshi. If you go on to the falls, save time for the rocky descent. Getting to Racek Hut adds about 500 m of climbing above the waterfall. I’d plan a separate hike for that.",
        ],
        photo: {
          ...forest,
          alt: "A rocky trail through spruce trees in Ala-Archa National Park",
          caption: "A forest path in Ala-Archa. Shoes with good grip come in handy on the rocky descent.",
        },
      },
      {
        heading: "3. The Emil’s Peak loop from Jyrgalan",
        paragraphs: [
          "I’d book two nights in Jyrgalan, east of Karakol. Meet a local guide on arrival to go over the route. Destination Jyrgalan lists this hike as Robber’s Canyon. Start early the next morning and return to the same guesthouse that evening.",
          "From the village you’ll walk to the summer pastures of Eki Chat. The steep climb through the canyon to Emil’s Peak comes next. From the summit you can look down the Jyrgalan Valley, with a stretch of ridge still ahead of you on the way home. The full loop covers 19 km.",
          "I’d save this one for experienced walkers who have had time to adjust to the altitude. Before setting out, agree with your guide where to reassess the weather and how much time to leave for the return. Postpone the hike if thunderstorms are forecast or there’s a mudflow warning.",
        ],
        map: jyrgalan, mapLabel: "The road from Karakol to Jyrgalan",
      },
      {
        heading: "Before you set out",
        paragraphs: [
          "Check the Kyrgyz Ministry of Emergency Situations’ group registration rules while planning your trip. The ministry gives a notification deadline of 10 working days before travel. Check how the rules apply to your route and who will report the group’s departure and return.",
          "Check the ministry’s alerts the night before and again in the morning. Ask locally about trail conditions. Download the track and an offline map. Pack water, food, a warm layer, a waterproof jacket, a first aid kit, sun protection and a charged phone. In an emergency, call 112.",
        ],
      },
    ],
    tip: "Work backwards from your ride home. For a 4 pm pickup at Alplager, if you’ve allowed two hours for the descent and an hour to spare, turn back by 1 pm. Set an alarm a little earlier so everyone has time to regroup.",
    mapLabel: "Bishkek to Ala-Archa and back",
    relatedLabel: "Plan the drive with KyrgyzMap",
  },
  fr: {
    title: "Randonnée au Kirghizistan — trois promenades d’été",
    description: "Choisissez une promenade estivale vers les Sept Bulls, la cascade Ak-Sai ou Emil. Comparez les pistes, les temps de marche et les options pour revenir en arrière tôt.",
    category: "Randonnées de jour",
    alt: "Les falaises rouges des Sept Taureau au-dessus des pâturages verts d’été dans la gorge de Jeti-Oguz",
    lead: "Après deux heures d’escalade, combien d’énergie vous reste-t-il habituellement pour la descente ? Si vous êtes encore à l’affût, essayez le point de vue en face des Sept Bulls. Si vous êtes généralement désireux de continuer à grimper, considérez Ak-Sai cascade. Pour les randonneurs habitués à une longue journée sur le sentier, il ya une crête à pied de Jyrgalan.",
    tableTitle: "Combien de temps faut-il laisser à pied ?",
    rows: [
      ["Courte montée", "Jeti-Oguz. Laisser 1 à 1½ heures pour les formations rocheuses, le point de vue et les photos."],
      ["Randonnée modérée", "- Ala-Archa. Laissez 4-6 heures pour le retour à la cascade Ak-Sai, avec environ 700 m de montée."],
      ["Longue journée dehors", "Jyrgalan. La boucle de 19 km sur Emil, Pic prend une journée complète et atteint 3 117 m."],
      ["Utilisation de la carte", "KyrgyzMap montre le lecteur à chaque zone de départ. Laissez un temps supplémentaire pour la promenade et prenez une carte séparée pour la randonnée."],
    ],
    sections: [
      {
        heading: "1. Le point de vue des Sept Bulls de Karakol",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "La crête des Sept Taureaux à Jeti-Oguz",
          caption: "Regardez en arrière de la pente opposée pour voir la ligne de falaises rouges.",
        },
        paragraphs: [
          "Demandez à votre chauffeur les falaises près de Jeti-Oguz Resort. Vous passerez par un village du même nom. Sur l’approche de la station, arrêtez-vous à Broken Heart Rock et cherchez la fente en deux.",
          "Aux Sept Bulls, prenez le sentier en haut de la colline opposée. De dessous, les affleurements rouges se chevauchent. Un peu plus haut, vous pouvez placer toute la crête en une seule photo. Le sentier est escarpé par endroits. Si la pluie l’a laissé glissant, profitez de la vue d’en bas.",
          "Retrouve tes pas pour rencontrer ton chauffeur. Si vous êtes tenté par les prairies fleuries de Kok-Jaiyk plus loin dans la vallée, donnez à la gorge un jour de sa propre et planifiez votre transport de retour en conséquence.",
        ],
        map: sevenBulls, mapLabel: "La route de Karakol vers les falaises et retour",
      },
      {
        heading: "2. Cascade Ak-Sai à Ala-Archa",
        paragraphs: [
          "Quitte Bichkek le matin. Parking essence ou voitures diesel au point de contrôle et prendre la navette électrique du parc à Alplager, le camp d’alpinisme où les distances de marche commencent. Vérifiez quand la dernière navette revient.",
          "Il est environ 4-5 km de chaque chemin du camp à la cascade. La montée dure généralement 2–3 heures. Vous passerez devant un autre rocher appelé le coeur brisé avant d’atteindre le plateau de Tepshi surplombant la vallée. Pause ici pour décider si vous voulez continuer à grimper.",
          "Si quelqu’un est déjà fatigué, retournez-vous. Le parc permet 3-4 heures pour le retour à pied à Tepshi. Si vous allez aux chutes, gagnez du temps pour la descente rocheuse. Se rendre à Racek Hut ajoute environ 500 m d’escalade au-dessus de la cascade. Je prévois une randonnée séparée pour ça.",
        ],
        photo: {
          ...forest,
          alt: "Un sentier rocheux à travers les épinettes dans le parc national Ala-Archa",
          caption: "Un sentier forestier à Ala-Archa. Chaussures avec une bonne prise en main sont pratiques sur la descente rocheuse.",
        },
      },
      {
        heading: "3. La boucle Emil, le pic de Jyrgalan",
        paragraphs: [
          "Livrez deux nuits à Jyrgalan, à l’est de Karakol. Rencontrez un guide local à l’arrivée pour passer par le chemin. Destination Jyrgalan liste cette randonnée comme Robber, Canyon. Commencez tôt le lendemain matin et retournez dans la même maison d’hôtes ce soir-là.",
          "Du village vous allez marcher jusqu’aux pâturages d’été d’Eki Chat. La montée raide à travers le canyon jusqu’à Emil, Pic vient ensuite. Depuis le sommet, vous pouvez regarder en bas de la vallée de Jyrgalan, avec une partie de crête toujours devant vous sur le chemin de la maison. La boucle complète couvre 19 km.",
          "J’ai sauvé celui-ci pour les marcheurs expérimentés qui ont eu le temps de s’adapter à l’altitude. Avant de vous présenter, acceptez votre guide où réévaluer le temps et combien de temps vous pouvez partir pour le retour. Reportez la randonnée si des orages sont prévus ou si un avertissement de débit de boue y est émis.",
        ],
        map: jyrgalan, mapLabel: "La route de Karakol à Jyrgalan",
      },
      {
        heading: "Avant de partir",
        paragraphs: [
          "Consultez les règles d’inscription du groupe du ministère des situations d’urgence kirghizes lors de la planification de votre voyage. Le ministère donne un délai de notification de 10 jours ouvrables avant le voyage. Vérifiez comment les règles s’appliquent à votre itinéraire et qui signalera le départ et le retour du groupe.",
          "Vérifiez le ministère en alerte la veille et encore le matin. Demandez-lui des informations sur les conditions de piste. Téléchargez la piste et une carte hors ligne. Emballez de l’eau, de la nourriture, une couche chaude, une veste imperméable, un kit de premiers soins, une protection solaire et un téléphone chargé. En cas d’urgence, appelez le 112.",
        ],
      },
    ],
    tip: "Travaillez à l’envers de votre trajet. Pour un ramassage à Alplager de 16h, si vous avez laissé deux heures pour la descente et une heure pour passer, tournez à 13h. Réglez une alarme un peu plus tôt pour que tout le monde ait le temps de se regrouper.",
    mapLabel: "Bichkek à Ala-Archa et retour",
    relatedLabel: "Planifiez le lecteur avec KyrgyzMap",
  },
  it: {
    title: "Escursioni in Kirghizistan — tre passeggiate diurne",
    description: "Scegli una passeggiata estiva per i Seven Bulls, la cascata Ak-Sai o il picco di Emil. Confronta i percorsi, i tempi di percorrenza e le opzioni per tornare presto.",
    category: "Escursioni giornaliere",
    alt: "Le scogliere rosse dei Sette Bulls sopra i verdi pascoli estivi in Jeti-Oguz Gorge",
    lead: "Dopo due ore di arrampicata, quanto energia hai lasciato per la discesa? Se stai ancora scoprendo, prova il punto di vista di fronte ai Sette Tori. Se di solito siete desiderosi di continuare a salire, prendere in considerazione la cascata Ak-Sai. Per gli escursionisti una lunga giornata sul sentiero, c'è una passeggiata di cresta da Jyrgalan.",
    tableTitle: "Quanto tempo per consentire a piedi",
    rows: [
      ["Corta salita", "Jeti-Oguz. Consentire 1 a 1 ora e mezzo per entrambe le formazioni rocciose, il punto di vista e le foto."],
      ["Escursione moderata", "Ala-Archa. Consentire 4-6 ore per il ritorno a piedi alla cascata Ak-Sai, con circa 700 m di salita."],
      ["Giornata lunga", "Jyrgalan. L’anello di 19 km che passa per la cima di Emil richiede una giornata intera e raggiunge i 3.117 m."],
      ["Utilizzo della mappa", "KyrgyzMap mostra la guida a ogni area di partenza. Permettete di avere tempo extra per la guida e prendete una mappa separata del sentiero per l'escursione."],
    ],
    sections: [
      {
        heading: "1. Il punto di vista dei Sette Bulls da Karakol",
        photo: {
          src: "/field/seven-bulls.webp", position: "50% 47%",
          alt: "La cresta dei sette Bulls a Jeti-Oguz",
          caption: "Guardare indietro dal pendio opposto per vedere la linea di scogliere rosse.",
        },
        paragraphs: [
          "Chiedete al vostro autista le scogliere vicino al Jeti-Oguz Resort. Passerete attraverso un villaggio dello stesso nome per primo. Sull'approccio al resort, fermati a Broken Heart rock e cerca la fessura che lo divide in due.",
          "Ai Sette Bulls, prendere il sentiero sulla collina opposta. Da sotto, gli acrobati rossi si sovrappongono. In breve, puoi inserire tutta la cresta in una foto. Il sentiero è ripido in luoghi. Se la pioggia l'ha lasciata sdrucciolevole, godetevi la vista dal basso.",
          "Ripercorrete i vostri passi per incontrare il vostro autista. Se siete tentati dai prati fioriti di Kok-Jaiyk più avanti la valle, date la gola un giorno del suo proprio e programmate il vostro trasporto di ritorno di conseguenza.",
        ],
        map: sevenBulls, mapLabel: "La strada da Karakol alle scogliere e indietro",
      },
      {
        heading: "2. Cascata Ak-Sai ad Ala-Archa",
        paragraphs: [
          "Lascia Bishkek domattina. Parcheggiare auto a benzina o diesel al checkpoint e prendere la navetta elettrica del parco per Alplager, il campo di alpinismo dove le distanze a piedi iniziano. Controllare quando l'ultima navetta torna indietro.",
          "Si tratta di circa 4–5 km a ogni modo dal campo alla cascata. La salita richiede solitamente 2–3 ore. Passerete un'altra roccia chiamata Cuore spezzato prima di raggiungere l'altopiano di Tepshi che domina la valle. Pausa qui per decidere se continuare a salire.",
          "Se qualcuno è già stanco, torna indietro. Il parco permette 3-4 ore per il ritorno a piedi a Tepshi. Se si va alle cascate, risparmiare tempo per la discesa rocciosa. Arrivare a Racek Hut aggiunge circa 500 m di arrampicata sopra la cascata. Organizzerei un’escursione separata per questo.",
        ],
        photo: {
          ...forest,
          alt: "Un sentiero roccioso attraverso gli alberi di abete nel Parco Nazionale di Ala-Archa",
          caption: "Un sentiero forestale ad Ala-Archa. Le scarpe con buona presa sono utili sulla discesa rocciosa.",
        },
      },
      {
        heading: "3. Il loop di Emil Peak di Jyrgalan",
        paragraphs: [
          "Prenoti due notti a Jyrgalan, a est di Karakol. Incontra una guida locale all'arrivo per andare oltre il percorso. La destinazione Jyrgalan elenca questa escursione come il Canyon di Robber. Inizia presto la mattina successiva e torna alla stessa pensione quella sera.",
          "Dal villaggio si cammina ai pascoli estivi di Eki Chat. La ripida salita attraverso il canyon fino al picco di Emil arriva dopo. Dalla cima si può guardare giù la valle di Jyrgalan, con un tratto di cresta ancora davanti a voi sulla strada di casa. Il ciclo completo copre 19 km.",
          "Io salverei questo per gli esperti camminatori che hanno avuto il tempo di adattarsi all'altitudine. Prima di partire, concorda con la tua guida dove rivalutare il tempo e quanto tempo partire per il ritorno. Postifica l'escursione se i temporali sono previsti o c'è un segnale di fango.",
        ],
        map: jyrgalan, mapLabel: "La strada da Karakol a Jyrgalan",
      },
      {
        heading: "Prima di partire",
        paragraphs: [
          "Controllare le regole di registrazione del gruppo del Ministero delle situazioni di emergenza Kyrgyz durante la pianificazione del viaggio. Il ministero fornisce una scadenza di notifica di 10 giorni lavorativi prima del viaggio. Controllare come le regole si applicano al vostro percorso e che riferirà la partenza del gruppo e il ritorno.",
          "Controllare gli avvisi del ministero la notte prima e ancora la mattina. Chiedete a livello locale le condizioni del sentiero. Scarica la traccia e una mappa offline. Imballaggio acqua, cibo, uno strato caldo, una giacca impermeabile, un kit di pronto soccorso, protezione solare e un telefono caricato. In caso di emergenza, chiama 112.",
        ],
      },
    ],
    tip: "Calcola l’ora di rientro a partire dall’appuntamento con l’autista. Se ti aspetta alle 16 ad Alplager, considera due ore di discesa e una di margine. Inizia a scendere entro le 13 e punta la sveglia un po’ prima per dare al gruppo il tempo di riunirsi.",
    mapLabel: "Bishkek a Ala-Archa e indietro",
    relatedLabel: "Pianificare l'unità con KyrgyzMap",
  },
};
