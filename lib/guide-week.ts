import type { TravelGuide } from "./travel-guides";

const photoCredit = {name: "Hux", url: "https://commons.wikimedia.org/wiki/File:Karakol_cathedral.jpg", license: "Public domain", terms: "https://creativecommons.org/publicdomain/mark/1.0/"};

const tenDays = "/map?stops=bishkek,burana,chong-kemin,cholpon-ata,karakol,seven-bulls,karakol,jyrgalan,karakol,cholpon-ata,bishkek";

export const weekGuide: TravelGuide = {
  slug: "kyrgyzstan-itinerary-7-or-10-days",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать маршрут на 7 или 10 дней", context: "Хочу поехать из Бишкека через Чон-Кемин и Иссык-Куль в Каракол. Помогите выбрать между неделей в пути и поездкой на 10 дней с двумя ночами в Жыргалане и рассчитать стоимость для нашей группы." },
    en: { label: "Plan my 7 or 10 days in Kyrgyzstan", context: "I’d like to travel from Bishkek to Karakol via Chong-Kemin and Issyk-Kul. Could you help our group choose between a week on the road and a 10-day trip with two nights in Jyrgalan, and give us a quote?" }, fr: { label: "Planifiez mes 7 ou 10 jours au Kirghizistan", context: "J’aimerais voyager de Bichkek à Karakol via Chong-Kemin et Issyk-Koul. Pouvez-vous aider notre groupe à choisir entre une semaine sur la route et un voyage de 10 jours avec deux nuits à Jyrgalan, et nous donner une citation ?" }, it: { label: "Organizza i miei 7 o 10 giorni in Kirghizistan", context: "Vorrei viaggiare da Bishkek a Karakol via Chong-Kemin e Issyk-Kul. Potresti aiutare il nostro gruppo a scegliere tra una settimana sulla strada e un viaggio di 10 giorni con due notti a Jyrgalan, e darci un preventivo?" },
  },
  image: "/field/seven-bulls.webp",
  imagePosition: "50% 52%",
  map: "/map?stops=bishkek,burana,chong-kemin,cholpon-ata,karakol,seven-bulls,karakol,cholpon-ata,bishkek",
  related: "/tours/individual",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/tours/cultural-tours/karakol-walking-tour/" },
    { label: "Destination Jyrgalan", href: "https://jyrgalan.com/what-to-do/natural-attractions/" },
    { label: "Jyrgalan Guesthouses", href: "https://jyrgalan.com/where-to-stay/" },
  ],
  ru: {
    title: "Путешествие по Кыргызстану на машине за 7 или 10 дней",
    description: "Два летних маршрута через Чон-Кемин, Иссык-Куль и Каракол. Сравните ночёвки по дням, время за рулём и расходы на двоих с заездом в Жыргалан и без него.",
    category: "Автопутешествия",
    alt: "Панорама красных скал Джети-Огуза со смотровой площадки",
    lead: "Представьте утро шестого дня в Караколе. Если у вас неделя, пора возвращаться к пляжам Иссык-Куля. Если есть ещё три дня, я бы повернул на восток, в Жыргалан. Две ночи в селе дают целый день для прогулки по горным пастбищам, пока машина стоит у гостевого дома.",
    tableTitle: "Два варианта на лето",
    rows: [
      ["7 дней и 6 ночей", "Около 927 км и 15 ч 45 мин за рулём. На двоих примерно 1 622 USD."],
      ["10 дней и 9 ночей", "Около 1 057 км и 20 часов за рулём. На двоих примерно 2 282 USD."],
      ["Старт и финиш", "Бишкек. Туда и обратно едем по северному берегу Иссык-Куля. На обратном пути ночуем у озера."],
      ["Как читать расчёт", "KyrgyzMap считает время без остановок. В пример расходов входит аренда кроссовера. Возвратный залог указан отдельно."],
    ],
    sections: [
      {
        heading: "Первые три дня от Бураны до Каракола",
        paragraphs: [
          "День 1. Утром выезжайте из Бишкека к башне Бурана. Оставьте час на башню и каменные изваяния под открытым небом. Дальше доезжайте до Чон-Кемина и оставайтесь на ночь в долине. За день выйдет около 169 км и трёх часов за рулём.",
          "День 2. Утро я бы провёл в Чон-Кемине. Попросите хозяев показать дорогу к реке или заранее договоритесь о конной прогулке. После обеда до Чолпон-Аты останется около 155 км, примерно два с половиной часа езды. Ночуйте у Иссык-Куля.",
          "День 3. В Чолпон-Ате сходите в музей петроглифов под открытым небом. Попробуйте найти на камнях изображения горных козлов. После обеда поезжайте по северному берегу в Каракол. На 141 км уйдёт около двух с половиной часов. Здесь удобно снять один номер на три ночи подряд.",
        ],
      },
      {
        heading: "Два дня с одной базой в Караколе",
        photo: {
          src: "/map-photos/1482318.jpg", position: "50% 44%", credit: photoCredit,
          alt: "Деревянный Свято-Троицкий собор с зелёными куполами в Караколе",
          caption: "На пятый день оставьте машину и пройдитесь по центру Каракола до Свято-Троицкого собора.",
        },
        paragraphs: [
          "День 4. Выезжайте в Джети-Огуз к красным скалам «Семь Быков». На карте выбирайте метку «Семь Быков». От центра одноимённого села до скал нужно ещё проехать в сторону курорта. Дорога туда и обратно занимает около полутора часов, всего 63 км. Возьмите обед для пикника и к вечеру возвращайтесь в Каракол.",
          "День 5. Оставьте машину у гостевого дома. Пройдите от Дунганской мечети к деревянному Свято-Троицкому собору и загляните на рынок «Бугу» за миской холодного ашлян-фу. Если компания собирается дальше в горы, здесь удобно купить продукты на прогулку. Ночёвка в Караколе.",
        ],
      },
      {
        heading: "Если у вас неделя, возвращайтесь через Чолпон-Ату",
        paragraphs: [
          "День 6. Из Каракола по знакомой дороге вернитесь в Чолпон-Ату. После 141 км и двух с половиной часов в пути у вас останется почти весь день на пляж. Эту последнюю ночь я оставляю у озера, чтобы разделить длинный переезд до столицы.",
          "День 7. Из Чолпон-Аты до Бишкека около 258 км. Карта показывает чуть больше четырёх часов без остановок. На выезд с побережья, обед и въезд в город заложите дополнительное время. Утренний рейс лучше брать на следующий день.",
        ],
      },
      {
        heading: "Кыргызстан за 10 дней с ночёвками в Жыргалане",
        map: tenDays,
        mapLabel: "Маршрут на 10 дней на карте",
        paragraphs: [
          "Первые пять дней остаются прежними. День 6 проведите в Жыргалане. С утра выезжайте из Каракола. На 65 км я бы отвёл чуть больше двух часов. Заселитесь на две ночи и попросите хозяев приготовить ужин и собрать обед на завтра.",
          "День 7. Выйдите из села к скале Тулпар-Таш. По преданию, с неё прыгнул конь Манаса. Отсюда можно вернуться в село или продолжить путь к летним пастбищам Эки-Чата. Накануне уточните состояние тропы и прогноз у местного гида, вместе выберите время разворота. Вторую ночь проведите в Жыргалане.",
          "День 8. Если вчера был дождь, у вас осталось утро для короткой прогулки по долине. После обеда возвращайтесь в Каракол теми же 65 км и ночуйте в городе.",
          "День 9 проведите у озера с ночёвкой в Чолпон-Ате. На 10-й день возвращайтесь в Бишкек. Это те же два переезда, что в конце недельной поездки.",
        ],
      },
      {
        heading: "Во сколько обойдутся дополнительные три дня",
        paragraphs: [
          "По базовым ставкам KyrgyzMap на декабрь 2026 года кроссовер стоит в нашем примере 100 USD в сутки, ночлег на человека — 30 USD, питание — 25 USD в день. За километр закладываем 20 сомов при расчётном курсе 87,5 сома за доллар.",
          "За неделю на двоих получается 700 USD за машину, 360 за шесть ночей, 350 за еду и около 212 за пробег. За десять дней вы отдадите 1 000 USD за машину, 540 за девять ночей, 500 за еду и около 242 за пробег. Три дополнительных дня обойдутся примерно в 660 USD на двоих.",
          "Это пример для самостоятельной поездки. Отдельно предусмотрите 700 USD на возвратный залог за машину, а также расходы на страховку, билеты, местных гидов и конные прогулки. Перед бронированием подставьте в калькулятор цены на свои даты.",
        ],
      },
    ],
    tip: "В разделе «Даты и ночёвки» проверьте обе остановки в Чолпон-Ате. Между ними несколько дней в Караколе, поэтому у озера нужны две отдельные брони по одной ночи. В длинном варианте заранее предупредите хозяев в Караколе, что вернётесь после Жыргалана ещё на одну ночь.",
    mapLabel: "Маршрут на 7 дней на карте",
    relatedLabel: "Как устроен индивидуальный тур",
  },
  en: {
    title: "Kyrgyzstan itinerary for 7 or 10 days by car from Bishkek",
    description: "Compare two summer road trips via Chong-Kemin, Issyk-Kul and Karakol, with overnight stops, driving times and a budget for two with or without Jyrgalan.",
    category: "Road trips",
    alt: "The red cliffs of Jeti-Oguz seen from the lookout",
    lead: "Picture your sixth morning in Karakol. With a week to spend in Kyrgyzstan, it’s time to head back to the beaches of Issyk-Kul. With three days to spare, I’d turn east for Jyrgalan. Stay two nights in the village and you get a whole day to walk through the summer pastures while the car stays at the guesthouse.",
    tableTitle: "Two summer itineraries",
    rows: [
      ["7 days and 6 nights", "About 927 km and 15 hr 45 min of driving. Roughly $1,622 for two."],
      ["10 days and 9 nights", "About 1,057 km and 20 hours of driving. Roughly $2,282 for two."],
      ["Start and finish", "Bishkek. Follow the north shore of Issyk-Kul both ways, with a night by the lake on the return drive."],
      ["What the figures cover", "KyrgyzMap driving times exclude stops. The sample budget includes a rental crossover. The refundable deposit is listed separately."],
    ],
    sections: [
      {
        heading: "The first three days from Burana to Karakol",
        paragraphs: [
          "Day 1. Leave Bishkek in the morning and give yourself an hour at Burana Tower to see the minaret and the carved stone figures in the grounds. Continue to the Chong-Kemin Valley for the night. Allow about three hours of driving for the day’s 169 km.",
          "Day 2. I’d spend the morning in Chong-Kemin. Ask your hosts for directions to the river or arrange a horse ride in advance. After lunch, it’s about 155 km to Cholpon-Ata, a drive of roughly two and a half hours. Stay by Lake Issyk-Kul tonight.",
          "Day 3. Look for ibex carved into the boulders at Cholpon-Ata’s open-air petroglyph museum. After lunch, follow the north shore to Karakol. The 141 km drive takes around two and a half hours. Book the same room in town for three nights.",
        ],
      },
      {
        heading: "Two days based in Karakol",
        photo: {
          src: "/map-photos/1482318.jpg", position: "50% 44%", credit: photoCredit,
          alt: "The wooden Holy Trinity Cathedral in Karakol with green domes",
          caption: "Leave the car behind on day five and walk through central Karakol to Holy Trinity Cathedral.",
        },
        paragraphs: [
          "Day 4. Drive to Jeti-Oguz to see the red sandstone ridge known as the Seven Bulls. Choose the Seven Bulls pin on the map. The rocks lie beyond the village on the road to the resort. The round trip covers about 63 km and takes roughly an hour and a half behind the wheel. Pack a picnic and come back to Karakol for the evening.",
          "Day 5. Leave the car at your guesthouse. Walk from the Dungan Mosque to the wooden Holy Trinity Cathedral, then head to Bugu Bazaar for a bowl of ashlan-fu, Karakol’s cold noodle dish. If you’re heading into the mountains tomorrow, stock up on snacks here. Spend the night in Karakol.",
        ],
      },
      {
        heading: "How to finish the 7-day trip",
        paragraphs: [
          "Day 6. Retrace the 141 km to Cholpon-Ata. Even after two and a half hours on the road, you’ll have much of the day left for the beach. I like to spend the last night by the water to break up the long drive to the capital.",
          "Day 7. It’s about 258 km from Cholpon-Ata to Bishkek. The map estimates just over four hours of driving. Leave extra time for traffic leaving the lake, lunch and the drive into the city. If you’re looking at a morning flight, book it for the following day.",
        ],
      },
      {
        heading: "The 10-day itinerary with two nights in Jyrgalan",
        map: tenDays,
        mapLabel: "Open the 10-day route on the map",
        paragraphs: [
          "Follow the same plan for days 1 to 5. On day 6, drive east from Karakol to Jyrgalan. I’d allow just over two hours for the 65 km drive. Check in for two nights and ask your hosts about dinner and a packed lunch for tomorrow.",
          "Day 7. Walk from the village to Tulpar Tash, the rock that the hero Manas’s horse is said to have leapt from. You can turn back here or continue towards the summer pastures of Eki Chat. Check the trail and forecast with a local guide the evening before and agree on a time to turn around. Stay in Jyrgalan again tonight.",
          "Day 8. If it rained yesterday, you still have a morning for a short walk in the valley. After lunch, drive the same 65 km back to Karakol and stay overnight.",
          "On day 9, return to the lake for a night in Cholpon-Ata. Day 10 takes you back to Bishkek. These are the same two drives that close out the shorter trip.",
        ],
      },
      {
        heading: "What the extra three days cost",
        paragraphs: [
          "Using KyrgyzMap’s December 2026 base rates, this example allows $100 a day for a rental crossover, $30 per person per night for accommodation and $25 per person per day for food. We use 20 som per kilometre for running costs at a planning rate of 87.5 som to the US dollar.",
          "For two people, a week comes to $700 for the car, $360 for six nights, $350 for food and about $212 for mileage. Over ten days that becomes $1,000 for the car, $540 for nine nights, $500 for food and about $242 for mileage. The longer trip adds roughly $660 between you.",
          "This is a sample self-drive budget. Set aside another $700 for the refundable car deposit and allow for insurance, entry fees, local guides and horse rides. Enter prices for your own dates in the calculator before booking.",
        ],
      },
    ],
    tip: "Check both stops in Cholpon-Ata when you set your overnight stays on the map. You’ll need two separate one-night bookings with Karakol in between. On the longer trip, let your Karakol hosts know you’ll be back for one more night after Jyrgalan.",
    mapLabel: "Open the 7-day route on the map",
    relatedLabel: "How a private tour works",
  },
  fr: {
    title: "Le Kirghizistan en voiture depuis Bichkek en 7 ou 10 jours",
    description: "Comparez deux excursions en route estivales via Chong-Kemin, Issyk-Koul et Karakol, avec des arrêts de nuit, des temps de conduite et un budget pour deux avec ou sans Jyrgalan.",
    category: "Voyages routiers",
    alt: "Les falaises rouges de Jeti-Oguz vues depuis le belvédère",
    lead: "Imaginez votre sixième matin à Karakol. Avec une semaine à passer au Kirghizistan, il est temps de retourner aux plages d’Issyk-Koul. Avec trois jours à perdre, I'Id tourner vers l’est pour Jyrgalan. Séjournez deux nuits dans le village et vous obtenez une journée entière pour marcher dans les pâturages d’été pendant que la voiture reste à la maison d’hôtes.",
    tableTitle: "Deux itinéraires d’été",
    rows: [
      ["7 jours et 6 nuits", "Environ 927 km et 15 h 45 min de conduite. Environ 1622$ pour deux."],
      ["10 jours et 9 nuits", "Environ 1 057 km et 20 heures de conduite. Environ 2 282 $ pour deux."],
      ["Début et fin", "- Bichkek. Suivez la rive nord d’Issyk-Koul dans les deux sens, avec une nuit près du lac sur la route de retour."],
      ["Ce que les chiffres couvrent", "KyrgyzMap temps de conduite excluent les arrêts. L’échantillon de budget comprend un croisement de location. Le dépôt remboursable est énuméré séparément."],
    ],
    sections: [
      {
        heading: "Les trois premiers jours de Burana à Karakol",
        paragraphs: [
          "Jour 1. Quittez Bichkek le matin et donnez-vous une heure à la tour Burana pour voir le minaret et les figures de pierre sculptées dans le terrain. Continuez jusqu’à la vallée de Chong-Kemin pour la nuit. Laisser environ trois heures de conduite pour le jour 169 km.",
          "Jour 2. Je passerais la matinée à Chong-Kemin. Demandez à vos hôtes de vous diriger vers la rivière ou organisez une promenade à cheval à l’avance. Après le déjeuner, il se trouve à environ 155 km de Cholpon-Ata, une promenade d’environ deux heures et demie. Restez près du lac Issyk-Koul ce soir.",
          "Jour 3. Cherchez l’ibex sculpté dans les rochers au musée de pétroglyphes en plein air de Cholpon-Ata. Après le déjeuner, suivez la rive nord jusqu’à Karakol. Le trajet de 141 km dure environ deux heures et demie. Réservez la même chambre en ville pour trois nuits.",
        ],
      },
      {
        heading: "Deux jours à Karakol",
        photo: {
          src: "/map-photos/1482318.jpg", position: "50% 44%", credit: photoCredit,
          alt: "La cathédrale de la Sainte Trinité en bois à Karakol avec des dômes verts",
          caption: "Laissez la voiture derrière le cinquième jour et marchez dans le centre de Karakol jusqu’à la cathédrale Sainte-Trinité.",
        },
        paragraphs: [
          "Jour 4. Conduisez à Jeti-Oguz pour voir la crête de grès rouge connue sous le nom de Sept Taureau. Choisissez l’épingle de Sept Bulls sur la carte. Les rochers se trouvent au-delà du village sur la route de la station. Le voyage aller-retour couvre environ 63 km et prend environ une heure et demie au volant. Faites un pique-nique et revenez à Karakol pour la soirée.",
          "Jour 5. Laissez la voiture à votre maison d’hôtes. Marchez de la mosquée Dungan à la cathédrale de la Sainte Trinité en bois, puis dirigez-vous vers Bugu Bazaar pour un bol de frêne-fu, Karakol. Si vous allez dans les montagnes demain, réservez-vous ici. Passez la nuit à Karakol.",
        ],
      },
      {
        heading: "Comment terminer le voyage de 7 jours",
        paragraphs: [
          "Jour 6. Retracez le 141 km jusqu’à Cholpon-Ata. Même après deux heures et demie sur la route, vous aurez une grande partie de la journée à gauche pour la plage. J’aime passer la dernière nuit à l’eau pour rompre le long trajet vers la capitale.",
          "Jour 7. Il est à environ 258 km de Cholpon-Ata à Bichkek. La carte estime à un peu plus de quatre heures de conduite. Laissez plus de temps pour la circulation en quittant le lac, le déjeuner et la promenade dans la ville. Si vous cherchez un vol du matin, réservez-le le lendemain.",
        ],
      },
      {
        heading: "L’itinéraire de 10 jours avec deux nuits à Jyrgalan",
        map: tenDays,
        mapLabel: "Ouvrir le parcours de 10 jours sur la carte",
        paragraphs: [
          "Suivez le même plan pour les jours 1 à 5. Le jour 6, conduisez à l’est de Karakol à Jyrgalan. I.D. permet un peu plus de deux heures pour la 65 km de route. Vérifiez pour deux nuits et demandez à vos hôtes de dîner et un déjeuner pour demain.",
          "Jour 7. Marchez du village à Tulpar Tash, le rocher dont le héros Manas, cheval est dit avoir sauté de. Vous pouvez retourner ici ou continuer vers les pâturages d’été d’Eki Chat. Vérifiez le sentier et les prévisions avec un guide local le soir précédent et convenez d’un moment pour faire demi-tour. Reste à Jyrgalan ce soir.",
          "Jour 8. Si il pleuvait hier, vous avez encore un matin pour une courte promenade dans la vallée. Après le déjeuner, repartez à 65 km et passez la nuit à Karakol.",
          "Le jour 9, retournez au lac pour une nuit à Cholpon-Ata. Le jour 10 vous ramène à Bichkek. Ce sont les mêmes deux disques qui ferment le court voyage.",
        ],
      },
      {
        heading: "Ce que coûtent les trois jours supplémentaires",
        paragraphs: [
          "Utilisation KyrgyzMap, les tarifs de base de décembre 2026, cet exemple permet $100 par jour pour un croisement de location, $30 par personne par nuit pour le logement et $25 par personne par jour pour la nourriture. Nous utilisons 20 som par kilomètre pour les coûts d’exploitation à un taux de planification de 87,5 som par rapport au dollar américain.",
          "Pour deux personnes, une semaine coûte 700 $ pour la voiture, 360 $ pour six nuits, 350 $ pour la nourriture et environ 212 $ pour le kilométrage. Sur dix jours qui devient 1 000 $ pour la voiture, 540 $ pour neuf nuits, 500 $ pour la nourriture et environ 242 $ pour le kilométrage. Le voyage plus long ajoute environ 660 $ entre vous.",
          "C’est un exemple de budget autodidacte. Réserver un autre 700 $ pour le dépôt de voiture remboursable et permettre l’assurance, les frais d’entrée, les guides locaux et les promenades à cheval. Entrez les prix de vos propres dates dans la calculatrice avant de réserver.",
        ],
      },
    ],
    tip: "Vérifiez les deux arrêts à Cholpon-Ata lorsque vous placez vos nuitées sur la carte. Vous aurez besoin de deux réservations d’une nuit avec Karakol entre les deux. Lors du voyage plus long, faites savoir à vos hôtes Karakol que vous serez de retour pour une nuit de plus après Jyrgalan.",
    mapLabel: "Ouvrir le parcours de 7 jours sur la carte",
    relatedLabel: "Comment fonctionne un circuit privé",
  },
  it: {
    title: "Itinerario Kirghizistan per 7 o 10 giorni in auto da Bishkek",
    description: "Confronta due viaggi su strada estive attraverso Chong-Kemin, Issyk-Kul e Karakol, con fermate di pernottamento, tempi di guida e un budget per due con o senza Jyrgalan.",
    category: "Viaggi in strada",
    alt: "Le scogliere rosse di Jeti-Oguz viste dal lookout",
    lead: "Immagina la tua sesta mattina a Karakol. Con una settimana per trascorrere in Kirghizistan, è il momento di tornare alle spiagge di Issyk-Kul. Con tre giorni di anticipo, mi sarei rivolto a est per Jyrgalan. Soggiornare due notti in paese e si ottiene un'intera giornata per camminare attraverso i pascoli estivi mentre la macchina rimane presso la pensione.",
    tableTitle: "Due itinerari estivi",
    rows: [
      ["7 giorni e 6 notti", "Circa 927 km e 15 ore 45 min di guida. Circa $1,622 per due."],
      ["10 giorni e 9 notti", "Circa 1.057 km e 20 ore di guida. Circa 2,282 dollari per due."],
      ["Avvio e finitura", "Bishkek. Seguire la riva nord di Issyk-Kul entrambi i modi, con una notte vicino al lago sulla strada di ritorno."],
      ["Quali sono le cifre", "KyrgyzMap i tempi di guida escludono le fermate. Il budget del campione include un crossover di noleggio. Il deposito rimborsabile è elencato separatamente."],
    ],
    sections: [
      {
        heading: "I primi tre giorni da Burana a Karakol",
        paragraphs: [
          "Giorno 1. Lascia Bishkek al mattino e datti un'ora alla Burana Tower per vedere il minareto e le figure in pietra scolpite nel terreno. Continuare fino alla valle di Chong-Kemin per la notte. Permettere circa tre ore di guida per il giorno 169 km.",
          "Giorno 2. Passavo la mattina a Chong-Kemin. Chiedete ai vostri padroni di casa per le indicazioni per il fiume o organizzare un giro a cavallo in anticipo. Dopo pranzo, è circa 155 km a Cholpon-Ata, un'unità di circa due ore e mezza. Stanotte resta vicino al lago Issyk-Kul.",
          "Giorno 3. Cercate l'ibex scolpito nei massicci al museo petroglifico aperto di Cholpon-Ata. Dopo pranzo, seguire la riva nord per Karakol. Il 141 km di auto richiede circa due ore e mezza. Prenota la stessa camera in città per tre notti.",
        ],
      },
      {
        heading: "Due giorni con sede a Karakol",
        photo: {
          src: "/map-photos/1482318.jpg", position: "50% 44%", credit: photoCredit,
          alt: "La Cattedrale di Santa Trinità in legno di Karakol con cupole verdi",
          caption: "Lasciare la macchina dietro il giorno cinque e camminare attraverso il centro di Karakol alla Cattedrale della Santissima Trinità.",
        },
        paragraphs: [
          "Giorno 4. Guida a Jeti-Oguz per vedere la cresta rossa di arenaria conosciuta come i Seven Bulls. Scegli il pin Seven Bulls sulla mappa. Le rocce si trovano oltre il villaggio sulla strada per il resort. Il giro di andata copre circa 63 km e richiede circa un'ora e mezza dietro la ruota. Fai un picnic e torna a Karakol per la sera.",
          "Giorno 5. Lascia la macchina alla tua pensione. Camminare dalla moschea di Dungan alla cattedrale di Santa Trinità in legno, poi dirigersi verso Bugu Bazaar per una ciotola di ashlan-fu, piatto freddo di noodle di Karakol. Se domani ti stai dirigendo in montagna, fai scorta di snack qui. Trascorrete la notte a Karakol.",
        ],
      },
      {
        heading: "Come terminare il viaggio di 7 giorni",
        paragraphs: [
          "Giorno 6. Ripercorrere i 141 km a Cholpon-Ata. Anche dopo due ore e mezza sulla strada, avrete molto della giornata a sinistra per la spiaggia. Mi piace passare l'ultima notte in acqua per rompere il lungo viaggio alla capitale.",
          "Giorno 7. Si trova a circa 258 km da Cholpon-Ata a Bishkek. La mappa stima poco più di quattro ore di guida. Lasciare il tempo in più per il traffico lasciando il lago, il pranzo e la strada in città. Se stai cercando un volo mattutino, prenotalo per il giorno successivo.",
        ],
      },
      {
        heading: "L'itinerario di 10 giorni con due notti a Jyrgalan",
        map: tenDays,
        mapLabel: "Aprire la rotta di 10 giorni sulla mappa",
        paragraphs: [
          "Seguire lo stesso piano per i giorni da 1 a 5. Il giorno 6, guidare a est da Karakol a Jyrgalan. Permettevo poco più di due ore per l'auto 65 km. Controllate per due notti e chiedete ai vostri ospiti di cena e di pranzo al sacco per domani.",
          "Giorno 7. Cammina dal villaggio a Tulpar Tash, la roccia che il cavallo di Manas eroe si dice abbia saltato da. Potete tornare qui o continuare verso i pascoli estivi di Eki Chat. Controllare il percorso e le previsioni con una guida locale la sera prima e concordare sul momento di voltarsi. Rimani a Jyrgalan, stanotte.",
          "Giorno 8. Se pioveva ieri, hai ancora una mattina per una breve passeggiata nella valle. Dopo pranzo, guidare lo stesso 65 km di nuovo a Karakol e rimanere per la notte.",
          "Il giorno 9 torna al lago per una notte a Cholpon-Ata. Il 10o giorno ti riporta a Bishkek. Questi sono gli stessi due drive che chiudono il viaggio più breve.",
        ],
      },
      {
        heading: "Che cosa costano i tre giorni extra",
        paragraphs: [
          "Utilizzo KyrgyzMap’s dicembre 2026 prezzi base, questo esempio consente $100 al giorno per un noleggio crossover, $30 a persona per notte per alloggio e $25 a persona al giorno per il cibo. Usiamo 20 som per chilometro per i costi di esecuzione ad un tasso di pianificazione di 87.5 som per il dollaro USA.",
          "Per due persone, una settimana arriva a $700 per l'auto, $360 per sei notti, $350 per il cibo e circa $212 per chilometraggio. Più di dieci giorni che diventa $1,000 per l'auto, $540 per nove notti, $500 per il cibo e circa $242 per chilometraggio. Il viaggio più lungo aggiunge circa $660 tra voi.",
          "Questo è un bilancio auto-drive campione. Impostare da parte un altro $700 per il deposito di auto rimborsabile e consentire l'assicurazione, tasse di ingresso, guide locali e corse di cavalli. Inserisci i prezzi per le tue date nel calcolatore prima di prenotare.",
        ],
      },
    ],
    tip: "Controllate entrambe le fermate a Cholpon-Ata quando impostate i vostri pernottamenti sulla mappa. Avrai bisogno di due prenotazioni separate di una notte con Karakol tra di loro. Durante il viaggio più lungo, fate sapere ai vostri padroni di casa Karakol che sarete di nuovo per una notte dopo Jyrgalan.",
    mapLabel: "Aprire la rotta di 7 giorni sulla mappa",
    relatedLabel: "Come funziona un tour privato",
  },
};
