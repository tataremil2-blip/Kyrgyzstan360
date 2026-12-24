import type { TravelGuide } from "./travel-guides";

export const issykKulGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Подобрать маршрут по Иссык-Кулю", context: "Хочу съездить из Бишкека на Иссык-Куль и в Каракол. Помогите выбрать берег, остановки и ночёвки под наши даты и бюджет." },
    en: { label: "Plan my Issyk-Kul trip", context: "I’d like to travel from Bishkek to Issyk-Kul and Karakol. Please help me choose a shore, stops and overnight stays for our dates and budget." }, fr: { label: "Planifiez mon voyage d’Issyk-Koul", context: "J’aimerais voyager de Bichkek à Issyk-Koul et Karakol. Aidez-moi à choisir un rivage, des arrêts et des nuitées pour nos dates et notre budget." }, it: { label: "Organizza il mio viaggio Issyk-Kul", context: "Vorrei viaggiare da Bishkek a Issyk-Kul e Karakol. Per favore, aiutami a scegliere una spiaggia, fermate e pernottamenti per le nostre date e budget." },
  },
  slug: "issyk-kul-north-or-south",
  image: "/field/issyk-kul-evening.webp",
  imagePosition: "50% 54%",
  map: "/map?stops=bishkek,cholpon-ata,karakol",
  related: "/tours/group",
  sources: [
    { label: "Visit Kyrgyzstan · Issyk-Kul", href: "https://visitkyrgyzstan.kg/tour/around-issyk-kul-lake-2027/" },
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
  ],
  ru: {
    title: "Иссык-Куль — какой берег выбрать, северный или южный?",
    category: "Маршруты у озера",
    description: "Два пути из Бишкека в Каракол. Сравниваем пляжи Чолпон-Аты и каньоны южного берега Иссык-Куля, считаем километры и выбираем место для ночёвки.",
    alt: "Дорожка закатного солнца на воде у южного берега Иссык-Куля",
    lead: "Представьте первое утро у озера. Хочется после завтрака дойти до пляжа и оставить машину у гостиницы? Я бы поселился в Чолпон-Ате на севере. Если к завтраку вы уже готовы ехать за фотографиями красных скал, присмотритесь к южному берегу и ночёвке в Каджи-Сае.",
    tableTitle: "Из Бишкека в Каракол",
    rows: [
      ["Север через Чолпон-Ату", "Около 399 км и 6 ч 30 мин за рулём."],
      ["Юг с заездом к скалам «Семь Быков»", "Около 429 км и 7 ч 15 мин за рулём."],
      ["Что входит в расчёт", "KyrgyzMap учитывает дорогу по выбранным точкам в одну сторону. Добавьте время на прогулки, обед и съезды с трассы."],
      ["Одна ночь по пути", "На севере я бы выбрал Чолпон-Ату, на юге — Каджи-Сай или Тосор."],
    ],
    sections: [
      { heading: "Северный берег для отдыха у воды", paragraphs: [
        "На развилке у Балыкчы выбирайте дорогу на Чолпон-Ату. Из Бишкека до города около 257 км. Если вы едете с детьми или просто хотите провести пару дней у воды, узнайте у отеля, где находится вход на пляж, нужно ли переходить трассу и входит ли пользование пляжем в стоимость номера.",
        "Утром сходите в музей петроглифов под открытым небом. Среди камней с рисунками можно провести час, а потом вернуться к воде. Если вечером хотите быть в Караколе, оставьте на дорогу из Чолпон-Аты около двух с половиной часов плюс запас на остановки и трафик.",
      ] },
      { heading: "Южный берег для прогулок и красных скал",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Гости на тропе среди цветных гребней каньона Сказка",
          caption: "Каньон Сказка у Тосора. На эту остановку по южному берегу оставьте время для прогулки.",
        },
        paragraphs: [
        "Из Балыкчы поезжайте через Боконбаево в сторону Каджи-Сая. Я бы разбил дорогу на два дня. Первый вечер оставьте для прогулки по берегу. На следующее утро заедьте в каньон Сказка рядом с селом Тосор, где тропинки петляют между рыжими гребнями.",
        "Ближе к Караколу сверните в ущелье Джети-Огуз к скалам «Семь Быков». Оттуда до города остаётся около 32 км. Если хотите пройти выше по долине, выделите на ущелье отдельный день из Каракола.",
        "На карте южный путь задан через «Семь Быков». Съезд в Сказку и заезд к вашему жилью добавьте к расчёту отдельно. Дорога идёт вдоль озера через село Тосор. На высокогорный перевал Тосор подниматься не нужно.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "По южному берегу к «Семи Быкам»" },
      { heading: "Во сколько обойдётся разница в пути", paragraphs: [
        "У этих двух маршрутов разница около 30 км. При условном расходе 10 литров на 100 км получится примерно 40 литров по северу и 43 по югу. Умножьте разницу в три литра на цену на заправке. Затем сравните стоимость ночёвки и питания в двух посёлках на ваши даты.",
        "Если вы уже в Караколе без машины, можно отдельно съездить к «Семи Быкам». Destination Karakol указывает ориентир в 1 500–2 000 сом за машину в одну сторону. Для четверых это 375–500 сом с человека. Заранее уточните цену возвращения и ожидания. Просите довезти до курорта Джети-Огуз у скал. Одноимённое село вы проедете раньше.",
      ] },
      { heading: "Как увидеть оба берега за четыре дня", paragraphs: [
        "В первый день доезжайте до Чолпон-Аты и оставайтесь у воды. Во второй после петроглифов отправляйтесь в Каракол с ночёвкой. На третий день поезжайте обратно по южному берегу через Джети-Огуз до Тосора. В четвёртый утром загляните в Сказку и возвращайтесь в Бишкек через Балыкчы.",
        "Если на всё есть только выходные, я бы выбрал один берег и две остановки. На севере это пляж и петроглифы Чолпон-Аты. На юге — вечер в Каджи-Сае и утро в Сказке. Путь до Каракола в таком случае лучше оставить на другую поездку.",
      ] },
    ],
    tip: "Если выбираете жильё по фотографии пляжа, попросите хозяев показать на карте калитку к воде. От неё проложите пеший путь до вашей комнаты. Так будет понятно, удобно ли возвращаться в номер с детьми или вещами.",
    mapLabel: "По северу через Чолпон-Ату",
    relatedLabel: "Групповой тур с обоими берегами",
  },
  en: {
    title: "Issyk-Kul Lake — north or south shore?",
    category: "Lakeside routes",
    description: "Compare two drives from Bishkek to Karakol, from the beaches of Cholpon-Ata to the red cliffs of Jeti-Oguz. Pick a base and plan your stops around Issyk-Kul.",
    alt: "Sunset reflected in the water on the south shore of Issyk-Kul",
    lead: "Picture your first morning at the lake. Would you walk down to the beach after breakfast and leave the car at the hotel? I’d stay in Cholpon-Ata on the north shore. If you’d have your camera packed and be ready to head for the red cliffs, try a night in Kadji-Sai on the south shore.",
    tableTitle: "Bishkek to Karakol",
    rows: [
      ["North via Cholpon-Ata", "About 399 km and 6 hr 30 min of driving."],
      ["South via the Seven Bulls cliffs", "About 429 km and 7 hr 15 min of driving."],
      ["What the times cover", "KyrgyzMap estimates one-way driving time between the selected stops. Allow extra time for walks, lunch and detours."],
      ["One night on the way", "I’d pick Cholpon-Ata in the north and Kadji-Sai or Tosor in the south."],
    ],
    sections: [
      { heading: "The north shore for days on the beach", paragraphs: [
        "At Balykchy, take the road to Cholpon-Ata, about 257 km from Bishkek. If you’re travelling with children or simply want a couple of days on the beach, ask your hotel where the entrance is, whether you have to cross the main road and whether beach access is included in your room rate.",
        "Spend an hour among the stone carvings at the open-air petroglyph museum in the morning, then head back to the water. To reach Karakol by evening, allow about two and a half hours for the drive from Cholpon-Ata, plus a margin for stops and traffic.",
      ] },
      { heading: "The south shore for walks and red rock formations",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Visitors on a trail through the colourful ridges of Skazka Canyon",
          caption: "Skazka Canyon near Tosor. Leave time for a walk at this stop on the south shore.",
        },
        paragraphs: [
        "From Balykchy, drive through Bokonbaevo towards Kadji-Sai. I’d split this journey over two days and spend the first evening walking along the shore. The next morning, stop at Skazka, also known as Fairytale Canyon, near Tosor village. Footpaths wind between rust-coloured ridges.",
        "Closer to Karakol, turn up the Jeti-Oguz valley to the Seven Bulls cliffs. You’ll have about 32 km left to drive to town. If you’d like to hike further up the valley, give Jeti-Oguz a day of its own from Karakol.",
        "The map follows the south shore via the Seven Bulls. Allow extra distance for the turn into Skazka and the drive to your accommodation. Stay on the lakeside road through Tosor village. There’s no need to climb Tosor Pass.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "South shore via the Seven Bulls" },
      { heading: "How much extra does the longer drive cost?", paragraphs: [
        "The two routes differ by about 30 km. For a car averaging 10 litres per 100 km, that’s roughly 40 litres on the north shore and 43 on the south. Multiply the extra three litres by the price at the pump, then compare the cost of a room and meals in each village for your dates.",
        "Already in Karakol without a car? Destination Karakol lists a private taxi to Jeti-Oguz at roughly 1,500–2,000 KGS per car one way. Four people splitting the fare would pay 375–500 KGS each. Check the cost of waiting and the return journey before leaving. Ask for Jeti-Oguz Resort by the cliffs. The village of the same name comes first.",
      ] },
      { heading: "A four-day loop taking in both shores", paragraphs: [
        "Spend the first day getting to Cholpon-Ata and enjoying the beach. Visit the petroglyphs on day two and continue to Karakol for the night. On day three, head west along the south shore via Jeti-Oguz and sleep in Tosor. Visit Skazka on the fourth morning before returning to Bishkek via Balykchy.",
        "With just a weekend, I’d choose one shore and two stops. In the north, pair the beach with the rock carvings in Cholpon-Ata. In the south, spend an evening in Kadji-Sai and a morning in Skazka. Save Karakol for another trip.",
      ] },
    ],
    tip: "If a beach photo catches your eye, ask the host to mark the gate down to the water on a map. Trace the walking route back to your room to see how easy it will be with children or beach gear.",
    mapLabel: "North shore via Cholpon-Ata",
    relatedLabel: "Group tour covering both shores",
  },
  fr: {
    title: "Le lac Issyk-Koul — rive nord ou rive sud ?",
    category: "Itinéraires à flanc de lac",
    description: "Comparez deux trajets depuis Bichkek jusqu’à Karakol, des plages de Cholpon-Ata aux falaises rouges de Jeti-Oguz. Choisissez une base et planifiez vos arrêts autour d’Issyk-Koul.",
    alt: "Coucher de soleil reflété dans l’eau sur la rive sud d’Issyk-Koul",
    lead: "Imaginez votre premier matin au lac. Voulez-vous descendre à la plage après le petit déjeuner et quitter la voiture à l’hôtel ? Je resterais à Cholpon-Ata sur la rive nord. Si vous aviez votre appareil photo emballé et être prêt à vous diriger vers les falaises rouges, essayez une nuit à Kadji-Sai sur la rive sud.",
    tableTitle: "Bichkek à Karakol",
    rows: [
      ["Nord via Cholpon-Ata", "Environ 399 km et 6 h 30 de conduite."],
      ["Au sud, par les falaises des Seven Bulls", "Environ 429 km et 7 h 15 minutes de conduite."],
      ["Ce que les temps couvrent", "KyrgyzMap estime le temps de conduite en sens unique entre les arrêts sélectionnés. Laissez un temps supplémentaire pour les promenades, le déjeuner et les détours."],
      ["Une nuit en route", "Cholpon-Ata dans le nord et Kadji-Sai ou Tosor dans le sud."],
    ],
    sections: [
      { heading: "La rive nord pendant des jours sur la plage", paragraphs: [
        "A Balykchy, prendre la route de Cholpon-Ata, à environ 257 km de Bichkek. Si vous voyagez avec des enfants ou si vous voulez simplement quelques jours sur la plage, demandez à votre hôtel où se trouve l’entrée, si vous devez traverser la route principale et si l’accès à la plage est inclus dans votre tarif de chambre.",
        "Passez une heure au musée du pétroglyphe en plein air, puis retournez à l’eau. Pour atteindre Karakol le soir, laissez environ deux heures et demie pour la conduite de Cholpon-Ata, plus une marge pour les arrêts et la circulation.",
      ] },
      { heading: "La rive sud pour les promenades et les formations de roches rouges",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Les visiteurs sur un sentier à travers les crêtes colorées du Canyon de Skazka",
          caption: "Le canyon de Skazka près de Tosor. Laissez le temps de vous promener à cet arrêt sur la rive sud.",
        },
        paragraphs: [
        "De Balykchy, traversez Bokonbaevo en direction de Kadji-Sai. J’ai divisé ce voyage sur deux jours et passé la première soirée à marcher le long de la côte. Le lendemain matin, arrêtez-vous à Skazka, également connu sous le nom de Canyon Fairytale, près du village de Tosor. Les sentiers de randonnée serpentent entre les crêtes de couleur rouille.",
        "Plus près de Karakol, tournez vers la vallée de Jeti-Oguz jusqu’aux falaises des Seven Bulls. Vous aurez environ 32 km à gauche pour conduire à la ville. Si vous souhaitez remonter la vallée, donnez à Jeti-Oguz une journée de son propre côté de Karakol.",
        "La carte suit la rive sud par les Sept Bulls. Autoriser une distance supplémentaire pour le virage en Skazka et la conduite à votre logement. Restez sur la route du lac à travers le village de Tosor. Pas besoin de grimper au col Tosor.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "Côte sud par les Sept Bulls" },
      { heading: "Combien de plus coûte le trajet plus long ?", paragraphs: [
        "Les deux itinéraires diffèrent d’environ 30 km. Pour une voiture d’une moyenne de 10 litres par 100 km, cela représente environ 40 litres sur la rive nord et 43 sur le sud. Multipliez les trois litres supplémentaires par le prix à la pompe, puis comparez le coût d’une chambre et les repas dans chaque village pour vos dates.",
        "Déjà à Karakol sans voiture ? Destination Karakol liste un taxi privé pour Jeti-Oguz à environ 1500–2000 KGS par voiture d’un seul côté. Quatre personnes qui partageaient le tarif paieraient chacun 375 à 500 KGS. Vérifiez le coût de l’attente et le voyage de retour avant de partir. Demandez le Jeti-Oguz Resort près des falaises. Le village du même nom vient en premier.",
      ] },
      { heading: "Une boucle de quatre jours prenant dans les deux rives", paragraphs: [
        "Passez la première journée à Cholpon-Ata et profitez de la plage. Visitez les pétroglyphes le deuxième jour et continuez à Karakol pour la nuit. Le troisième jour, direction ouest le long de la rive sud via Jeti-Oguz et dormir à Tosor. Visitez Skazka le quatrième matin avant de retourner à Bichkek via Balykchy.",
        "Avec juste un week-end, je choisirais un rivage et deux arrêts. Au nord, jumeler la plage avec les sculptures rocheuses à Cholpon-Ata. Au sud, passez une soirée à Kadji-Sai et une matinée à Skazka. Sauvez Karakol pour un autre voyage.",
      ] },
    ],
    tip: "Si une photo de plage attire votre attention, demandez à l’hôte de marquer la porte vers l’eau sur une carte. Tracez le chemin de marche vers votre chambre pour voir à quel point il sera facile avec les enfants ou les équipements de plage.",
    mapLabel: "Côte Nord via Cholpon-Ata",
    relatedLabel: "Visite en groupe couvrant les deux rives",
  },
  it: {
    title: "Issyk-Kul Lake — la riva nord o sud?",
    category: "Percorsi di Lakeside",
    description: "Confronta due unità da Bishkek a Karakol, dalle spiagge di Cholpon-Ata alle scogliere rosse di Jeti-Oguz. Scegli una base e pianifica le tue fermate intorno a Issyk-Kul.",
    alt: "Tramonto riflesso nell'acqua sulla riva sud di Issyk-Kul",
    lead: "Immaginate la vostra prima mattina al lago. Passeresti alla spiaggia dopo la colazione e lascerai l'auto in hotel? Io starei a Cholpon-Ata sulla riva nord. Se avessi la tua fotocamera imballata e fossi pronto a testare per le scogliere rosse, prova una notte a Kadji-Sai sulla riva sud.",
    tableTitle: "Bishkek a Karakol",
    rows: [
      ["Nord via Cholpon-Ata", "Circa 399 km e 6 hr 30 min di guida."],
      ["Sud attraverso le scogliere dei Sette Bulls", "Circa 429 km e 7 ore 15 min di guida."],
      ["Che tempi coprono", "KyrgyzMap stima il tempo di guida a senso unico tra le fermate selezionate. Permettete di trascorrere delle passeggiate, pranzo e deviazioni."],
      ["Una notte sulla strada", "Preferirei Cholpon-Ata a nord e Kadji-Sai o Tosor a sud."],
    ],
    sections: [
      { heading: "La riva nord per giorni sulla spiaggia", paragraphs: [
        "A Balykchy, prendere la strada per Cholpon-Ata, a circa 257 km da Bishkek. Se viaggiate con i bambini o volete semplicemente un paio di giorni in spiaggia, chiedete al vostro hotel dove si trova l'ingresso, se dovete attraversare la strada principale e se l'accesso al mare è incluso nella tariffa della camera.",
        "Trascorrete un'ora tra le sculture in pietra al museo petroglifico all'aperto al mattino, poi tornate all'acqua. Per raggiungere Karakol di sera, consentire circa due ore e mezza per il viaggio da Cholpon-Ata, più un margine per fermate e traffico.",
      ] },
      { heading: "La riva sud per passeggiate e formazioni di roccia rossa",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Visitatori su un sentiero attraverso le coloratissime creste del Canyon di Skazka",
          caption: "Skazka Canyon vicino a Tosor. Lasciare il tempo per una passeggiata a questa fermata sulla riva sud.",
        },
        paragraphs: [
        "Da Balykchy, guidare attraverso Bokonbaevo verso Kadji-Sai. Mi dividevo questo viaggio per due giorni e trascorrevo la prima serata a piedi lungo la riva. La mattina seguente, fermata a Skazka, noto anche come Fairytale Canyon, vicino al villaggio di Tosor. I sentieri si snodano tra creste color ruggine.",
        "Più vicino a Karakol, si alza la valle Jeti-Oguz fino alle scogliere dei Seven Bulls. Avrete circa 32 km di distanza per guidare in città. Se volete fare un’escursione più in alto sulla valle, date a Jeti-Oguz un giorno di sé da Karakol.",
        "La mappa segue la riva sud attraverso i Seven Bulls. Permettete una distanza extra per la svolta in Skazka e la guida per la vostra sistemazione. Soggiorna sulla strada lungo il lago attraverso il villaggio di Tosor. Non c'è bisogno di salire Tosor Pass.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "La riva sud attraverso i Sette Bulls" },
      { heading: "Quanto in più costa il drive più lungo?", paragraphs: [
        "Le due rotte differiscono per circa 30 km. Per una macchina che media 10 litri per 100 km, che è circa 40 litri sulla riva nord e 43 a sud. Moltiplicare i tre litri extra al prezzo alla pompa, quindi confrontare il costo di una camera e pasti in ogni villaggio per le vostre date.",
        "Già a Karakol senza auto? La destinazione Karakol elenca un taxi privato per Jeti-Oguz a circa 1.500–2,000 KGS per auto in un modo. Quattro persone che dividevano la tariffa pagherebbero 375–500 KGS ciascuno. Controllare il costo di attesa e il viaggio di ritorno prima di partire. Chiedete il Jeti-Oguz Resort vicino alle scogliere. Il villaggio dello stesso nome viene prima.",
      ] },
      { heading: "Un ciclo di quattro giorni che si tiene in entrambe le rive", paragraphs: [
        "Trascorrere il primo giorno per arrivare a Cholpon-Ata e godersi la spiaggia. Visita i petroglifi il giorno due e continuare a Karakol per la notte. Il giorno tre, dirigersi verso ovest lungo la riva sud via Jeti-Oguz e dormire a Tosor. Visita Skazka la quarta mattina prima di tornare a Bishkek via Balykchy.",
        "Con un solo fine settimana, sceglierei una riva e due fermate. A nord, abbiglia la spiaggia con le sculture in pietra a Cholpon-Ata. A sud, passare una serata a Kadji-Sai e una mattina a Skazka. Salva Karakol per un altro viaggio.",
      ] },
    ],
    tip: "Se una foto sulla spiaggia cattura l'occhio, chiedere all'ospite di segnare il cancello giù per l'acqua su una mappa. Tracciate il percorso a piedi per tornare nella vostra camera per vedere quanto sarà facile con i bambini o attrezzatura da spiaggia.",
    mapLabel: "La costa settentrionale via Cholpon-Ata",
    relatedLabel: "Tour di gruppo che copre entrambe le sponde",
  },
};
