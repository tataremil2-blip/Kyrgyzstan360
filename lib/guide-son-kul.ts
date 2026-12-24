import type { TravelGuide } from "./travel-guides";

export const sonKulGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Подобрать поездку на Сон-Куль", context: "Хочу провести ночь в юрте на Сон-Куле. Помогите выбрать подъезд на наши даты и посчитать дорогу, проживание и прогулку верхом." },
    en: { label: "Plan my stay at Song-Kul", context: "I’d like to spend a night in a yurt at Song-Kul. Please suggest an approach for our dates and quote transport, accommodation and a horse ride." }, fr: { label: "Prévoyez mon séjour à Son-Koul", context: "J’aimerais passer une nuit dans une yourte à Son-Koul. Veuillez suggérer une approche pour nos dates et devis transport, hébergement et un cheval." }, it: { label: "Organizza il mio soggiorno a Song-Kul", context: "Vorrei trascorrere una notte in una yurt a Song-Kul. Si prega di suggerire un approccio per le nostre date e il trasporto preventivo, alloggio e un giro a cavallo." },
  },
  slug: "song-kul-lake",
  image: "/map-photos/77617743.jpg",
  imagePosition: "28% 80%",
  credit: { name: "Thomas Holbach", url: "https://commons.wikimedia.org/wiki/File:Song-Kul_2015_02.jpg", license: "CC BY 4.0", terms: "https://creativecommons.org/licenses/by/4.0/" },
  map: "/map?stops=bishkek,kochkor,kalmak-ashuu-pass,sonkol",
  related: "/tours/highland-loop",
  sources: [
    { label: "Ak-Sai Travel · Song-Kul", href: "https://ak-sai.com/camps/yurt-camps/son-kul-yurt-camp/" },
    { label: "UlushYurts", href: "https://www.ulushtravel.com/en/hotels" },
    { label: "Visit Kyrgyzstan · Kyzart", href: "https://visitkyrgyzstan.kg/tour/song-kul-equestrian-journey/" },
  ],
  ru: {
    title: "Сон-Куль из Бишкека — когда ехать и где ночевать",
    category: "Горные озёра",
    description: "Как проехать через Кочкор и перевал Калмак-Ашуу к озеру Сон-Куль, выбрать юрту у воды и решить, сколько дней оставить на прогулки верхом.",
    alt: "Всадник на пастбище над озером Сон-Куль на фоне заснеженных гор",
    lead: "Когда за перевалом впервые показывается Сон-Куль, до юрт у воды может оставаться ещё час езды. Я оставляю на озере хотя бы одну ночь. Тогда после дороги успеете пройтись вдоль берега, а утром можно съездить верхом на пастбища.",
    tableTitle: "Дорога до южного берега",
    rows: [
      ["Когда ехать впервые", "Я бы выбрал июль или август."],
      ["Бишкек → Кочкор", "Около 194 км. Здесь удобно пообедать и уточнить дорогу."],
      ["Кочкор → Калмак-Ашуу → Сон-Куль", "Ещё около 125 км до подъезда к нашей метке."],
      ["Время за рулём", "По расчёту KyrgyzMap около 5 ч 30 мин из Бишкека без остановок. На переезд оставьте день."],
      ["Высота озера", "3 016 м. Положите тёплые вещи в доступное место."],
    ],
    sections: [
      { heading: "Когда открываются перевалы и ставят юрты", paragraphs: [
        "У дороги и юрточных лагерей разные сезоны. С мая по ноябрь я смотрю, какие перевалы доступны на конкретную дату. Например, лагерь Ak-Sai Travel указывает сезон с июня по сентябрь. В мае или октябре даже при открытой дороге ночёвку придётся согласовать отдельно.",
        "Накануне выезда спросите хозяина, проехала ли сегодня машина со стороны Кочкора и какой подъезд он советует. Если перевал замело, я бы остался в Кочкоре. Зимой на регулярную расчистку дороги к озеру рассчитывать нельзя. Такой выезд стоит обсуждать с местным гидом отдельно.",
      ] },
      { heading: "Как доехать через Кочкор и найти свой лагерь", paragraphs: [
        "Из Бишкека дорога идёт через Боомское ущелье к Балыкчы. Дальше держите курс на Кочкор, оттуда поднимайтесь через Калмак-Ашуу. Для этого участка я выбираю машину с высоким клиренсом и полным приводом. Если едете без машины, договоритесь в Кочкоре о трансфере до конкретной юрты и сразу назначьте время обратной поездки.",
        "Метка на карте стоит у южного берега. Уточните координаты лагеря до выезда из Кочкора. Когда в поле зрения попадают сразу несколько белых юрт, по одному названию озера найти своих хозяев трудно.",
      ] },
      { heading: "Сколько стоит ночёвка и что спросить у хозяев",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Силуэты юрт на фоне оранжевого заката у воды",
          caption: "Приезжайте засветло, чтобы успеть найти свою юрту и выйти на берег до заката.",
        },
        paragraphs: [
        "Уточните, сдаётся вся юрта или отдельное место, чем её отапливают вечером, где душ и во сколько ужин. Если путешествуете с детьми, спросите, сколько спальных мест уже подготовлено и можно ли поесть пораньше.",
        "Для ориентира у UlushYurts на южном берегу аренда юрты без завтрака указана по 100 долларов в сутки. На двоих это по 50 долларов за проживание, если делить поровну. Прогулка верхом в том же прайсе стоит 10 долларов за час. Перед бронированием запросите итог для своей группы с питанием и сопровождением.",
      ] },
      { heading: "Час в седле или три дня в горах", paragraphs: [
        "Для первой прогулки удобно выехать из лагеря после завтрака и вернуться к юрте. Если хочется провести целый день на пастбище, забронируйте вторую ночь. Тогда к обеду можно вернуться в лагерь и решить, как провести остаток дня.",
        "Для тех, кто хочет добраться до самого озера верхом, есть трёхдневный вариант со стороны Кызарта. В первый день путь ведёт на джайлоо Килемче, во второй — через горы к Сон-Кулю, на третий предстоит обратная дорога. Заранее обсудите с проводником опыт каждого всадника и перевозку вещей.",
      ] },
    ],
    tip: "До бронирования попросите прислать две метки — где стоит юрта и где можно оставить машину. Сохраните обе на телефоне вместе с именем хозяина и временем ужина.",
    mapLabel: "На Сон-Куль через Кочкор",
    relatedLabel: "Тур на 10 дней с ночёвкой на Сон-Куле",
  },
  en: {
    title: "Song-Kul Lake from Bishkek — when to go and where to stay",
    category: "Mountain lakes",
    description: "Follow the road via Kochkor and Kalmak-Ashuu Pass, work out the cost of a yurt at Song-Kul and choose between a short ride and a trek from Kyzart.",
    alt: "A rider on the pasture above Song-Kul Lake with snow-covered peaks beyond",
    lead: "When Song-Kul comes into view beyond the pass, you may still have an hour’s drive to the lakeside yurts. I allow at least one night at the lake. That leaves the evening for a walk along the shore and the next morning for a ride across the pastures.",
    tableTitle: "The drive to the south shore",
    rows: [
      ["Best time for a first visit", "I’d choose July or August."],
      ["Bishkek → Kochkor", "About 194 km. Stop here for lunch and a road update."],
      ["Kochkor → Kalmak-Ashuu → Song-Kul", "About 125 km more to the road access point for our lake pin."],
      ["Driving time", "KyrgyzMap estimates 5 hr 30 min from Bishkek before breaks. Set aside a full day."],
      ["Lake elevation", "3,016 metres. Keep a warm layer within reach."],
    ],
    sections: [
      { heading: "When can you cross the pass and stay in a yurt?", paragraphs: [
        "Road access and camp opening dates can differ. From May to November, I check which passes are open for the dates of each trip. Ak-Sai Travel, for example, lists a June to September season. In May or October, confirm that a host can put you up even if the road is open.",
        "The day before you leave, ask your host whether a vehicle has made it through from Kochkor that day and which approach they recommend. If snow has closed the pass, I’d stay in Kochkor. The access roads get no regular snow clearance in winter. Discuss a winter visit separately with a local guide.",
      ] },
      { heading: "Finding your camp via Kochkor", paragraphs: [
        "From Bishkek, follow Boom Gorge towards Balykchy, then take the road to Kochkor. From there the route climbs over Kalmak-Ashuu Pass. I prefer a high-clearance 4×4 for this stretch. If you’re travelling without a car, arrange a transfer in Kochkor to your particular camp and agree on a return pickup time.",
        "Our pin marks a spot on the south shore. Get your host’s coordinates before you leave Kochkor. When several clusters of white yurts come into view at once, a booking that just says Song-Kul gives you very little to go on.",
      ] },
      { heading: "What a night in a yurt costs",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Yurts beside the water against an orange sunset",
          caption: "Arrive in daylight to find your yurt and walk down to the shore before sunset.",
        },
        paragraphs: [
        "Check whether you’re paying for a bed or the whole yurt. Ask how the yurt is heated in the evening, where the showers are and when dinner is served. Families may want to check how many beds will be ready and whether children can eat earlier.",
        "For a south shore example, UlushYurts lists a whole yurt at $100 a day without breakfast. For two people splitting the rent, that’s $50 each for accommodation. The same camp lists a horse ride at $10 an hour. Ask for a quote for your dates, including meals and a guide for your group.",
      ] },
      { heading: "An hour in the saddle or three days in the mountains?", paragraphs: [
        "For a first ride, start at camp after breakfast and circle back to your yurt. If you’d like a full day on the summer pastures, book a second night. That way you can come back to camp for lunch and decide how to spend the afternoon.",
        "You can also reach the lake on horseback on a three-day trek from the Kyzart side. The first day takes you to the pastures of Kilemche. On day two you cross the mountains to Song-Kul, with the return journey on day three. Tell the guide how much riding each person has done and agree on how your luggage will travel.",
      ] },
    ],
    tip: "Ask your host for two pins before you book. One should mark the yurt and the other the parking spot. Save both on your phone along with your host’s name and the dinner time.",
    mapLabel: "Map the drive via Kochkor",
    relatedLabel: "10-day tour with a night at Song-Kul",
  },
  fr: {
    title: "De Bichkek à Son-Koul — quand partir et où dormir ?",
    category: "Lacs de montagne",
    description: "Suivez la route via Kochkor et Kalmak-Ashuu Pass, faites le coût d’une yourte à Son-Koul et choisissez entre un court trajet et un trek de Kyzart.",
    alt: "Un cavalier sur le pâturage au-dessus du lac Son-Koul avec des sommets enneigés au-delà",
    lead: "Lorsque Son-Koul entre en vue au-delà du col, vous pouvez encore avoir une heure de route vers les yourtes bord de lac. Je laisse au moins une nuit au lac. Ce qui laisse la soirée pour une promenade le long de la rive et le lendemain matin pour une promenade à travers les pâturages.",
    tableTitle: "La route vers la rive sud",
    rows: [
      ["Meilleur moment pour une première visite", "I.d choisir juillet ou août."],
      ["Bichkek → Kochkor", "Environ 194 km. Arrêtez-vous ici pour le déjeuner et une mise à jour de la route."],
      ["Kochkor → Kalmak-Ashuu → Son-Koul", "Environ 125 km de plus au point d’accès routier pour notre épingle du lac."],
      ["Temps de conduite", "KyrgyzMap estime à 5 h 30 la température de Bichkek avant les pauses. Réservez une journée entière."],
      ["Élévation du lac", "3 016 mètres. Gardez une couche chaude à portée de main."],
    ],
    sections: [
      { heading: "Quand pouvez-vous traverser le col et rester dans une yourte ?", paragraphs: [
        "L’accès routier et les dates d’ouverture du camp peuvent varier. De mai à novembre, je vérifie les laissez-passer ouverts pour les dates de chaque voyage. Ak-Sai Travel, par exemple, liste une saison de juin à septembre. En mai ou octobre, confirmez qu’un hôte peut vous mettre en place même si la route est ouverte.",
        "La veille de votre départ, demandez à votre hôte si un véhicule est arrivé de Kochkor ce jour-là et quelle approche ils recommandent. Si la neige a fermé le col, je resterais à Kochkor. Les routes d’accès ne sont pas régulièrement déneigement en hiver. Discutez d’une visite d’hiver séparément avec un guide local.",
      ] },
      { heading: "Trouver votre camp via Kochkor", paragraphs: [
        "De Bichkek, suivre la gorge de Boom en direction de Balykchy, puis prendre la route jusqu’à Kochkor. De là, le parcours monte au-dessus du col Kalmak-Ashuu. Je préfère une haute clairance 4×4 pour cette étirement. Si vous voyagez sans voiture, organisez un transfert à Kochkor vers votre camp et acceptez une heure de retour.",
        "Notre épingle marque une place sur la rive sud. Obtenez les coordonnées de votre hôte avant de quitter Kochkor. Lorsque plusieurs grappes de yourtes blanches entrent en vue à la fois, une réservation qui dit juste Son-Koul vous donne très peu de pour continuer.",
      ] },
      { heading: "Quelle nuit dans une yourte coûte",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Yurtes à côté de l’eau contre un coucher de soleil orange",
          caption: "Arrivez en plein jour pour trouver votre yourte et descendez jusqu’au rivage avant le coucher du soleil.",
        },
        paragraphs: [
        "Vérifiez si vous payez pour un lit ou toute la yourte. Demandez comment la yourte est chauffée le soir, où se trouvent les douches et quand le dîner est servi. Les familles peuvent vouloir vérifier combien de lits seront prêts et si les enfants peuvent manger plus tôt.",
        "Pour un exemple de rive sud, UlushYurts liste une yourte entière à 100 $ par jour sans petit déjeuner. Pour deux personnes qui partagent le loyer, cela représente 50 $ chacun pour l’hébergement. Le même camp prévoit une promenade à cheval à 10 $ l’heure. Demandez un devis pour vos dates, y compris les repas et un guide pour votre groupe.",
      ] },
      { heading: "Une heure en selle ou trois jours en montagne ?", paragraphs: [
        "Pour une première promenade, commencez au camp après le petit déjeuner et retournez à votre yourte. Si vous souhaitez une journée complète dans les pâturages d’été, réservez une deuxième nuit. De cette façon, vous pouvez revenir au camp pour déjeuner et décider comment passer l’après-midi.",
        "Vous pouvez également atteindre le lac à cheval sur un trek de trois jours du côté Kyzart. Le premier jour vous emmène dans les pâturages de Kilemche. Le deuxième jour, vous traversez les montagnes jusqu’à Son-Koul, avec le voyage de retour le troisième jour. Dites au guide combien chaque personne a fait et d’accord sur la façon dont vos bagages vont voyager.",
      ] },
    ],
    tip: "Demandez à votre hôte deux broches avant de réserver. L’un devrait marquer la yourte et l’autre la place de parking. Gardez les deux sur votre téléphone avec votre nom d’hôte et l’heure du dîner.",
    mapLabel: "Carte du lecteur via Kochkor",
    relatedLabel: "Visite de 10 jours avec une nuit à Son-Koul",
  },
  it: {
    title: "Song-Kul Lake da Bishkek — quando andare e dove rimanere",
    category: "Laghi di montagna",
    description: "Seguire la strada via Kochkor e Kalmak-Ashuu Pass, espellere il costo di una yurt a Song-Kul e scegliere tra una breve corsa e un trekking da Kyzart.",
    alt: "Un cavaliere sul pascolo sopra il lago Song-Kul con cime ricoperte di neve oltre",
    lead: "Quando Song-Kul entra in vista oltre il passaggio, si può ancora avere un'ora di auto per gli yurts lungo il lago. Permetterò almeno una notte al lago. Lascia la sera per una passeggiata lungo la riva e la mattina successiva per un giro attraverso i pascoli.",
    tableTitle: "La strada verso la riva sud",
    rows: [
      ["Miglior tempo per una prima visita", "Io sceglierei luglio o agosto."],
      ["Bishkek → Kochkor", "Circa 194 km. Fermatevi qui per pranzo e per un aggiornamento stradale."],
      ["Kochkor → Kalmak-Ashuu → Song-Kul", "Circa 125 km di più al punto di accesso stradale per il nostro pin lago."],
      ["Tempo di guida", "KyrgyzMap stime 5 hr 30 min da Bishkek prima delle pause. Da parte mia, una giornata intera."],
      ["Elevazione del lago", "3.016 metri. Tenere uno strato caldo a portata di mano."],
    ],
    sections: [
      { heading: "Quando si può attraversare il pass e rimanere in una yurt?", paragraphs: [
        "Le date di accesso stradale e di apertura del campo possono differire. Da maggio a novembre, controllo quali passaggi sono aperti per le date di ogni viaggio. Ak-Sai Travel, per esempio, elenca una stagione da giugno a settembre. In maggio o ottobre, confermare che un ospite può mettere su anche se la strada è aperta.",
        "Il giorno prima di partire, chiedi al tuo ospite se un veicolo ha fatto attraverso da Kochkor quel giorno e quale approccio raccomandano. Se la neve ha chiuso il passaggio, io starei a Kochkor. Le strade di accesso non ottengono sgomberi regolari in inverno. Discutere una visita invernale separatamente con una guida locale.",
      ] },
      { heading: "Trovare il vostro campo via Kochkor", paragraphs: [
        "Da Bishkek, seguire Boom Gorge in direzione di Balykchy, poi prendere la strada per Kochkor. Da lì il percorso sale sul Passo Kalmak-Ashuu. Preferisco un 4×4 ad alta chiarezza per questo tratto. Se viaggiate senza auto, organizzare un trasferimento a Kochkor al vostro campo particolare e concordare su un tempo di recupero di ritorno.",
        "Il nostro spillo segna un posto sulla riva sud. Ricevi le coordinate del tuo host prima di lasciare Kochkor. Quando diversi gruppi di yurts bianchi vengono immediatamente in vista, una prenotazione che dice solo Song-Kul ti dà molto poco da andare avanti.",
      ] },
      { heading: "Che notte in un yurt costa",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "I brividi accanto all'acqua contro un tramonto arancione",
          caption: "Arrivare in luce del giorno per trovare il vostro yurt e camminare fino alla riva prima del tramonto.",
        },
        paragraphs: [
        "Controlla se stai pagando per un letto o l'intera yurt. Chiedi come la yurt è riscaldata la sera, dove sono le docce e quando viene servita la cena. Le famiglie possono voler controllare quanti letti saranno pronti e se i bambini possono mangiare prima.",
        "Per un esempio di riva sud, UlushYurts elenca un intero yurt a $100 al giorno senza colazione. Per due persone che si dividono l'affitto, che è $50 ciascuno per l'alloggio. Lo stesso campo elenca un giro di cavalli a $10 all'ora. Chiedi un preventivo per le tue date, compresi i pasti e una guida per il tuo gruppo.",
      ] },
      { heading: "Un'ora in sella o tre giorni in montagna?", paragraphs: [
        "Per un primo giro, iniziare al campo dopo la colazione e cerchio indietro al vostro yurt. Se volete una giornata piena sui pascoli estivi, prenotate una seconda notte. In questo modo si può tornare al campo per pranzo e decidere come trascorrere il pomeriggio.",
        "Si può anche raggiungere il lago a cavallo su un trek di tre giorni dal lato Kyzart. Il primo giorno ti porta ai pascoli di Kilemche. Il giorno due si attraversano le montagne a Song-Kul, con il viaggio di ritorno il giorno tre. Dite alla guida quanto guida ogni persona ha fatto e concordate su come i vostri bagagli viaggiano.",
      ] },
    ],
    tip: "Chiedi al tuo ospite due perni prima di prenotare. Si dovrebbe segnare lo yurt e l'altro il posto di parcheggio. Salvare sia sul telefono con il nome del vostro ospite e l'ora di cena.",
    mapLabel: "Mappa l'unità via Kochkor",
    relatedLabel: "Tour di 10 giorni con una notte a Song-Kul",
  },
};
