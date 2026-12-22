import type { TravelGuide } from "./travel-guides";

const jyrgalan = "/map?stops=karakol,jyrgalan";
const kemin = {
  src: "/map-photos/149564326.jpg",
  credit: {
    name: "Arzybek Mallabaev", url: "https://commons.wikimedia.org/wiki/File:%D0%A7%D0%BE%D2%A3-%D0%9A%D0%B5%D0%BC%D0%B8%D0%BD_%D1%83%D0%BB%D1%83%D1%82%D1%82%D1%83%D0%BA_%D0%BF%D0%B0%D1%80%D0%BA%D1%8B.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
};

export const horsesGuide: TravelGuide = {
  slug: "horse-riding-in-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-20",
  image: "/map-photos/61917697.jpg",
  credit: {
    name: "Oziel Gómez ozgomz", url: "https://commons.wikimedia.org/wiki/File:Song-Kul,_Kyrgyzstan_(Unsplash).jpg",
    license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  map: "/map?stops=bishkek,chong-kemin",
  related: "/experiences/horse-riding-nomadic-life",
  inquiry: {
    ru: { label: "Подобрать первую конную прогулку", context: "Мы впервые садимся в седло. Помогите подобрать короткую прогулку шагом с инструктором в Чон-Кемине или Жыргалане. Хотим заранее уточнить размеры шлемов, рельеф, время в седле и цену за всю группу." },
    en: { label: "Plan my first horse ride", context: "We’re first-time riders looking for a short, guided ride at a walk in Chong-Kemin or Jyrgalan. Please help us check helmet sizes, terrain, time in the saddle and the total cost for our group." }, fr: { label: "Prévoyez mon premier cheval", context: "Nous sommes les premiers à chercher une promenade guidée à Chong-Kemin ou à Jyrgalan. Aidez-nous à vérifier les tailles de casque, le terrain, le temps en selle et le coût total pour notre groupe." }, it: { label: "Organizza il mio primo giro a cavallo", context: "Siamo piloti di prima volta alla ricerca di una breve, guidata a una passeggiata a Chong-Kemin o Jyrgalan. Per favore, aiutaci a controllare le dimensioni del casco, il terreno, il tempo in sella e il costo totale per il nostro gruppo." },
  },
  sources: [
    { label: "Kemin Guest House · Activities", href: "https://www.kemin.kg/activities" },
    { label: "Destination Jyrgalan · Horse treks", href: "https://jyrgalan.com/tours/horse-trek-tours/" },
    { label: "British Horse Society · Rider size", href: "https://www.bhs.org.uk/go-riding-and-learn/stable-mates/rider-size/" },
    { label: "BHS · Helmets", href: "https://www.bhs.org.uk/go-riding-and-learn/riding-out-hacking/what-to-wear/hats-and-helmets/" },
    { label: "BHS · Boots", href: "https://www.bhs.org.uk/go-riding-and-learn/riding-out-hacking/what-to-wear/footwear-and-boots" },
  ],
  ru: {
    title: "Первая конная прогулка в Кыргызстане",
    category: "Верховая езда",
    description: "Где впервые сесть в седло в Чон-Кемине или Жыргалане, как договориться о прогулке шагом, подобрать шлем и узнать, что входит в цену.",
    alt: "Лошадь пасётся у белой палатки и юрты на берегу Сон-Куля",
    lead: "На снимке с Сон-Куля легко представить себя в седле на весь день. Для первой пробы я бы выбрал луг рядом с гостевым домом в Чон-Кемине. Когда знаешь, что в любой момент можно попросить проводника повернуть к дому, легче освоиться и наконец посмотреть по сторонам.",
    tableTitle: "О чём договориться заранее",
    rows: [
      ["Время в седле", "Для начала я бы попросил 30–60 минут. Узнайте, можно ли закончить раньше."],
      ["Маршрут", "Шагом по ровному участку без бродов и крутых спусков, с возвращением к месту старта."],
      ["Сопровождение", "Инструктор, который объяснит команды на понятном вам языке и останется рядом."],
      ["Снаряжение", "Шлем для верховой езды по размеру и подходящая обувь у каждого участника."],
    ],
    sections: [
      {
        heading: "Из Бишкека в Чон-Кемин с одной ночёвкой",
        photo: {
          ...kemin,
          alt: "Зелёные склоны национального парка Чон-Кемин, за ними хребет со снежными вершинами",
          caption: "В Чон-Кемине попросите показать на карте, где заканчивается пологий участок и начинается подъём.",
        },
        paragraphs: [
          "До села Шабдан в Чон-Кемине из Бишкека около 142 км по KyrgyzMap. Я бы приехал к ужину, познакомился с проводником и оставил на прогулку следующее утро. Метка на карте показывает село. Точку встречи попросите прислать отдельно.",
          "Спросите, что значит «для начинающих» именно здесь. Например, Kemin Guest House описывает прогулку на два-три часа с переходом через реку. Чтобы попробовать себя в седле, заранее узнайте, можно ли ограничиться коротким участком по лугу. Такую прогулку нужно согласовать отдельно.",
        ],
      },
      {
        heading: "Как подобрать лошадь для каждого в группе",
        paragraphs: [
          "Скажите, кто никогда не ездил верхом, кто однажды сидел на лошади, пока её вели под уздцы, а кто уже умеет сам останавливать и поворачивать. Если в семье есть ребёнок, сообщите его возраст и уточните, кто будет вести его лошадь.",
          "Передайте инструктору рост и вес каждого всадника. Допустимая нагрузка зависит от конкретной лошади, её состояния и подготовки. Заодно спросите, сколько проводников поедет с группой и кто сможет вернуться с новичком, если остальные захотят продолжить.",
          "Попросите итоговую цену за вашу группу. Проверьте, входят ли работа проводника, его лошадь, шлемы и доставка к началу тропы. Узнайте, можно ли перенести выезд из-за дождя и что будет с предоплатой.",
        ],
      },
      {
        heading: "Что надеть и проверить перед стартом",
        photo: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          alt: "Всадник едет по заснеженной тропе вдоль леса",
          caption: "Зимой в седле холоднее, чем на прогулке пешком. Положите в рюкзак запасные варежки.",
        },
        paragraphs: [
          "Уточните размеры шлемов ещё до поездки. На месте попросите инструктора проверить посадку шлема для верховой езды и застегните подбородочный ремень. Если подходящего шлема нет, отложите прогулку.",
          "Наденьте длинные удобные брюки и ботинки для верховой езды с небольшим каблуком и гладкой подошвой. Глубокий протектор походных ботинок может зацепиться за стремя. Если берёте в горы только треккинговую обувь, спросите заранее, есть ли подходящие ботинки напрокат.",
          "Проверьте, покрывает ли ваша страховка верховую езду по горным тропам на запланированной высоте. Узнайте у проводника, как группа будет вызывать помощь, если на маршруте пропадёт связь.",
        ],
      },
      {
        heading: "Первые минуты у места старта",
        paragraphs: [
          "Попросите инструктора проверить седло, помочь сесть и подогнать стремена. На ровной огороженной площадке под его руководством попробуйте тронуться шагом, остановиться и повернуть в обе стороны. До выхода на тропу договоритесь о слове или жесте для остановки всей группы.",
          "Если трудно остановить лошадь или страшно отпускать проводника, скажите об этом сразу. Можно остаться на площадке и попросить вести лошадь в поводу. Для первой встречи с лошадью этого вполне достаточно.",
        ],
      },
      {
        heading: "Если вы уже в Караколе, посмотрите варианты в Жыргалане",
        map: jyrgalan, mapLabel: "Дорога из Каракола в Жыргалан",
        paragraphs: [
          "Из Каракола до Жыргалана около 65 км на машине. В описании конных прогулок Destination Jyrgalan указывает, что в стоимость входят проводник и шлем. Перед бронированием всё равно подтвердите размер и продолжительность поездки.",
          "Например, дорога верхом к озеру Турналуу-Коль и обратно занимает полдня. Организаторы оценивают маршрут длиной 12 км как средний по сложности. Если вы пока только пробуете ездить верхом, спросите о занятии у села. К озеру я бы отправился, когда вы и инструктор будете уверены, что справитесь с подъёмами и спусками.",
        ],
      },
    ],
    tip: "Если в компании есть опытные всадники, назначьте встречу за обедом. Пусть они заранее договорятся об отдельном выезде с другим проводником. Тогда новички смогут спокойно заниматься в своём темпе.",
    mapLabel: "Из Бишкека в Чон-Кемин",
    relatedLabel: "Конные прогулки и жизнь на джайлоо",
  },
  en: {
    title: "Horse riding in Kyrgyzstan for the first time",
    category: "Horse riding",
    description: "Plan a first ride in Chong-Kemin or Jyrgalan. Ask about a short route at a walk, check helmet fit and find out what the group price covers.",
    alt: "A horse grazing beside a white tent and a yurt near Lake Song-Kul",
    lead: "A photo of the pastures at Song-Kul makes it easy to picture a whole day in the saddle. For a first ride, I’d pick a meadow close to a guesthouse in Chong-Kemin. Knowing you can ask your guide to turn for home at any point makes it much easier to settle in and enjoy the view.",
    tableTitle: "Agree on the basics",
    rows: [
      ["Time in the saddle", "I’d ask for 30–60 minutes to start. Check you can finish sooner."],
      ["Route", "Stay at a walk on level ground, skip river crossings and steep descents, and return to the start."],
      ["Supervision", "An instructor who can explain the cues in a language you understand and stay close by."],
      ["Equipment", "A properly fitted riding helmet and suitable boots for each rider."],
    ],
    sections: [
      {
        heading: "An overnight trip from Bishkek to Chong-Kemin",
        photo: {
          ...kemin,
          alt: "Green hills in Chong-Kemin National Park with a snowy ridge beyond",
          caption: "In Chong-Kemin, ask your guide to show you on a map where the gentle ground ends and the climb begins.",
        },
        paragraphs: [
          "KyrgyzMap puts Shabdan village in the Chong-Kemin Valley about 142 km by road from Bishkek. I’d arrive in time for dinner, meet the guide and keep the following morning free for riding. The pin marks the village. Ask for the precise meeting point as well.",
          "Find out what the hosts mean by beginner-friendly. For instance, Kemin Guest House describes a ride that takes two to three hours and includes a river crossing. If you’d like a taste of riding, ask ahead whether you can arrange a shorter session in a meadow. You’ll need to agree on that separately.",
        ],
      },
      {
        heading: "Match each rider to a horse",
        paragraphs: [
          "Tell the guide who has never ridden, who has sat on a horse with someone leading it and who can stop and steer independently. If you’re bringing a child, give their age and check who will lead their horse.",
          "Share each rider’s height and weight with the instructor. How much a horse can carry depends on the individual animal, its condition and its fitness. Ask how many guides will join you and who can escort a beginner home if the rest of the group wants to continue.",
          "Ask for a total price for your group. Check whether it includes the guide’s time, their horse, helmets and transport to the trailhead. Find out whether you can reschedule in wet weather and what happens to your deposit.",
        ],
      },
      {
        heading: "What to wear and check before you ride",
        photo: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          alt: "A rider follows a snow-covered trail along the forest",
          caption: "A winter ride can feel colder than a walk. Pack a spare pair of warm gloves.",
        },
        paragraphs: [
          "Ask about helmet sizes before travelling. On arrival, have the instructor check the fit of your riding helmet and fasten the chin strap. If there’s no helmet that fits, postpone the ride.",
          "Wear comfortable long trousers and riding boots with a small heel and a smooth sole. The deep tread on hiking boots can catch in a stirrup. If hiking boots are all you’re packing for the mountains, check in advance whether you can borrow or hire riding boots.",
          "Check that your insurance covers trail riding at the elevation you’ll reach. Ask the guide how the group could call for help if there’s no mobile signal on the trail.",
        ],
      },
      {
        heading: "Your first few minutes in the saddle",
        paragraphs: [
          "Ask the instructor to check the saddle, help you mount and adjust the stirrups. Practise walking on, halting and turning both ways under supervision in a level, enclosed area. Before leaving for the trail, agree on a word or signal that will stop the whole group.",
          "If you’re struggling to halt or feel anxious about the guide letting go, speak up. You can stay in the practice area and ask to be led. That can be plenty for a first ride.",
        ],
      },
      {
        heading: "Already in Karakol? Look at rides in Jyrgalan",
        map: jyrgalan, mapLabel: "Drive from Karakol to Jyrgalan",
        paragraphs: [
          "Jyrgalan is about 65 km by road from Karakol. Destination Jyrgalan lists a guide and helmet among the inclusions on its horse treks. Confirm sizes and riding time before booking.",
          "The return ride to Lake Turnaluu-Kol, for example, takes half a day. The organisers rate this 12 km trail as moderately difficult. If you’re just starting out, ask about a lesson near the village. I’d save the lake for when you and your instructor are confident you can manage the climbs and descents.",
        ],
      },
    ],
    tip: "If experienced riders are coming too, agree to meet for lunch. They can book a separate outing with another guide, leaving the first-timers free to learn at their own pace.",
    mapLabel: "Bishkek to Chong-Kemin",
    relatedLabel: "Horse riding and life on the summer pastures",
  },
  fr: {
    title: "Première randonnée à cheval au Kirghizistan",
    category: "Équitation",
    description: "Planifiez une première balade à Chong-Kemin ou Jyrgalan. Demandez un court itinéraire à une promenade, vérifiez la forme du casque et découvrez ce que le prix du groupe couvre.",
    alt: "Un cheval qui paît près d’une tente blanche et une yourte près du lac Son-Koul",
    lead: "Une photo des pâturages de Son-Koul permet d’imaginer facilement toute une journée en selle. Pour une première promenade, I-D cueille une prairie près d’une maison d’hôtes à Chong-Kemin. En sachant que vous pouvez demander à votre guide de vous tourner pour la maison à tout moment, il est beaucoup plus facile de s’installer et de profiter de la vue.",
    tableTitle: "Accord sur les principes de base",
    rows: [
      ["Temps en selle", "Je vous demande 30 à 60 minutes pour commencer. Vérifiez que vous pouvez finir plus tôt."],
      ["Itinéraire", "Restez à une promenade sur le sol en palier, sautez les passages à niveau et les descentes raides, et revenez au départ."],
      ["Surveillance", "Un instructeur qui peut expliquer les repères dans une langue que vous comprenez et rester à proximité."],
      ["Matériel", "Un casque d’équitation correctement équipé et des bottes appropriées pour chaque cavalier."],
    ],
    sections: [
      {
        heading: "Un voyage de nuit de Bichkek à Chong-Kemin",
        photo: {
          ...kemin,
          alt: "Collines vertes dans le parc national Chong-Kemin avec une crête enneigée au-delà",
          caption: "À Chong-Kemin, demandez à votre guide de vous montrer sur une carte où se termine le doux sol et où commence la montée.",
        },
        paragraphs: [
          "KyrgyzMap place le village de Shabdan dans la vallée de Chong-Kemin à environ 142 km de la route de Bichkek. I-d arrive à temps pour le dîner, rencontre le guide et garde le lendemain matin libre pour l’équitation. L’épingle marque le village. Demandez aussi le point de rencontre précis.",
          "Découvrez ce que les hôtes signifient par « débutant ». Par exemple, Kemin Guest House décrit un trajet de deux à trois heures et comprend un passage à niveau. Si vous voulez un goût d’équitation, demandez-lui si vous pouvez organiser une session plus courte dans une prairie. Vous devrez vous entendre sur ce point séparément.",
        ],
      },
      {
        heading: "Associez chaque cavalier à un cheval",
        paragraphs: [
          "Dites au guide qui n’a jamais monté, qui s’est assis sur un cheval avec quelqu’un qui le dirige et qui peut s’arrêter et diriger indépendamment. Si vous emmenez un enfant, donnez leur âge et vérifiez qui va conduire leur cheval.",
          "Partagez chaque cavalier de la taille et du poids avec l’instructeur. La quantité de cheval qu’un cheval peut transporter dépend de l’animal, de son état et de sa condition physique. Demandez combien de guides vous rejoindront et qui peut escorter un nouveau chez vous si le reste du groupe veut continuer.",
          "Demandez un prix total pour votre groupe. Vérifiez si elle inclut l’heure du guide, leur cheval, casques et le transport à la tête de sentier. Découvrez si vous pouvez reporter votre paiement par temps humide et ce qui arrive à votre dépôt.",
        ],
      },
      {
        heading: "Que porter et vérifier avant de monter",
        photo: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          alt: "Un cavalier suit un sentier enneigé le long de la forêt",
          caption: "Une balade hivernale peut avoir plus froid qu’une promenade. Faites une paire de gants chauds.",
        },
        paragraphs: [
          "Demandez des tailles de casque avant de voyager. A l’arrivée, demandez à l’instructeur de vérifier l’ajustement de votre casque de conduite et de fixer la sangle du menton. S’il n’y a pas de casque qui correspond, reportez la course.",
          "Portez un pantalon long confortable et des bottes d’équitation avec un petit talon et une semelle lisse. La marche profonde sur les bottes de randonnée peut attraper dans un étrier. Si les bottes de randonnée sont tout ce que vous faites pour les montagnes, vérifiez à l’avance si vous pouvez emprunter ou louer des bottes d’équitation.",
          "Vérifiez que votre assurance couvre la randonnée à l’altitude que vous atteindrez. Demandez au guide comment le groupe pourrait appeler à l’aide s’il n’y a pas de signal mobile sur le sentier.",
        ],
      },
      {
        heading: "Vos premières minutes en selle",
        paragraphs: [
          "Demandez à l’instructeur de vérifier la selle, de vous aider à monter et à régler les étriers. Pratiquer la marche, arrêter et tourner les deux voies sous surveillance dans un niveau, zone fermée. Avant de partir pour la piste, convenez d’un mot ou d’un signal qui arrêtera tout le groupe.",
          "Si vous luttez pour arrêter ou vous sentez inquiet au sujet du guide qui lâche, parlez-en. Vous pouvez rester dans la zone d’entraînement et demander à être conduit. Ça peut être assez pour une première balade.",
        ],
      },
      {
        heading: "Déjà à Karakol ? Regardez les manèges à Jyrgalan",
        map: jyrgalan, mapLabel: "De Karakol à Jyrgalan",
        paragraphs: [
          "Jyrgalan est à environ 65 km de la route de Karakol. Destination Jyrgalan liste un guide et un casque parmi les inclusions sur ses treks de cheval. Confirmez les tailles et le temps d’équitation avant de réserver.",
          "Le trajet de retour au lac Turnaluu-Kol, par exemple, prend une demi-journée. Les organisateurs considèrent que ce sentier de 12 km est modérément difficile. Si vous commencez, demandez une leçon près du village. I-D sauver le lac pour quand vous et votre instructeur êtes confiants vous pouvez gérer les montées et les descentes.",
        ],
      },
    ],
    tip: "Si des coureurs expérimentés viennent aussi, acceptez de vous rencontrer pour le déjeuner. Ils peuvent réserver une sortie séparée avec un autre guide, laissant les premiers temps libres d’apprendre à leur propre rythme.",
    mapLabel: "Bichkek à Chong-Kemin",
    relatedLabel: "Équitation et vie sur les pâturages d’été",
  },
  it: {
    title: "Equitazione in Kirghizistan per la prima volta",
    category: "Equitazione",
    description: "Organizza un primo giro a Chong-Kemin o Jyrgalan. Chiedete un breve percorso a una passeggiata, controllare il casco in forma e scoprire che cosa copre il prezzo del gruppo.",
    alt: "Un cavallo che si affaccia su una tenda bianca e una yurt vicino al lago Song-Kul",
    lead: "Una foto dei pascoli di Song-Kul rende facile da fotografare in sella un'intera giornata. Per una prima corsa, sceglierei un prato vicino a una pensione a Chong-Kemin. Sapendo che è possibile chiedere alla vostra guida di girare per casa in qualsiasi punto rende molto più facile da accontentarsi e godere della vista.",
    tableTitle: "D'accordo sulle basi",
    rows: [
      ["Tempo in sella", "Chiederei di iniziare 30–60 minuti. Controlla che tu possa finire prima."],
      ["Percorso", "Soggiornare a una passeggiata a livello terra, saltare attraversamenti fluviali e discese ripide, e tornare alla partenza."],
      ["Supervisione", "Un istruttore che può spiegare i suggerimenti in una lingua che si capisce e rimanere vicino."],
      ["Attrezzatura", "Un casco da guida adeguatamente montato e stivali adatti per ogni pilota."],
    ],
    sections: [
      {
        heading: "Un viaggio di una notte da Bishkek a Chong-Kemin",
        photo: {
          ...kemin,
          alt: "Verdi colline nel Parco Nazionale di Chong-Kemin con una cresta nevosa oltre",
          caption: "A Chong-Kemin, chiedi alla tua guida di mostrarti su una mappa dove finisce il terreno delicato e inizia la salita.",
        },
        paragraphs: [
          "KyrgyzMap mette Shabdan villaggio nella valle di Chong-Kemin circa 142 km in strada da Bishkek. Arriverei in tempo per la cena, incontrare la guida e mantenere la mattina seguente libero per andare in sella. Il perno segna il villaggio. Chiedi anche il punto di incontro preciso.",
          "Scopri cosa significano i padroni di casa per principianti. Per esempio, Kemin Guest House descrive un giro che richiede due o tre ore e include un passaggio del fiume. Se volete un assaggio di equitazione, chiedete in anticipo se è possibile organizzare una sessione più breve in un prato. Dovrai concordare separatamente.",
        ],
      },
      {
        heading: "Abbina ogni cavaliere a un cavallo",
        paragraphs: [
          "Dite alla guida che non ha mai cavalcato, che si è seduto su un cavallo con qualcuno che lo conduce e che può fermarsi e guidare indipendentemente. Se stai portando un bambino, dare la loro età e controllare chi guiderà il loro cavallo.",
          "Condividere l’altezza e il peso di ogni pilota con l’istruttore. Quanto può trasportare un cavallo dipende dall'animale individuale, dalla sua condizione e dalla sua forma fisica. Chiedi quante guide si uniranno a te e chi può scortare una casa principiante se il resto del gruppo vuole continuare.",
          "Chiedi un prezzo totale per il tuo gruppo. Verificare se include il tempo della guida, il cavallo, i caschi e il trasporto fino alla pista. Scopri se è possibile riprogrammare in tempo umido e che cosa succede al vostro deposito.",
        ],
      },
      {
        heading: "Cosa indossare e controllare prima di cavalcare",
        photo: {
          src: "/field/horses-in-snow.webp", position: "50% 55%",
          alt: "Un cavaliere segue un sentiero coperto di neve lungo la foresta",
          caption: "Un giro invernale può sentirsi più freddo di una passeggiata. Prepara un paio di guanti caldi.",
        },
        paragraphs: [
          "Chiedi sulle dimensioni del casco prima di viaggiare. All'arrivo, avere l'istruttore controllare la vestibilità del casco di guida e fissare il cinturino in mento. Se non c'è casco che si adatta, rinviare la corsa.",
          "Indossare comodi pantaloni lunghi e stivali da cavallo con un tacco piccolo e una suola liscia. Il battistrada profondo sugli stivali da trekking può prendere in una staffa. Se gli stivali da trekking sono tutto quello che stai facendo per le montagne, controllare in anticipo se è possibile prendere in prestito o noleggiare stivali da equitazione.",
          "Controlla che la tua assicurazione copre il sentiero in salita si raggiunge. Chiedete alla guida come il gruppo potrebbe chiedere aiuto se non c'è segnale mobile sul sentiero.",
        ],
      },
      {
        heading: "I primi minuti in sella",
        paragraphs: [
          "Chiedete all'istruttore di controllare la sella, aiutate a montare e regolare le staffe. Pratizzazione a piedi, arrestare e girare entrambi i sensi sotto la supervisione in un livello, zona chiusa. Prima di partire per il sentiero, concordare una parola o un segnale che fermerà l'intero gruppo.",
          "Se stai lottando per fermare o sentire ansioso circa la guida lasciando andare, parlare. Potete rimanere nell'area di pratica e chiedere di essere guidato. Potrebbe essere un sacco per un primo giro.",
        ],
      },
      {
        heading: "- Già a Karakol? Guarda i viaggi in Jyrgalan",
        map: jyrgalan, mapLabel: "Guida da Karakol a Jyrgalan",
        paragraphs: [
          "Jyrgalan si trova a circa 65 km di distanza da Karakol. Destinazione Jyrgalan elenca una guida e un casco tra le inclusioni sui suoi treks di cavallo. Confermare le dimensioni e il tempo di guida prima della prenotazione.",
          "Il ritorno al Lago di Turnaluu-Kol, per esempio, richiede mezza giornata. Gli organizzatori segnano questo percorso di 12 km come moderatamente difficile. Se stai appena iniziando, chiedi una lezione vicino al villaggio. Io salverei il lago per quando tu e il tuo istruttore siete sicuri che si possono gestire le salite e le discese.",
        ],
      },
    ],
    tip: "Se i piloti esperti stanno arrivando anche, accetta di incontrarsi per il pranzo. Possono prenotare un outing separato con un'altra guida, lasciando i primi a imparare al proprio ritmo.",
    mapLabel: "Bishkek a Chong-Kemin",
    relatedLabel: "Equitazione e vita sui pascoli estivi",
  },
};
