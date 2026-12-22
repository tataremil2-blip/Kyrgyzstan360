import type { TravelGuide } from "./travel-guides";

const cathedral = {
  src: "/map-photos/132140419.jpg", position: "50% 43%",
  credit: {
    name: "Nikolai Bulykin", url: "https://commons.wikimedia.org/wiki/File:Каракол,_Троицкая_церковь_сверху_(1).jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const karakolGuide: TravelGuide = {
  slug: "karakol-things-to-do",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Включить Каракол в поездку", context: "Хочу провести полный день в Караколе между поездками по Иссык-Кулю. Помогите выбрать жильё в пешей доступности от центра и спланировать дорогу туда и обратно." },
    en: { label: "Add a day in Karakol", context: "I’d like a full day in Karakol on my trip around Issyk-Kul. Could you suggest somewhere to stay within walking distance of the centre and help plan the drive in and out of town?" }, fr: { label: "Ajouter une journée à Karakol", context: "J’aimerais une journée complète à Karakol lors de mon voyage autour d’Issyk-Koul. Pourriez-vous suggérer un endroit pour rester à distance de marche du centre et aider à planifier la promenade en ville et en dehors ?" }, it: { label: "Aggiungi un giorno in Karakol", context: "Vorrei una giornata intera a Karakol durante il mio viaggio intorno Issyk-Kul. Potresti suggerire da qualche parte di rimanere a pochi passi dal centro e aiutare a pianificare la strada in e fuori città?" },
  },
  image: "/map-photos/132067323.jpg",
  credit: {
    name: "Nikolai Bulykin", url: "https://commons.wikimedia.org/wiki/File:Каракол,_дунганская_мечеть.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,cholpon-ata,karakol",
  related: "/tours/individual",
  sources: [
    { label: "Destination Karakol · City walk", href: "https://destinationkarakol.com/tours/cultural-tours/karakol-walking-tour/" },
    { label: "Karakol · Дунганская мечеть", href: "https://karakol.kg/places/mosque/" },
    { label: "Destination Karakol · Sights & museums", href: "https://destinationkarakol.com/what-to-do/attractions-museums/" },
    { label: "Destination Karakol · Bugu Bazaar", href: "https://destinationkarakol.com/what-to-do/markets-souvenirs/" },
    { label: "Destination Karakol · Ashlan-fu", href: "https://destinationkarakol.com/food-drink/kyrgyz-food/" },
  ],
  ru: {
    title: "Что посмотреть в Караколе за один день",
    description: "Пеший маршрут по Караколу от Дунганской мечети до базара «Бугу». Где искать резные дома, попробовать ашлян-фу и посмотреть старые фотографии Иссык-Куля.",
    category: "Прогулки по городу",
    alt: "Синие резные карнизы и жёлтые колонны Дунганской мечети в Караколе",
    lead: "У Дунганской мечети посмотрите под край крыши, где сходятся синие резные балки. Через несколько кварталов захочется так же внимательно разглядывать каждое окно. Я бы оставил утро на деревянный Каракол, к обеду вышел на улочку ашлян-фу, а после заглянул в музей за старыми снимками города.",
    tableTitle: "День в центре Каракола",
    rows: [
      ["Утро", "Около двух часов от Дунганской мечети через старый квартал к Свято-Троицкому собору."],
      ["Обед", "Малый базар «Бугу» и переулок с ашлян-фу через дорогу."],
      ["После обеда", "Оставьте час на краеведческий музей и ещё полчаса на прогулку до центральной площади."],
      ["С собой", "Мелкие сомы для рынка и входных билетов, закрытая одежда и платок для посещения храмов."],
    ],
    sections: [
      {
        heading: "Начните у Дунганской мечети",
        paragraphs: [
          "Вход ищите на углу улиц Бектенова и Абдрахманова. В начале XX века для дунганской общины здесь построили деревянную мечеть. Посмотрите, как мастера подогнали детали на стыках балок. Отойдите чуть дальше, чтобы увидеть, как загибаются вверх уголки крыши.",
          "Мечеть действующая. У входа спросите, можно ли сейчас зайти во двор и фотографировать. Женщинам нужно прикрыть голову, руки и ноги. Если идёт молитва, начните прогулку с соседних кварталов и вернитесь позже.",
        ],
      },
      {
        heading: "По улице Жамансариева к собору",
        paragraphs: [
          "Следующий ориентир — Татарская мечеть на пересечении улиц Жамансариева и Токтогула. Её легко узнать по синим и зелёным тонам и стрельчатым окнам. В советское время здесь даже показывали кино.",
          "От мечети идите по Жамансариева к улице Гагарина. На этом отрезке сохранились купеческие дома с резными наличниками. Попробуйте найти два одинаковых узора. Любуйтесь фасадами с тротуара, за воротами живут люди.",
          "На улице Гагарина ищите зелёные крыши Свято-Троицкого собора. Если хотите зайти, уточните у входа, открыт ли храм для посетителей. Женщинам здесь тоже пригодится платок.",
        ],
        photo: {
          ...cathedral,
          alt: "Зелёные крыши и золотистые купола деревянного Свято-Троицкого собора на фоне гор",
          caption: "Свято-Троицкий собор со стороны входа. По улице Гагарина удобно продолжить прогулку к малому базару.",
        },
      },
      {
        heading: "Где поесть ашлян-фу с горячим пирожком",
        paragraphs: [
          "Дойдите до пересечения Гагарина и Алыбакова. Здесь находится малый базар «Бугу». Если видите только фрукты и специи, посмотрите через дорогу. Нужный переулок узнаете по ряду небольших кафе с одним и тем же блюдом на вывесках.",
          "Закажите миску ашлян-фу и горячий пирожок с картошкой. В холодной кисловатой заправке смешивают пшеничную лапшу, упругие полоски крахмала и зелень. Если сомневаетесь, сколько перца выдержите, попросите острый соус отдельно. Последний кусочек пирожка обмакните в оставшуюся заправку.",
          "После обеда вернитесь в ряды за лепёшкой, курагой и орехами на завтра. Если утром рано выезжаете в горы, такой запас сэкономит остановку по дороге.",
        ],
      },
      {
        heading: "Старые фотографии и вечер на площади",
        paragraphs: [
          "Вернитесь на улицу Жамансариева к историко-краеведческому музею. Уточните часы работы на ваш день и спросите, где сейчас можно увидеть снимки швейцарской путешественницы Эллы Майяр. На её чёрно-белых фотографиях интересно разглядывать, как одевались люди и что везли с собой в дорогу.",
          "Закончить день я бы предложил на центральной площади у пересечения Абдрахманова и Тыныстанова. Если музей закрыт, задержитесь за чаем по пути к площади или выберите в лавках у базара небольшой шырдак — узорный ковёр из войлока.",
        ],
      },
    ],
    tip: "Если до отъезда всего два часа, начните с собора, пройдите по Гагарина к «Бугу» и пообедайте. Водителю назовите перекрёсток Гагарина и Алыбакова. Воскресный «Мал базар», где торгуют скотом, находится совсем в другой части города.",
    mapLabel: "Из Бишкека в Каракол через Чолпон-Ату",
    relatedLabel: "Спланировать индивидуальный тур",
  },
  en: {
    title: "One day in Karakol on foot",
    description: "Walk from the Dungan Mosque to Bugu Bazaar in Karakol. Find carved wooden houses, stop for cold ashlan-fu noodles and see historic photos at the town museum.",
    category: "City walks",
    alt: "Carved blue eaves and yellow columns of the Dungan Mosque in Karakol",
    lead: "At the Dungan Mosque, look up under the eaves to see how the carved blue beams fit together. A few streets later you’ll find yourself studying every wooden window frame. I’d spend the morning exploring old Karakol, reach Ashlan-fu Alley by lunchtime and head to the museum for a look at the town in black and white.",
    tableTitle: "A day in central Karakol",
    rows: [
      ["Morning", "Allow about two hours to walk from the Dungan Mosque through the old quarter to Holy Trinity Cathedral."],
      ["Lunch", "Find Bugu Bazaar, the small market, and Ashlan-fu Alley across the street."],
      ["Afternoon", "Give the history museum an hour and allow another half hour to stroll to the main square."],
      ["What to bring", "Small som notes for the market and entrance fees, modest clothing and a scarf for the places of worship."],
    ],
    sections: [
      {
        heading: "Start at the Dungan Mosque",
        paragraphs: [
          "Look for the entrance on the corner of Bektenov and Abdrakhmanov streets. Craftsmen built this wooden mosque for the local Dungan community in the early 1900s. Take a close look at the joints between the beams, then step back to see how the roof sweeps up at the corners.",
          "The mosque is in active use. Ask at the gate whether you can visit the courtyard and take photos. Women should cover their hair, arms and legs. If prayers are underway, explore the nearby streets first and return later.",
        ],
      },
      {
        heading: "Follow Zhamansariev Street to the cathedral",
        paragraphs: [
          "Your next landmark is the Tatar Mosque at the corner of Zhamansariev and Toktogul streets. Look for the green roof, blue dome and pointed arches above the windows. For a time during the Soviet era, people came here to watch films.",
          "Follow Zhamansariev Street towards Gagarin Street. Merchants once built houses along this stretch with elaborate wooden trim around the windows. See if you can spot the same pattern twice. Enjoy the view from the pavement as these are private homes.",
          "On Gagarin Street, look for the green roofs of Holy Trinity Cathedral. If you’d like to go inside, ask at the entrance whether the church is open to visitors. Women will need a headscarf here too.",
        ],
        photo: {
          ...cathedral,
          alt: "The green roofs and golden domes of wooden Holy Trinity Cathedral against a backdrop of mountains",
          caption: "The entrance to Holy Trinity Cathedral. Pick up Gagarin Street again for the walk to the small market.",
        },
      },
      {
        heading: "Where to try ashlan-fu with a hot potato pie",
        paragraphs: [
          "Walk to the corner of Gagarin and Alybakov streets, home to Bugu Bazaar. If you can only see fruit and spice stalls, look across the road. A row of small cafés all advertising the same dish marks the lane you’re looking for.",
          "Order a bowl of ashlan-fu and a hot pirozhok, a fried pie filled with potato. The cold Dungan dish pairs wheat noodles with springy strips of starch jelly in a tangy broth scattered with herbs. Ask for the chilli on the side if you’re unsure about the heat. Use the warm pie to mop up the last of the broth.",
          "Cross back to the market for a round of bread, dried apricots and nuts. If you have an early start in the mountains tomorrow, that’s one less stop on the road.",
        ],
      },
      {
        heading: "Old photographs and an evening on the square",
        paragraphs: [
          "Head back to Zhamansariev Street for the Karakol History Museum. Check opening times for your day and ask where you can see Swiss traveller Ella Maillart’s photographs. Look closely at what people wore and what they took with them on the road in her black-and-white images.",
          "I’d finish the day on the main square at the corner of Abdrakhmanov and Tynystanov streets. If the museum is closed, linger over tea on the way to the square or browse the shops by the bazaar for a small shyrdak, a patterned felt rug.",
        ],
      },
    ],
    tip: "Only two hours before you leave? Start at the cathedral, walk along Gagarin Street to Bugu Bazaar and stop for lunch. Give your driver the corner of Gagarin and Alybakov as your meeting point. Mal Bazaar, the Sunday livestock market, is in a different part of town.",
    mapLabel: "Bishkek to Karakol via Cholpon-Ata",
    relatedLabel: "Plan a private tour",
  },
  fr: {
    title: "Karakol à pied en une journée",
    description: "Marchez de la mosquée Dungan à Bugu Bazaar à Karakol. Trouvez des maisons en bois sculpté, arrêtez-vous pour les nouilles froides de frêne-fu et voyez des photos historiques au musée de la ville.",
    category: "Promenades en ville",
    alt: "Coups d’eau bleus sculptés et colonnes jaunes de la mosquée Dungan à Karakol",
    lead: "À la mosquée Dungan, regardez sous les arènes pour voir comment les poutres bleues sculptées s’alignent. Quelques rues plus tard, vous vous retrouverez à étudier chaque cadre de fenêtre en bois. J’ai passé la matinée à explorer le vieux Karakol, atteindre Ashlan-fu Alley à l’heure du déjeuner et me rendre au musée pour un regard sur la ville en noir et blanc.",
    tableTitle: "Une journée dans le centre de Karakol",
    rows: [
      ["Bonjour", "Laissez environ deux heures à pied de la mosquée Dungan à travers le vieux quartier à la cathédrale Sainte-Trinité."],
      ["Déjeuner", "Trouvez Bugu Bazaar, le petit marché, et Ashlan-fu Alley en face."],
      ["Après-midi", "Donnez une heure au musée d’histoire et laissez une demi-heure de plus pour se promener sur la place principale."],
      ["Que faire", "Petites notes pour le marché et les frais d’entrée, des vêtements modestes et un foulard pour les lieux de culte."],
    ],
    sections: [
      {
        heading: "Commencez à la mosquée Dungan",
        paragraphs: [
          "Cherchez l’entrée au coin des rues Bektenov et Abdrakhmanov. Des artisans construisirent cette mosquée en bois pour la communauté locale de Dungan au début des années 1900. Regardez de près les joints entre les poutres, puis reculez pour voir comment le toit balaye aux coins.",
          "La mosquée est en service actif. Demandez à la porte si vous pouvez visiter la cour et prendre des photos. Les femmes devraient couvrir leurs cheveux, bras et jambes. Si des prières sont en cours, explorez d’abord les rues voisines et revenez plus tard.",
        ],
      },
      {
        heading: "Suivez la rue Zhamansariev jusqu’à la cathédrale",
        paragraphs: [
          "Votre prochain point de repère est la mosquée Tatar, à l’angle des rues Zhamansariev et Toktogul. Cherchez le toit vert, le dôme bleu et les arcs pointus au-dessus des fenêtres. Pendant un temps, pendant l’ère soviétique, des gens sont venus ici pour regarder des films.",
          "Suivez la rue Zhamansariev en direction de la rue Gagarin. Les marchands ont construit des maisons le long de ce tronçon avec des garnitures en bois élaborées autour des fenêtres. Voyez si vous pouvez repérer le même motif deux fois. Profitez de la vue depuis le trottoir car ce sont des maisons privées.",
          "Sur la rue Gagarin, cherchez les toits verts de la cathédrale Sainte-Trinité. Si vous voulez entrer, demandez à l’entrée si l’église est ouverte aux visiteurs. Les femmes auront besoin d’un foulard ici aussi.",
        ],
        photo: {
          ...cathedral,
          alt: "Les toits verts et les dômes dorés de la cathédrale Sainte Trinité en bois sur fond de montagnes",
          caption: "L’entrée de la cathédrale Sainte Trinité. Ramassez la rue Gagarin pour aller à pied au petit marché.",
        },
      },
      {
        heading: "Où essayer le frêne-fu avec une tarte à la pomme de terre chaude",
        paragraphs: [
          "Marchez jusqu’au coin des rues Gagarin et Alybakov, où se trouve Bugu Bazaar. Si vous ne pouvez voir que des étals de fruits et d’épices, regardez de l’autre côté de la route. Une rangée de petits cafés tous la publicité le même plat marque la voie que vous recherchez.",
          "Commandez un bol de frêne-fu et un pirozhok chaud, une tarte frite remplie de pommes de terre. Le plat Dungan froid associe des nouilles de blé à des lanières d’amidon en ressort dans un bouillon tanné éparpillé d’herbes. Demandez le piment sur le côté si vous n’êtes pas sûr de la chaleur. Utilisez la tarte chaude pour éponger le dernier bouillon.",
          "Retourner au marché pour un tour de pain, abricots secs et noix. Si vous avez un départ tôt dans les montagnes demain, ça signifie un arrêt de moins sur la route.",
        ],
      },
      {
        heading: "Vieilles photos et une soirée sur la place",
        paragraphs: [
          "Retournez à la rue Zhamansariev pour le musée d’histoire de Karakol. Vérifiez les horaires d’ouverture de votre journée et demandez où vous pouvez voir les photos du voyageur suisse Ella Maillart. Regardez de près ce que les gens portaient et ce qu’ils ont pris avec eux sur la route dans ses images en noir et blanc.",
          "J’ai terminé la journée sur la place principale à l’angle des rues Abdrakhmanov et Tynystanov. Si le musée est fermé, vous pourrez vous attarder sur le thé sur le chemin de la place ou parcourir les magasins par le bazar pour un petit tigrdak, un tapis en feutre à motifs.",
        ],
      },
    ],
    tip: "Deux heures avant votre départ ? Commencez par la cathédrale, marchez le long de la rue Gagarin jusqu’à Bugu Bazaar et arrêtez-vous pour le déjeuner. Donnez à votre chauffeur le coin de Gagarin et Alybakov comme point de rencontre. Mal Bazaar, le marché du bétail du dimanche, se trouve dans une partie différente de la ville.",
    mapLabel: "Bichkek à Karakol via Cholpon-Ata",
    relatedLabel: "Planifiez un circuit privé",
  },
  it: {
    title: "Un giorno a Karakol a piedi",
    description: "A piedi dalla moschea di Dungan a Bugu Bazaar a Karakol. Trova case in legno intagliate, fermati per i tagliatelle di ashlan-fu freddi e vedi foto storiche al museo della città.",
    category: "Passeggiate in città",
    alt: "Pani blu intagliati e colonne gialle della moschea di Dungan a Karakol",
    lead: "Alla moschea di Dungan, guardati sotto le grondaie per vedere come si adattano i raggi blu scolpiti. Alcune strade dopo vi troverete a studiare ogni cornice di finestre in legno. Passavo la mattina a esplorare il vecchio Karakol, raggiungere Ashlan-fu Alley durante il pranzo e andare al museo per uno sguardo alla città in bianco e nero.",
    tableTitle: "Una giornata nel centro di Karakol",
    rows: [
      ["Buongiorno.", "Lasciare circa due ore a piedi dalla moschea di Dungan attraverso il vecchio quartiere alla Cattedrale della Santissima Trinità."],
      ["Pranzo", "Trova Bugu Bazaar, il piccolo mercato e Ashlan-fu Alley di fronte alla strada."],
      ["Pomeriggio", "Dare al museo di storia un'ora e permettere un'altra mezz'ora a passeggio alla piazza principale."],
      ["Cosa portare", "Piccoli appunti di som per il mercato e le tasse di ingresso, abbigliamento modesto e una sciarpa per i luoghi di culto."],
    ],
    sections: [
      {
        heading: "Iniziare alla moschea di Dungan",
        paragraphs: [
          "Cercate l'ingresso all'angolo delle strade di Bektenov e Abdrakhmanov. Artigiani costruirono questa moschea di legno per la comunità locale di Dungan all'inizio del 1900. Date un'occhiata da vicino alle articolazioni tra le travi, poi tornate a vedere come il tetto si spazza agli angoli.",
          "La moschea è in uso attivo. Chiedete al cancello se potete visitare il cortile e scattare foto. Le donne dovrebbero coprire i loro capelli, braccia e gambe. Se le preghiere sono in corso, esplora prima le strade vicine e torna più tardi.",
        ],
      },
      {
        heading: "Seguire Zhamansariev Street per la cattedrale",
        paragraphs: [
          "Il vostro prossimo punto di riferimento è la Moschea Tatar all'angolo delle strade di Zhamansariev e Toktogul. Cercate il tetto verde, la cupola blu e gli archi appuntiti sopra le finestre. Per un certo periodo durante l'era sovietica, la gente è venuta qui per guardare i film.",
          "Seguire Zhamansariev Street in direzione Gagarin Street. Mercanti una volta costruito case lungo questo tratto con un raffinato assetto di legno intorno alle finestre. Vedi se riesci a individuare lo stesso schema due volte. Godetevi la vista dal pavimento come queste sono case private.",
          "In via Gagarin, cercate i tetti verdi della Cattedrale della Santissima Trinità. Se volete entrare, chiedete all’ingresso se la chiesa è aperta ai visitatori. Anche le donne avranno bisogno di un copricapo.",
        ],
        photo: {
          ...cathedral,
          alt: "I tetti verdi e le cupole d'oro della Cattedrale di Santa Trinità in legno su uno sfondo di montagne",
          caption: "L'ingresso alla Cattedrale della Santissima Trinità. Riprendete Gagarin Street per la passeggiata verso il piccolo mercato.",
        },
      },
      {
        heading: "Dove provare ashlan-fu con una torta di patate calda",
        paragraphs: [
          "Camminare all'angolo delle strade di Gagarin e Alybakov, dove si trova Bugu Bazaar. Se si possono vedere solo frutta e bancarelle spezie, guardare attraverso la strada. Una fila di piccoli caffè tutti pubblicizzando lo stesso piatto segna la corsia che stai cercando.",
          "Ordina una ciotola di ashlan-fu e un pirozhok caldo, una torta fritta riempita di patata. Il piatto freddo Dungan abbina noodles di grano con strisce molle di gelatina di amido in un brodo di tangenti sparsi con erbe. Chiedete ai peperoncino sul lato se non siete sicuri del calore. Usa la torta calda per raccogliere l'ultimo del brodo.",
          "Attraversare il mercato per un giro di pane, albicocche secche e noci. Se domani avete un inizio presto in montagna, questa è una fermata in meno sulla strada.",
        ],
      },
      {
        heading: "Fotografie antiche e una serata sulla piazza",
        paragraphs: [
          "Torna a Zhamansariev Street per il Karakol History Museum. Controlla gli orari di apertura della giornata e chiedi dove puoi vedere le fotografie del viaggiatore svizzero Ella Maillart. Guarda attentamente ciò che la gente indossava e quello che hanno preso con loro sulla strada nelle sue immagini in bianco e nero.",
          "Finirei la giornata sulla piazza principale all'angolo di Abdrakhmanov e Tynystanov strade. Se il museo è chiuso, soffermarsi sopra il tè sulla strada per la piazza o sfogliare i negozi dal bazaar per un piccolo shyrdak, un tappeto in feltro fantasia.",
        ],
      },
    ],
    tip: "Solo due ore prima di partire? Iniziare alla cattedrale, camminare lungo Gagarin Street a Bugu Bazaar e fermarsi a pranzo. Dare al vostro autista l'angolo di Gagarin e Alybakov come punto di incontro. Mal Bazaar, il mercato del bestiame domenicale, è in una parte diversa della città.",
    mapLabel: "Bishkek a Karakol via Cholpon-Ata",
    relatedLabel: "Pianifica un tour privato",
  },
};
