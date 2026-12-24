import type { TravelGuide } from "./travel-guides";

export const seasonGuide: TravelGuide = {
  slug: "best-time-to-visit-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Подобрать маршрут на мои даты", context: "Даты отпуска уже примерно известны. Подскажите, куда поехать в это время года и чем заменить горный участок, если дорогу закроют." },
    en: { label: "Find a route for my dates", context: "I have a travel window in mind. Which places would you recommend for that time of year, and what could we do if a mountain road closes?" }, fr: { label: "Trouver un itinéraire pour mes dates", context: "J’ai une fenêtre de voyage en tête. Quels endroits recommanderiez-vous pour cette période de l’année, et que pourrions-nous faire si une route de montagne se ferme ?" }, it: { label: "Trova un percorso per le mie date", context: "Ho in mente una finestra di viaggio. Quali posti consigliare per quel periodo dell'anno, e cosa potremmo fare se una strada di montagna si chiude?" },
  },
  image: "/journeys/12-days/highland-sky.jpeg",
  imagePosition: "50% 88%",
  map: "/map?stops=bishkek,burana,cholpon-ata,karakol",
  related: "/tours",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/plan-your-trip/when-to-visit/" },
    { label: "Visit Alay", href: "https://visitalay.com/plan-your-trip/" },
    { label: "Калмак-Ашуу · Kalmak-Ashuu", href: "https://mtd.gov.kg/Нарынская-область-Перевал-Калмак-Ашу/" },
    { label: "Кыргызгидромет · Kyrgyzhydromet", href: "https://www.meteo.kg/" },
  ],
  ru: {
    title: "Когда лучше ехать в Кыргызстан",
    description: "Календарь поездок по месяцам. Когда ночевать в юрте на Сон-Куле, кататься в Караколе и ехать вокруг Иссык-Куля, если высокие перевалы ещё в снегу.",
    category: "По сезонам",
    alt: "Путешественник у грунтовой дороги смотрит на озеро под низкими облаками",
    lead: "Если мечтаете проснуться в юрте у Сон-Куля, я бы выбрал июль или август. Для лыж в Караколе присмотрелся бы к январю и февралю. А если отпуск выпал на май, покажу, как доехать от башни Бурана до Иссык-Куля и оставить в плане целый день у воды.",
    tableTitle: "Выберите месяц по тому, что хочется увидеть",
    rows: [
      ["Январь и февраль", "Снег в Караколе. Для первого знакомства с горами начните с трасс у подъёмника."],
      ["Март и апрель", "Бишкек, башня Бурана и ночь в Чон-Кемине."],
      ["Май и июнь", "Северный берег Иссык-Куля и Каракол. Состояние высоких троп уточните на месте."],
      ["Июль и август", "Юрты на Сон-Куле и пешие выходы в горах."],
      ["Сентябрь и октябрь", "Ущелья рядом с Караколом и красные скалы Джети-Огуза."],
      ["Ноябрь и декабрь", "Города и озеро. Для катания дождитесь подтверждения от базы."],
    ],
    sections: [
      { heading: "Январь и февраль. Сколько дней оставить на снег", paragraphs: [
        "Для короткой поездки я бы остановился в Караколе на три ночи. В первый день спокойно доедете из Бишкека, на второй и третий останется время на склоны. В день возвращения не придётся торопиться к последнему подъёмнику и потом ехать в темноте.",
        "Если часть компании только встаёт на лыжи, договоритесь, где встретитесь на обед у базы. Внетрассовый выезд в Жыргалан планируйте отдельно с местным гидом. Обсудите опыт каждого участника и лавинную обстановку на конкретный день.",
      ], map: "/map?tour=winter-freeride", mapLabel: "Посмотреть зимнюю экспедицию на карте" },
      { heading: "Март и апрель. Выходные в Чуйской долине", paragraphs: [
        "В марте в Бишкеке можно попасть на празднование Нооруза. Проверьте городскую афишу на 21 марта и оставьте утро свободным. В апреле я бы взял два дня на поездку к башне Бурана и в Чон-Кемин. По дороге туда осмотрите каменные изваяния у башни, а второе утро проведите в долине.",
        "После дождя попросите хозяев гостевого дома подсказать короткую прогулку из села. Если тропа раскисла, можно договориться о совместном приготовлении ужина. Спросите об этом при бронировании.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Открыть маршрут на выходные" },
      { heading: "Май и июнь. Что делать, если Сон-Куль пока недоступен", paragraphs: [
        "В мае я бы поехал по северному берегу Иссык-Куля. В первый день остановитесь у Бураны и доезжайте до Чолпон-Аты. На следующий оставьте машину у гостевого дома, сходите к воде и погуляйте по берегу. В Каракол можно выехать на третье утро.",
        "В июне сначала позвоните в юрточный лагерь на Сон-Куле. Задайте два разных вопроса. По какому перевалу сегодня приехали гости? Принимает ли лагерь на ночёвку в ваши даты? После расчистки дороги до открытия конкретного лагеря может пройти время.",
      ] },
      { heading: "Июль и август. Утро на Сон-Куле", paragraphs: [
        "Чтобы застать озеро в утреннем свете, приезжайте накануне. Удобно переночевать в Кочкоре, утром проверить дорогу через Калмак-Ашуу и ехать к лагерю с запасом до темноты. Если хотите покататься верхом, на месте обсудите с проводником продолжительность прогулки и время возвращения.",
        "Даже летом я беру тёплую одежду и защиту от дождя. На следующий день оставьте время на завтрак и прогулку у воды, прежде чем загружать машину. Если уезжать на рассвете, легко пропустить именно то утро, ради которого сюда ехали.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Из Кочкора к озеру через Калмак-Ашуу" },
      { heading: "Сентябрь и октябрь. Когда перенести ночёвку в город", paragraphs: [
        "В начале сентября можно ещё успеть в горы, если погода и дорога позволяют. Перед выездом выясните, до какого числа работает выбранный лагерь. К октябрю я бы перенёс ночёвки в Каракол и оттуда съездил к скалам «Семь быков» в Джети-Огузе.",
        "У такого плана есть преимущество для фотографов. Можно выбрать утро с хорошей видимостью, а на дождливый день оставить рынок и обед в Караколе. При выезде из города уточните обратный трансфер, если едете без своей машины.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Из Каракола в Джети-Огуз и обратно" },
      { heading: "Ноябрь и декабрь. Как не зависеть от открытия трасс",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Следы на снегу у берега Иссык-Куля, на горизонте заснеженные горы",
          caption: "Иссык-Куль зимой. Даже в короткий день стоит остановиться у воды, пока светло.",
        },
        paragraphs: [
        "На ноябрь я бы запланировал несколько дней в Бишкеке и Караколе с переездом вдоль Иссык-Куля. На остановку у озера оставьте светлую часть дня. В декабре до бронирования проката уточните у базы, какие подъёмники и трассы уже работают.",
        "Если вас интересует тур с гидом, сравнивайте предложения на одинаковое число гостей и дней. Например, ориентир на сайте для восьмидневной зимней экспедиции — 196 300 сом за всю частную поездку. Это отдельная программа для опытных райдеров. Цену на свои даты, прокат и ски-пассы уточните до бронирования.",
      ] },
    ],
    tip: "Отметьте в календаре одну ночёвку, ради которой затевали поездку. Если это юрта на озере, оставьте рядом свободный день. Тогда при непогоде можно поменять дни местами и сохранить главное.",
    mapLabel: "Из Бишкека вдоль Иссык-Куля",
    relatedLabel: "Летние и зимние туры",
  },
  en: {
    title: "Best time to visit Kyrgyzstan, month by month",
    description: "Choose a month for skiing in Karakol, a yurt stay at Song-Kul or a road trip around Issyk-Kul. Find alternatives when high passes are still under snow.",
    category: "Seasons",
    alt: "A traveller by a dirt road looking towards the lake under low clouds",
    lead: "If you want to wake up in a yurt by Song-Kul, I’d pick July or August. For skiing in Karakol, I’d look at January and February. If your only week off is in May, you can take the road past Burana Tower and spend a whole day on the shore of Issyk-Kul.",
    tableTitle: "Pick a month for the trip you have in mind",
    rows: [
      ["January and February", "Snow in Karakol. Start with the lift-served runs if you’re new to the mountains."],
      ["March and April", "Bishkek, Burana Tower and a night in Chong-Kemin."],
      ["May and June", "The north shore of Issyk-Kul and Karakol. Ask locally about the higher trails."],
      ["July and August", "Yurt stays by Song-Kul and hiking in the mountains."],
      ["September and October", "Valleys near Karakol and the red rocks of Jeti-Oguz."],
      ["November and December", "Towns and lakeside stops. Wait for the resort to confirm ski conditions."],
    ],
    sections: [
      { heading: "January and February. Give yourself two days on the snow", paragraphs: [
        "For a short ski break I’d book three nights in Karakol. Use the first day for the drive from Bishkek. That gives you two full days on the mountain and a morning departure for the city, without having to drive back after the last lift.",
        "If some of your friends are learning to ski, pick a spot near the base to meet for lunch. Arrange any off-piste outing in Jyrgalan separately with a local guide. Discuss everyone’s experience and the avalanche conditions for that day.",
      ], map: "/map?tour=winter-freeride", mapLabel: "See the winter expedition on the map" },
      { heading: "March and April. Spend a weekend in the Chuy Valley", paragraphs: [
        "In March, check Bishkek’s calendar for the Nooruz spring celebrations on 21 March. In April I’d take two days for Burana Tower and Chong-Kemin. Look for the carved stone figures around the tower on your way out, then save the following morning for a walk in the valley.",
        "After rain, ask your hosts about a short walk from the village. If the trails are muddy, you could spend the afternoon helping prepare dinner instead. Ask about cooking together when you book.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Open the weekend route" },
      { heading: "May and June. Where to go if Song-Kul is still out of reach", paragraphs: [
        "In May I’d take the north shore of Issyk-Kul. Stop at Burana on the first day and continue to Cholpon-Ata for the night. Leave the car at your guesthouse the next morning and take your time walking along the shore. Head to Karakol on day three.",
        "In June, call your yurt camp at Song-Kul before setting off. Ask two questions. Which pass did guests use today? Will the camp be hosting people overnight on your dates? A road can open well before the family has set up its yurts.",
      ] },
      { heading: "July and August. Save a morning for Song-Kul", paragraphs: [
        "To catch the morning light on the lake, arrive the day before. Spend the previous night in Kochkor, check the road over Kalmak-Ashuu Pass at breakfast and leave plenty of daylight to find your camp. If you’d like to go riding, agree on a ride length and a return time with the local horse guide.",
        "Even in summer I pack a warm layer and a rain jacket. Give yourself time for breakfast and a stroll by the water before loading the car. If you set off at dawn, you’ll miss the very morning you came for.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Kochkor to Song-Kul via Kalmak-Ashuu" },
      { heading: "September and October. When to move your base to town", paragraphs: [
        "Early September can still work for the high country if the weather and roads cooperate. Check the camp’s closing date first. By October I’d sleep in Karakol and take a day trip to the Seven Bulls, a row of red cliffs at Jeti-Oguz.",
        "If you’re bringing a camera, staying in town gives you a choice of mornings. Pick the clearest one for the cliffs and spend a rainy one at the market over a long lunch. If you’re hiring a driver, agree on the return pickup before leaving town.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Karakol to Jeti-Oguz and back" },
      { heading: "November and December. Plan a trip that works before the lifts open",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Tracks in the snow on the shore of Issyk-Kul with snowy peaks across the water",
          caption: "Winter on Issyk-Kul. On short winter days, plan to reach the lake while it’s light.",
        },
        paragraphs: [
        "For November I’d spend a few days in Bishkek and Karakol, travelling between them along Issyk-Kul. Time your lakeside stop for daylight. In December, check which lifts and runs are open before committing to equipment hire.",
        "Compare guided trips for the same group size and number of days. For instance, the indicative price for our eight-day winter expedition is 196,300 KGS for the whole private trip. It’s a programme for experienced freeriders. Confirm the quote for your dates and ask about rentals and lift passes before booking.",
      ] },
    ],
    tip: "Pick the one night you’d be sorry to miss. If it’s the yurt by the lake, keep a day free on either side of that stay so you can swap plans if the weather turns.",
    mapLabel: "Bishkek to Karakol via Issyk-Kul",
    relatedLabel: "Summer and winter tours",
  },
  fr: {
    title: "Meilleur moment pour visiter le Kirghizistan, mois par mois",
    description: "Choisissez un mois pour skier à Karakol, un séjour à la yourte au Son-Koul ou un road trip autour d’Issyk-Koul. Trouvez des alternatives lorsque les cols élevés sont encore sous la neige.",
    category: "Saisons",
    alt: "Un voyageur par une route de terre regardant vers le lac sous des nuages bas",
    lead: "Si vous voulez vous réveiller dans une yourte de Son-Koul, je choisirais juillet ou août. Pour skier à Karakol, je vous invite à regarder janvier et février. Si votre seule semaine de congé est en mai, vous pouvez prendre la route au-delà de la tour Burana et passer une journée entière sur la rive d’Issyk-Koul.",
    tableTitle: "Choisissez un mois pour le voyage que vous avez en tête",
    rows: [
      ["Janvier et février", "Neige à Karakol. Commencez par les pistes desservies par ascenseur si vous êtes nouveau dans les montagnes."],
      ["Mars et avril", "Bichkek, Burana Tower et une nuit à Chong-Kemin."],
      ["Mai et juin", "La rive nord d’Issyk-Koul et de Karakol. Demandez-nous localement sur les sentiers supérieurs."],
      ["Juillet et août", "Yurt reste à Son-Koul et se balade dans les montagnes."],
      ["Septembre et octobre", "Vallées près de Karakol et les rochers rouges de Jeti-Oguz."],
      ["Novembre et décembre", "Villes et arrêts au bord du lac. Attendez que la station confirme les conditions de ski."],
    ],
    sections: [
      { heading: "Janvier et février. Donnez-vous deux jours sur la neige", paragraphs: [
        "Pour une courte pause ski I, réservez trois nuits à Karakol. Utilisez le premier jour pour le trajet depuis Bichkek. Cela vous donne deux jours complets sur la montagne et un départ matinal pour la ville, sans avoir à retourner en voiture après le dernier ascenseur.",
        "Si certains de vos amis apprennent à skier, choisissez un endroit près de la base pour se réunir pour le déjeuner. Disposer toute sortie hors piste à Jyrgalan séparément avec un guide local. Discutez de l’expérience de chacun et des conditions d’avalanche pour ce jour-là.",
      ], map: "/map?tour=winter-freeride", mapLabel: "Voir l’expédition d’hiver sur la carte" },
      { heading: "Mars et avril. Passez un week-end dans la vallée du Chuy", paragraphs: [
        "En mars, vérifiez le calendrier des célébrations du printemps de Nooruz le 21 mars. En avril, il faut deux jours pour la tour Burana et Chong-Kemin. Recherchez les figures de pierre sculptées autour de la tour en sortant, puis sauvez le lendemain matin pour une promenade dans la vallée.",
        "Après la pluie, demandez à vos hôtes de se promener à quelques pas du village. Si les sentiers sont boueux, vous pourriez passer l’après-midi à préparer le dîner. Demandez-lui de cuisiner ensemble quand vous réservez.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Ouvrir le parcours du week-end" },
      { heading: "Mai et juin. Où aller si Son-Koul est toujours hors de portée", paragraphs: [
        "En mai I-Id prendre la rive nord d’Issyk-Koul. Arrêtez-vous à Burana le premier jour et continuez à Cholpon-Ata pour la nuit. Laissez la voiture à votre maison d’hôtes le lendemain matin et prenez votre temps le long de la côte. Allez à Karakol le troisième jour.",
        "En juin, appelez votre camp de yourtes à Son-Koul avant de partir. Posez deux questions. Quel laissez-passer les invités ont-ils utilisé aujourd’hui ? Le camp accueillera-t-il des gens pendant la nuit à vos dates ? Une route peut bien s’ouvrir avant que la famille n’ait installé ses yourtes.",
      ] },
      { heading: "Juillet et août. Sauvez une matinée pour Son-Koul", paragraphs: [
        "Pour attraper le feu du matin sur le lac, arrivez la veille. Passez la nuit précédente à Kochkor, vérifiez la route au-dessus du col Kalmak-Ashuu au petit déjeuner et laissez beaucoup de lumière du jour pour trouver votre camp. Si vous souhaitez aller à cheval, vous devez vous entendre sur une durée de trajet et un temps de retour avec le guide de cheval local.",
        "Même en été, je fais une couche chaude et une veste de pluie. Donnez-vous le temps pour le petit déjeuner et une promenade au bord de l’eau avant de charger la voiture. Si vous partez à l’aube, vous manquerez le matin où vous êtes venu.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Kochkor à Son-Koul via Kalmak-Ashuu" },
      { heading: "Septembre et octobre. Quand déménager votre base en ville", paragraphs: [
        "Au début de septembre, le pays peut encore travailler pour le haut niveau si les conditions météorologiques et les routes coopèrent. Vérifiez la date de fermeture du camp d’abord. En octobre, je dormais à Karakol et je me rendais à la suite des sept taureaux, une rangée de falaises rouges à Jeti-Oguz.",
        "Si vous apportez une caméra, rester en ville vous donne un choix de matins. Choisissez le plus clair pour les falaises et passez un pluvieux au marché pendant un long déjeuner. Si vous engagez un chauffeur, acceptez le ramassage avant de quitter la ville.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Karakol à Jeti-Oguz et retour" },
      { heading: "Novembre et décembre. Planifiez un voyage qui fonctionne avant l’ouverture des ascenseurs",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Traces dans la neige sur la rive d’Issyk-Koul avec des pics neigeux à travers l’eau",
          caption: "L’hiver sur Issyk-Koul. En de courtes journées d’hiver, prévoyez d’atteindre le lac pendant qu’il est léger.",
        },
        paragraphs: [
        "Pour novembre I, il a passé quelques jours à Bichkek et Karakol, en voyageant entre eux le long d’Issyk-Koul. C’est l’heure de votre arrêt de jour. En décembre, vérifiez quels ascenseurs et quels parcours sont ouverts avant de vous engager à louer des équipements.",
        "Comparez les voyages guidés pour la même taille de groupe et le même nombre de jours. Par exemple, le prix indicatif de notre expédition hivernale de huit jours est de 196 300 KGS pour tout le voyage privé. C’est un programme pour les freeriders expérimentés. Confirmez le devis pour vos dates et demandez des informations sur les locations et les laissez-passer avant de réserver.",
      ] },
    ],
    tip: "Choisissez la nuit que vous auriez à manquer. Si elle est près du lac, gardez une journée libre de chaque côté de ce séjour afin que vous puissiez échanger des plans si le temps tourne.",
    mapLabel: "Bichkek à Karakol via Issyk-Koul",
    relatedLabel: "Circuits d’été et d’hiver",
  },
  it: {
    title: "Il periodo migliore per un viaggio in Kirghizistan, mese per mese",
    description: "Scegli un mese per sciare a Karakol, un soggiorno a Song-Kul o una gita in auto intorno a Issyk-Kul. Trovare alternative quando i passaggi alti sono ancora sotto la neve.",
    category: "Stagioni",
    alt: "Un viaggiatore da una strada sterrata che guarda verso il lago sotto nuvole basse",
    lead: "Se volete svegliarvi in una yurt di Song-Kul, io sceglierei luglio o agosto. Per sciare a Karakol, guarderei gennaio e febbraio. Se la tua unica settimana di riposo è a maggio, puoi prendere la strada oltre Burana Tower e trascorrere un'intera giornata sulla riva di Issyk-Kul.",
    tableTitle: "Scegli un mese per il viaggio che hai in mente",
    rows: [
      ["Gennaio e Febbraio", "Neve a Karakol. Iniziate con le piste di risalita se siete nuovi per le montagne."],
      ["Marzo e aprile", "Bishkek, Burana Tower e una notte a Chong-Kemin."],
      ["Maggio e giugno", "La riva nord di Issyk-Kul e Karakol. Chiedete a livello locale sui percorsi più alti."],
      ["Luglio e agosto", "Yurt soggiorna da Song-Kul e escursioni in montagna."],
      ["Settembre e ottobre", "Valli vicino a Karakol e le rocce rosse di Jeti-Oguz."],
      ["Novembre e dicembre", "Città e fermate lungo la riva del lago. Attendere che il resort confermi le condizioni di sci."],
    ],
    sections: [
      { heading: "Gennaio e Febbraio. Dare voi stessi due giorni sulla neve", paragraphs: [
        "Per una breve pausa sci, prenotare tre notti a Karakol. Utilizzare il primo giorno per il drive da Bishkek. Questo vi dà due giorni pieni sulla montagna e una partenza mattutina per la città, senza dover guidare indietro dopo l'ultimo ascensore.",
        "Se alcuni dei tuoi amici stanno imparando a sciare, scegli un posto vicino alla base per incontrarti a pranzo. Organizza qualsiasi fuoripista a Jyrgalan separatamente con una guida locale. Discutere l’esperienza di tutti e le condizioni di valanga per quel giorno.",
      ], map: "/map?tour=winter-freeride", mapLabel: "Vedere la spedizione invernale sulla mappa" },
      { heading: "Marzo e Aprile. Trascorrere un weekend nella Valle del Chuy", paragraphs: [
        "A marzo, controllare il calendario di Bishkek per le celebrazioni di primavera Nooruz il 21 marzo. Ad aprile ci vorrebbero due giorni per la Burana Tower e Chong-Kemin. Cercate le figure in pietra scolpite intorno alla torre mentre uscite, poi risparmiate la mattina seguente per una passeggiata nella valle.",
        "Dopo la pioggia, chiedere ai vostri padroni di casa circa una breve passeggiata dal villaggio. Se i sentieri sono fangosi, si potrebbe trascorrere il pomeriggio aiutando a preparare la cena invece. Chiedi di cucinare insieme quando prenoti.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Aprire la rotta del fine settimana" },
      { heading: "Maggio e giugno. Dove andare se Song-Kul è ancora fuori portata", paragraphs: [
        "A maggio prenderei la riva nord di Issyk-Kul. Fermati a Burana il primo giorno e continua a Cholpon-Ata per la notte. Lasciare la macchina alla vostra pensione la mattina successiva e prendere il vostro tempo a piedi lungo la riva. Andate a Karakol il giorno tre.",
        "A giugno, chiama il tuo campo yurt a Song-Kul prima di partire. Fai due domande. Quale pass ha usato oggi gli ospiti? Il campo ospiterà la gente durante la notte nelle vostre date? Una strada può aprire bene prima che la famiglia abbia stabilito i suoi yurts.",
      ] },
      { heading: "Luglio e agosto. Salvare una mattina per Song-Kul", paragraphs: [
        "Per prendere la luce del mattino sul lago, arrivare il giorno prima. Trascorrere la notte precedente a Kochkor, controllare la strada sopra Kalmak-Ashuu Passo a colazione e lasciare un sacco di luce per trovare il vostro campo. Se volete andare in bicicletta, concordate su una lunghezza di corsa e un tempo di ritorno con la guida di cavallo locale.",
        "Anche in estate imballo uno strato caldo e una giacca da pioggia. Concediti il tempo per la colazione e una passeggiata in acqua prima di caricare l'auto. Se ti alzi all'alba, ti mancherà la mattina che sei venuto per.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Kochkor a Song-Kul via Kalmak-Ashuu" },
      { heading: "Settembre e ottobre. Quando spostare la vostra base in città", paragraphs: [
        "L'inizio di settembre può ancora lavorare per l'alto paese se il tempo e le strade cooperano. Controllare prima la data di chiusura del campo. Entro ottobre dormivo a Karakol e facevo un viaggio di un giorno ai Sette Bulls, una fila di scogliere rosse a Jeti-Oguz.",
        "Se stai portando una telecamera, soggiornare in città ti dà una scelta di mattine. Scegli la più chiara per le scogliere e spendi una piovosa al mercato per un lungo pranzo. Se si sta assumendo un driver, concordare sul pick-up di ritorno prima di lasciare la città.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Karakol a Jeti-Oguz e indietro" },
      { heading: "Novembre e dicembre. Pianifica un viaggio che funziona prima che gli impianti si aprano",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Tracce nella neve sulla riva di Issyk-Kul con cime nevose attraverso l'acqua",
          caption: "Inverno su Issyk-Kul. Nelle brevi giornate invernali, pianificare di raggiungere il lago mentre è leggero.",
        },
        paragraphs: [
        "Per novembre trascorrevo qualche giorno a Bishkek e Karakol, viaggiando tra loro lungo Issyk-Kul. Tempo la vostra fermata lago per la luce del giorno. A dicembre, controllare quali ascensori e piste sono aperti prima di impegnarsi a noleggio attrezzature.",
        "Confronta le visite guidate per la stessa dimensione del gruppo e il numero di giorni. Ad esempio, il prezzo indicativo per la nostra spedizione invernale di otto giorni è di 196,300 KGS per l'intero viaggio privato. È un programma per i freerider esperti. Confermare il preventivo per le date e chiedere informazioni sugli affitti e sui passaggi di ascensore prima della prenotazione.",
      ] },
    ],
    tip: "Scegli la notte che ti dispiacerebbe perderti. Se è lo yurt vicino al lago, mantenere un giorno libero su entrambi i lati di quel soggiorno in modo da poter scambiare i piani se il tempo gira.",
    mapLabel: "Bishkek a Karakol via Issyk-Kul",
    relatedLabel: "Escursioni estive e invernali",
  },
};
