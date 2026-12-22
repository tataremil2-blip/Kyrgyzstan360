import type { TravelGuide } from "./travel-guides";

const highLake = "/map?stops=bishkek,kochkor,kalmak-ashuu-pass,sonkol,33-parrots-pass,naryn,bishkek";
const backViaKochkor = "/map?stops=bishkek,kochkor,kalmak-ashuu-pass,sonkol,kalmak-ashuu-pass,kochkor,bishkek";
const village = {
  src: "/map-photos/74266953.jpg",
  credit: {
    name: "Ninara from Helsinki, Finland", url: "https://commons.wikimedia.org/wiki/File:Kyzyl-Oy_to_Son-Kul_(30668112368).jpg",
    license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/",
  },
};

export const jeepGuide: TravelGuide = {
  slug: "kyrgyzstan-4x4-routes",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать джип-тур из Бишкека", context: "Выбираем между тремя днями через Суусамыр и Кызыл-Ой и пятью днями через Сон-Куль и Нарын. Подскажите, какие перевалы подойдут на наши даты, и рассчитайте поездку с водителем-гидом и ночёвками." },
    en: { label: "Plan a 4×4 trip from Bishkek", context: "We’re choosing between three days via Suusamyr and Kyzyl-Oi and five days via Song-Kul and Naryn. Please advise on the passes for our dates and quote a 4×4 with a driver-guide and overnight stays." }, fr: { label: "Planifiez un voyage de 4×4 de Bichkek", context: "Nous choisissons entre trois jours via Suusamyr et Kyzyl-Oi et cinq jours via Son-Koul et Naryn. Veuillez vous informer sur les cartes d’identité pour nos dates et citer un 4×4 avec chauffeur-guide et nuitées." }, it: { label: "Pianifica un viaggio 4×4 da Bishkek", context: "Scegliamo tra tre giorni via Suusamyr e Kyzyl-Oi e cinque giorni via Song-Kul e Naryn. Si prega di consigliare sui passaggi per le nostre date e cita un 4×4 con una guida per il conducente e pernottamenti." },
  },
  image: "/map-photos/156899014.jpg",
  imagePosition: "50% 72%",
  credit: {
    name: "Coopypasted", url: "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%80%D0%B5%D0%B2%D0%B0%D0%BB_%D0%A2%D0%B5%D1%80%D1%81%D0%BA%D0%B5%D0%B9-%D0%A2%D0%BE%D1%80%D0%BF%D0%BE%D0%BA.jpg",
    license: "CC BY-SA 4.0", terms: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  map: "/map?stops=bishkek,too-ashuu-pass,kojomkul,kyzyl-oi,kochkor,bishkek",
  related: "/road-trip-planner",
  sources: [
    { label: "CBT Kyrgyzstan · Kyzyl-Oi", href: "https://cbtkyrgyzstan.com/tour/from-bishkek-to-kyzyl-oi-explore-suusamyr/" },
    { label: "Central Asia Guide · Suusamyr", href: "https://central-asia.guide/kyrgyzstan/destinations-kg/bishkek/suusamyr-valley/" },
    { label: "Nomad’s Land · Jumgal", href: "https://nomadsland.travel/en/offers/journeys/kochkor-kyzyl-oy" },
    { label: "Smithsonian · Shyrdak", href: "https://festival.si.edu/2011/peace-corps/kyrgyz-handicrafts/smithsonian" },
    { label: "Central Asia Guide · Song-Kul", href: "https://central-asia.guide/kyrgyzstan/destinations-kg/naryn/song-kul/" },
    { label: "GOV.UK · Kyrgyzstan", href: "https://www.gov.uk/foreign-travel-advice/kyrgyzstan/safety-and-security" },
  ],
  ru: {
    title: "Два маршрута на внедорожнике из Бишкека на 3 и 5 дней",
    description: "Кольцо через Суусамыр и Кызыл-Ой или джип-тур на Сон-Куль с перевалом «33 попугая». Сравните пробег, ночёвки и запасной путь через Кочкор.",
    category: "Джип-туры",
    alt: "Крутые петли серпантина «33 попугая» на спуске от Сон-Куля",
    lead: "На третий день короткого маршрута вы уже возвращаетесь из Кочкора в Бишкек. На длинном я бы в этот день оставил машину у юрты на Сон-Куле и пошёл вдоль берега. А самый интересный участок для водителя, спуск по серпантину «33 попугая», оставил бы на следующее утро.",
    tableTitle: "Две летние поездки из Бишкека",
    rows: [
      ["3 дня через Кызыл-Ой", "Около 551 км. По одной ночи в Кызыл-Ое и Кочкоре."],
      ["5 дней через Сон-Куль", "Около 747 км. Ночь в Кочкоре, две в юрте у озера и одна в Нарыне."],
      ["Когда ехать", "Для обоих маршрутов я бы выбрал июль или август. Уточняйте проезд через перевалы перед выездом."],
      ["Расчёт расстояний", "KyrgyzMap считает километры между точками. Добавьте заезды к гостевым домам и вашему лагерю."],
    ],
    sections: [
      {
        heading: "Три дня через Суусамыр и долину Кёкёмерена",
        paragraphs: [
          "День 1. Выехав утром из Бишкека, держите путь на Ош до тоннеля на перевале Төө-Ашуу. За ним открывается широкая Суусамырская долина. По дороге в Кызыл-Ой загляните в село Кожомкул. Здесь есть маленький музей знаменитого силача. Если хотите попасть внутрь, заранее уточните часы работы.",
          "От Кожомкула до Кызыл-Оя остаётся около 25 км. Пастбища сменяются тесным ущельем реки Кёкёмерен. За день получится примерно 193 км. Оставьте время до ужина, чтобы пройтись по селу и посмотреть, как вечерний свет ложится на красные склоны.",
          "День 2. Утром спросите у хозяев, где начинается короткая тропа над селом. Дальше дорога идёт вниз по ущелью, затем поворачивает в Жумгальскую долину. До Кочкора около 164 км. Узнайте о состоянии грунтовых участков до выезда и доберитесь до ночлега засветло.",
          "День 3. Из Кочкора до Бишкека около 194 км. Оставьте утро для встречи с мастерицами, которые шьют шырдаки, узорные войлочные ковры. Попросите хозяев накануне договориться о визите.",
        ],
        photo: {
          ...village, alt: "Сельский дом с голубыми оконными рамами и узорами на углах",
          caption: "На коротком маршруте первая ночь проходит в Кызыл-Ое. Попросите хозяев прислать фотографию ворот, чтобы узнать нужный двор.",
        },
      },
      {
        heading: "Пять дней с двумя ночами на Сон-Куле",
        map: highLake, mapLabel: "На Сон-Куль и через «33 попугая» в Нарын",
        paragraphs: [
          "День 1. Доезжайте из Бишкека до Кочкора и ночуйте здесь. Заправьте машину, купите продукты на прогулку и попросите хозяев юрты отметить на карте подъезд к лагерю. В этом варианте мы едем на южный берег.",
          "День 2. От Кочкора до перевала Калмак-Ашуу около 78 км. Затем ещё около 47 км до метки у озера. Перед поворотом на грунтовку уточните, прошла ли сегодня машина со стороны лагеря. Тёплые вещи держите под рукой даже в июле.",
          "День 3. Устройте день без переездов. С утра можно договориться о конной прогулке по джайлоо, после обеда пройтись пешком вдоль воды. Вечером узнайте у водителей, как сегодня прошёл спуск в сторону Нарына.",
        ],
      },
      {
        heading: "Спуск по серпантину «33 попугая»",
        paragraphs: [
          "День 4. От нашей метки у озера до перевала Тескей-Торпок, известного как «33 попугая», около 30 км. Ещё 85 км остаётся до Нарына. На этот короткий по километражу участок я бы отвёл весь день. На крутых поворотах нужно время, чтобы разъехаться со встречной машиной.",
          "Если у вас мало опыта на узких горных грунтовках, заранее договоритесь с местным водителем, который знает спуск. Если берёте внедорожник в аренду, до подписания договора проверьте, разрешён ли именно этот перевал. Для фотографий выбирайте площадку, где машина целиком помещается за пределами дороги.",
          "День 5. После ночёвки в Нарыне возвращайтесь в Бишкек. Это самый длинный переезд за пять дней, около 314 км. На обратный рейс я бы оставил следующее утро.",
        ],
      },
      {
        heading: "Если спуск в Нарын закрыт",
        map: backViaKochkor, mapLabel: "Туда и обратно через Калмак-Ашуу",
        paragraphs: [
          "Если «33 попугая» закрыты, а проезд через Калмак-Ашуу подтверждён, на четвёртый день вернитесь в Кочкор знакомой дорогой. Перенесите туда последнюю ночёвку из Нарына. На пятый день до Бишкека останется около 194 км. Весь маршрут сократится до 636 км.",
          "Если из Кочкора ещё до подъёма нет подтверждения, что дорога и лагерь открыты, останьтесь в селе. В горах снег возможен даже летом. Узнайте о проезде у дорожных служб и у хозяев лагеря, прежде чем менять маршрут.",
        ],
      },
    ],
    tip: "Перед бронированием ночи в Нарыне узнайте, до какого часа её можно отменить. Поставьте напоминание на утро третьего дня, когда вы ещё у озера и можете обсудить оба выезда с хозяевами.",
    mapLabel: "Три дня через Кызыл-Ой",
    relatedLabel: "Составить свой автомаршрут",
  },
  en: {
    title: "Two 4×4 routes in Kyrgyzstan for 3 or 5 days from Bishkek",
    description: "Drive through Suusamyr to Kyzyl-Oi or head to Song-Kul and 33 Parrots Pass. Compare daily distances, overnight stops and a return route via Kochkor.",
    category: "4×4 trips",
    alt: "The tight bends of 33 Parrots Pass on the descent from Song-Kul",
    lead: "On day three of the shorter trip, you’re already heading back from Kochkor to Bishkek. On the longer one, I’d leave the jeep by the yurt and spend that day walking along the shore of Song-Kul. The drive I’d save for the following morning is the descent through the hairpins of 33 Parrots Pass.",
    tableTitle: "Two summer trips from Bishkek",
    rows: [
      ["3 days via Kyzyl-Oi", "About 551 km. One night each in Kyzyl-Oi and Kochkor."],
      ["5 days via Song-Kul", "About 747 km. One night in Kochkor, two in a lakeside yurt and one in Naryn."],
      ["When to go", "I’d choose July or August for either trip. Check the passes before setting out."],
      ["How to read the distances", "KyrgyzMap measures the roads between pins. Add the drives to your guesthouses and yurt camp."],
    ],
    sections: [
      {
        heading: "Three days through Suusamyr and the Kekemeren Valley",
        paragraphs: [
          "Day 1. Leave Bishkek in the morning and follow the Osh road through the tunnel at Too-Ashuu Pass. The broad Suusamyr Valley opens up on the other side. On the way to Kyzyl-Oi, stop in Kojomkul. The village has a small museum dedicated to the strongman it’s named after. Ask about opening hours before you go.",
          "It’s about 25 km from Kojomkul to Kyzyl-Oi. Here the open pastures give way to the narrow gorge of the Kekemeren River. The day’s drive covers about 193 km. Leave time before dinner to walk around the village as the evening light catches the red slopes.",
          "Day 2. Ask your hosts about a short morning walk above the village. The road continues down the gorge, then turns into the Jumgal Valley. It’s about 164 km to Kochkor. Check the condition of the unpaved sections before leaving and aim to arrive in daylight.",
          "Day 3. You have about 194 km to drive from Kochkor to Bishkek. Save the morning for a visit to the women who make shyrdaks, the patterned felt rugs. Ask your hosts the night before if they can arrange a visit.",
        ],
        photo: {
          ...village, alt: "A village house with blue window frames and patterned corners",
          caption: "Your first night on the shorter trip is in Kyzyl-Oi. Ask your hosts for a photo of the gate so you can recognise the right courtyard.",
        },
      },
      {
        heading: "Five days with two nights at Song-Kul",
        map: highLake, mapLabel: "Song-Kul to Naryn via 33 Parrots Pass",
        paragraphs: [
          "Day 1. Drive from Bishkek to Kochkor for the night. Fill up, buy supplies for your walks and ask your yurt host to mark the approach to camp on a map. This itinerary takes you to the south shore.",
          "Day 2. It’s about 78 km from Kochkor to Kalmak-Ashuu Pass, then another 47 km to our lakeside pin. Before turning onto the gravel road, check whether a vehicle has made it through from the camp that day. Keep warm layers handy even in July.",
          "Day 3. Give the car a rest. Arrange a morning ride across the summer pastures and spend the afternoon walking by the water. In the evening, ask drivers how the descent towards Naryn went that day.",
        ],
      },
      {
        heading: "The descent over 33 Parrots Pass",
        paragraphs: [
          "Day 4. It’s about 30 km from our lakeside pin to Teskey-Torpok, better known as 33 Parrots Pass. Another 85 km takes you to Naryn. Even with that short distance, I’d give this drive the whole day. Meeting oncoming traffic on the tight bends can take time.",
          "If you have little experience on narrow mountain tracks, book a local driver who knows the descent. If you’re hiring a 4×4, check that your agreement permits this particular pass. For photographs, choose a pull-off with room for the entire vehicle clear of the road.",
          "Day 5. After a night in Naryn, head back to Bishkek. At about 314 km, this is the longest drive of the trip. I’d leave the flight home until the following morning.",
        ],
      },
      {
        heading: "If the descent towards Naryn is closed",
        map: backViaKochkor, mapLabel: "Kalmak-Ashuu Pass in both directions",
        paragraphs: [
          "If 33 Parrots is closed and you’ve confirmed Kalmak-Ashuu is open, retrace your route to Kochkor on day four. Move your final night from Naryn to Kochkor. That leaves about 194 km to Bishkek on day five and brings the total down to 636 km.",
          "If you’re still in Kochkor and can’t confirm that both the road and the camp are open, stay in town. Snow is possible in the mountains even in summer. Check with the road authorities and your hosts before changing the route.",
        ],
      },
    ],
    tip: "Before you book a room in Naryn, ask about the cancellation deadline. Set a reminder for the morning of day three while you’re still at the lake and can talk through both roads with your hosts.",
    mapLabel: "Three days via Kyzyl-Oi",
    relatedLabel: "Plan your own road trip",
  },
  fr: {
    title: "Deux itinéraires en 4×4 au départ de Bichkek, en 3 ou 5 jours",
    description: "Passez par Suusamyr à Kyzyl-Oi ou dirigez-vous vers Son-Koul et 33 Perrots Pass. Comparez les distances quotidiennes, les arrêts de nuit et un itinéraire de retour via Kochkor.",
    category: "4×4 voyages",
    alt: "Les virages serrés de 33 perroquets passent sur la descente de Son-Koul",
    lead: "Le troisième jour du voyage plus court, vous repartez déjà de Kochkor à Bichkek. Sur la plus longue, je quittais la jeep près de la yourte et passais la journée à marcher le long de la rive de Son-Koul. Le disque I.D. économise pour le lendemain matin est la descente à travers les épingles à cheveux de 33 Perroquets Pass.",
    tableTitle: "Deux voyages d’été de Bichkek",
    rows: [
      ["3 jours via Kyzyl-Oi", "Environ 551 km. Une nuit chacun à Kyzyl-Oi et Kochkor."],
      ["5 jours via Son-Koul", "Environ 747 km. Une nuit à Kochkor, deux dans une yourte au bord du lac et une à Naryn."],
      ["Quand partir", "I.D. choisir juillet ou août pour chaque voyage. Vérifiez les laissez-passer avant de vous lancer."],
      ["Comment lire les distances", "KyrgyzMap mesure les routes entre les goupilles. Ajoutez les disques à vos pensions et camp de yourtes."],
    ],
    sections: [
      {
        heading: "Trois jours à travers Suusamyr et la vallée de Kekemeren",
        paragraphs: [
          "Jour 1. Quitter Bichkek le matin et suivre la route Osh à travers le tunnel au col Too-Ashuu. La vallée de Suusamyr s’ouvre de l’autre côté. En route pour Kyzyl-Oi, arrêtez-vous à Kojomkul. Le village a un petit musée dédié à l’homme fort il, nommé d’après. Demandez des heures d’ouverture avant de partir.",
          "Il est à environ 25 km de Kojomkul à Kyzyl-Oi. Ici, les pâturages ouverts donnent la place à l’étroite gorge de la rivière Kekemeren. La journée de route couvre environ 193 km. Laissez le temps avant le dîner pour se promener autour du village comme le soir le feu sur les pentes rouges.",
          "Jour 2. Demandez à vos hôtes de vous promener un peu au-dessus du village. La route continue en bas de la gorge, puis se transforme en vallée Jumgal. Il est à environ 164 km de Kochkor. Vérifiez l’état des sections non pavées avant de partir et visez à arriver en plein jour.",
          "Jour 3. Vous avez environ 194 km pour conduire de Kochkor à Bichkek. Sauvez le matin pour une visite aux femmes qui font des stimrdaks, les tapis feutrés à motifs. Demandez à vos hôtes la veille s’ils peuvent organiser une visite.",
        ],
        photo: {
          ...village, alt: "Une maison de village avec des cadres de fenêtre bleue et des coins à motifs",
          caption: "Votre première nuit sur le voyage plus court est à Kyzyl-Oi. Demandez à vos hôtes une photo de la porte pour que vous puissiez reconnaître la cour droite.",
        },
      },
      {
        heading: "Cinq jours avec deux nuits à Son-Koul",
        map: highLake, mapLabel: "Son-Koul à Naryn par 33 perroquets Pass",
        paragraphs: [
          "Jour 1. Conduisez de Bichkek à Kochkor pour la nuit. Remplissez, achetez des fournitures pour vos promenades et demandez à votre hôte de yourte de marquer l’approche du camp sur une carte. Cet itinéraire vous emmène sur la rive sud.",
          "Jour 2. Il est à environ 78 km de Kochkor à Kalmak-Ashuu Pass, puis 47 km de notre pin au bord du lac. Avant de tourner sur le chemin de gravier, vérifiez si un véhicule a traversé le camp ce jour-là. Gardez les couches chaudes à portée de main même en juillet.",
          "Jour 3. Reposez-vous. Disposer une promenade matinale dans les pâturages d’été et passer l’après-midi à pied près de l’eau. Dans la soirée, demandez aux conducteurs comment la descente vers Naryn s’est déroulée ce jour-là.",
        ],
      },
      {
        heading: "La descente au-dessus de 33 perroquets",
        paragraphs: [
          "Jour 4. Il est à environ 30 km de notre pin à côté du lac à Teskey-Torpok, mieux connu sous le nom 33 Perrots Pass. Un autre 85 km vous emmène à Naryn. Même avec cette courte distance, je donnerais ce disque toute la journée. Rencontrer le trafic en venant sur les virages serrés peut prendre du temps.",
          "Si vous avez peu d’expérience sur les pistes étroites de montagne, réservez un chauffeur local qui connaît la descente. Si vous engagez un 4×4, vérifiez que votre accord permet ce passage particulier. Pour les photos, choisissez un retrait avec de la place pour tout le véhicule hors de la route.",
          "Jour 5. Après une nuit à Naryn, retournez à Bichkek. A environ 314 km, c’est la plus longue route du voyage. Je quitterais le vol jusqu’au lendemain matin.",
        ],
      },
      {
        heading: "Si la descente vers Naryn est fermée",
        map: backViaKochkor, mapLabel: "Kalmak-Ashuu Pass dans les deux sens",
        paragraphs: [
          "Si 33 perroquets sont fermés et que vous avez confirmé que Kalmak-Ashuu est ouvert, retracez votre itinéraire vers Kochkor le quatrième jour. Déplacez votre dernière nuit de Naryn à Kochkor. Cela laisse environ 194 km à Bichkek le cinquième jour et porte le total à 636 km.",
          "Si vous êtes encore à Kochkor et ne pouvez pas confirmer que la route et le camp sont ouverts, restez en ville. La neige est possible dans les montagnes même en été. Vérifiez auprès des autorités routières et de vos hôtes avant de changer d’itinéraire.",
        ],
      },
    ],
    tip: "Avant de réserver une chambre à Naryn, demandez-nous la date limite d’annulation. Réveillez-vous le matin du troisième jour pendant que vous êtes encore au lac et pouvez parler à travers les deux routes avec vos hôtes.",
    mapLabel: "Trois jours via Kyzyl-Oi",
    relatedLabel: "Planifiez votre propre voyage en voiture",
  },
  it: {
    title: "Due 4×4 percorsi in Kirghizistan per 3 o 5 giorni da Bishkek",
    description: "Guidare attraverso Suusamyr a Kyzyl-Oi o dirigersi verso Song-Kul e 33 Parrots Pass. Confrontare le distanze giornaliere, le fermate di notte e un percorso di ritorno via Kochkor.",
    category: "4×4 viaggi",
    alt: "Le curve strette di 33 Parrots Pass sulla discesa da Song-Kul",
    lead: "Il giorno tre del viaggio più breve, si sta già tornando da Kochkor a Bishkek. Più a lungo, lascerei la jeep vicino alla yurt e trascorrerò quel giorno a piedi lungo la riva di Song-Kul. La guida che salverei per la mattina seguente è la discesa attraverso le forcine di 33 Parrots Pass.",
    tableTitle: "Due viaggi estivi da Bishkek",
    rows: [
      ["3 giorni via Kyzyl-Oi", "Circa 551 km. Una notte ciascuno a Kyzyl-Oi e Kochkor."],
      ["5 giorni via Song-Kul", "Circa 747 km. Una notte a Kochkor, due in un yurt di lato lago e uno a Naryn."],
      ["Quando partire", "Sceglierei luglio o agosto per entrambi i viaggi. Controllare i passaggi prima di impostare."],
      ["Come leggere le distanze", "KyrgyzMap misura le strade tra perni. Aggiungi i drive alle tue pensioni e al tuo campo di yurt."],
    ],
    sections: [
      {
        heading: "Tre giorni attraverso Suusamyr e la valle di Kekemeren",
        paragraphs: [
          "Giorno 1. Lasciare Bishkek al mattino e seguire la strada Osh attraverso il tunnel al Passo Too-Ashuu. L'ampia valle di Suusamyr si apre dall'altra parte. Sulla strada per Kyzyl-Oi, fermarsi a Kojomkul. Il villaggio ha un piccolo museo dedicato al forte che prende il nome. Chiedi di aprire ore prima di andare.",
          "Si trova a circa 25 km da Kojomkul a Kyzyl-Oi. Qui i pascoli aperti danno il via alla stretta gola del fiume Kekemeren. La guida della giornata copre circa 193 km. Lasciare il tempo prima di cena per camminare intorno al villaggio come la luce sera cattura i pendii rossi.",
          "Giorno 2. Chiedete ai vostri padroni di casa circa una breve passeggiata mattutina sopra il villaggio. La strada continua lungo la gola, poi si trasforma in valle del Giumgal. Si tratta di circa 164 km a Kochkor. Controllare la condizione delle sezioni non asfaltate prima di partire e mirare ad arrivare in luce del giorno.",
          "Giorno 3. Hai circa 194 km per guidare da Kochkor a Bishkek. Risparmiare la mattina per una visita alle donne che fanno shyrdaks, i tappetini in feltro fantasia. Chiedete ai vostri padroni di casa la notte prima se possono organizzare una visita.",
        ],
        photo: {
          ...village, alt: "Una casa di paese con cornici blu finestra e angoli fantasia",
          caption: "La prima notte in viaggio più breve è a Kyzyl-Oi. Chiedete ai vostri padroni di casa una foto del cancello in modo da poter riconoscere il cortile giusto.",
        },
      },
      {
        heading: "Cinque giorni con due notti a Song-Kul",
        map: highLake, mapLabel: "Song-Kul a Naryn via 33 Parrots Pass",
        paragraphs: [
          "Giorno 1. Guida da Bishkek a Kochkor per la notte. Riempi, compra i rifornimenti per le tue passeggiate e chiedi al tuo ospite di segnare l'approccio al campo su una mappa. Questo itinerario vi porta sulla riva sud.",
          "Giorno 2. Si trova a circa 78 km da Kochkor a Kalmak-Ashuu Pass, poi un altro 47 km al nostro pin lago. Prima di girare sulla strada della ghiaia, controllare se un veicolo ha fatto passare dal campo quel giorno. Mantenere strati caldi a portata di mano anche in luglio.",
          "Giorno 3. Rilassati. Organizza un giro mattutino attraverso i pascoli estivi e passare il pomeriggio a piedi vicino all'acqua. La sera, chiedi ai piloti come la discesa verso Naryn è andata quel giorno.",
        ],
      },
      {
        heading: "La discesa su 33 Parrots Pass",
        paragraphs: [
          "Giorno 4. Si trova a circa 30 km dal nostro pin lacustre a Teskey-Torpok, meglio conosciuto come 33 Parrots Pass. Un altro 85 km vi porta a Naryn. Anche con quella breve distanza, darei questa strada per tutto il giorno. Ritrovo del traffico in arrivo sulle curve strette può richiedere tempo.",
          "Se avete poca esperienza su piste strette di montagna, prenotate un autista locale che conosce la discesa. Se si sta assumendo un 4×4, verificare che il vostro accordo consente questo passaggio particolare. Per le fotografie, scegliere un pull-off con spazio per l'intero veicolo libero della strada.",
          "Giorno 5. Dopo una notte a Naryn, torna a Bishkek. A circa 314 km, questa è la più lunga auto del viaggio. Lascerei il volo fino al mattino seguente.",
        ],
      },
      {
        heading: "Se la discesa verso Naryn è chiusa",
        map: backViaKochkor, mapLabel: "Passo Kalmak-Ashuu in entrambe le direzioni",
        paragraphs: [
          "Se 33 Parrots è chiuso e hai confermato Kalmak-Ashuu è aperto, ripercorrere il vostro percorso a Kochkor il giorno quattro. Sposta la tua ultima notte da Naryn a Kochkor. Questo lascia circa 194 km a Bishkek il giorno cinque e porta il totale fino a 636 km.",
          "Se siete ancora a Kochkor e non potete confermare che sia la strada che il campo sono aperti, rimanere in città. La neve è possibile in montagna anche in estate. Controllare con le autorità stradali e i vostri ospiti prima di cambiare la rotta.",
        ],
      },
    ],
    tip: "Prima di prenotare una camera a Naryn, chiedere la scadenza di cancellazione. Impostare un promemoria per la mattina del giorno tre mentre sei ancora al lago e può parlare attraverso entrambe le strade con i vostri padroni di casa.",
    mapLabel: "Tre giorni via Kyzyl-Oi",
    relatedLabel: "Pianifica il tuo viaggio su strada",
  },
};
