import type { TravelGuide } from "./travel-guides";

const loop = "bishkek,burana,chong-kemin,cholpon-ata,karakol,jyrgalan,karakol,seven-bulls,bokonbaevo,kochkor";
const pass = "kalmak-ashuu-pass";
const lakeOnly = `/map?stops=${loop},bishkek`;
const valley = "/map?stops=karakol,jyrgalan,karakol";
const shore = { src: "/field/issyk-kul-evening.webp", position: "50% 62%" };
const cliffs = { src: "/field/seven-bulls.webp", position: "50% 52%" };

export const fortnightGuide: TravelGuide = {
  slug: "kyrgyzstan-14-day-itinerary",
  published: "2026-12-23",
  updated: "2026-12-24",
  image: "/journeys/12-days/son-kul-lake.jpeg",
  imagePosition: "50% 58%",
  map: `/map?stops=${loop},${pass},sonkol,${pass},kochkor,bishkek`,
  related: "/rent",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/tours/cultural-tours/karakol-walking-tour/" },
    { label: "Destination Jyrgalan", href: "https://jyrgalan.com/what-to-do/natural-attractions/" },
    { label: "CBT Kyrgyzstan · Kochkor", href: "https://cbtkyrgyzstan.kg/accomodation/gostevoj-dom-zharkyn-kochkor/" },
    { label: "Caravanistan · Song Kol", href: "https://caravanistan.com/kyrgyzstan/center/song-kol/" },
  ],
  inquiry: {
    ru: {
      label: "Сверить маршрут с Эмилем",
      context: "Планирую 14 дней за рулём из Бишкека через оба берега Иссык-Куля и Сон-Куль. Помогите выбрать машину, проверить проезд через Калмак-Ашуу и распределить ночёвки под мои рейсы.",
    },
    en: {
      label: "Check my route with Emil",
      context: "I’m planning a 14-day self-drive loop from Bishkek around Issyk-Kul and up to Song-Kul. Could you help me choose a car, check access over Kalmak-Ashuu and fit the overnight stops around my flights?",
    },
    fr: {
      label: "Revoir mon itinéraire avec Emil",
      context: "Je prévois 14 jours en voiture au départ de Bichkek, autour de l’Issyk-Koul puis au Son-Koul. Pouvez-vous m’aider à choisir un véhicule, à vérifier l’accès par le col de Kalmak-Achou et à adapter les nuits à mes vols ?",
    },
    it: {
      label: "Rivedi il percorso con Emil",
      context: "Vorrei partire da Bishkek per un giro di 14 giorni in auto intorno all’Issyk-Kul e fino al Song-Kul. Mi aiuti a scegliere il veicolo, verificare il passo Kalmak-Ashuu e organizzare i pernottamenti in base ai voli?",
    },
  },
  ru: {
    title: "Кыргызстан на машине за 14 дней из Бишкека",
    description: "Две недели вокруг Иссык-Куля с выездом на Сон-Куль. План на каждый день, 13 ночёвок, километраж и запасной маршрут без высокогорного перевала.",
    category: "Две недели за рулём",
    alt: "Озеро Сон-Куль и дальние горы под голубым небом",
    lead: "На две недели в июле или августе я бы взял машину в Бишкеке и объехал Иссык-Куль по часовой стрелке. В Караколе оставил бы ключи на полке на целый день, а под конец поднялся бы к юртам Сон-Куля. Прилёт и вылет уже входят в эти 14 дней.",
    tableTitle: "Где провести 13 ночей",
    rows: [
      ["Ночи 1–3", "Одна в Бишкеке и две в Чон-Кемине."],
      ["Ночи 4–7", "Одна в Чолпон-Ате и три в Караколе."],
      ["Ночи 8–9", "Две у южного берега в районе Боконбаево."],
      ["Ночи 10–12", "Кочкор, юрта на Сон-Куле и снова Кочкор."],
      ["Ночь 13", "Бишкек. На следующий день вылет."],
    ],
    sections: [
      {
        heading: "Дни 1–3. Из Бишкека в Чон-Кемин через Бурану",
        paragraphs: [
          "День 1. После прилёта прогуляйтесь по площади Ала-Тоо. Машину я бы забрал утром второго дня. По карте весь круг занимает около 1 350 км без подъездов к жилью и местных выездов. До бронирования покажите прокату участок Кочкор — Сон-Куль и уточните, разрешён ли он по договору.",
          "День 2. Около 170 км через башню Бурана. Сначала рассмотрите узоры кирпичной кладки вблизи, потом отойдите к каменным изваяниям, чтобы башня целиком попала в кадр. К ужину приезжайте в Чон-Кемин.",
          "День 3. Оставьте багаж в гостевом доме. Утром пройдитесь вдоль реки или договоритесь с хозяевами о короткой конной прогулке. Вторая ночь в долине даёт вам целый день без переезда.",
        ],
      },
      {
        heading: "Дни 4–7. Северный берег и три ночи в Караколе",
        paragraphs: [
          "День 4. До Чолпон-Аты около 155 км. Я бы выбрал жильё в пешей доступности от озера, чтобы вечером и перед завтраком успеть к воде.",
          "День 5. Ещё около 140 км вдоль Иссык-Куля до Каракола. Заселитесь на три ночи. За ужином спросите, какую погоду ждут в Жыргалане в ближайшие два дня.",
          "День 6. В ясное утро поезжайте в Жыргалан. На 130 км туда и обратно карта даёт около четырёх часов за рулём. В селе уточните, какую часть тропы в сторону Эки-Чата успеете пройти до разворота. Возвращайтесь засветло.",
          "День 7. Пройдите пешком от Дунганской мечети к Свято-Троицкому собору и попробуйте холодный ашлян-фу. Если вчера горы закрыли облака, поменяйте шестой и седьмой дни местами.",
        ],
        map: valley, mapLabel: "Из Каракола в Жыргалан и обратно",
        photo: { ...shore, alt: "Закат над волнами Иссык-Куля", caption: "В Чолпон-Ате я бы освободил вечер и утро для прогулки у воды." },
      },
      {
        heading: "Дни 8–9. Красные скалы и южный берег",
        paragraphs: [
          "День 8. От Каракола через «Семь быков» в Джети-Огузе до Боконбаево около 190 км. У скал оставьте время на прогулку. Дальше по пути к южному берегу я бы уже не планировал экскурсий.",
          "День 9. Спросите у хозяев, как дойти до пляжа. Если живёте в самом селе, заложите короткий переезд к воде. О встрече с беркутчи можно договориться заранее, а время у озера оставить свободным.",
        ],
        photo: { ...cliffs, alt: "Красные скалы «Семь быков» в Джети-Огузе", caption: "На восьмой день сворачиваем с прибрежной дороги к скалам и возвращаемся на неё тем же путём." },
      },
      {
        heading: "Дни 10–12. Зачем дважды ночевать в Кочкоре",
        paragraphs: [
          "День 10. От Боконбаево до Кочкора около 120 км. Если хотите поработать с войлоком, закажите мастер-класс на вторую половину дня. Вечером уточните состояние перевала Калмак-Ашуу и попросите у лагеря точку своей юрты. Метка озера даёт лишь ориентир.",
          "День 11. При открытом перевале поднимайтесь к Сон-Кулю на согласованном с прокатом внедорожнике. По карте около 125 км в одну сторону. Я бы отвёл на подъём полдня, чтобы до ужина успеть погулять у воды.",
          "День 12. После завтрака возвращайтесь через Калмак-Ашуу в тот же гостевой дом. Заранее спросите, можно ли оставить там на одну ночь большой чемодан и взять к озеру только рюкзак с вещами на ночь.",
          "Если перевал закрыт, проведите одиннадцатый день в Кочкоре у мастеров, а на двенадцатый вернитесь в Бишкек. На запасной карте круг короче примерно на 250 км.",
        ],
        map: lakeOnly, mapLabel: "Вариант без Сон-Куля через Кочкор",
      },
      {
        heading: "Дни 13–14. Обратно в Бишкек с запасом до рейса",
        paragraphs: [
          "День 13. До Бишкека около 195 км. Заправьтесь, верните машину и оставьте вечер на ужин в городе. Если вы уже здесь, можно сходить на Ошский базар и купить сухофрукты в дорогу.",
          "День 14. Выезд в аэропорт. При ночном рейсе проверьте число в билете. Если вылет в два часа ночи четырнадцатого дня, из города нужно выезжать ещё вечером тринадцатого.",
        ],
      },
    ],
    tip: "В Кочкоре бронируйте две отдельные ночи на 10-й и 12-й день. Если оформить их как один непрерывный заезд, за ночь в юрте вы заплатите ещё и за пустую комнату.",
    mapLabel: "Открыть весь круг на карте",
    relatedLabel: "Подобрать машину для поездки",
  },
  en: {
    title: "A 14-day Kyrgyzstan road trip from Bishkek",
    description: "A two-week self-drive itinerary around Issyk-Kul and up to Song-Kul. Plan all 13 nights, daily distances and an alternative if the pass is closed.",
    category: "Two weeks by car",
    alt: "Lake Song-Kul and distant mountains under a blue sky",
    lead: "With two weeks in July or August, I’d drive clockwise around Issyk-Kul, leave the car parked for a whole day in Karakol and finish with a night in a yurt at Song-Kul. Your arrival and departure days count towards the 14.",
    tableTitle: "Where to spend your 13 nights",
    rows: [
      ["Nights 1–3", "One in Bishkek and two in Chong-Kemin."],
      ["Nights 4–7", "One in Cholpon-Ata and three in Karakol."],
      ["Nights 8–9", "Two on the south shore near Bokonbaevo."],
      ["Nights 10–12", "Kochkor, a yurt at Song-Kul, then Kochkor again."],
      ["Night 13", "Bishkek before your flight home."],
    ],
    sections: [
      {
        heading: "Days 1–3. Bishkek to Chong-Kemin via Burana Tower",
        paragraphs: [
          "Day 1. Walk around Ala-Too Square after you land. I’d collect the car the next morning. The map covers about 1,350 km before local outings and the drive to each guesthouse. Before booking, show the rental company the Kochkor to Song-Kul road and check that your agreement covers it.",
          "Day 2. Drive about 170 km via Burana. Look closely at the patterns in the brickwork, then step back towards the stone figures to get the whole tower in your photograph. Head to Chong-Kemin for dinner.",
          "Day 3. Leave your bags at the guesthouse. Walk by the river or ask your hosts about a short horse ride. A second night in the valley buys you a full day out of the car.",
        ],
      },
      {
        heading: "Days 4–7. The north shore and three nights in Karakol",
        paragraphs: [
          "Day 4. Drive about 155 km to Cholpon-Ata. I’d stay within walking distance of the lake so you can get down to the water at sunset and again before breakfast.",
          "Day 5. Follow the shore for another 140 km or so to Karakol. Check in for three nights. Over dinner, ask how the weather looks in Jyrgalan over the next two days.",
          "Day 6. Pick the clearer morning for Jyrgalan. The map allows around four hours of driving for the 130 km round trip. Ask in the village how far you can walk towards Eki-Chat before turning around. Aim to get back to Karakol in daylight.",
          "Day 7. Walk from the Dungan Mosque to Holy Trinity Cathedral and try a bowl of cold ashlyan-fu noodles. Swap days six and seven if clouds hide the mountains on your first morning.",
        ],
        map: valley, mapLabel: "Karakol to Jyrgalan and back",
        photo: { ...shore, alt: "The sun setting over ripples on Issyk-Kul", caption: "In Cholpon-Ata, I’d keep the evening and morning free for a walk by the lake." },
      },
      {
        heading: "Days 8–9. Red cliffs and the south shore",
        paragraphs: [
          "Day 8. It’s about 190 km from Karakol to Bokonbaevo via the Seven Bulls in Jeti-Oguz. Allow time to stretch your legs at the cliffs. I’d leave the rest of the drive along the south shore free of bookings.",
          "Day 9. Ask your hosts about the walk to the beach. From the village centre you’ll need a short drive to reach the lake. If you’d like to meet an eagle hunter, arrange a time in advance and leave the rest of your day open.",
        ],
        photo: { ...cliffs, alt: "The red Seven Bulls cliffs in Jeti-Oguz", caption: "On day eight, take the turnoff to the cliffs and retrace your steps to the lakeside road." },
      },
      {
        heading: "Days 10–12. Why stay twice in Kochkor?",
        paragraphs: [
          "Day 10. It’s about 120 km to Kochkor from Bokonbaevo. Book an afternoon workshop if you’d like to try felt making. That evening, check conditions on Kalmak-Ashuu Pass and ask your camp to send the exact location of the yurts. The lake pin is only a reference point.",
          "Day 11. If the pass is open, head up to Song-Kul in a 4×4 cleared for this road by the rental company. The map shows about 125 km each way. I’d set aside half a day for the climb and save the hours before dinner for a lakeside walk.",
          "Day 12. After breakfast, drive back over Kalmak-Ashuu to the same guesthouse. Ask ahead if you can leave your suitcase there overnight and carry just a small pack up to the lake.",
          "If the pass is closed, spend day eleven with Kochkor’s craftspeople and return to Bishkek on day twelve. The alternative loop below saves around 250 km.",
        ],
        map: lakeOnly, mapLabel: "The loop via Kochkor without Song-Kul",
      },
      {
        heading: "Days 13–14. Back to Bishkek before flying home",
        paragraphs: [
          "Day 13. Drive the last 195 km or so to Bishkek. Fill the tank, return the car and spend the evening over dinner in town. If you’re already in the capital, stop at Osh Bazaar for dried fruit to take home.",
          "Day 14. Head to the airport. Double-check the date for a flight after midnight. For a 2 am departure on day fourteen, plan to leave town on the evening of day thirteen.",
        ],
      },
    ],
    tip: "Book Kochkor for two separate nights, on days 10 and 12. A continuous booking would leave you paying for an empty room while you sleep in your yurt.",
    mapLabel: "Open the full route on the map",
    relatedLabel: "Choose a rental vehicle",
  },
  fr: {
    title: "Le Kirghizistan en 14 jours en voiture depuis Bichkek",
    description: "Deux semaines autour de l’Issyk-Koul avec une nuit au Son-Koul. Les étapes jour par jour, les 13 nuits et un itinéraire de repli si le col est fermé.",
    category: "Deux semaines en voiture",
    alt: "Le lac Son-Koul et les montagnes au loin sous un ciel bleu",
    lead: "Pour deux semaines en juillet ou en août, je ferais le tour de l’Issyk-Koul dans le sens des aiguilles d’une montre. Je laisserais la voiture au repos une journée entière à Karakol avant de finir le voyage par une nuit en yourte au Son-Koul. Les jours d’arrivée et de départ comptent dans les 14 jours.",
    tableTitle: "Où passer les 13 nuits",
    rows: [
      ["Nuits 1 à 3", "Une à Bichkek et deux à Tchon-Kemin."],
      ["Nuits 4 à 7", "Une à Tcholpon-Ata et trois à Karakol."],
      ["Nuits 8 et 9", "Deux sur la rive sud près de Bokonbaïevo."],
      ["Nuits 10 à 12", "Kotchkor, une yourte au Son-Koul, puis de nouveau Kotchkor."],
      ["Nuit 13", "Bichkek avant le vol retour."],
    ],
    sections: [
      {
        heading: "Jours 1 à 3. De Bichkek à Tchon-Kemin par la tour de Bourana",
        paragraphs: [
          "Jour 1. Après le vol, promenez-vous sur la place Ala-Too. Je prendrais la voiture le lendemain matin. La boucle fait environ 1 350 km sur la carte, hors excursions locales et accès aux hébergements. Avant de réserver, montrez la route de Kotchkor au Son-Koul au loueur et vérifiez que le contrat autorise ce trajet.",
          "Jour 2. Comptez environ 170 km en passant par Bourana. Observez de près les motifs de briques, puis reculez jusqu’aux statues de pierre pour cadrer la tour en entier. Rejoignez Tchon-Kemin pour le dîner.",
          "Jour 3. Laissez vos bagages à la maison d’hôtes. Longez la rivière à pied ou demandez à vos hôtes de vous organiser une courte balade à cheval. Avec deux nuits dans la vallée, vous disposez d’une journée entière sans reprendre la voiture.",
        ],
      },
      {
        heading: "Jours 4 à 7. La rive nord et trois nuits à Karakol",
        paragraphs: [
          "Jour 4. Il y a environ 155 km jusqu’à Tcholpon-Ata. Je choisirais un hébergement à quelques minutes à pied du lac pour profiter de la plage le soir et y retourner avant le petit déjeuner.",
          "Jour 5. Longez le lac sur environ 140 km jusqu’à Karakol. Posez vos valises pour trois nuits. Au dîner, renseignez-vous sur la météo à Jyrgalan pour les deux jours à venir.",
          "Jour 6. Réservez la matinée la plus dégagée à Jyrgalan. La carte prévoit environ quatre heures de conduite pour les 130 km aller-retour. Au village, demandez jusqu’où vous pourrez marcher vers Eki-Chat avant de faire demi-tour. Prévoyez de rentrer à Karakol avant la nuit.",
          "Jour 7. Allez à pied de la mosquée doungane à la cathédrale de la Sainte-Trinité et goûtez les nouilles froides de l’achlyan-fou. Si les nuages cachent les montagnes le premier matin, inversez les jours 6 et 7.",
        ],
        map: valley, mapLabel: "Aller-retour de Karakol à Jyrgalan",
        photo: { ...shore, alt: "Le couchant se reflète sur les vaguelettes de l’Issyk-Koul", caption: "À Tcholpon-Ata, je garderais la soirée et la matinée pour flâner au bord de l’eau." },
      },
      {
        heading: "Jours 8 et 9. Les falaises rouges et la rive sud",
        paragraphs: [
          "Jour 8. Le trajet de Karakol à Bokonbaïevo par les Sept Taureaux de Jeti-Oguz fait environ 190 km. Gardez du temps pour marcher au pied des falaises. Pour la suite de la journée sur la rive sud, je ne réserverais aucune visite.",
          "Jour 9. Demandez à vos hôtes le chemin de la plage. Si vous logez au centre du village, comptez un court trajet en voiture. Pour rencontrer un chasseur à l’aigle, convenez d’une heure à l’avance et gardez le reste de la journée pour le lac.",
        ],
        photo: { ...cliffs, alt: "Les falaises rouges des Sept Taureaux à Jeti-Oguz", caption: "Le huitième jour, on quitte la route du lac pour les falaises et on la rejoint par le même chemin." },
      },
      {
        heading: "Jours 10 à 12. Pourquoi dormir deux fois à Kotchkor ?",
        paragraphs: [
          "Jour 10. Environ 120 km séparent Bokonbaïevo de Kotchkor. Réservez un atelier de feutrage pour l’après-midi si le travail de la laine vous intéresse. Le soir, vérifiez l’état du col de Kalmak-Achou et demandez au camp les coordonnées exactes des yourtes. Le point du lac sur la carte sert de repère.",
          "Jour 11. Si le col est ouvert, montez au Son-Koul en 4×4 avec l’accord du loueur. Comptez environ 125 km à l’aller. Je prévoirais une demi-journée pour la montée, puis une balade au bord de l’eau avant le dîner.",
          "Jour 12. Après le petit déjeuner, repassez le col pour retrouver votre maison d’hôtes. Demandez à l’avance si vous pouvez y laisser votre valise une nuit et monter au lac avec un petit sac à dos.",
          "Si le col est fermé, passez le onzième jour chez les artisans de Kotchkor et regagnez Bichkek le douzième. Ce parcours raccourcit la boucle d’environ 250 km.",
        ],
        map: lakeOnly, mapLabel: "La boucle par Kotchkor sans le Son-Koul",
      },
      {
        heading: "Jours 13 et 14. Le retour à Bichkek avant le vol",
        paragraphs: [
          "Jour 13. Il reste environ 195 km jusqu’à Bichkek. Faites le plein, rendez la voiture et dînez en ville. Si vous êtes déjà dans la capitale, passez au bazar d’Och pour rapporter quelques fruits secs.",
          "Jour 14. Départ pour l’aéroport. Vérifiez bien la date si vous décollez après minuit. Pour un vol à 2 h du matin le quatorzième jour, prévoyez de quitter la ville dès le soir du treizième.",
        ],
      },
    ],
    tip: "À Kotchkor, faites deux réservations distinctes pour les nuits des jours 10 et 12. Une réservation continue vous ferait payer la chambre vide pendant votre nuit en yourte.",
    mapLabel: "Voir tout le parcours sur la carte",
    relatedLabel: "Choisir un véhicule de location",
  },
  it: {
    title: "Kirghizistan in auto in 14 giorni da Bishkek",
    description: "Due settimane intorno all’Issyk-Kul con una notte al Song-Kul. Le tappe giorno per giorno, i 13 pernottamenti e la variante se il passo è chiuso.",
    category: "Due settimane in auto",
    alt: "Il lago Song-Kul e le montagne in lontananza sotto il cielo azzurro",
    lead: "Con due settimane a luglio o agosto farei il giro dell’Issyk-Kul in senso orario. A Karakol lascerei l’auto parcheggiata per un giorno intero e verso la fine del viaggio dormirei in una yurta sul Song-Kul. I 14 giorni comprendono l’arrivo e il volo di ritorno.",
    tableTitle: "Dove trascorrere le 13 notti",
    rows: [
      ["Notti 1–3", "Una a Bishkek e due a Chong-Kemin."],
      ["Notti 4–7", "Una a Cholpon-Ata e tre a Karakol."],
      ["Notti 8–9", "Due sulla sponda sud vicino a Bokonbaevo."],
      ["Notti 10–12", "Kochkor, una yurta al Song-Kul e di nuovo Kochkor."],
      ["Notte 13", "Bishkek prima del volo di ritorno."],
    ],
    sections: [
      {
        heading: "Giorni 1–3. Da Bishkek a Chong-Kemin passando per Burana",
        paragraphs: [
          "Giorno 1. Dopo il volo fai una passeggiata in piazza Ala-Too. Ritirerei l’auto la mattina successiva. Sulla mappa il giro è di circa 1.350 km, esclusi gli spostamenti locali e le deviazioni per raggiungere gli alloggi. Prima di prenotare, mostra al noleggiatore la strada da Kochkor al Song-Kul e verifica che il contratto permetta di percorrerla.",
          "Giorno 2. Percorri circa 170 km con una sosta alla torre di Burana. Guarda da vicino i disegni formati dai mattoni, poi arretra fino alle statue in pietra per inquadrare tutta la torre. Arriva a Chong-Kemin per cena.",
          "Giorno 3. Lascia i bagagli in camera. Passeggia lungo il fiume oppure chiedi a chi ti ospita di organizzare una breve uscita a cavallo. Due notti in valle ti regalano un giorno intero senza guidare.",
        ],
      },
      {
        heading: "Giorni 4–7. La sponda nord e tre notti a Karakol",
        paragraphs: [
          "Giorno 4. Fino a Cholpon-Ata sono circa 155 km. Sceglierei una sistemazione a pochi minuti a piedi dal lago, per tornare sulla spiaggia sia al tramonto sia prima di colazione.",
          "Giorno 5. Segui la riva per altri 140 km circa fino a Karakol. Fermati qui tre notti. A cena chiedi che tempo è previsto a Jyrgalan nei due giorni successivi.",
          "Giorno 6. Scegli la mattina più limpida per Jyrgalan. Per i 130 km tra andata e ritorno la mappa calcola circa quattro ore al volante. In paese chiedi fin dove puoi spingerti a piedi in direzione di Eki-Chat prima di tornare indietro. Organizzati per rientrare a Karakol con la luce.",
          "Giorno 7. Cammina dalla moschea dungana alla cattedrale della Santissima Trinità e assaggia gli spaghetti freddi dell’ashlyan-fu. Se il primo mattino le montagne sono coperte di nuvole, scambia il programma del sesto e del settimo giorno.",
        ],
        map: valley, mapLabel: "Da Karakol a Jyrgalan e ritorno",
        photo: { ...shore, alt: "Il tramonto si riflette sulle onde dell’Issyk-Kul", caption: "A Cholpon-Ata terrei libere la sera e la mattina per una passeggiata sul lago." },
      },
      {
        heading: "Giorni 8–9. Le rocce rosse e la sponda sud",
        paragraphs: [
          "Giorno 8. Da Karakol a Bokonbaevo passando per i Sette Tori di Jeti-Oguz sono circa 190 km. Fermati a passeggiare ai piedi delle rocce. Lascerei il resto della giornata sulla sponda sud senza altri appuntamenti.",
          "Giorno 9. Chiedi a chi ti ospita come raggiungere la spiaggia. Dal centro del paese serve un breve tragitto in auto. Se vuoi incontrare un cacciatore con l’aquila, concorda in anticipo l’orario e dedica il resto della giornata al lago.",
        ],
        photo: { ...cliffs, alt: "Le rocce rosse dei Sette Tori a Jeti-Oguz", caption: "L’ottavo giorno si lascia la strada del lago per raggiungere le rocce e si rientra per la stessa via." },
      },
      {
        heading: "Giorni 10–12. Perché dormire due volte a Kochkor?",
        paragraphs: [
          "Giorno 10. Da Bokonbaevo a Kochkor sono circa 120 km. Se ti incuriosisce la lavorazione del feltro, prenota un laboratorio per il pomeriggio. La sera verifica le condizioni del passo Kalmak-Ashuu e chiedi al campo la posizione esatta delle yurte. Il punto del lago sulla mappa è solo un riferimento.",
          "Giorno 11. Se il passo è aperto, sali al Song-Kul con un 4×4 autorizzato dal noleggiatore per questa strada. Sono circa 125 km a tratta. Dedicherei mezza giornata alla salita e il tempo prima di cena a una passeggiata sulla riva.",
          "Giorno 12. Dopo colazione ripassa dal Kalmak-Ashuu e torna nello stesso alloggio. Informati prima se puoi lasciare la valigia a Kochkor per una notte e portare al lago solo uno zaino leggero.",
          "Se il passo è chiuso, trascorri l’undicesimo giorno con gli artigiani di Kochkor e torna a Bishkek il dodicesimo. La variante qui sotto accorcia il giro di circa 250 km.",
        ],
        map: lakeOnly, mapLabel: "Il giro via Kochkor senza il Song-Kul",
      },
      {
        heading: "Giorni 13–14. Rientro a Bishkek prima del volo",
        paragraphs: [
          "Giorno 13. Mancano circa 195 km a Bishkek. Fai il pieno, riconsegna l’auto e fermati a cena in città. Se sei già nella capitale, fai un salto al bazar di Osh per comprare un po’ di frutta secca da portare a casa.",
          "Giorno 14. Partenza per l’aeroporto. Controlla la data sul biglietto se il volo è dopo mezzanotte. Per un decollo alle due di mattina del quattordicesimo giorno, prevedi di lasciare la città la sera del tredicesimo.",
        ],
      },
    ],
    tip: "Per le notti del decimo e del dodicesimo giorno a Kochkor fai due prenotazioni separate. Con un unico soggiorno pagheresti la camera vuota mentre dormi in yurta.",
    mapLabel: "Apri il percorso completo sulla mappa",
    relatedLabel: "Scegli un veicolo a noleggio",
  },
};
