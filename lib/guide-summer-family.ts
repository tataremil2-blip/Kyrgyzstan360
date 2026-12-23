import type { TravelGuide } from "./travel-guides";

const sunset = { src: "/field/issyk-kul-evening.webp", position: "50% 62%" };
const eagle = { src: "/field/eagle-on-the-glove.webp", position: "50% 39%" };
const eagleDrive = "/map?stops=bokonbaevo,eagle-hunting,bokonbaevo";

export const summerFamilyGuide: TravelGuide = {
  slug: "issyk-kul-family-holiday",
  published: "2026-12-23", updated: "2026-12-23",
  image: "/field/skazka-camp.webp",
  imagePosition: "50% 80%",
  map: "/map?stops=bishkek,bokonbaevo,bishkek",
  related: "/experiences/eagle-hunting-traditions",
  sources: [
    { label: "Kyrgyzstan Tourism · Bokonbaevo", href: "https://kyrgyzstan-tourism.com/sights/bokonbaevo/" },
    { label: "Tunduk Travel · Skazka", href: "https://www.visitkyrgyz.com/en/destinations/issyk-kul/skazka-canyon" },
    { label: "KGGO · Felt Art Studio", href: "https://kggo.kg/en/mesta/felt-art-studio/" },
    { label: "МЧС КР · Иссык-Куль", href: "https://www.mchs.gov.kg/ru/news/okm-eskertet-kol-zheeginde-baldar-karoosuz-kaluuda/" },
    { label: "CDC · Preventing Drowning", href: "https://www.cdc.gov/drowning/prevention/index.html" },
  ],
  inquiry: {
    ru: { label: "Обсудить поездку с детьми", context: "Хотим летом 2027 года провести с детьми четыре дня на южном берегу Иссык-Куля. Помогите подобрать жильё у воды на три ночи, машину с детскими креслами и одну короткую экскурсию." },
    en: { label: "Plan our family trip", context: "We’d like to spend four days on the south shore of Issyk-Kul with our children in summer 2027. Could you help us find lakeside accommodation for three nights, a car with child seats and one short outing?" },
    fr: { label: "Préparer notre séjour en famille", context: "Nous aimerions passer quatre jours sur la rive sud de l’Issyk-Koul avec nos enfants à l’été 2027. Pourriez-vous nous aider à choisir un hébergement au bord du lac pour trois nuits, une voiture avec sièges auto et une courte excursion ?" },
    it: { label: "Organizziamo il viaggio in famiglia", context: "Nell’estate 2027 vorremmo trascorrere quattro giorni con i bambini sulla sponda sud del lago Issyk-Kul. Ci aiuti a trovare un alloggio sul lago per tre notti, un’auto con seggiolini e una breve escursione?" },
  },
  ru: {
    title: "Четыре дня на Иссык-Куле с детьми летом 2027 года",
    category: "Семейный отдых",
    description: "Семейный маршрут из Бишкека на южный берег Иссык-Куля. Три ночи у Боконбаево, день на пляже и выбор между каньоном Сказка, беркутчи и мастерской войлока.",
    alt: "Парковка под рыжими склонами каньона Сказка на южном берегу Иссык-Куля",
    lead: "Когда едем на Иссык-Куль с детьми, я первым делом спрашиваю, сколько минут идти от двери до воды. Если ребёнок захочет спать сразу после купания, эти пять минут могут спасти весь день. На четыре дня я бы выбрал один дом у озера в районе Боконбаево и оставил ключи от машины в номере хотя бы на одно утро.",
    tableTitle: "Четыре дня из Бишкека",
    rows: [
      ["День 1", "Через Балыкчы в Боконбаево. Около 267 км и 4 часов за рулём без остановок."],
      ["День 2", "Пляж, обед и тихий час. Вечером вернитесь к воде."],
      ["День 3", "Один выезд до обеда. Выберите каньон, встречу с беркутчи или занятие с войлоком."],
      ["День 4", "Обратно в Бишкек той же дорогой. На обед и разминку оставьте запас."],
    ],
    sections: [
      {
        heading: "Как выбрать жильё на три ночи",
        paragraphs: [
          "Боконбаево удобно для покупок и обеда. Если хотите ходить на пляж пешком, посмотрите жильё ближе к берегу со стороны села Тон. Попросите хозяев прислать два адреса на карте — самого дома и входа на пляж. Проверьте, придётся ли переходить трассу и пройдёт ли коляска.",
          "С малышом я бы уточнил, где ночью туалет, можно ли затемнить комнату днём и во сколько подают ужин. Если берёте машину, заранее сообщите возраст, рост и вес каждого ребёнка и согласуйте подходящие кресла.",
        ],
      },
      {
        heading: "День 1. Где остановиться по пути из Бишкека",
        paragraphs: [
          "Я бы выехал после завтрака. В Балыкчы сделайте перерыв на обед, затем держитесь южного берега. В Боконбаево купите воду и перекус на завтра, чтобы с утра можно было сразу идти на пляж.",
          "KyrgyzMap показывает дорогу до центра Боконбаево и обратно. Прибавьте к ней подъезд к своему дому и выбранную экскурсию. Если дети устали, оставьте на вечер одно дело — вместе найти дорогу к воде.",
        ],
      },
      {
        heading: "День 2. Утро у воды и вечер на том же пляже",
        paragraphs: [
          "Для купания выберите разрешённый участок и уточните обстановку у спасателей. Договоритесь, кто из взрослых сейчас следит за детьми у воды. Этот человек остаётся рядом, постоянно видит детей и откладывает телефон. Даже если рядом спасатель, присмотр нужен всё время.",
          "Если купаться холодно, предложите каждому найти на берегу камешки трёх разных цветов и сложить из них рыбку. Перед уходом сфотографируйте её. Вечером попробуйте найти то же место и посмотрите, что изменили волны.",
        ],
        photo: { ...sunset, alt: "Золотая полоса заката на волнах Иссык-Куля", caption: "На обратном пути с пляжа запомните, за каким мысом садится солнце." },
      },
      {
        heading: "День 3. Сказка, беркутчи или мастерская войлока",
        paragraphs: [
          "В сухое утро можно поехать в сторону Тосора, к каньону Сказка. От Боконбаево до подъезда к каньону около 34 км, примерно 40 минут в одну сторону. У парковки я бы предложил детям найти в очертаниях скал дракона или крепость. Подниматься на узкие гребни для этого не придётся. После дождя глина скользкая, и я бы перенёс прогулку.",
          "Если хочется остаться поближе, договоритесь о встрече с беркутчи. Уточните точку сбора и попросите заранее рассказать, как пройдёт показ. С детьми я бы попросил показать работу с муляжом и спросил, как беркут узнаёт своего хозяина.",
          "На дождливое утро есть ещё одна идея. В Felt Art Studio в Боконбаево можно выложить узор из цветной шерсти. Спросите заранее, с какого возраста берут детей и сколько длится занятие. Любого из этих трёх вариантов на утро хватит.",
        ],
        photo: { ...eagle, alt: "Беркут расправил крылья на перчатке всадника", caption: "Дайте ребёнку выбрать один вопрос беркутчи ещё по дороге." },
        map: eagleDrive, mapLabel: "Из Боконбаево к беркутчи и обратно",
      },
      {
        heading: "День 4. Когда выезжать в Бишкек",
        paragraphs: [
          "Если к 17 часам нужно быть в городе, я бы выехал из Боконбаево до 11 утра. При обычном расчёте дороги это оставляет около двух часов на обед, короткие остановки и задержки. Перед выездом проверьте время в пути. Если дальше летите домой, лучше переночевать в Бишкеке перед вылетом.",
        ],
      },
    ],
    tip: "Если на второй день сухо, а на третий обещают дождь, поменяйте дни местами и съездите в Сказку утром второго дня. Все три ночи у вас по одному адресу.",
    mapLabel: "Бишкек — Боконбаево и обратно",
    relatedLabel: "Как проходит встреча с беркутчи",
  },
  en: {
    title: "Lake Issyk-Kul with kids in summer 2027",
    category: "Family travel",
    description: "A four-day family trip from Bishkek to the south shore of Issyk-Kul. Stay near Bokonbaevo for three nights, with a beach day and a choice of short outings.",
    alt: "Cars parked below the rust-coloured cliffs of Skazka Canyon on the south shore of Issyk-Kul",
    lead: "The first thing I’d ask a host at Issyk-Kul is how long it takes to walk from the front door to the water. When a child is ready for a nap straight after a swim, a five-minute walk makes all the difference. I’d spend all three nights by the lake near Bokonbaevo and leave the car keys in the room for at least one morning.",
    tableTitle: "Four days from Bishkek",
    rows: [
      ["Day 1", "Drive via Balykchy to Bokonbaevo. Allow about 4 hours at the wheel for 267 km, plus breaks."],
      ["Day 2", "Beach, lunch and a nap. Walk back to the water in the evening."],
      ["Day 3", "Choose one morning outing. Explore the canyon, meet an eagle hunter or try felting."],
      ["Day 4", "Return to Bishkek the same way, with time for lunch and a stretch."],
    ],
    sections: [
      {
        heading: "Where to stay for three nights",
        paragraphs: [
          "Bokonbaevo is a good place to have lunch and pick up groceries. To walk to the beach, I’d look closer to the water near the village of Ton. Ask your host for two map pins, one for the house and one for the beach entrance. Is there a main road to cross? Can you push a buggy all the way?",
          "With a toddler, I’d ask where the toilet is at night, whether the room can be darkened for a nap and what time dinner is served. If you’re booking a car, give the provider each child’s age, height and weight and agree on suitable child seats in advance.",
        ],
      },
      {
        heading: "Day 1. A lunch stop on the road from Bishkek",
        paragraphs: [
          "I’d leave after breakfast, take a lunch break in Balykchy and then follow the south shore. Stop in Bokonbaevo for water and snacks so you can head straight to the beach the next morning.",
          "The KyrgyzMap route takes you to the centre of Bokonbaevo and back. Allow extra time for the drive to your accommodation and for your chosen outing. If everyone’s tired, just find the path down to the water together before dinner.",
        ],
      },
      {
        heading: "Day 2. Visit the same beach twice",
        paragraphs: [
          "Choose a designated swimming area and check conditions with the lifeguards. Agree on which adult is watching the children at the water’s edge and in the lake. That person stays close, keeps the children in sight at all times and puts their phone away. Keep watch even with a lifeguard on duty.",
          "If it’s too cold for a swim, ask everyone to find pebbles in three different colours and arrange them into the shape of a fish. Take a picture before lunch. Can the children find the same spot this evening and see what the waves have changed?",
        ],
        photo: { ...sunset, alt: "Gold reflections on the ripples of Lake Issyk-Kul at sunset", caption: "On your evening walk, see which headland the sun slips behind." },
      },
      {
        heading: "Day 3. A canyon, a golden eagle or a felt workshop",
        paragraphs: [
          "On a dry morning, head towards Tosor for Skazka, or Fairy Tale Canyon. From Bokonbaevo it’s about 34 km to the canyon access point, roughly 40 minutes each way. Near the car park, challenge the children to spot a dragon or a castle in the rock formations. You can do this from below the narrow ridges. Rain makes the clay slippery, so I’d postpone the walk if it’s wet.",
          "For a shorter drive, arrange a visit with an eagle hunter. Confirm the meeting point and ask what the demonstration involves. With children I’d request a demonstration with a lure and ask how a golden eagle recognises its handler.",
          "On a rainy morning, try making a pattern with coloured wool at Felt Art Studio in Bokonbaevo. Call ahead to check the minimum age and session length. Any one of these three options is enough for the morning.",
        ],
        photo: { ...eagle, alt: "A golden eagle spreads its wings on a rider’s glove", caption: "On the way, let each child think of a question for the eagle hunter." },
        map: eagleDrive, mapLabel: "From Bokonbaevo to the eagle demonstration and back",
      },
      {
        heading: "Day 4. When to leave for Bishkek",
        paragraphs: [
          "If you’d like to be in town by 5 pm, I’d leave Bokonbaevo before 11 am. That gives you about two hours on top of the estimated drive for lunch, breaks and delays. Check the journey time before setting off. For a flight home, I’d spend the night in Bishkek first.",
        ],
      },
    ],
    tip: "If day two looks dry and day three looks wet, swap the two mornings and visit Skazka while the clay is dry. Your booking stays exactly the same.",
    mapLabel: "Bishkek to Bokonbaevo and back",
    relatedLabel: "What to expect on an eagle hunter visit",
  },
  fr: {
    title: "Le lac Issyk-Koul en famille à l’été 2027",
    category: "Voyage en famille",
    description: "Quatre jours au départ de Bichkek avec les enfants. Trois nuits près de Bokonbaevo, une journée à la plage et une courte excursion sur la rive sud de l’Issyk-Koul.",
    alt: "Voitures au pied des falaises ocre du canyon de Skazka sur la rive sud de l’Issyk-Koul",
    lead: "Au bord de l’Issyk-Koul, ma première question à l’hôte est toute simple. Combien de temps faut-il pour aller à pied de la maison à la plage ? Quand un enfant tombe de sommeil à la sortie de l’eau, cinq minutes de marche font toute la différence. Je passerais les trois nuits au même endroit près de Bokonbaevo, avec au moins une matinée sans voiture.",
    tableTitle: "Quatre jours depuis Bichkek",
    rows: [
      ["Jour 1", "Rejoignez Bokonbaevo par Balyktchy. Comptez environ 267 km et 4 h de conduite, hors pauses."],
      ["Jour 2", "Plage, déjeuner et sieste. Retour au bord du lac en soirée."],
      ["Jour 3", "Une sortie dans la matinée au choix entre le canyon, la rencontre avec un aiglier et l’atelier de feutre."],
      ["Jour 4", "Reprenez la même route pour Bichkek. Gardez du temps pour déjeuner et vous dégourdir les jambes."],
    ],
    sections: [
      {
        heading: "Où poser ses valises pour trois nuits ?",
        paragraphs: [
          "Bokonbaevo est pratique pour déjeuner et faire les courses. Pour rejoindre la plage à pied, je chercherais un hébergement près de l’eau, du côté du village de Ton. Demandez à votre hôte de vous indiquer sur la carte la maison et l’accès à la plage. Faut-il traverser la route principale ? Le chemin est-il praticable en poussette ?",
          "Avec un tout-petit, je demanderais où se trouvent les toilettes la nuit, si on peut faire le noir pour la sieste et à quelle heure on dîne. Si vous réservez une voiture, précisez l’âge, la taille et le poids de chaque enfant pour convenir à l’avance des sièges auto adaptés.",
        ],
      },
      {
        heading: "Jour 1. Une pause déjeuner sur la route du lac",
        paragraphs: [
          "Je partirais après le petit déjeuner. Faites une pause à Balyktchy pour déjeuner, puis longez la rive sud. À Bokonbaevo, achetez de l’eau et de quoi goûter pour pouvoir partir directement à la plage le lendemain matin.",
          "Le trajet sur KyrgyzMap couvre l’aller-retour jusqu’au centre de Bokonbaevo. Ajoutez le temps de rejoindre votre hébergement et celui de l’excursion choisie. Si les enfants sont fatigués, contentez-vous de repérer ensemble le chemin de la plage avant le dîner.",
        ],
      },
      {
        heading: "Jour 2. La même plage le matin et le soir",
        paragraphs: [
          "Choisissez une zone de baignade autorisée et renseignez-vous sur les conditions auprès des sauveteurs. Désignez un adulte pour surveiller les enfants dans l’eau et au bord du lac. Il reste tout près d’eux, les garde constamment à l’œil et range son téléphone. Cette vigilance reste indispensable même sur une plage surveillée.",
          "Si l’eau est trop froide, proposez aux enfants de chercher des galets de trois couleurs et de dessiner un poisson avec. Prenez une photo avant de rentrer déjeuner. Le soir, sauront-ils retrouver l’endroit et repérer ce que les vagues ont déplacé ?",
        ],
        photo: { ...sunset, alt: "Reflets dorés du soleil couchant sur les vaguelettes de l’Issyk-Koul", caption: "Le soir, cherchez derrière quelle pointe de terre le soleil disparaît." },
      },
      {
        heading: "Jour 3. Le canyon, l’aigle royal ou l’atelier de feutre",
        paragraphs: [
          "Par temps sec, partez vers Tosor pour découvrir Skazka, le canyon des Contes de fées. Depuis Bokonbaevo, comptez environ 34 km et 40 minutes de route à l’aller jusqu’à l’accès au canyon. Près du parking, proposez aux enfants de trouver un dragon ou un château parmi les rochers. D’en bas, on voit très bien les silhouettes des crêtes. Après la pluie, l’argile devient glissante et je reporterais la promenade.",
          "Pour faire moins de route, organisez une rencontre avec un aiglier. Confirmez le lieu du rendez-vous et le déroulement de la visite. Avec des enfants, je demanderais une démonstration au leurre. Comment l’aigle reconnaît-il son maître ? Voilà une première question à poser sur place.",
          "S’il pleut, le Felt Art Studio de Bokonbaevo propose de créer des motifs en laine colorée. Renseignez-vous à l’avance sur l’âge minimum et la durée de l’atelier. Une seule de ces trois activités suffit pour la matinée.",
        ],
        photo: { ...eagle, alt: "Un aigle royal déploie ses ailes sur le gant d’un cavalier", caption: "En chemin, laissez chaque enfant préparer sa question pour l’aiglier." },
        map: eagleDrive, mapLabel: "L’aller-retour depuis Bokonbaevo pour voir l’aiglier",
      },
      {
        heading: "Jour 4. À quelle heure repartir pour Bichkek ?",
        paragraphs: [
          "Pour être en ville vers 17 h, je quitterais Bokonbaevo avant 11 h. Vous aurez ainsi environ deux heures de marge pour déjeuner, faire des pauses et absorber les retards. Vérifiez le temps de trajet avant de partir. Si vous reprenez l’avion, je vous conseille de passer la nuit à Bichkek avant le vol.",
        ],
      },
    ],
    tip: "La météo annonce du soleil le deuxième jour et de la pluie le troisième ? Inversez les deux matinées pour voir Skazka par temps sec. Vous gardez le même hébergement pour les trois nuits.",
    mapLabel: "Bichkek – Bokonbaevo aller-retour",
    relatedLabel: "Comment se passe la rencontre avec un aiglier ?",
  },
  it: {
    title: "Lago Issyk-Kul con i bambini nell’estate 2027",
    category: "Viaggi in famiglia",
    description: "Quattro giorni in famiglia da Bishkek alla sponda sud del lago Issyk-Kul. Tre notti vicino a Bokonbaevo, una giornata in spiaggia e una gita a scelta.",
    alt: "Auto ai piedi delle pareti color ocra del canyon di Skazka sulla sponda sud dell’Issyk-Kul",
    lead: "Sul lago Issyk-Kul la prima cosa che chiedo a chi ci ospita è quanto ci vuole a piedi dalla porta di casa alla spiaggia. Quando un bambino ha sonno appena uscito dall’acqua, cinque minuti a piedi fanno la differenza. Passerei tutte e tre le notti nello stesso alloggio sul lago vicino a Bokonbaevo e lascerei le chiavi dell’auto in camera per almeno una mattina.",
    tableTitle: "Quattro giorni da Bishkek",
    rows: [
      ["Giorno 1", "Fino a Bokonbaevo passando per Balykchy. Circa 267 km e 4 ore di guida, soste escluse."],
      ["Giorno 2", "Spiaggia, pranzo e riposino. La sera si torna in riva al lago."],
      ["Giorno 3", "Una mattina a scelta tra il canyon, l’incontro con il falconiere e il laboratorio di feltro."],
      ["Giorno 4", "Rientro a Bishkek lungo la stessa strada, con il tempo per pranzare e sgranchirsi le gambe."],
    ],
    sections: [
      {
        heading: "Dove fermarsi per tre notti",
        paragraphs: [
          "Bokonbaevo è comoda per pranzare e fare la spesa. Per raggiungere la spiaggia a piedi cercherei un alloggio vicino all’acqua, verso il villaggio di Ton. Chiedi a chi ti ospita di indicarti sulla mappa sia la casa sia l’accesso alla spiaggia. Bisogna attraversare la strada principale? Si passa con il passeggino?",
          "Con i più piccoli chiederei dove si trova il bagno di notte, se si può oscurare la stanza per il riposino e a che ora si cena. Se prenoti un’auto, comunica in anticipo età, altezza e peso di ogni bambino per concordare i seggiolini adatti.",
        ],
      },
      {
        heading: "Giorno 1. Una pausa pranzo lungo la strada per il lago",
        paragraphs: [
          "Partirei dopo colazione. Fermati per pranzo a Balykchy e prosegui lungo la sponda sud. A Bokonbaevo compra acqua e qualcosa per la merenda, così la mattina dopo potrete andare direttamente in spiaggia.",
          "Il percorso su KyrgyzMap comprende andata e ritorno fino al centro di Bokonbaevo. Aggiungi il tragitto fino all’alloggio e la gita che sceglierete. Se i bambini sono stanchi, prima di cena potete limitarvi a cercare insieme la strada per la spiaggia.",
        ],
      },
      {
        heading: "Giorno 2. La stessa spiaggia al mattino e alla sera",
        paragraphs: [
          "Scegli una zona dove la balneazione è consentita e chiedi ai bagnini quali sono le condizioni del lago. Decidete quale adulto si occupa di sorvegliare i bambini in acqua e a riva. Chi ha questo compito resta vicino ai bambini, li tiene sempre d’occhio e mette via il telefono, anche in presenza del bagnino.",
          "Se fa troppo freddo per il bagno, proponi ai bambini di cercare sassolini di tre colori e di disporli a forma di pesce. Scatta una foto prima di rientrare per pranzo. La sera riusciranno a ritrovare il posto e a capire cosa hanno spostato le onde?",
        ],
        photo: { ...sunset, alt: "Riflessi dorati del tramonto sulle onde del lago Issyk-Kul", caption: "Durante la passeggiata serale cercate di capire dietro quale promontorio sparirà il sole." },
      },
      {
        heading: "Giorno 3. Il canyon, l’aquila reale o il laboratorio di feltro",
        paragraphs: [
          "Se il terreno è asciutto, parti in direzione di Tosor per Skazka, il canyon delle Fiabe. Da Bokonbaevo all’accesso al canyon sono circa 34 km, una quarantina di minuti di guida a tratta. Vicino al parcheggio, sfida i bambini a trovare un drago o un castello tra le rocce. Si distinguono bene anche restando ai piedi delle creste. Dopo la pioggia l’argilla diventa scivolosa e rimanderei la passeggiata.",
          "Per fare meno strada, organizza un incontro con un falconiere che addestra un’aquila reale. Conferma il punto di ritrovo e chiedi come si svolge la visita. Con i bambini chiederei una dimostrazione con una preda finta. Come fa l’aquila a riconoscere il falconiere? È una bella domanda da fargli.",
          "Se piove, al Felt Art Studio di Bokonbaevo si possono creare motivi con la lana colorata. Informati in anticipo sull’età minima e sulla durata del laboratorio. Per la mattina basta una di queste tre attività.",
        ],
        photo: { ...eagle, alt: "Un’aquila reale apre le ali sul guanto di un cavaliere", caption: "Durante il tragitto ogni bambino può pensare a una domanda per il falconiere." },
        map: eagleDrive, mapLabel: "Da Bokonbaevo al falconiere e ritorno",
      },
      {
        heading: "Giorno 4. A che ora ripartire per Bishkek?",
        paragraphs: [
          "Per essere in città verso le 17 partirei da Bokonbaevo prima delle 11. Rispetto al tempo di guida stimato avrai circa due ore di margine per il pranzo, le soste e gli imprevisti. Controlla i tempi di percorrenza prima di partire. Se devi prendere un volo per tornare a casa, ti consiglio di passare prima una notte a Bishkek.",
        ],
      },
    ],
    tip: "Se il secondo giorno è previsto sole e il terzo pioggia, scambia le due mattine e visita Skazka quando il terreno è asciutto. Puoi tenere lo stesso alloggio per tutte e tre le notti.",
    mapLabel: "Bishkek – Bokonbaevo e ritorno",
    relatedLabel: "Come si svolge l’incontro con il falconiere",
  },
};
