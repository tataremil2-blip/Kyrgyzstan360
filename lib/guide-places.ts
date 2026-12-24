import type { TravelGuide } from "./travel-guides";

const chuy = "/map?stops=bishkek,alaarcha,bishkek,burana,chong-kemin";
const east = "/map?stops=cholpon-ata,karakol,seven-bulls,karakol,jyrgalan";
const naryn = "/map?stops=kochkor,kalmak-ashuu-pass,sonkol,kalmak-ashuu-pass,kochkor,naryn,tashrabat";
const west = "/map?stops=arslanbob,sarychelek";
const south = "/map?stops=osh,sulaiman-too,taldyk-pass,sary-tash,sary-mogol";
const alaArcha = {
  src: "/map-photos/165400145.jpg",
  credit: {
    name: "Maljunulo Respondas", url: "https://commons.wikimedia.org/wiki/File:%D0%9D%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9_%D0%BF%D0%B0%D1%80%D0%BA_%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D0%A3%D1%89%D0%B5%D0%BB%D1%8C%D0%B5,_%D0%B2%D0%B8%D0%B4_%D0%B2%D1%8B%D1%88%D0%B5.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const placesGuide: TravelGuide = {
  slug: "best-places-in-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-24",
  image: "/map-photos/149523012.jpg",
  credit: {
    name: "Panpanchik", url: "https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B7%D0%B5%D1%80%D0%BE_%D0%A1%D0%B0%D1%80%D1%8B-%D0%A7%D0%B5%D0%BB%D0%B5%D0%BA_01.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,burana,chong-kemin,cholpon-ata,karakol",
  related: "/road-trip-planner",
  inquiry: {
    ru: { label: "Собрать маршрут по любимым местам", context: "Помогите выбрать несколько мест из подборки по Кыргызстану и соединить их в маршрут с удобными ночёвками. Хочу учесть время на прогулки, сезон и высоту перевалов." },
    en: { label: "Plan a trip around my favourite places", context: "Help me turn a few favourites from the guide to 15 places in Kyrgyzstan into a route with overnight stops. Please allow for walks, seasonal access and the elevation of the passes." }, fr: { label: "Planifiez un voyage autour de mes endroits préférés", context: "Aidez-moi à transformer quelques favoris du guide en 15 endroits au Kirghizistan en un itinéraire avec des arrêts de nuit. Veuillez prévoir des promenades, un accès saisonnier et l’élévation des laissez-passer." }, it: { label: "Organizza un viaggio intorno ai miei luoghi preferiti", context: "Aiutami a trasformare alcuni favoriti dalla guida a 15 posti in Kirghizistan in un percorso con fermate di pernottamento. Permettete di fare passeggiate, di accedere stagionale e di salire i passaggi." },
  },
  sources: [
    { label: "Visit Silk Road · Ala-Archa", href: "https://visitsilkroad.org/destination/ala-archa/" },
    { label: "Visit Kyrgyzstan · Burana & Issyk-Kul", href: "https://visitkyrgyzstan.kg/tour/around-issyk-kul-lake-2027/" },
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
    { label: "Destination Jyrgalan · Tulpar Tash", href: "https://jyrgalan.com/what-to-do/natural-attractions/" },
    { label: "CBT Kyrgyzstan", href: "https://cbtkyrgyzstan.kg/useful/o-kyrgyzstane/" },
    { label: "UNESCO · Sary-Chelek", href: "https://www.unesco.org/en/mab/sary-chelek" },
    { label: "UNESCO · Sulaiman-Too", href: "https://whc.unesco.org/en/list/1230/" },
  ],
  ru: {
    title: "15 красивых мест Кыргызстана на карте",
    category: "Куда поехать",
    description: "От ущелья Ала-Арча до Сары-Челека и Алайской долины. Выберите места для первой поездки по Кыргызстану и откройте на карте один из пяти маршрутов по регионам.",
    alt: "Сары-Челек между крутыми лесистыми склонами на западе Кыргызстана",
    lead: "На берегу Иссык-Куля можно проснуться в городе и дойти до пляжа. На Сон-Куле из юрты выходишь прямо на пастбище. А у Сары-Челека, как на фотографии, лес спускается к самой воде. Какое из трёх озёр хочется увидеть первым? Я бы начал с него и добавил две-три остановки по соседству.",
    tableTitle: "С чего начать поездку",
    rows: [
      ["День из Бишкека", "Ущелье Ала-Арча с возвращением в город."],
      ["По пути на Иссык-Куль", "Бурана и ночь в Чон-Кемине. Дальше по северному берегу до Каракола."],
      ["Из Кочкора", "Летние пастбища Сон-Куля или дорога через Нарын к Таш-Рабату."],
      ["Из Оша", "На север к ореховым лесам Арсланбоба или на юг в Алайскую долину."],
    ],
    sections: [
      {
        heading: "Из Бишкека по Чуйской области",
        map: chuy, mapLabel: "Ала-Арча и дорога в Чон-Кемин",
        photo: {
          ...alaArcha,
          alt: "Река огибает еловый лес в ущелье Ала-Арча, над горами низкие облака",
          caption: "Ала-Арча находится к югу от Бишкека. После прогулки удобно вернуться в город и на следующий день выехать на восток.",
        },
        paragraphs: [
          "1. Ала-Арча. На прогулке вдоль реки посмотрите, как по-разному выглядят склоны ущелья. С одной стороны видны густые ели, с другой — полосы осыпей. Если у вас всего полдня, выберите короткий участок у реки и возвращайтесь той же тропой.",
          "2. Башня Бурана. От древнего города Баласагуна в Чуйской долине сохранился кирпичный минарет. Отойдите к каменным изваяниям в поле. Отсюда в один кадр попадут резные лица, башня и горы за ней.",
          "3. Чон-Кемин. После Бураны до села Шабдан около 89 км. Остановитесь здесь на ночь. Утром попросите хозяев показать тропу к реке или заранее договоритесь о конной прогулке по лугам.",
        ],
      },
      {
        heading: "От северного берега Иссык-Куля в горы Каракола",
        map: east, mapLabel: "Из Чолпон-Аты к скалам и в Жыргалан",
        paragraphs: [
          "4. Иссык-Куль у Чолпон-Аты. Проведите утро среди валунов с петроглифами в музее под открытым небом. Потом спуститесь к озеру. В ясную погоду с пляжа видно, как над противоположным берегом поднимаются снежные вершины.",
          "5. Старый Каракол. Пройдитесь от Дунганской мечети до Свято-Троицкого собора. Оба здания деревянные. Сравните загнутые края крыши мечети и зелёные купола собора, а на обед загляните на рынок за холодным ашлян-фу.",
          "6. «Семь Быков» в Джети-Огузе. Примерно в 32 км от Каракола над зелёной долиной поднимается гряда красных скал. Сначала рассмотрите её целиком издалека, а затем попробуйте сосчитать отдельные выступы. На карте выбирайте метку у скал, село останется позади.",
          "7. Жыргалан. Из села можно выйти к скале Тулпар-Таш посреди летнего пастбища. Попросите местного гида показать след, который, по преданию, оставил конь Манаса. Две ночи в селе дадут целый день для прогулки по долине.",
        ],
      },
      {
        heading: "Два пути из Кочкора по Нарынской области",
        photo: {
          src: "/field/song-kul-sunset.webp", position: "50% 53%",
          alt: "Оранжевое небо над Сон-Кулем на закате",
          caption: "Если остаться в юрте на ночь, после ужина можно застать последний свет на озере.",
        },
        map: naryn, mapLabel: "Из Кочкора на Сон-Куль и через Нарын к Таш-Рабату",
        paragraphs: [
          "8. Кочкор. За яркими красками загляните в войлочную мастерскую. На ковре шырдак найдите два фрагмента с одинаковым орнаментом, где фон и узор поменялись цветами. Если хотите увидеть, как мастерицы вырезают рисунок, договоритесь о показе заранее.",
          "9. Сон-Куль. Летом между юртами и озером пасутся табуны. На карте дорога из Кочкора идёт через перевал Калмак-Ашуу. Узнайте у хозяев лагеря, открыт ли проезд, и попросите точку своей юрты. Метка озера может оказаться далеко от вашей ночёвки.",
          "10. Таш-Рабат. В узкой горной долине за высоким каменным порталом караван-сарая видны небольшие купола. Ехать сюда удобно через Нарын, откуда остаётся около 114 км. На карте показаны обе поездки с возвращением в Кочкор между ними. На каждую выделите отдельные дни.",
        ],
      },
      {
        heading: "К ореховым лесам и озёрам Джалал-Абадской области",
        map: west, mapLabel: "Дорога из Арсланбоба к Сары-Челеку",
        paragraphs: [
          "11. Арсланбоб. Здесь стоит провести утро под кронами старых ореховых деревьев. В селе спросите дорогу к Малому водопаду и узнайте, какой тропой вернуться через лес. Если хочется дойти и до Большого водопада, отдельно уточните длину и сложность пути.",
          "12. Сары-Челек. На южном берегу видно, как лесистые склоны сходятся вдали, оставляя между собой узкую полоску воды. Для прогулки по заповеднику заранее уточните, какие тропы открыты. От Арсланбоба до озера около 227 км и свыше шести часов за рулём по расчёту KyrgyzMap. Я бы оставил на переезд целый день.",
        ],
      },
      {
        heading: "Из Оша через Алайскую долину к Памиру",
        map: south, mapLabel: "Из Оша через Талдык в Сары-Могол",
        paragraphs: [
          "13. Сулайман-Тоо. С улиц Оша видны пять вершин священной горы. Поднимитесь по открытой для посетителей тропе и посмотрите теперь с высоты на город. Здесь по-прежнему молятся паломники. Спросите разрешения, прежде чем фотографировать людей.",
          "14. Перевал Талдык. На пути из Оша дорога петляет по склону и выходит к широким просторам Алая. Лучше всего изгибы серпантина видны сверху. Фотографируйте с пассажирского места или попросите водителя остановиться там, где можно полностью съехать с дороги.",
          "15. Сары-Могол. В Сары-Таше поверните на запад. Через 34 км вы окажетесь в селе, откуда в ясную погоду виден пик Ленина. Сары-Могол лежит примерно на 3 000 м. Как и перед ночёвкой на Сон-Куле, заранее предусмотрите время на постепенную акклиматизацию.",
        ],
      },
    ],
    tip: "На карте выберите место, где хотите встретить утро. Затем посмотрите, сколько займёт дорога туда накануне. Если до заката остаётся меньше времени, чем хочется провести на прогулке, перенесите одну остановку на обратный путь.",
    mapLabel: "Из Бишкека в Каракол через Чон-Кемин",
    relatedLabel: "Маршруты на машине из Бишкека",
  },
  en: {
    title: "15 of the best places to visit in Kyrgyzstan",
    category: "Where to go",
    description: "From Ala-Archa to Sary-Chelek and the Alay Valley, choose places for a first trip to Kyrgyzstan and open five regional routes on the map.",
    alt: "Lake Sary-Chelek between steep wooded slopes in western Kyrgyzstan",
    lead: "At Issyk-Kul you can wake up in town and walk down to the beach. At Song-Kul you step out of a yurt onto open pasture. At Sary-Chelek, pictured here, the forest runs right down to the water. Which lake would you like to see first? I’d start there and pick two or three places nearby.",
    tableTitle: "Where to start",
    rows: [
      ["A day from Bishkek", "Walk in Ala-Archa Gorge and come back to the city."],
      ["On the way to Issyk-Kul", "Visit Burana and stay in Chong-Kemin. Follow the north shore to Karakol."],
      ["From Kochkor", "Pick the summer pastures of Song-Kul or the road via Naryn to Tash Rabat."],
      ["From Osh", "Head north for the walnut woods of Arslanbob or south to the Alay Valley."],
    ],
    sections: [
      {
        heading: "Chuy Region from Bishkek",
        map: chuy, mapLabel: "Ala-Archa and the road to Chong-Kemin",
        photo: {
          ...alaArcha,
          alt: "A river curling around a spruce forest below low clouds in Ala-Archa Gorge",
          caption: "Ala-Archa lies south of Bishkek. Head back to town after your walk and set off east the next morning.",
        },
        paragraphs: [
          "1. Ala-Archa. Follow the river and look up at the two sides of the gorge. Dense stands of spruce cover one slope while ribbons of loose rock run down the other. With half a day to spare, pick a short riverside walk and retrace your steps.",
          "2. Burana Tower. A brick minaret still stands on the site of the old city of Balasagun in the Chuy Valley. Walk out to the carved stone figures in the field. From here you can frame the faces, the tower and the mountains beyond in a single photograph.",
          "3. Chong-Kemin. From Burana it’s about 89 km to Shabdan village. Stay overnight and ask your hosts to point out the path to the river in the morning, or arrange a horse ride through the meadows ahead of time.",
        ],
      },
      {
        heading: "From the north shore of Issyk-Kul to the mountains around Karakol",
        map: east, mapLabel: "Cholpon-Ata to the Seven Bulls and Jyrgalan",
        paragraphs: [
          "4. Lake Issyk-Kul at Cholpon-Ata. Spend the morning among the carved boulders at the open-air petroglyph museum, then make your way down to the water. On a clear day you can see snow peaks rising above the opposite shore from the beach.",
          "5. Old Karakol. Walk from the Dungan Mosque to Holy Trinity Cathedral. Both are built of wood. Compare the upturned eaves of the mosque with the green domes of the cathedral, then head to the market for a bowl of ashlan-fu, the local cold noodle dish.",
          "6. The Seven Bulls at Jeti-Oguz. A ridge of red cliffs rises over a green valley about 32 km from Karakol. Take in the whole ridge from a distance before trying to count the separate outcrops. Use the pin for the cliffs, a little beyond the village.",
          "7. Jyrgalan. Walk out of the village to Tulpar Tash, a boulder standing on the summer pasture. Ask a local guide to show you the mark said to be the hoofprint of the hero Manas’s horse. Two nights in the village give you a full day to explore the valley.",
        ],
      },
      {
        heading: "Two routes from Kochkor in Naryn Region",
        photo: {
          src: "/field/song-kul-sunset.webp", position: "50% 53%",
          alt: "Orange skies over Song-Kul at sunset",
          caption: "Spend the night in a yurt to catch the last light on the lake.",
        },
        map: naryn, mapLabel: "Kochkor to Song-Kul and via Naryn to Tash Rabat",
        paragraphs: [
          "8. Kochkor. For a splash of colour, visit a felt workshop. Look for two panels on a shyrdak rug where the pattern and background swap colours. Arrange a demonstration in advance if you’d like to see the craftswomen cut out the design.",
          "9. Song-Kul. Horses graze between the yurts and the water in summer. The map takes you from Kochkor over Kalmak-Ashuu Pass. Ask your hosts to confirm the road is open and send a pin for your yurt. The lake marker can be a long way from your camp.",
          "10. Tash Rabat. In a narrow mountain valley, small domes peek out behind the tall stone portal of a caravanserai. Approach via Naryn, about 114 km away. The map shows both trips with a return to Kochkor in between. Allow separate days for each.",
        ],
      },
      {
        heading: "Walnut woods and Sary-Chelek in Jalal-Abad Region",
        map: west, mapLabel: "Drive from Arslanbob to Sary-Chelek",
        paragraphs: [
          "11. Arslanbob. Spend a morning under the canopy of old walnut trees. Ask in the village for directions to the small waterfall and a path back through the forest. If you’d also like to see the big waterfall, check the length and difficulty of that walk separately.",
          "12. Sary-Chelek. From the south shore, the wooded slopes seem to close in until only a sliver of water remains in the distance. Check which trails in the reserve are open before planning a walk. KyrgyzMap estimates 227 km and over six hours of driving from Arslanbob to the lake. I’d give the journey a full day.",
        ],
      },
      {
        heading: "From Osh through the Alay Valley to the Pamirs",
        map: south, mapLabel: "Osh to Sary-Mogol over Taldyk Pass",
        paragraphs: [
          "13. Sulaiman-Too. Look for the five peaks of the sacred mountain from the streets of Osh. Follow a trail open to visitors for the reverse view over the city. Pilgrims still come here to pray, so ask before photographing people.",
          "14. Taldyk Pass. On the drive from Osh, the road winds up the hillside before the Alay Valley opens out ahead. The switchbacks are easiest to see from above. Take photos from the passenger seat or ask your driver to stop where the car can pull completely off the road.",
          "15. Sary-Mogol. Turn west at Sary-Tash. Another 34 km brings you to a village with a view of Lenin Peak on clear days. Sary-Mogol sits at around 3,000 m. As with an overnight stay at Song-Kul, allow time to acclimatise gradually before sleeping here.",
        ],
      },
    ],
    tip: "Pick the place where you’d like to wake up. Then check the drive to get there the day before. If that leaves too little daylight for your walk, save one stop for the return journey.",
    mapLabel: "Bishkek to Karakol via Chong-Kemin",
    relatedLabel: "Plan a drive from Bishkek",
  },
  fr: {
    title: "15 des meilleurs endroits à visiter au Kirghizistan",
    category: "Où aller",
    description: "De Ala-Archa à Sary-Chelek et la vallée de l’Alay, choisissez des endroits pour un premier voyage au Kirghizistan et ouvrez cinq itinéraires régionaux sur la carte.",
    alt: "Lac Sary-Chelek entre pentes boisées raides dans l’ouest du Kirghizistan",
    lead: "A Issyk-Koul, vous pouvez vous réveiller en ville et descendre à la plage. Chez Son-Koul, vous sortez d’une yourte sur un pâturage ouvert. A Sary-Chelek, photo ici, la forêt descend jusqu’à l’eau. Quel lac voulez-vous voir en premier ? Je commencerais là et choisirais deux ou trois endroits à proximité.",
    tableTitle: "Par où commencer",
    rows: [
      ["Un jour de Bichkek", "Marchez dans la gorge d’Ala-Archa et revenez en ville."],
      ["En route pour Issyk-Koul", "Visitez Burana et séjournez à Chong-Kemin. Suivez la rive nord jusqu’à Karakol."],
      ["De Kochkor", "Choisissez les pâturages d’été de Son-Koul ou la route via Naryn à Tash Rabat."],
      ["De Osh", "Prenez la direction nord pour les bois de noix d’Arslanbob ou au sud de la vallée d’Alay."],
    ],
    sections: [
      {
        heading: "Région de Chuy de Bichkek",
        map: chuy, mapLabel: "Ala-Archa et la route vers Chong-Kemin",
        photo: {
          ...alaArcha,
          alt: "Un courbure autour d’une forêt d’épinettes sous les nuages bas dans la gorge d’Ala-Archa",
          caption: "Ala-Archa se trouve au sud de Bichkek. Retournez en ville après votre promenade et partez vers l’est le lendemain matin.",
        },
        paragraphs: [
          "1. - Ala-Archa. Suivez la rivière et regardez les deux côtés de la gorge. Les peuplements denses d’épinette couvrent une pente tandis que les rubans de roche lâche descendent l’autre. Avec une demi-journée à passer, choisissez une courte promenade au bord de la rivière et retracez vos pas.",
          "2. Tour Burana. Un minaret en briques se trouve toujours sur le site de la vieille ville de Balasagun dans la vallée de Chuy. Sortez aux figures de pierre sculptées dans le champ. De là, vous pouvez encadrer les visages, la tour et les montagnes au-delà en une seule photographie.",
          "3. Chong-Kemin. De Burana il est environ 89 km jusqu’au village de Shabdan. Restez la nuit et demandez à vos hôtes de vous rendre au bord de la rivière le matin, ou de faire une promenade à cheval à l’avance dans les prairies.",
        ],
      },
      {
        heading: "De la rive nord d’Issyk-Koul aux montagnes autour de Karakol",
        map: east, mapLabel: "Cholpon-Ata aux Sept Taureau et Jyrgalan",
        paragraphs: [
          "4. Lac Issyk-Koul à Cholpon-Ata. Passez la matinée parmi les rochers sculptés au musée du pétroglyphe en plein air, puis descendez vers l’eau. Par jour clair, vous pouvez voir des pics de neige se lever au-dessus de la rive opposée de la plage.",
          "5. Vieux Karakol. Marchez de la mosquée Dungan à la cathédrale Sainte-Trinité. Les deux sont construits en bois. Comparez les areas de la mosquée avec les dômes verts de la cathédrale, puis dirigez-vous vers le marché pour un bol de frêne-fu, le plat de nouilles froid local.",
          "6. Les sept taureaux à Jeti-Oguz. Une crête de falaises rouges s’élève sur une vallée verte à environ 32 km de Karakol. Prenez toute la crête de loin avant d’essayer de compter les affleurements séparés. Utilisez l’épingle pour les falaises, un peu au-delà du village.",
          "7. Jyrgalan. Sortez du village jusqu’à Tulpar Tash, un rocher qui se tient sur le pâturage d’été. Demandez à un guide local de vous montrer la marque dite être le sabot du héros Manas. Deux nuits dans le village vous donnent une journée complète pour explorer la vallée.",
        ],
      },
      {
        heading: "Deux itinéraires depuis Kochkor dans la région de Naryn",
        photo: {
          src: "/field/song-kul-sunset.webp", position: "50% 53%",
          alt: "Ciel orange au-dessus de Son-Koul au coucher du soleil",
          caption: "Passez la nuit dans une yourte pour attraper la dernière lumière sur le lac.",
        },
        map: naryn, mapLabel: "Kochkor à Son-Koul et via Naryn à Tash Rabat",
        paragraphs: [
          "8. - Kochkor. Pour un éclaboussure de couleur, visitez un atelier de feutre. Recherchez deux panneaux sur un tapis timidirdak où le motif et les couleurs de l’échange de fond. Disposer une démonstration à l’avance si vous souhaitez voir les artisans couper le design.",
          "9. Son-Koul. Les chevaux paissent entre les yourtes et l’eau en été. La carte vous emmène de Kochkor sur le col Kalmak-Ashuu. Demandez à vos hôtes de confirmer que la route est ouverte et envoyez une épingle pour votre yourte. Le marqueur de lac peut être loin de votre camp.",
          "10. Tash Rabat. Dans une étroite vallée de montagne, de petits dômes sillonnent derrière le portail en pierre d’un caravansérail. Approchez par Naryn, à environ 114 km. La carte montre les deux voyages avec un retour à Kochkor entre les deux. Prévoir des jours séparés pour chacun.",
        ],
      },
      {
        heading: "Bois de noyer et Sary-Chelek dans la région de Jalal-Abad",
        map: west, mapLabel: "Conduire de Arslankob à Sary-Chelek",
        paragraphs: [
          "11. - Arslanbob. - Oui. Passez une matinée sous la verrière des vieux noyers. Demandez dans le village des directions pour la petite cascade et un chemin de retour à travers la forêt. Si vous avez aussi envie de voir la grande cascade, vérifiez la longueur et la difficulté de cette promenade séparément.",
          "12. Sary-Chelek. De la rive sud, les pentes boisées semblent se fermer jusqu’à ce qu’un seul morceau d’eau reste au loin. Vérifiez les sentiers de la réserve qui sont ouverts avant de planifier une promenade. KyrgyzMap estime 227 km et plus de six heures de conduite d’Arslanbob au lac. Je donnerais une journée entière au voyage.",
        ],
      },
      {
        heading: "De Osh à la vallée d’Alay aux Pamirs",
        map: south, mapLabel: "Osh à Sary-Mogol sur le col Taldyk",
        paragraphs: [
          "13. Sulaiman-Too. Cherchez les cinq sommets de la montagne sacrée des rues d’Osh. Suivez un sentier ouvert aux visiteurs pour voir l’envers de la ville. Les pèlerins viennent encore ici pour prier, alors demandez avant de photographier les gens.",
          "14. Le col Taldyk. En voiture d’Osh, la route s’enroule sur la colline avant que la vallée d’Alay ne s’ouvre. Les switchbacks sont plus faciles à voir d’en haut. Prenez des photos du siège passager ou demandez à votre conducteur de s’arrêter là où la voiture peut se retirer complètement de la route.",
          "15. Sary-Mogol. Tournez vers l’ouest à Sary-Tash. Un autre 34 km vous amène dans un village avec vue sur Lenin Peak en temps clair. Sary-Mogol est à environ 3 000 m. Comme pour un séjour de nuit à Son-Koul, laissez le temps de s’acclimater progressivement avant de dormir ici.",
        ],
      },
    ],
    tip: "Choisissez l’endroit où vous aimeriez vous réveiller. Ensuite, vérifiez le lecteur pour y arriver la veille. Si cela laisse trop peu de lumière du jour pour votre promenade, gardez un arrêt pour le voyage de retour.",
    mapLabel: "Bichkek à Karakol via Chong-Kemin",
    relatedLabel: "Planifiez une promenade à partir de Bichkek",
  },
  it: {
    title: "15 dei migliori posti da visitare in Kirghizistan",
    category: "Dove andare",
    description: "Da Ala-Archa a Sary-Chelek e la Valle d'Alay, scegli i luoghi per un primo viaggio in Kirghizistan e apri cinque percorsi regionali sulla mappa.",
    alt: "Lago di Sary-Chelek tra ripide piste boscose nel Kirghizistan occidentale",
    lead: "A Issyk-Kul puoi svegliarti in città e camminare fino alla spiaggia. A Song-Kul si esce da un yurt su pascolo aperto. A Sary-Chelek, qui raffigurato, la foresta corre proprio giù per l'acqua. Quale lago vorresti vedere prima? Comincierei lì e scegliere due o tre posti nelle vicinanze.",
    tableTitle: "Dove cominciare",
    rows: [
      ["Un giorno da Bishkek", "Camminare nella Gola di Ala-Archa e tornare in città."],
      ["Sulla strada per Issyk-Kul", "Visita Burana e soggiorna a Chong-Kemin. Seguire la riva nord per Karakol."],
      ["Da Kochkor", "Scegli i pascoli estivi di Song-Kul o la strada via Naryn a Tash Rabat."],
      ["Da Osh", "Proseguire a nord per i boschi di noci di Arslanbob o a sud per la Valle di Alay."],
    ],
    sections: [
      {
        heading: "Regione di Chuy da Bishkek",
        map: chuy, mapLabel: "Ala-Archa e la strada per Chong-Kemin",
        photo: {
          ...alaArcha,
          alt: "Un fiume che si aggira intorno a una foresta di abete sotto le nuvole basse nella gola di Ala-Archa",
          caption: "Ala-Archa si trova a sud di Bishkek. Torna in città dopo la tua passeggiata e parti a est la mattina successiva.",
        },
        paragraphs: [
          "1. Ala-Archa. Seguire il fiume e guardare i due lati della gola. Le bancarelle dense di abete coprono un pendio mentre i nastri di roccia sciolta si dispiegano sull'altro. Con mezza giornata da risparmiare, scegli una breve passeggiata lungo il fiume e ripercorre i tuoi passi.",
          "2. Burana Tower. Un minareto di mattoni si trova ancora sul sito della città vecchia di Balasagun nella valle del Chuy. Esci dalle figure in pietra scolpite nel campo. Da qui si possono incorniciare i volti, la torre e le montagne oltre in una singola fotografia.",
          "3. Chong-Kemin. Da Burana è circa 89 km a Shabdan villaggio. Pernottamento e chiedi ai tuoi padroni di casa di indicare il percorso verso il fiume al mattino, o organizzare un giro a cavallo attraverso i prati in anticipo.",
        ],
      },
      {
        heading: "Dalla riva nord di Issyk-Kul alle montagne intorno a Karakol",
        map: east, mapLabel: "Cholpon-Ata alle Sette Tori e Jyrgalan",
        paragraphs: [
          "4. Lake Issyk-Kul a Cholpon-Ata. Trascorrete la mattina tra i massi scolpiti al museo petroglifico a cielo aperto, poi fate la vostra strada verso il basso per l'acqua. In una giornata limpida si possono vedere le cime della neve che si innalzano sopra la riva opposta dalla spiaggia.",
          "5. Vecchio Karakol. A piedi dalla moschea di Dungan alla Cattedrale della Santissima Trinità. Entrambi sono costruiti in legno. Confrontare le grondaie rovesciate della moschea con le cupole verdi della cattedrale, poi dirigersi al mercato per una ciotola di ashlan-fu, il piatto locale di spaghetti freddi.",
          "6. I sette Bulls a Jeti-Oguz. Una cresta di scogliere rosse sorge su una valle verde a circa 32 km da Karakol. Prendere l'intera cresta da una distanza prima di cercare di contare gli acropi separati. Usate il perno per le scogliere, un po' oltre il villaggio.",
          "7. Jyrgalan. Uscite dal villaggio a Tulpar Tash, un masso in piedi sul pascolo estivo. Chiedi a una guida locale per mostrarti il marchio detto di essere l'impronta dell'eroe cavallo di Manas. Due notti nel villaggio vi danno una giornata intera per esplorare la valle.",
        ],
      },
      {
        heading: "Due rotte da Kochkor in Naryn Region",
        photo: {
          src: "/field/song-kul-sunset.webp", position: "50% 53%",
          alt: "Arance cieli su Song-Kul al tramonto",
          caption: "Trascorrete la notte in una yurt per prendere l'ultima luce sul lago.",
        },
        map: naryn, mapLabel: "Kochkor a Song-Kul e via Naryn a Tash Rabat",
        paragraphs: [
          "8. Kochkor. Per uno spruzzo di colore visitate un laboratorio di feltro. Cerca due pannelli su un tappeto tirdak dove il modello e i colori di swap di sfondo. Organizza una dimostrazione in anticipo se volete vedere le donne artigianali tagliare il disegno.",
          "9. Song-Kul. I cavalli si innamorano tra gli yurti e l'acqua in estate. La mappa ti porta da Kochkor sopra Kalmak-Ashuu Pass. Chiedi ai tuoi padroni di casa di confermare che la strada è aperta e invia un perno per il tuo yurt. Il segnalaghi può essere molto lontano dal vostro campo.",
          "10. Tash Rabat. In una stretta valle di montagna, piccole cupole si affacciano dietro l'alto portale di pietra di un caravanserraglio. Avvicinatevi via Naryn, a circa 114 km di distanza. La mappa mostra entrambi i viaggi con un ritorno a Kochkor in mezzo. Permettete giorni separati per ciascuno.",
        ],
      },
      {
        heading: "Legni di noce e Sary-Chelek nella regione di Jalal-Abad",
        map: west, mapLabel: "Guida da Arslanbob a Sary-Chelek",
        paragraphs: [
          "11. Arslanbob. Passare una mattina sotto il baldacchino di alberi di noce vecchi. Chiedete al villaggio per indicazioni per la piccola cascata e un sentiero che si snoda attraverso la foresta. Se volete anche vedere la grande cascata, controllare la lunghezza e la difficoltà di quella passeggiata separatamente.",
          "12. Sary-Chelek. Dalla riva sud, le piste boscose sembrano chiudere fino a quando solo un liquame d'acqua rimane in lontananza. Controllare quali percorsi nella riserva sono aperti prima di pianificare una passeggiata. KyrgyzMap stime 227 km e oltre sei ore di guida da Arslanbob al lago. Darei il viaggio una giornata intera.",
        ],
      },
      {
        heading: "Da Osh attraverso la Valle Alay ai Pamir",
        map: south, mapLabel: "Osh a Sary-Mogol sopra il Passo Taldyk",
        paragraphs: [
          "13. Sulaiman-Too. Cercate le cinque cime della montagna sacra dalle strade di Osh. Seguire un sentiero aperto ai visitatori per la vista inversa sulla città. I pellegrini vengono ancora qui per pregare, quindi chiedi prima di fotografare le persone.",
          "14. Taldyk Pass. Sulla strada da Osh, la strada si snoda lungo la collina prima che la Valle Alay si apre in avanti. I risvolti sono più facili da vedere dall'alto. Prendere foto dal sedile del passeggero o chiedere al conducente di fermarsi dove l'auto può tirare completamente fuori dalla strada.",
          "15. Sary-Mogol. Girare a ovest a Sary-Tash. Un altro 34 km vi porta in un villaggio con vista sul picco di Lenin nei giorni limpidi. Sary-Mogol si trova a circa 3.000 m. Come per un pernottamento a Song-Kul, permettete il tempo di acclimatizzare gradualmente prima di dormire qui.",
        ],
      },
    ],
    tip: "Scegli il posto dove ti piacerebbe svegliarti. Allora controlla l'unità per arrivare lì il giorno prima. Se questo lascia troppo poco luce per la vostra passeggiata, risparmiate una fermata per il viaggio di ritorno.",
    mapLabel: "Bishkek a Karakol via Chong-Kemin",
    relatedLabel: "Pianifica un'unità da Bishkek",
  },
};
