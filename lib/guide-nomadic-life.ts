import type { TravelGuide } from "./travel-guides";

const frame = {
  src: "/map-photos/97437089.jpg", position: "50% 63%",
  credit: {
    name: "Adam Harangozó",
    url: "https://commons.wikimedia.org/wiki/File:Dismantling_a_Yurt_at_Lake_Tuz-Kol_at_Kyzyl-Tuu.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
const workshop = {
  src: "/map-photos/165522579.jpg", position: "50% 70%",
  credit: {
    name: "Adamboluu",
    url: "https://commons.wikimedia.org/wiki/File:Work_studio_of_a_shyrdak_maker_Ainagul_apa_in_Kochkor,_Kyrgyzstan.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};
const valleyRoute = "/map?stops=bishkek,bokonbaevo,kochkor,bishkek";

export const nomadicGuide: TravelGuide = {
  slug: "kyrgyzstan-nomadic-life",
  published: "2026-12-23",
  updated: "2026-12-23",
  image: "/journeys/12-days/yurt-sunset.jpeg",
  imagePosition: "50% 95%",
  map: "/map?stops=bishkek,bokonbaevo,kochkor,kalmak-ashuu-pass,sonkol,kalmak-ashuu-pass,kochkor,bishkek",
  related: "/experiences/silk-road-culture",
  sources: [
    { label: "CBT Kochkor", href: "https://cbtkochkor.com/about/" },
    { label: "Destination Karakol · South Shore (PDF)", href: "https://destinationkarakol.com/wp-content/uploads/2017/10/SouthShore_Brochures.pdf" },
    { label: "UNESCO · Ala-kiyiz & Shyrdak", href: "https://ich.unesco.org/en/USL/ala-kiyiz-and-shyrdak-art-of-kyrgyz-traditional-felt-carpets-00693" },
    { label: "UNESCO · Yurts", href: "https://ich.unesco.org/en/RL/traditional-knowledge-and-skills-in-making-kyrgyz-kazakh-and-karakalpak-yurts-turkic-nomadic-dwellings-02284" },
  ],
  inquiry: {
    ru: {
      label: "Обсудить поездку с Эмилем",
      context: "Хочется побывать у мастеров в Кызыл-Туу и Кочкоре и переночевать у семьи на летнем пастбище. Помогите согласовать визиты на наши даты и уточнить, понадобится ли переводчик.",
    },
    en: {
      label: "Plan a family stay with Emil",
      context: "We’d like to meet local artisans in Kyzyl-Tuu and Kochkor and stay with a family on the summer pasture. Could you check whether our dates work for the hosts and whether we’ll need an interpreter?",
    },
    fr: {
      label: "Préparer le séjour avec Emil",
      context: "Nous aimerions rencontrer des artisans à Kyzyl-Tuu et à Kotchkor et passer une nuit chez une famille à l’alpage. Pourriez-vous vérifier les disponibilités et nous dire s’il faut prévoir un interprète ?",
    },
    it: {
      label: "Organizza il viaggio con Emil",
      context: "Vorremmo conoscere gli artigiani di Kyzyl-Tuu e Kochkor e passare una notte con una famiglia all’alpeggio. Puoi verificare se ci possono ospitare nelle nostre date e se ci servirà un interprete?",
    },
  },
  ru: {
    title: "Кочевая жизнь в Кыргызстане — от мастерской до джайлоо",
    description: "Четыре дня из Бишкека через Кызыл-Туу и Кочкор на Сон-Куль. Как договориться о встрече с мастерами, переночевать у семьи и вести себя в гостях.",
    category: "В гостях у семьи",
    alt: "Юрты в ряд у воды на фоне розового заката",
    lead: "Вечером в юрте на Сон-Куле посмотрите, как жерди сходятся над головой, а потом переведите взгляд на войлочный ковёр под ногами. Я бы поехал к озеру через две мастерские. Тогда к третьему вечеру вы уже будете знать, как согнули эти жерди и сколько работы в одном завитке на ковре.",
    tableTitle: "Четыре дня и три ночи летом",
    rows: [
      ["День 1 · 267 км", "Из Бишкека через Кызыл-Туу в Боконбаево. Ночь у южного берега Иссык-Куля."],
      ["День 2 · 119 км", "В Кочкор на занятие по войлоку. Ужин и ночёвка в гостевом доме."],
      ["День 3 · 125 км", "Через перевал Калмак-Ашуу на Сон-Куль. Ночь в юрте по договорённости."],
      ["День 4 · 319 км", "Обратно через Кочкор в Бишкек. Оставьте на дорогу весь день."],
    ],
    sections: [
      {
        heading: "Как выбрать семью для ночёвки",
        paragraphs: [
          "Джайлоо — это летнее пастбище. Некоторые семьи на тёплые месяцы перегоняют туда скот и принимают гостей. Если хотите провести время вместе, спросите в местном объединении CBT в Кочкоре, кто будет на пастбище в ваши даты и у кого можно поужинать за общим столом.",
          "Я бы попросил подтвердить три вещи. В какой юрте будете спать? Сможете ли поговорить с хозяевами без переводчика? Сколько стоят ужин, завтрак и ночлег для всей компании? Километраж в таблице рассчитан между ориентирами KyrgyzMap. Съезды к мастерским и юрте нужно уточнить у хозяев.",
        ],
      },
      {
        heading: "День 1. Как дерево становится юртой в Кызыл-Туу",
        paragraphs: [
          "Выезжайте из Бишкека утром. По дороге вдоль южного берега Иссык-Куля остановитесь в Кызыл-Туу. С мастером заранее обсудите, что вам хочется попробовать. Можно застать работу над отдельной деталью или договориться об участии в сборке юрты.",
          "Попросите показать, как складывается решётчатая стена — кереге. А когда будете смотреть на крышу, найдите түндүк, деревянный круг в её центре. Перед отъездом в Боконбаево спросите, какую деталь труднее всего заменить в горах.",
        ],
        photo: { ...frame, alt: "Красная решётка и жерди крыши разобранной наполовину юрты", caption: "У Кызыл-Туу снимают войлок с юрты. Теперь видно, как устроен каркас." },
      },
      {
        heading: "День 2. Что можно успеть в мастерской Кочкора",
        paragraphs: [
          "Из Боконбаево я бы выехал после завтрака, а занятие назначил на вторую половину дня. При записи спросите, дадут ли вам поработать с шерстью самим и входит ли материал в стоимость.",
          "Если интересует шырдак, попросите показать изнанку ковра и место, где соединяются два цвета войлока. Если хочется увезти свою работу, договоритесь о небольшом образце и узнайте, успеет ли он высохнуть до утреннего выезда.",
        ],
        photo: { ...workshop, alt: "Розовый и зелёный узор на полу мастерской среди рулонов войлока", caption: "Мастерская в Кочкоре. Попросите мастерицу рассказать, как в её семье называют один из этих узоров." },
      },
      {
        heading: "День 3. Вечер с хозяевами на Сон-Куле",
        paragraphs: [
          "Перед выездом подтвердите проезд через Калмак-Ашуу, место встречи и время ужина. На пастбище подождите, пока вас пригласят внутрь, и спросите, где оставить обувь и вещи. Если хозяева заняты со скотом, дайте им спокойно закончить работу.",
          "Сначала познакомьтесь, потом доставайте камеру. Разрешение сделать портрет и согласие на публикацию снимка лучше спросить отдельно. За ужином мне интересно узнать, как семья решает, когда весной пора подниматься в горы и когда возвращаться в село.",
        ],
      },
      {
        heading: "День 4. Возвращение и запасной вариант",
        paragraphs: [
          "После завтрака спускайтесь тем же перевалом в Кочкор. Здесь удобно сделать перерыв на обед перед дорогой в Бишкек. Вылет я бы оставил на следующий день.",
          "Если ещё в Кочкоре выяснится, что перевал закрыт или семья не поднялась на джайлоо, спросите о второй ночи в гостевом доме. Освободившийся день можно посвятить работе с войлоком, если мастерица свободна.",
        ],
        map: valleyRoute, mapLabel: "Посмотреть маршрут без перевала",
      },
    ],
    tip: "Пришлите хозяевам один конкретный вопрос заранее. «Можно ли вместе с вами поставить одну секцию кереге?» Так мастеру проще подобрать время и подготовить помещение или двор.",
    mapLabel: "Открыть маршрут на четыре дня",
    relatedLabel: "Узнать больше о культуре Кыргызстана",
  },
  en: {
    title: "Nomadic life in Kyrgyzstan, from a workshop to a summer pasture",
    description: "A four-day trip from Bishkek to Song-Kul via Kyzyl-Tuu and Kochkor. Meet yurt makers, try felt making and arrange a stay with a herding family.",
    category: "Staying with local families",
    alt: "A line of yurts beside the water at sunset under a pink sky",
    lead: "On your first evening in a yurt at Song-Kul, follow the curve of the roof poles above you, then look at the felt rug under your feet. I like to stop at two workshops on the way to the lake. By the third evening you’ll know how the poles got their shape and how much work went into a single curl on the rug.",
    tableTitle: "Four summer days, three nights",
    rows: [
      ["Day 1 · 267 km", "Bishkek to Bokonbaevo via Kyzyl-Tuu. Stay near the south shore of Issyk-Kul."],
      ["Day 2 · 119 km", "Drive to Kochkor for a felt workshop. Have dinner and stay at a family guesthouse."],
      ["Day 3 · 125 km", "Cross Kalmak-Ashuu Pass to Song-Kul. Arrange a night in a yurt in advance."],
      ["Day 4 · 319 km", "Return to Bishkek via Kochkor. Allow the full day for the journey."],
    ],
    sections: [
      {
        heading: "How to arrange a stay with a herding family",
        paragraphs: [
          "A jailoo is a summer pasture. Some families move their livestock up to the high meadows for the warmer months and welcome visitors there. If you’d like to share a meal, ask the local community tourism group, CBT Kochkor, which families will be on the pasture on your dates and who has room at the table.",
          "I’d check three things before booking. Which yurt will you sleep in? Do you share a language with your hosts? What’s the total for dinner, a bed and breakfast for your whole party? The distances here are between the stops on KyrgyzMap. Ask your hosts for the last few turns to each workshop and the yurt.",
        ],
      },
      {
        heading: "Day 1. How wood becomes a yurt in Kyzyl-Tuu",
        paragraphs: [
          "Leave Bishkek in the morning and stop in Kyzyl-Tuu on the south shore of Issyk-Kul. Discuss the visit with the maker ahead of time. You might see one part of the frame taking shape or arrange to lend a hand putting a yurt up.",
          "Ask to see how the lattice wall, or kerege, folds away. Look for the tündük, the wooden ring at the centre of the roof. Before heading on to Bokonbaevo, ask which piece is hardest to replace up in the mountains.",
        ],
        photo: { ...frame, alt: "Red lattice walls and roof poles of a partly dismantled yurt", caption: "As the felt comes off a yurt near Kyzyl-Tuu, you can see how the frame fits together." },
      },
      {
        heading: "Day 2. What you can make in an afternoon in Kochkor",
        paragraphs: [
          "I’d leave Bokonbaevo after breakfast and book an afternoon session in Kochkor. Check whether you’ll get to work with the wool yourself and whether the price includes materials.",
          "If you’re curious about shyrdak rugs, ask to see the stitching on the back where two colours of felt meet. If you’d like to take home your own work, agree on a small sample and check that it can dry before you leave in the morning.",
        ],
        photo: { ...workshop, alt: "Pink and green patterns on a workshop floor among rolls of felt", caption: "A workshop in Kochkor. Ask the maker what her family calls one of these motifs." },
      },
      {
        heading: "Day 3. An evening with your hosts at Song-Kul",
        paragraphs: [
          "Before setting off, confirm that Kalmak-Ashuu Pass is open, where to meet and when dinner will be served. At the pasture, wait for an invitation to come inside and ask where to leave shoes and bags. If your hosts are tending to their animals, give them time to finish.",
          "Get to know each other before reaching for the camera. Ask separately about taking a portrait and sharing it online. Over dinner I’d ask how the family decides when to head up to the summer pasture and when to bring the animals back to the village.",
        ],
      },
      {
        heading: "Day 4. The drive home and an alternative if the pass closes",
        paragraphs: [
          "After breakfast, head back over the same pass to Kochkor. It’s a good place to stop for lunch before continuing to Bishkek. I’d book my flight for the following day.",
          "If you learn in Kochkor that the pass is closed or the family hasn’t moved up yet, ask about a second night at the guesthouse. If the felt maker has time, you could spend the extra day finishing a piece with her.",
        ],
        map: valleyRoute, mapLabel: "See the route without the pass",
      },
    ],
    tip: "Send one specific question before the visit. For example, “Could we help you put up a section of the kerege?” It gives the maker time to choose a suitable moment and set aside space in the yard.",
    mapLabel: "Open the four-day route",
    relatedLabel: "Explore Kyrgyz culture",
  },
  fr: {
    title: "Vie nomade au Kirghizistan, de l’atelier à l’alpage",
    description: "Quatre jours de Bichkek au lac Son-Koul par Kyzyl-Tuu et Kotchkor. Comment rencontrer les artisans, travailler le feutre et dormir chez une famille d’éleveurs.",
    category: "Chez l’habitant",
    alt: "Une rangée de yourtes au bord de l’eau sous un ciel rose au coucher du soleil",
    lead: "Le soir, dans une yourte au bord du Son-Koul, suivez du regard la courbe des perches du toit, puis observez le tapis sous vos pieds. En chemin, je vous propose deux haltes chez des artisans. Au troisième soir, vous saurez déjà comment on courbe le bois et combien de travail demande une seule volute sur le tapis.",
    tableTitle: "Quatre jours et trois nuits en été",
    rows: [
      ["Jour 1 · 267 km", "De Bichkek à Bokonbaïevo par Kyzyl-Tuu. Nuit près de la rive sud de l’Issyk-Koul."],
      ["Jour 2 · 119 km", "Route vers Kotchkor pour un atelier de feutre. Dîner et nuit en maison d’hôtes."],
      ["Jour 3 · 125 km", "Passage du col de Kalmak-Achou vers le Son-Koul. Nuit en yourte à réserver à l’avance."],
      ["Jour 4 · 319 km", "Retour à Bichkek par Kotchkor. Gardez toute la journée pour le trajet."],
    ],
    sections: [
      {
        heading: "Comment séjourner chez une famille d’éleveurs",
        paragraphs: [
          "Le mot kirghiz « jailoo » désigne un pâturage d’été. Certaines familles y montent avec leurs troupeaux à la belle saison et y accueillent des voyageurs. Si vous souhaitez partager leur repas, demandez à l’association locale de tourisme communautaire CBT Kochkor quelles familles seront à l’alpage à vos dates et pourront vous recevoir à leur table.",
          "Je poserais trois questions avant de réserver. Dans quelle yourte dormirez-vous ? Avez-vous une langue en commun avec vos hôtes ? Quel est le tarif pour votre groupe, dîner et petit déjeuner compris ? Les distances indiquées relient les étapes de KyrgyzMap. Demandez à vos hôtes de vous préciser les derniers virages pour rejoindre chaque atelier et la yourte.",
        ],
      },
      {
        heading: "Jour 1. À Kyzyl-Tuu, de la pièce de bois à la yourte",
        paragraphs: [
          "Partez de Bichkek le matin et faites halte à Kyzyl-Tuu, sur la rive sud de l’Issyk-Koul. Parlez à l’artisan de ce que vous souhaitez découvrir avant votre venue. Selon le travail en cours, vous pourrez le voir façonner une pièce ou convenir avec lui d’une séance de montage.",
          "Demandez à voir comment se replie le treillis qui forme la paroi, le kerege. Repérez ensuite le tündük, le cercle de bois au centre du toit. Avant de reprendre la route de Bokonbaïevo, demandez à l’artisan quelle pièce est la plus difficile à remplacer en montagne.",
        ],
        photo: { ...frame, alt: "Treillis et perches rouges d’une yourte en cours de démontage", caption: "Près de Kyzyl-Tuu, le démontage de la couverture en feutre révèle toute l’ossature de la yourte." },
      },
      {
        heading: "Jour 2. Que peut-on réaliser en un après-midi à Kotchkor ?",
        paragraphs: [
          "Je quitterais Bokonbaïevo après le petit déjeuner pour un atelier à Kotchkor l’après-midi. À la réservation, demandez si vous pourrez travailler la laine vous-même et si les fournitures sont comprises dans le prix.",
          "Pour comprendre la fabrication d’un tapis en feutre, le chyrdak, regardez les coutures sur l’envers, à la jonction de deux couleurs. Si vous souhaitez emporter votre propre ouvrage, choisissez une petite pièce et vérifiez qu’elle aura le temps de sécher avant votre départ le lendemain matin.",
        ],
        photo: { ...workshop, alt: "Motifs roses et verts sur le sol de l’atelier parmi les rouleaux de feutre", caption: "Dans un atelier de Kotchkor, demandez à l’artisane quel nom sa famille donne à l’un de ces motifs." },
      },
      {
        heading: "Jour 3. Une soirée avec vos hôtes au Son-Koul",
        paragraphs: [
          "Avant de partir, vérifiez que le col de Kalmak-Achou est ouvert et confirmez le point de rendez-vous et l’heure du dîner. À l’alpage, attendez que l’on vous invite à entrer et demandez où laisser vos chaussures et vos sacs. Si vos hôtes s’occupent du troupeau, laissez-leur le temps de finir.",
          "Prenez le temps de faire connaissance avant de sortir l’appareil photo. Demandez d’abord la permission de faire un portrait, puis celle de le publier si vous le souhaitez. Au dîner, j’aime demander comment la famille choisit la date de la montée à l’alpage et celle du retour au village.",
        ],
      },
      {
        heading: "Jour 4. Le retour et une variante si le col est fermé",
        paragraphs: [
          "Redescendez à Kotchkor par le même col après le petit déjeuner. Vous pourrez y déjeuner avant de reprendre la route pour Bichkek. Je prévoirais le vol retour le lendemain.",
          "Si vous apprenez à Kotchkor que le col est fermé ou que la famille n’est pas encore montée à l’alpage, voyez si vous pouvez passer une deuxième nuit en maison d’hôtes. Si l’artisane est disponible, profitez de cette journée pour terminer un ouvrage avec elle.",
        ],
        map: valleyRoute, mapLabel: "Voir l’itinéraire sans passer par le col",
      },
    ],
    tip: "Avant la visite, envoyez une question précise à l’artisan. « Pourrions-nous vous aider à monter un pan du kerege ? » Il pourra ainsi choisir le bon moment et prévoir de la place dans la cour.",
    mapLabel: "Voir les quatre jours sur la carte",
    relatedLabel: "Découvrir la culture kirghize",
  },
  it: {
    title: "Vita nomade in Kirghizistan, dalla bottega all’alpeggio",
    description: "Quattro giorni da Bishkek al lago Song-Kul via Kyzyl-Tuu e Kochkor. Come incontrare gli artigiani, lavorare il feltro e dormire da una famiglia di pastori.",
    category: "Ospiti in famiglia",
    alt: "Una fila di yurte in riva al lago sotto il cielo rosa del tramonto",
    lead: "La sera, in una yurta sul Song-Kul, segui con lo sguardo la curva dei pali del tetto, poi osserva il tappeto sotto i piedi. Lungo la strada ti consiglio due soste nelle botteghe degli artigiani. Alla terza sera saprai già come si piega il legno e quanto lavoro richiede una sola voluta del disegno sul tappeto.",
    tableTitle: "Quattro giorni e tre notti in estate",
    rows: [
      ["Giorno 1 · 267 km", "Da Bishkek a Bokonbaevo passando per Kyzyl-Tuu. Pernottamento vicino alla sponda sud dell’Issyk-Kul."],
      ["Giorno 2 · 119 km", "A Kochkor per un laboratorio di feltro. Cena e pernottamento in famiglia."],
      ["Giorno 3 · 125 km", "Oltre il passo Kalmak-Ashuu fino al Song-Kul. Notte in yurta da prenotare in anticipo."],
      ["Giorno 4 · 319 km", "Rientro a Bishkek via Kochkor. Tieni libera l’intera giornata per il viaggio."],
    ],
    sections: [
      {
        heading: "Come organizzare un soggiorno con una famiglia di pastori",
        paragraphs: [
          "In kirghiso la parola jailoo indica il pascolo estivo. Nella bella stagione alcune famiglie ci portano il bestiame e accolgono i viaggiatori. Se ti piacerebbe cenare insieme, chiedi all’associazione locale di turismo comunitario CBT Kochkor quali famiglie saranno all’alpeggio nelle tue date e avranno posto a tavola.",
          "Prima di prenotare chiarirei tre cose. In quale yurta dormirai? Parli una lingua in comune con chi ti ospita? Quanto costano cena, pernottamento e colazione per tutto il gruppo? Le distanze indicate collegano le tappe su KyrgyzMap. Per le ultime svolte verso le botteghe e la yurta chiedi indicazioni a chi ti aspetta.",
        ],
      },
      {
        heading: "Giorno 1. Dal legno alla yurta a Kyzyl-Tuu",
        paragraphs: [
          "Parti da Bishkek la mattina e fermati a Kyzyl-Tuu, sulla sponda meridionale dell’Issyk-Kul. Concorda prima con l’artigiano cosa ti piacerebbe provare. Potresti vederlo dare forma a un pezzo della struttura o accordarti per aiutarlo a montare una yurta.",
          "Chiedi di vedere come si richiude la parete a graticcio, il kerege. Poi cerca il tündük, l’anello di legno al centro del tetto. Prima di ripartire per Bokonbaevo chiedi all’artigiano quale pezzo è più difficile da sostituire in montagna.",
        ],
        photo: { ...frame, alt: "Graticcio e pali rossi di una yurta durante lo smontaggio", caption: "Vicino a Kyzyl-Tuu, una volta tolta la copertura di feltro, si vede come si incastrano le parti della yurta." },
      },
      {
        heading: "Giorno 2. Cosa si può fare in un pomeriggio a Kochkor",
        paragraphs: [
          "Partirei da Bokonbaevo dopo colazione e prenoterei un laboratorio a Kochkor per il pomeriggio. Chiedi se potrai lavorare la lana con le tue mani e se il prezzo comprende i materiali.",
          "Se ti interessano gli shyrdak, i tappeti di feltro, fatti mostrare le cuciture sul rovescio, nel punto in cui si incontrano due colori. Se vuoi portare a casa il tuo lavoro, scegli un oggetto piccolo e verifica che abbia il tempo di asciugarsi prima della partenza al mattino.",
        ],
        photo: { ...workshop, alt: "Motivi rosa e verdi sul pavimento della bottega fra rotoli di feltro", caption: "In una bottega di Kochkor, chiedi all’artigiana come chiamano in famiglia uno di questi motivi." },
      },
      {
        heading: "Giorno 3. Una sera in famiglia al Song-Kul",
        paragraphs: [
          "Prima di partire verifica che il passo Kalmak-Ashuu sia aperto e conferma il punto d’incontro e l’ora della cena. All’alpeggio aspetta che ti invitino a entrare e chiedi dove lasciare scarpe e bagagli. Se i pastori stanno accudendo gli animali, dai loro il tempo di finire.",
          "Fai conoscenza prima di prendere la macchina fotografica. Chiedi il permesso di fare un ritratto e, a parte, quello di pubblicarlo. A cena mi piace chiedere come si decide in famiglia quando salire all’alpeggio e quando riportare gli animali al villaggio.",
        ],
      },
      {
        heading: "Giorno 4. Il rientro e una variante se il passo è chiuso",
        paragraphs: [
          "Dopo colazione torna a Kochkor attraverso lo stesso passo. È una buona tappa per il pranzo prima di proseguire per Bishkek. Prenoterei il volo di ritorno per il giorno successivo.",
          "Se già a Kochkor scopri che il passo è chiuso o che la famiglia non è ancora salita all’alpeggio, chiedi se puoi fermarti una seconda notte in paese. Se l’artigiana ha tempo, puoi dedicare la giornata a finire il tuo lavoro insieme a lei.",
        ],
        map: valleyRoute, mapLabel: "Vedi il percorso senza il passo",
      },
    ],
    tip: "Prima della visita, manda all’artigiano una domanda precisa. «Possiamo aiutarti a montare una sezione del kerege?» Così potrà scegliere l’orario adatto e fare spazio nel cortile.",
    mapLabel: "Vedi i quattro giorni sulla mappa",
    relatedLabel: "Scopri la cultura kirghisa",
  },
};
