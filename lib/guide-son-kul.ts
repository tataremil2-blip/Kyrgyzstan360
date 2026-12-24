import type { TravelGuide } from "./travel-guides";

export const sonKulGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-24",
  inquiry: {
    ru: { label: "Подобрать поездку на Сон-Куль", context: "Хочу провести ночь в юрте на Сон-Куле. Помогите выбрать подъезд на наши даты и посчитать дорогу, проживание и прогулку верхом." },
    en: { label: "Plan my stay at Song-Kul", context: "I’d like to spend a night in a yurt at Song-Kul. Which route would you recommend for our dates? Please send a quote for transport, accommodation and a horse ride." },
    fr: { label: "Préparer mon séjour à Son-Koul", context: "J’aimerais passer une nuit en yourte à Son-Koul. Quel itinéraire me conseillez-vous pour nos dates ? Pourriez-vous me proposer un devis pour le transport, l’hébergement et une balade à cheval ?" },
    it: { label: "Organizza il mio soggiorno a Song-Kul", context: "Vorrei trascorrere una notte in yurta a Song-Kul. Quale itinerario consigliate per le nostre date? Potreste inviarmi un preventivo per il trasporto, il pernottamento e una passeggiata a cavallo?" },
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
    description: "Plan your trip to Son Kul via Kochkor and Kalmak-Ashuu Pass. Check yurt prices and compare a short horse ride with a three-day trek from Kyzart.",
    alt: "A rider in the pastures above Lake Song-Kul with snowy peaks in the distance",
    lead: "When you first glimpse Song-Kul beyond the pass, the lakeside yurts can still be an hour’s drive away. I’d spend at least one night here. That leaves time for an evening walk along the shore and a ride across the pastures after breakfast.",
    tableTitle: "Driving from Bishkek to the south shore",
    rows: [
      ["Best time for a first visit", "I’d choose July or August."],
      ["Bishkek → Kochkor", "About 194 km. Stop for lunch and ask about road conditions ahead."],
      ["Kochkor → Kalmak-Ashuu → Song-Kul", "About 125 km further to the access road nearest the point marked on our map."],
      ["Driving time", "KyrgyzMap estimates 5 hours 30 minutes from Bishkek without stops. Allow a full day for the journey."],
      ["Lake elevation", "3,016 metres. Keep a warm layer within reach."],
    ],
    sections: [
      { heading: "When are the passes and yurt camps open?", paragraphs: [
        "The roads can open before the yurt camps do. From May to November, I check which passes are open for each trip. Ak-Sai Travel, for instance, lists its camp season as June to September. In May or October, confirm that you have a place to stay even if the road is clear.",
        "The day before you leave, ask your host whether anyone has driven through from Kochkor that day and which road they recommend. If snow has closed the pass, I’d stay in Kochkor. In winter, you can’t count on regular snow clearance. Plan any winter trip with a local guide.",
      ] },
      { heading: "Getting to Song Kul via Kochkor and Kalmak-Ashuu Pass", paragraphs: [
        "From Bishkek, drive through Boom Gorge towards Balykchy, then take the road to Kochkor. From there the road climbs over Kalmak-Ashuu Pass. I prefer a high-clearance 4×4 for this stretch. Without a car, arrange a transfer in Kochkor directly to your camp and agree on a pickup time for the return journey.",
        "Our map shows a point on the south shore. Ask your host for the exact coordinates of your camp before leaving Kochkor. Once you see several clusters of white yurts, the name of the lake alone won’t help you find yours.",
      ] },
      { heading: "How much does a night in a yurt cost?",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Lakeside yurts silhouetted against an orange sunset",
          caption: "Arrive in daylight to find your yurt and walk down to the shore before sunset.",
        },
        paragraphs: [
        "Check whether the price covers one bed or the whole yurt. Ask how the yurt is heated in the evening, where the showers are and when dinner is served. If you’re travelling with children, check how many beds will be ready and whether you can eat earlier.",
        "On the south shore, UlushYurts lists a whole yurt at $100 a day without breakfast. That works out at $50 each for two people sharing. The camp also lists horse rides at $10 an hour. Ask for a quote for your group and dates that includes meals and a guide.",
      ] },
      { heading: "An hour in the saddle or a three-day trek from Kyzart?", paragraphs: [
        "For a first ride, head out from camp after breakfast and loop back to your yurt. Book a second night if you’d like a full day in the summer pastures. You can return to camp for lunch and decide how to spend the afternoon.",
        "To reach the lake on horseback, take the three-day route from Kyzart. Spend the first day riding to the summer pastures of Kilemche, cross the mountains to Song-Kul on day two and ride back on day three. Tell your guide about each rider’s experience and arrange how to transport your luggage.",
      ] },
    ],
    tip: "Before you book, ask your host to mark the yurt and the parking spot separately on a map. Save both locations on your phone along with your host’s name and the time dinner is served.",
    mapLabel: "See the route via Kochkor",
    relatedLabel: "10-day tour with a night at Song-Kul",
  },
  fr: {
    title: "De Bichkek au lac Son-Koul — quand partir et où dormir ?",
    category: "Lacs de montagne",
    description: "Route par le col de Kalmak-Ashuu, prix des nuits en yourte et balades à cheval au lac Son-Koul. Prévoyez trois jours pour la randonnée depuis Kyzart.",
    alt: "Un cavalier dans les pâturages au-dessus du lac Son-Koul, devant les sommets enneigés",
    lead: "Quand le lac Son-Koul apparaît de l’autre côté du col, il reste parfois une heure de route jusqu’aux yourtes au bord de l’eau. Je conseille d’y passer au moins une nuit. Vous aurez le temps de longer la rive à pied le soir et de parcourir les pâturages à cheval le lendemain matin.",
    tableTitle: "De Bichkek à la rive sud en voiture",
    rows: [
      ["Pour une première visite", "Je choisirais juillet ou août."],
      ["Bichkek → Kochkor", "Environ 194 km. Arrêtez-vous pour déjeuner et vous renseigner sur l’état de la route."],
      ["Kochkor → Kalmak-Ashuu → Son-Koul", "Encore environ 125 km jusqu’à l’accès routier le plus proche du point indiqué sur la carte."],
      ["Temps de conduite", "KyrgyzMap estime le trajet depuis Bichkek à 5 h 30 sans les pauses. Prévoyez une journée entière."],
      ["Altitude du lac", "3 016 m. Gardez un vêtement chaud à portée de main."],
    ],
    sections: [
      { heading: "Quand les cols et les camps de yourtes ouvrent-ils ?", paragraphs: [
        "La route peut rouvrir avant les camps de yourtes. De mai à novembre, je vérifie quels cols sont praticables aux dates de chaque voyage. Ak-Sai Travel, par exemple, annonce une ouverture de juin à septembre. En mai ou en octobre, faites-vous confirmer la nuitée même si la route est dégagée.",
        "La veille du départ, demandez à votre hôte si une voiture est arrivée de Kochkor dans la journée et quelle route prendre. Si la neige bloque le col, je resterais à Kochkor. En hiver, le déneigement des routes d’accès est irrégulier. Préparez toute sortie hivernale avec un guide local.",
      ] },
      { heading: "Rejoindre le lac par Kochkor et le col de Kalmak-Ashuu", paragraphs: [
        "Depuis Bichkek, traversez les gorges de Boom en direction de Balykchy, puis prenez la route de Kochkor. De là, la route monte au col de Kalmak-Ashuu. Pour ce tronçon, je préfère un 4×4 avec une bonne garde au sol. Si vous voyagez sans voiture, réservez à Kochkor un transfert jusqu’à votre camp et convenez tout de suite de l’heure du retour.",
        "Le point sur notre carte se situe sur la rive sud. Demandez les coordonnées exactes du camp avant de quitter Kochkor. Quand plusieurs groupes de yourtes blanches apparaissent à l’horizon, le seul nom du lac ne suffit plus pour savoir où aller.",
      ] },
      { heading: "Combien coûte une nuit en yourte à Son-Koul ?",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Silhouettes de yourtes au bord de l’eau sur fond de ciel orangé",
          caption: "Arrivez de jour pour trouver votre yourte et rejoindre la rive avant le coucher du soleil.",
        },
        paragraphs: [
        "Vérifiez si le tarif correspond à un lit ou à la yourte entière. Renseignez-vous sur le chauffage le soir, l’emplacement des douches et l’heure du dîner. Avec des enfants, demandez combien de lits seront prêts et si vous pouvez dîner plus tôt.",
        "Sur la rive sud, UlushYurts affiche un tarif de 100 $ par jour pour une yourte entière, sans petit déjeuner. À deux, comptez donc 50 $ par personne pour l’hébergement. Le camp propose aussi des balades à cheval à 10 $ de l’heure. Demandez un devis pour votre groupe aux dates prévues, repas et accompagnement par un guide compris.",
      ] },
      { heading: "Une heure à cheval ou trois jours depuis Kyzart ?", paragraphs: [
        "Pour une première balade, partez du camp après le petit déjeuner et faites une boucle jusqu’à votre yourte. Si vous souhaitez profiter d’une journée entière dans les alpages, réservez une deuxième nuit. Vous pourrez rentrer déjeuner au camp et choisir la suite du programme sur place.",
        "Pour rejoindre le lac à cheval, prévoyez trois jours au départ de Kyzart. La première étape mène aux alpages de Kilemche. Le deuxième jour, vous traversez les montagnes jusqu’à Son-Koul. Le troisième est consacré au retour. Précisez au guide le niveau de chaque cavalier et convenez avec lui du transport des bagages.",
      ] },
    ],
    tip: "Avant de réserver, demandez à votre hôte de situer la yourte et le stationnement sur une carte. Enregistrez ces deux points sur votre téléphone avec le nom de votre hôte et l’heure du dîner.",
    mapLabel: "Voir l’itinéraire par Kochkor",
    relatedLabel: "Circuit de 10 jours avec une nuit à Son-Koul",
  },
  it: {
    title: "Da Bishkek al lago Song-Kul — quando andare e dove dormire",
    category: "Laghi di montagna",
    description: "Raggiungi il lago Son Kul via Kochkor e il passo di Kalmak-Ashuu. Scopri i prezzi delle yurte e scegli tra un giro a cavallo e tre giorni in sella da Kyzart.",
    alt: "Un cavaliere sui pascoli sopra il lago Song-Kul con le cime innevate sullo sfondo",
    lead: "Quando scorgi il lago Song-Kul oltre il passo, può mancare ancora un’ora di viaggio per arrivare alle yurte in riva al lago. Consiglio di fermarsi almeno una notte. Così la sera puoi passeggiare lungo la riva e la mattina dopo esplorare i pascoli a cavallo.",
    tableTitle: "In auto da Bishkek alla sponda sud",
    rows: [
      ["Periodo per una prima visita", "Sceglierei luglio o agosto."],
      ["Bishkek → Kochkor", "Circa 194 km. Fermati a pranzo e informati sulle condizioni della strada."],
      ["Kochkor → Kalmak-Ashuu → Song-Kul", "Altri 125 km circa fino all’accesso stradale più vicino al punto indicato sulla mappa."],
      ["Tempo di guida", "KyrgyzMap stima 5 ore e 30 minuti da Bishkek senza soste. Dedica al viaggio una giornata intera."],
      ["Altitudine del lago", "3.016 metri. Tieni un indumento caldo a portata di mano."],
    ],
    sections: [
      { heading: "Quando aprono i passi e i campi di yurte?", paragraphs: [
        "La strada può riaprire prima dei campi di yurte. Da maggio a novembre verifico quali passi sono percorribili nelle date di ogni viaggio. Il campo di Ak-Sai Travel, per esempio, indica come periodo di apertura i mesi da giugno a settembre. A maggio o a ottobre fatti confermare la disponibilità per la notte anche se la strada è aperta.",
        "Il giorno prima di partire chiedi a chi gestisce il campo se in giornata è arrivata un’auto da Kochkor e quale strada consiglia. Se la neve blocca il passo, mi fermerei a Kochkor. D’inverno lo sgombero della neve sulle strade di accesso è irregolare. Organizza un eventuale viaggio invernale con una guida locale.",
      ] },
      { heading: "Come arrivare via Kochkor e il passo di Kalmak-Ashuu", paragraphs: [
        "Da Bishkek attraversa la gola di Boom in direzione di Balykchy, poi prendi la strada per Kochkor. Da lì la strada sale al passo di Kalmak-Ashuu. Per questo tratto preferisco un 4×4 con una buona altezza da terra. Se viaggi senza auto, prenota a Kochkor un trasferimento fino al tuo campo e concorda subito l’orario del ritorno.",
        "Il punto sulla nostra mappa si trova sulla sponda sud. Prima di lasciare Kochkor chiedi le coordinate esatte del campo. Quando vedi diversi gruppi di yurte bianche, il solo nome del lago non basta per trovare la tua.",
      ] },
      { heading: "Quanto costa una notte in yurta sul lago Song-Kul?",
        photo: {
          src: "/journeys/12-days/yurt-sunset.jpeg", position: "50% 88%",
          alt: "Sagome di yurte in riva al lago sullo sfondo del cielo arancione al tramonto",
          caption: "Arriva con la luce del giorno per trovare la tua yurta e raggiungere la riva prima del tramonto.",
        },
        paragraphs: [
        "Verifica se il prezzo si riferisce a un posto letto o all’intera yurta. Chiedi come viene riscaldata la yurta la sera, dove sono le docce e a che ora si cena. Se viaggi con bambini, informati sul numero di letti già pronti e sulla possibilità di cenare prima.",
        "Sulla sponda sud, UlushYurts propone una yurta intera a 100 $ al giorno, colazione esclusa. Se siete in due, il pernottamento costa 50 $ a testa. Lo stesso campo propone passeggiate a cavallo a 10 $ l’ora. Chiedi un preventivo per il tuo gruppo e le tue date, con i pasti e la guida inclusi.",
      ] },
      { heading: "Un’ora a cavallo o tre giorni in sella da Kyzart?", paragraphs: [
        "Per una prima passeggiata parti dal campo dopo colazione e segui un percorso ad anello fino alla yurta. Se vuoi trascorrere una giornata intera tra i pascoli estivi, prenota una seconda notte. Puoi rientrare al campo per pranzo e decidere sul momento come trascorrere il pomeriggio.",
        "Per raggiungere il lago a cavallo puoi scegliere l’itinerario di tre giorni da Kyzart. Il primo giorno arrivi ai pascoli di Kilemche. Il secondo attraversi le montagne fino al Song-Kul e il terzo riparti per il viaggio di ritorno. Spiega alla guida quanta esperienza ha ciascuno in sella e concorda il trasporto dei bagagli.",
      ] },
    ],
    tip: "Prima di prenotare chiedi a chi ti ospita di indicarti sulla mappa la yurta e il parcheggio. Salva entrambe le posizioni sul telefono insieme al nome di chi ti accoglierà e all’orario della cena.",
    mapLabel: "Vedi il percorso via Kochkor",
    relatedLabel: "Tour di 10 giorni con una notte al lago Song-Kul",
  },
};
