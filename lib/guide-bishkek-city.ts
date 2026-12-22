import type { TravelGuide } from "./travel-guides";

const museum = {
  src: "/map-photos/159625215.jpg",
  credit: {
    name: "Vilya Shoni",
    url: "https://commons.wikimedia.org/wiki/File:Kyrgyz_State_Historical_Museum,_Ala_Too_Square,_Bishkek,_Kyrgyzstan.jpg",
    license: "CC BY 4.0", terms: "https://creativecommons.org/licenses/by/4.0/",
  },
};

export const cityGuide: TravelGuide = {
  slug: "bishkek-one-day-itinerary",
  published: "2026-12-20", updated: "2026-12-20",
  image: "/map-photos/198536672.jpg",
  credit: { name: "litt26", url: "https://commons.wikimedia.org/wiki/File:Ala-Too_Square_(7487412386).jpg",
    license: "CC0", terms: "https://creativecommons.org/publicdomain/zero/1.0/" },
  map: "/map?place=bishkek",
  related: "/road-trip-planner",
  inquiry: {
    ru: { label: "Добавить день в Бишкеке", context: "Хочу провести день в Бишкеке до выезда в горы. Помогите совместить прогулку по центру с началом поездки." },
    en: { label: "Add a day in Bishkek", context: "I’d like a day in Bishkek before heading into the mountains. Help me fit a city walk around our arrival and the start of the trip." }, fr: { label: "Ajouter une journée à Bichkek", context: "J’aimerais une journée à Bichkek avant de me diriger vers les montagnes. Aidez-moi à faire une promenade dans une ville autour de notre arrivée et le début du voyage." }, it: { label: "Aggiungi un giorno in Bishkek", context: "Vorrei una giornata a Bishkek prima di dirigermi in montagna. Aiutami a adattare una passeggiata in città intorno al nostro arrivo e l'inizio del viaggio." },
  },
  sources: [
    { label: "Visit Silk Road · Ala-Too", href: "https://visitsilkroad.org/destination/ala-too-square/" },
    { label: "Бишкек · Oak Park", href: "https://www.bishkek.gov.kg/ru/post/19210" },
  ],
  ru: {
    title: "Что посмотреть в Бишкеке за один день пешком",
    category: "Прогулка по городу",
    description: "От площади Ала-Тоо через Дубовый парк на бульвар Эркиндик. План для первого дня в Бишкеке и короткий вариант на два часа в центре.",
    alt: "Площадь Ала-Тоо в центре Бишкека",
    lead: "Если вы прилетели рано утром, оставьте багаж в гостинице и начните с площади Ала-Тоо. В нескольких минутах от открытой площади уже можно идти в тени дубов и разглядывать в траве каменные скульптуры. До обеда успеете обойти центр без машины.",
    tableTitle: "Сколько времени оставить",
    rows: [
      ["Два часа в центре", "Ала-Тоо, Дубовый парк и начало бульвара Эркиндик."],
      ["До обеда", "Добавьте Исторический музей или пройдите через Старую площадь."],
      ["Целый день", "После обеда пройдите по Эркиндик и вернитесь к площади в вечернем свете."],
    ],
    sections: [
      { heading: "Утро на площади Ала-Тоо", paragraphs: [
        "Договоритесь о встрече у памятника Манасу. Слов «на площади» маловато, особенно когда группа подходит с разных сторон проспекта Чуй. Рядом видны флагшток и здание Национального исторического музея.",
        "В ясное утро посмотрите на юг, в сторону гор. Этот ориентир пригодится и дальше. Если хотите зайти в музей, заранее уточните часы работы на вашу дату и оставьте в запасе час или полтора.",
      ], photo: { ...museum, alt: "Здание исторического музея на площади Ала-Тоо", caption: "От музея удобно продолжить прогулку через Старую площадь." } },
      { heading: "Старая площадь и Дубовый парк", paragraphs: [
        "Обогните музей в сторону Старой площади, затем поверните на восток к Дубовому парку. В навигаторе ищите также парк имени Чингиза Айтматова. Если времени мало, идите сразу от Ала-Тоо к парку.",
        "Сверните с главной аллеи. Между деревьями разбросаны работы из известняка и доломита. Музей скульптуры под открытым небом появился здесь в 1984 году. С детьми можно выбрать по одной фигуре и попробовать угадать, что изобразил автор.",
      ] },
      { heading: "Обед и прогулка по Эркиндик", paragraphs: [
        "От парка идите на юг по бульвару Эркиндик. По пути сверните к кафе на одной из поперечных улиц. Для первого знакомства с местной кухней я бы взял манты или лагман и оставил время на чай.",
        "Если вы в городе всего пару часов, здесь удобно закончить прогулку. Если впереди весь вечер, вернитесь по другой стороне бульвара. К закату на Ала-Тоо будет совсем другой свет.",
      ] },
      { heading: "Что оставить на следующее утро", paragraphs: [
        "Перед поездкой в горы уточните, откуда вас заберут. Удобнее отправить водителю точку у входа в гостиницу, особенно если машина будет с багажом. Время трансфера до аэропорта считайте отдельно от прогулки.",
        "На ещё один свободный день я бы выбрал Ала-Арчу. На карте откроется автомобильная часть пути из Бишкека и обратно. На прогулку вдоль реки оставьте отдельное время.",
      ], map: "/map?stops=bishkek,alaarcha,bishkek", mapLabel: "Посмотреть дорогу до Ала-Арчи" },
    ],
    tip: "Сфотографируйте вид на площадь с одного и того же места утром и вечером. На второй фотографии часто замечаешь детали фасадов, мимо которых прошёл в первый раз.",
    mapLabel: "Бишкек на карте", relatedLabel: "Куда дальше на машине",
  },
  en: {
    title: "One day in Bishkek on foot",
    category: "City walk",
    description: "Walk from Ala-Too Square to Oak Park and Erkindik Boulevard. A first day in Bishkek with a shorter option for two hours in the city centre.",
    alt: "Ala-Too Square in central Bishkek",
    lead: "On an early arrival, leave your bags at the hotel and head to Ala-Too Square. A few minutes from the open expanse of the square, you’ll be looking for stone sculptures among the oaks. You can walk the centre by lunchtime.",
    tableTitle: "How much time do you have?",
    rows: [
      ["Two hours downtown", "Ala-Too Square, Oak Park and the start of Erkindik Boulevard."],
      ["A morning", "Add the History Museum or a detour through Old Square."],
      ["A full day", "Walk down Erkindik after lunch and return to the square in the evening light."],
    ],
    sections: [
      { heading: "Start at Ala-Too Square", paragraphs: [
        "Meet by the statue of Manas. The square is big enough to lose each other if you arrive from different sides of Chuy Avenue. Look for the flagpole and the National History Museum nearby.",
        "On a clear morning, look south towards the mountains. They’ll help you get your bearings later. To see the museum, check opening hours for your date and set aside an hour to an hour and a half.",
      ], photo: { ...museum, alt: "History Museum building on Ala-Too Square", caption: "From the museum you can continue on foot to Old Square." } },
      { heading: "Old Square and Oak Park", paragraphs: [
        "Walk around the museum towards Old Square, then head east for Oak Park. It may appear on your map as Chinghiz Aitmatov Park. Short on time? Head straight to the park from Ala-Too.",
        "Step off the main avenue to find limestone and dolomite sculptures scattered between the trees. The open-air museum opened in 1984. With children, try picking a sculpture each and guessing what the artist saw in the stone.",
      ] },
      { heading: "Lunch and a walk along Erkindik", paragraphs: [
        "From the park head south along Erkindik Boulevard. Look down the side streets for a café. For a first taste of Bishkek I’d order manti, steamed dumplings, or a bowl of lagman noodles and leave time for tea.",
        "If you have just two hours in town, this is a good place to finish. With a free evening, return along the other side of the boulevard. The square looks quite different at sunset.",
      ] },
      { heading: "Leave the mountains for tomorrow", paragraphs: [
        "Before heading out of town, confirm the pickup point. Send your driver a pin for the hotel entrance, especially if you have luggage to load. Allow separate time for any airport transfers.",
        "With another day free I’d head to Ala-Archa. The map shows the drive from Bishkek and back. Set aside extra time for the riverside walk.",
      ], map: "/map?stops=bishkek,alaarcha,bishkek", mapLabel: "See the drive to Ala-Archa" },
    ],
    tip: "Take a picture of the square from the same spot in the morning and evening. The second shot often reveals details on the buildings you walked right past the first time.",
    mapLabel: "Find Bishkek on the map", relatedLabel: "Plan your next drive",
  },
  fr: {
    title: "Bichkek à pied en une journée",
    category: "Marche en ville",
    description: "Marchez de la place Ala-Too à Oak Park et boulevard Erkindik. Un premier jour à Bichkek avec une option plus courte pendant deux heures dans le centre-ville.",
    alt: "Place Ala-Too dans le centre de Bichkek",
    lead: "À l’arrivée, laissez vos bagages à l’hôtel et rendez-vous sur la place Ala-Too. A quelques minutes de l’étendue ouverte de la place, vous serez à la recherche de sculptures en pierre parmi les chênes. Vous pourrez vous promener au centre-ville avant le déjeuner.",
    tableTitle: "Combien de temps avez-vous ?",
    rows: [
      ["Deux heures en ville", "Place Ala-Too, Oak Park et le départ du boulevard Erkindik."],
      ["Une matinée", "Ajoutez le Musée d’histoire ou un détour à travers la vieille place."],
      ["Une journée complète", "Marcher vers le bas Erkindik après le déjeuner et revenir à la place dans la lumière du soir."],
    ],
    sections: [
      { heading: "Commencez par Ala-Too Square", paragraphs: [
        "Rendez-vous à la statue de Manas. La place est assez grande pour se perdre l’un l’autre si vous arrivez de différents côtés de Chuy Avenue. Recherchez le mât et le Musée national d’histoire à proximité.",
        "Par un matin clair, regardez vers le sud vers les montagnes. Ils t'aideront à prendre tes repères plus tard. Pour voir le musée, vérifiez les heures d’ouverture de votre rendez-vous et réservez une heure à une heure et demie.",
      ], photo: { ...museum, alt: "Musée d’histoire sur la place Ala-Too", caption: "Du musée, vous pouvez continuer à pied jusqu’à Old Square." } },
      { heading: "Old Square et Oak Park", paragraphs: [
        "Marchez autour du musée vers Old Square, puis dirigez-vous vers l’est vers Oak Park. Il peut apparaître sur votre carte comme Parc Chinghiz Aitmatov. - C’est court ? Allez directement au parc depuis Ala-Too.",
        "Déplacez-vous de l’avenue principale pour trouver des sculptures de calcaire et de dolomite éparpillées entre les arbres. Le musée en plein air a ouvert ses portes en 1984. Avec les enfants, essayez de choisir une sculpture chacun et de deviner ce que l’artiste a vu dans la pierre.",
      ] },
      { heading: "Déjeuner et promenade le long de l’Erkindik", paragraphs: [
        "Depuis le parc, direction sud, le long du boulevard Erkindik. Regardez dans les rues pour un café. Pour un premier goût de Bichkek I.D. commande manti, boulettes à la vapeur, ou un bol de nouilles lagman et laisser le temps pour le thé.",
        "Si vous avez seulement deux heures en ville, c’est un bon endroit pour finir. Avec une soirée libre, revenez de l’autre côté du boulevard. La place semble assez différente au coucher du soleil.",
      ] },
      { heading: "Laissez les montagnes pour demain", paragraphs: [
        "Avant de partir, confirmez le point de retrait. Envoyez à votre chauffeur une épingle pour l’entrée de l’hôtel, surtout si vous avez des bagages à charger. Prévoir un temps séparé pour tout transfert d’aéroport.",
        "Avec un autre jour libre I, vous allez à Ala-Archa. La carte montre le lecteur de Bichkek et de retour. Réservez un temps supplémentaire pour la promenade au bord de la rivière.",
      ], map: "/map?stops=bishkek,alaarcha,bishkek", mapLabel: "Voir le trajet vers Ala-Archa" },
    ],
    tip: "Prenez une photo de la place du même endroit le matin et le soir. Le deuxième coup révèle souvent des détails sur les bâtiments que vous avez marché juste après la première fois.",
    mapLabel: "Trouvez Bichkek sur la carte", relatedLabel: "Préparer votre prochaine étape",
  },
  it: {
    title: "Un giorno a Bishkek a piedi",
    category: "Passeggiata in città",
    description: "A piedi da Ala-Too Square a Oak Park e Erkindik Boulevard. Un primo giorno a Bishkek con una scelta più breve per due ore nel centro della città.",
    alt: "Piazza Ala-Too nel centro di Bishkek",
    lead: "All'arrivo anticipato, lasciate le valigie in hotel e dirigetevi verso Ala-Too Square. A pochi minuti dalla distesa aperta della piazza, sarete alla ricerca di sculture in pietra tra le querce. Potrete camminare per il centro durante il pranzo.",
    tableTitle: "Quanto tempo hai?",
    rows: [
      ["Due ore in centro", "Ala-Too Square, Oak Park e l'inizio di Erkindik Boulevard."],
      ["Una mattina", "Aggiungere il Museo di Storia o una deviazione attraverso Piazza Vecchia."],
      ["Una giornata piena", "Scendete lungo Erkindik dopo pranzo e tornate alla piazza alla luce della sera."],
    ],
    sections: [
      { heading: "Iniziare a Ala-Too Square", paragraphs: [
        "Vi presentiamo la statua di Manas. La piazza è abbastanza grande da perdersi a vicenda se si arriva da diversi lati di Chuy Avenue. Cercate il palo di punta e il Museo Nazionale di Storia nelle vicinanze.",
        "In una mattinata limpida, guarda a sud verso le montagne. Ti aiuteranno a ottenere i tuoi cuscinetti più tardi. Per vedere il museo, controllare gli orari di apertura per la data e mettere da parte un'ora a un'ora e mezza.",
      ], photo: { ...museum, alt: "Palazzo del Museo di Storia su Ala-Too Square", caption: "Dal museo si può proseguire a piedi fino a Piazza Vecchia." } },
      { heading: "Piazza Vecchia e Parco di quercia", paragraphs: [
        "Passeggiata per il museo verso Piazza Vecchia, poi dirigetevi verso est per Oak Park. Può apparire sulla tua mappa come Chinghiz Aitmatov Park. Breve in tempo? Proseguire dritto al parco da Ala-Too.",
        "Scendi dal viale principale per trovare sculture calcaree e dolomitiche sparse tra gli alberi. Il museo a cielo aperto è stato inaugurato nel 1984. Con i bambini, prova a scegliere una scultura ciascuno e indovinando cosa l'artista ha visto nella pietra.",
      ] },
      { heading: "Pranzo e una passeggiata lungo Erkindik", paragraphs: [
        "Dal parco si dirige verso sud lungo Erkindik Boulevard. Guarda le strade laterali per un caffè. Per un primo assaggio di Bishkek ordinerei manti, gnocchi a vapore, o una ciotola di spaghetti lagman e lasciare il tempo per il tè.",
        "Se hai solo due ore in città, questo è un buon posto per finire. Con una serata libera, tornate dall'altra parte del viale. La piazza sembra molto diversa al tramonto.",
      ] },
      { heading: "Lasciare le montagne per domani", paragraphs: [
        "Prima di uscire dalla città, confermare il punto di pick-up. Invia al tuo autista un perno per l'ingresso dell'hotel, soprattutto se hai bagagli da caricare. Consentire tempo separato per qualsiasi trasferimento aeroportuale.",
        "Con un altro giorno libero mi dirigerei ad Ala-Archa. La mappa mostra il drive da Bishkek e ritorno. Da parte il tempo supplementare per la passeggiata lungo il fiume.",
      ], map: "/map?stops=bishkek,alaarcha,bishkek", mapLabel: "Vedi il viaggio a Ala-Archa" },
    ],
    tip: "Fate una foto della piazza dallo stesso posto al mattino e alla sera. Il secondo colpo rivela spesso dettagli sugli edifici che hai camminato proprio oltre la prima volta.",
    mapLabel: "Trova Bishkek sulla mappa", relatedLabel: "Pianifica il prossimo drive",
  },
};
