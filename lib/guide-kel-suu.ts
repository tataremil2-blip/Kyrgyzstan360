import type { TravelGuide } from "./travel-guides";

export const kelSuuGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-24",
  sources: [{
    label: "Ministry of Natural Resources of the Kyrgyz Republic · Kel-Suu (17.01.2025, RU)",
    href: "https://mnr.gov.kg/en/posts/news/zapret-na-vezd-avtomobilei-k-ozeru-kel-suu-strogii-kontrol-za-ekologiceskoi-bezopasnostyu",
  }],
  inquiry: {
    ru: { label: "Спланировать поездку на Кёль-Суу", context: "Хочу поехать на Кёль-Суу с ночёвкой в Кок-Кие. Помогите оформить пропуск и организовать сопровождение к озеру." },
    en: { label: "Plan my trip to Kel-Suu", context: "I’d like to stay in Kok-Kiya and visit Kel-Suu. Can you help arrange a border permit and a guided visit to the lake?" },
    fr: { label: "Préparer mon voyage à Kel-Suu", context: "J’aimerais dormir à Kok-Kiya et découvrir le lac Kel-Suu. Pouvez-vous m’aider à obtenir le permis et à organiser une excursion accompagnée ?" },
    it: { label: "Organizza il mio viaggio a Kel-Suu", context: "Vorrei pernottare a Kok-Kiya e visitare il lago Kel-Suu. Puoi aiutarmi a ottenere il permesso e a organizzare un’escursione con accompagnatore?" },
  },
  slug: "kel-suu-kok-kiya",
  image: "/field/kel-suu-cliffs.webp",
  imagePosition: "50% 81%",
  map: "/map?place=kel-suu",
  related: "/tours/highland-loop",
  ru: {
    title: "Озеро Кёль-Суу — пропуск и путь от лагеря в Кок-Кие",
    category: "Горные озёра",
    description: "Как оформить пропуск и организовать сопровождение к озеру Кёль-Суу. Сколько идти от лагеря в Кок-Кие, сколько стоит поездка верхом и когда остаться на две ночи.",
    alt: "Отвесные скалы и их отражение в воде озера Кёль-Суу",
    lead: "С берега Кёль-Суу видно только до первого поворота. Ради того, что скрыто за скалами, я каждый раз советую оставить утро для лодки. Чтобы успеть без спешки, приезжайте в долину Кок-Кия накануне.",
    tableTitle: "Из лагеря в Кок-Кие к Кёль-Суу",
    rows: [
      ["Пешком", "Около 5 км в одну сторону. У соседних лагерей начало тропы может быть другим."],
      ["Верхом", "Ориентир — 50 USD с человека. Лошадь лучше заказать с вечера."],
      ["Подвоз по долине", "Около 150 USD за машину на группу только до разрешённого места высадки. Подвоз возможен, если организатор подтвердит проезд и точку встречи."],
    ],
    sections: [
      { heading: "Как оформить пропуск и кто вас сопроводит", paragraphs: [
        "Озеро Кёль-Суу находится в погранзоне. Для посещения нужны пропуск на каждого участника и сопровождение в рамках организованного тура. Подъезжать к озеру на машине запрещено. До берега добираются пешком или верхом.",
        "В наших турах я оформляю пропуска и организую сопровождение. Напишите мне минимум за две недели до выезда. В 2026–2027 годах оформление через меня стоит 40 евро с человека. Уточните, включена ли эта сумма в стоимость вашего тура.",
        "Сверьте даты и район в готовом пропуске, возьмите оригинал паспорта. Попросите хозяев юрты или гостевого дома прислать точку встречи. Метка озера на карте и въезд в лагерь находятся в разных местах.",
      ] },
      { heading: "Что спросить у хозяев вечером",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Каменистые склоны перед выходом к Кёль-Суу",
          caption: "С тропы видны скалы, а само озеро ещё прячется за ними.",
        },
        paragraphs: [
        "Оставьте машину в долине. Вечером спросите у хозяев, во сколько подают завтрак, когда будут готовы лошади и где вас встретит сопровождающий. Узнайте, выйдут ли на воду лодки. Это зависит от погоды и уровня воды.",
        "Поездка верхом для троих обойдётся примерно в 150 USD, для четверых — в 200 USD. Если организатор подтвердил подвоз по разрешённой части дороги, уточните, сколько дальше идти до озера, сколько мест в машине и входят ли в цену ожидание и обратный путь. Лодку учтите отдельно, если её нет в программе.",
      ] },
      { heading: "Одна ночь или две?", paragraphs: [
        "В поездке с ночёвкой в Кок-Кие мы выезжаем к озеру рано утром. К обеду возвращаемся к вещам, затем едем в Нарын. На этот переезд у нас отведено около семи часов. По карте до города всего 142 км, но именно этот отрезок часто недооценивают.",
        "Если хочется пройти оба отрезка пешком и подольше побыть на воде, я бы забронировал вторую ночь. Тогда и лодку можно дождаться без оглядки на часы, и в Нарын выехать с утра.",
      ] },
    ],
    tip: "Сохраните на телефоне две точки — свою юрту и место встречи с сопровождающим. Если договорились о подвозе, отдельно отметьте, где разрешено сесть в машину на обратном пути.",
    mapLabel: "Кёль-Суу на карте",
    relatedLabel: "Маршрут с ночёвкой в Кок-Кие",
  },
  en: {
    title: "Kel-Suu Lake from Kok-Kiya | Border permit and trail",
    category: "Mountain lakes",
    description: "Find out how to arrange a border permit and guided visit to Kel-Suu Lake. Plan the 5 km walk from our Kok-Kiya camp, horse hire and the drive back to Naryn.",
    alt: "Sheer cliffs reflected in the water of Kel-Suu Lake",
    lead: "From the shore of Kel-Suu you can see only as far as the first bend. I like to keep a morning free for a boat ride to see what lies around that corner. That’s why we sleep in the Kok-Kiya Valley the night before.",
    tableTitle: "Getting to the lake from our camp",
    rows: [
      ["On foot", "About 5 km each way. The trail can start farther away if you stay at a different camp."],
      ["On horseback", "Allow around USD 50 per person. Reserve horses the evening before."],
      ["Optional valley transfer", "About USD 150 per vehicle for the group to an authorised drop-off point only. Check that your organiser has confirmed access and the pickup point."],
    ],
    sections: [
      { heading: "How to arrange a permit and a guided visit", paragraphs: [
        "Kel-Suu lies in a border zone. Every visitor needs a permit and must be accompanied as part of an organised tour. Vehicles cannot drive to the lake. You reach the shore on foot or on horseback.",
        "I arrange the permits and a guide for our trips. Get in touch at least two weeks before departure. My permit service costs €40 per person for 2026–27. If you’ve booked a tour, check whether the fee is included.",
        "Check the dates and area on the issued permit and pack your original passport. Ask the yurt camp or guesthouse to send a pin for the meeting point. The lake pin won’t take you to your accommodation.",
      ] },
      { heading: "What to ask over dinner",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Rocky slopes on the approach to Kel-Suu",
          caption: "The cliffs come into view long before you can see the lake.",
        },
        paragraphs: [
        "Leave your car in the valley. Ask your hosts when breakfast starts, when the horses will be ready and where you’ll meet your guide. Check whether boats are likely to run. That depends on the weather and water level.",
        "Allow about USD 150 for three riders or USD 200 for four. If your organiser confirms a transfer on a permitted stretch of road, ask how far you’ll still need to walk, how many seats are available and whether the quote covers waiting time and the return journey. Budget separately for the boat ride unless it’s included in your tour.",
      ] },
      { heading: "One night or two?", paragraphs: [
        "When we stay in Kok-Kiya we set out early, get back to camp by lunch and then leave for Naryn. We set aside about seven hours for that drive. The map shows just 142 km, which makes this one of the easiest legs to underestimate.",
        "If you want to walk both ways and spend a while on the water, I’d book a second night in Kok-Kiya. You can wait for a boat without watching the clock and start the drive to Naryn the next morning.",
      ] },
    ],
    tip: "Save the location of your yurt and your meeting point with the guide on your phone. If you’ve arranged a transfer, mark the authorised pickup point for the way back too.",
    mapLabel: "Find Kel-Suu on the map",
    relatedLabel: "See the loop via Kok-Kiya",
  },
  fr: {
    title: "Lac Kel-Suu depuis Kok-Kiya | Permis et randonnée",
    category: "Lacs de montagne",
    description: "Comment obtenir le permis et organiser une visite accompagnée au lac Kel-Suu ? Prévoyez la marche de 5 km depuis notre camp à Kok-Kiya ou le trajet à cheval.",
    alt: "Des falaises sombres se reflètent dans l’eau du lac Kel-Suu",
    lead: "Depuis la rive, le lac Kel-Suu disparaît derrière les premières falaises. Pour voir ce qui se cache au-delà, je réserve la matinée à une balade en bateau. Nous passons donc la nuit précédente dans la vallée de Kok-Kiya.",
    tableTitle: "De notre camp de Kok-Kiya au lac",
    rows: [
      ["À pied", "Environ 5 km à l’aller et autant au retour. Le trajet peut être plus long depuis un autre camp."],
      ["À cheval", "Comptez environ 50 USD par personne. Réservez les chevaux la veille."],
      ["Transfert en option", "Environ 150 USD par véhicule pour le groupe, jusqu’au point de dépose autorisé. Le transfert dépend de la confirmation du trajet et du lieu de rendez-vous par l’organisateur."],
    ],
    sections: [
      { heading: "Comment obtenir le permis et organiser la visite ?", paragraphs: [
        "Le lac Kel-Suu se trouve en zone frontalière. Chaque voyageur doit avoir un permis et participer à une excursion organisée avec un accompagnateur. L’accès au lac en voiture est interdit. On rejoint la rive à pied ou à cheval.",
        "Pour nos circuits, je m’occupe des permis et de l’accompagnement. Contactez-moi au moins deux semaines avant le départ. En 2026 et 2027, je facture 40 € par personne pour les démarches liées au permis. Si vous avez réservé un circuit, vérifiez si ces frais sont compris.",
        "Vérifiez les dates et la zone indiquées sur le permis et emportez l’original de votre passeport. Demandez au camp de yourtes ou à la maison d’hôtes de vous envoyer les coordonnées du rendez-vous. Le repère du lac sur la carte ne vous mènera pas à votre hébergement.",
      ] },
      { heading: "Les questions à poser à vos hôtes la veille",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Les versants rocheux sur le chemin de Kel-Suu",
          caption: "On aperçoit les falaises bien avant de voir le lac.",
        },
        paragraphs: [
        "Laissez votre voiture dans la vallée. Demandez à vos hôtes à quelle heure ils servent le petit déjeuner, quand les chevaux seront prêts et où retrouver votre accompagnateur. Renseignez-vous aussi sur les sorties en bateau, qui dépendent de la météo et du niveau de l’eau.",
        "À cheval, comptez environ 150 USD pour trois personnes et 200 USD pour quatre. Si l’organisateur confirme un transfert sur une portion de piste autorisée, demandez quelle distance il restera à parcourir à pied et combien de places sont disponibles. Vérifiez si le tarif comprend l’attente et le retour. Prévoyez le prix de la sortie en bateau si elle ne fait pas partie du circuit.",
      ] },
      { heading: "Une nuit ou deux à Kok-Kiya ?", paragraphs: [
        "Quand on ne passe qu’une nuit dans la vallée, on part tôt pour le lac et on revient au camp pour le déjeuner avant de prendre la route de Naryn. Les 142 km affichés sur la carte peuvent être trompeurs. Je prévois environ sept heures pour ce trajet.",
        "Si vous voulez faire l’aller-retour à pied et profiter du lac en bateau, je vous conseille une deuxième nuit à Kok-Kiya. Vous pourrez attendre le bateau sans regarder votre montre et partir pour Naryn le lendemain matin.",
      ] },
    ],
    tip: "Enregistrez sur votre téléphone l’emplacement de la yourte et le lieu de rendez-vous avec votre accompagnateur. Si vous avez réservé un transfert, ajoutez le point de prise en charge autorisé pour le retour.",
    mapLabel: "Voir Kel-Suu sur la carte",
    relatedLabel: "Voir le circuit qui passe par Kok-Kiya",
  },
  it: {
    title: "Lago Kel-Suu da Kok-Kiya | Permesso ed escursione",
    category: "Laghi di montagna",
    description: "Come ottenere il permesso e organizzare una visita con accompagnatore al lago Kel-Suu. Dal nostro campo a Kok-Kiya puoi percorrere i 5 km a piedi o a cavallo.",
    alt: "Le pareti rocciose a picco sul lago Kel-Suu si riflettono nell’acqua",
    lead: "Dalla riva di Kel-Suu lo sguardo si ferma alla prima ansa del lago. Per scoprire cosa c’è oltre le pareti di roccia, mi tengo libera la mattina per un giro in barca. Ecco perché la sera prima dormiamo nella valle di Kok-Kiya.",
    tableTitle: "Dal nostro campo a Kok-Kiya al lago",
    rows: [
      ["A piedi", "Circa 5 km all’andata e altrettanti al ritorno. Da altri campi il percorso può essere più lungo."],
      ["A cavallo", "Calcola circa 50 USD a persona. Prenota i cavalli la sera prima."],
      ["Trasferimento facoltativo", "Circa 150 USD a veicolo per il gruppo, solo fino al punto di discesa autorizzato. Occorre la conferma dell’organizzatore per il tragitto e il punto di ritrovo."],
    ],
    sections: [
      { heading: "Come ottenere il permesso e organizzare la visita", paragraphs: [
        "Il lago Kel-Suu si trova in una zona di confine. Ogni visitatore deve avere un permesso e partecipare a un’escursione organizzata con un accompagnatore. È vietato raggiungere il lago in auto. Si arriva alla riva a piedi o a cavallo.",
        "Per i nostri viaggi mi occupo dei permessi e organizzo l’accompagnamento. Contattami almeno due settimane prima della partenza. Nel 2026 e nel 2027 il servizio per il rilascio del permesso costa 40 € a persona. Se hai prenotato un tour, verifica se la quota è inclusa.",
        "Verifica le date e la zona riportate sul permesso e porta con te il passaporto in originale. Chiedi al campo di yurte o alla pensione di inviarti la posizione del punto di ritrovo. Le coordinate del lago non ti porteranno al tuo alloggio.",
      ] },
      { heading: "Cosa chiedere a chi ti ospita la sera prima",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Versanti rocciosi lungo il percorso verso Kel-Suu",
          caption: "Le pareti di roccia si vedono molto prima di scorgere il lago.",
        },
        paragraphs: [
        "Lascia l’auto nella valle. Chiedi a chi ti ospita a che ora si fa colazione, quando saranno pronti i cavalli e dove incontrerai l’accompagnatore. Informati anche sulle uscite in barca, che dipendono dal meteo e dal livello dell’acqua.",
        "Per il tragitto a cavallo calcola circa 150 USD in tre o 200 USD in quattro. Se l’organizzatore conferma il trasferimento su un tratto di strada autorizzato, chiedi quanto resta da percorrere a piedi e quanti posti ci sono a bordo. Verifica se il prezzo comprende l’attesa e il ritorno. Prevedi una spesa a parte per la barca se il giro sul lago non è incluso nel tour.",
      ] },
      { heading: "Una o due notti a Kok-Kiya?", paragraphs: [
        "Quando dormiamo nella valle una sola notte partiamo presto per il lago, rientriamo al campo per pranzo e poi ripartiamo per Naryn. I 142 km indicati sulla mappa possono trarre in inganno. Per questo tratto in auto calcolo circa sette ore.",
        "Se vuoi fare sia l’andata che il ritorno a piedi e goderti un giro in barca, ti consiglio una seconda notte a Kok-Kiya. Puoi aspettare la barca senza guardare l’orologio e ripartire per Naryn il mattino seguente.",
      ] },
    ],
    tip: "Salva sul telefono la posizione della yurta e il punto d’incontro con l’accompagnatore. Se hai prenotato un trasferimento, segna anche il punto di ritrovo autorizzato per il rientro.",
    mapLabel: "Trova Kel-Suu sulla mappa",
    relatedLabel: "Vedi l’itinerario che passa per Kok-Kiya",
  },
};
