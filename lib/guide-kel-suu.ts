import type { TravelGuide } from "./travel-guides";

export const kelSuuGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Спланировать поездку на Кёль-Суу", context: "Хочу поехать на Кёль-Суу с ночёвкой в Кок-Кие. Подскажите, как организовать пропуск и дорогу к озеру." },
    en: { label: "Plan my trip to Kel-Suu", context: "I’d like to visit Kel-Suu and stay in Kok-Kiya. Please advise on permits and getting to the lake." }, fr: { label: "Prévoyez mon voyage à Kel-Suu", context: "J’aimerais visiter Kel-Suu et rester à Kok-Kiya. Veuillez donner des conseils sur les permis et aller au lac." }, it: { label: "Organizza il mio viaggio a Kel-Suu", context: "Vorrei visitare Kel-Suu e rimanere a Kok-Kiya. Si prega di consigliare su permessi e arrivare al lago." },
  },
  slug: "kel-suu-kok-kiya",
  image: "/field/kel-suu-cliffs.webp",
  imagePosition: "50% 81%",
  map: "/map?place=kel-suu",
  related: "/tours/highland-loop",
  ru: {
    title: "Как добраться до Кёль-Суу и где ночевать в Кок-Кие",
    category: "Горные озёра",
    description: "Сколько идти от лагеря к озеру Кёль-Суу, во сколько обойдутся лошади и когда лучше остаться в Кок-Кие ещё на одну ночь перед дорогой в Нарын.",
    alt: "Отвесные скалы и их отражение в воде озера Кёль-Суу",
    lead: "С берега Кёль-Суу видно только до первого поворота. Ради того, что скрыто за скалами, я каждый раз советую оставить утро для лодки. Чтобы успеть без спешки, приезжайте в долину Кок-Кия накануне.",
    tableTitle: "От нашего лагеря до озера",
    rows: [
      ["Пешком", "Около 5 км в одну сторону. У соседних лагерей начало тропы может быть другим."],
      ["Верхом", "Ориентир — 50 USD с человека. Лошадь лучше заказать с вечера."],
      ["На местном транспорте", "Около 150 USD за машину на группу до места высадки. Уточните число мест и условия обратной поездки."],
    ],
    sections: [
      { heading: "Что сделать до поездки", paragraphs: [
        "Кёль-Суу находится в погранзоне. Для нашей поездки мы оформляем пропуск каждому участнику и организуем сопровождение. Напишите мне минимум за две недели до выезда. В 2026–2027 годах оформление через меня стоит 40 евро с человека. Если едете в составе тура, проверьте, входит ли эта сумма в стоимость.",
        "Сверьте даты и район в готовом пропуске, возьмите оригинал паспорта. Попросите хозяев юрты или гостевого дома прислать точку встречи. Метка озера на карте и въезд в лагерь находятся в разных местах.",
      ] },
      { heading: "Что спросить у хозяев вечером",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Каменистые склоны перед выходом к Кёль-Суу",
          caption: "С тропы видны скалы, а само озеро ещё прячется за ними.",
        },
        paragraphs: [
        "Оставьте машину в долине и пройдитесь до начала тропы. Спросите, во сколько подают завтрак, когда можно выехать верхом, где встречают пассажиров на обратном пути и можно ли будет выйти на воду. Катера ходят только при подходящей погоде и уровне воды.",
        "Для троих лошади и машина обойдутся примерно в одинаковую сумму. Для четверых разница уже около 50 долларов в пользу машины, если все помещаются. Уточните на месте, включены ли ожидание и обратная дорога. Если прогулка на катере не входит в программу, заложите на неё деньги отдельно.",
      ] },
      { heading: "Одна ночь или две?", paragraphs: [
        "В поездке с ночёвкой в Кок-Кие мы выезжаем к озеру рано утром. К обеду возвращаемся к вещам, затем едем в Нарын. На этот переезд у нас отведено около семи часов. По карте до города всего 142 км, но именно этот отрезок часто недооценивают.",
        "Если хочется пройти оба отрезка пешком и подольше побыть на воде, я бы забронировал вторую ночь. Тогда и лодку можно дождаться без оглядки на часы, и в Нарын выехать с утра.",
      ] },
    ],
    tip: "Сохраните на телефоне две точки — свою юрту и место встречи с водителем. Утром в долине будет гораздо проще договориться, куда возвращаться после прогулки.",
    mapLabel: "Кёль-Суу на карте",
    relatedLabel: "Маршрут с ночёвкой в Кок-Кие",
  },
  en: {
    title: "How to reach Kel-Suu Lake from Kok-Kiya",
    category: "Mountain lakes",
    description: "Plan a night in Kok-Kiya, compare walking, riding and local transfers to Kel-Suu Lake, and decide whether to stay a second night before driving to Naryn.",
    alt: "Sheer cliffs reflected in the water of Kel-Suu Lake",
    lead: "From the shore of Kel-Suu you can see only as far as the first bend. I like to keep a morning free for a boat ride to see what lies around that corner. That’s why we sleep in the Kok-Kiya Valley the night before.",
    tableTitle: "Getting to the lake from our camp",
    rows: [
      ["On foot", "About 5 km each way. The trail can start farther away if you stay at a different camp."],
      ["On horseback", "Allow around USD 50 per person. Reserve horses the evening before."],
      ["Local transfer", "Around USD 150 for the group to the drop-off point. Check seating capacity and the return arrangements."],
    ],
    sections: [
      { heading: "Before you travel", paragraphs: [
        "Kel-Suu lies in a border zone. On our trips we arrange a permit for each traveller and organise an escort. Get in touch at least two weeks before departure. My permit service costs €40 per person for 2026–27. If you’ve booked a tour, check whether the fee is included.",
        "Check the dates and area on the issued permit and pack your original passport. Ask the yurt camp or guesthouse to send a pin for the meeting point. The lake pin won’t take you to your accommodation.",
      ] },
      { heading: "What to ask over dinner",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Rocky slopes on the approach to Kel-Suu",
          caption: "The cliffs come into view long before you can see the lake.",
        },
        paragraphs: [
        "Leave your car in the valley and walk over to the trailhead. Ask your hosts about breakfast, when the horses will be ready, the return pickup point and whether boats are likely to run. Boat trips depend on weather and water levels.",
        "For three people, the horse ride and a vehicle work out about the same. For four, a vehicle could save the group around USD 50 if everyone fits. Check whether the quote includes waiting time and the return journey. Budget separately for a boat ride unless it’s part of your package.",
      ] },
      { heading: "One night or two?", paragraphs: [
        "When we stay in Kok-Kiya we set out early, get back to camp by lunch and then leave for Naryn. We set aside about seven hours for that drive. The map shows just 142 km, which makes this one of the easiest legs to underestimate.",
        "If you want to walk both ways and spend a while on the water, I’d book a second night in Kok-Kiya. You can wait for a boat without watching the clock and start the drive to Naryn the next morning.",
      ] },
    ],
    tip: "Save two pins on your phone, one for your yurt and one for the pickup point. It’s much easier to agree on where to meet after the walk when you can point to both.",
    mapLabel: "Find Kel-Suu on the map",
    relatedLabel: "See the loop via Kok-Kiya",
  },
  fr: {
    title: "Comment rejoindre le lac Kel-Suu depuis Kok-Kiya",
    category: "Lacs de montagne",
    description: "À pied, à cheval ou en véhicule depuis Kok-Kiya ? Comparez les trajets vers Kel-Suu et décidez si une deuxième nuit dans la vallée vaut la peine avant Naryn.",
    alt: "Des falaises sombres se reflètent dans l’eau du lac Kel-Suu",
    lead: "Depuis la rive de Kel-Suu, on ne voit que le premier coude du lac. J’aime garder une matinée pour prendre un bateau et découvrir ce que cachent les falaises. C’est pour cela que nous dormons la veille dans la vallée de Kok-Kiya.",
    tableTitle: "Du camp au lac",
    rows: [
      ["À pied", "Environ 5 km à l’aller et autant au retour. Le trajet peut être plus long depuis un autre camp."],
      ["À cheval", "Comptez environ 50 USD par personne. Réservez les chevaux la veille."],
      ["Transfert local", "Environ 150 USD pour le groupe jusqu’au point de dépose. Vérifiez le nombre de places et les modalités du retour."],
    ],
    sections: [
      { heading: "Avant le départ", paragraphs: [
        "Kel-Suu se trouve en zone frontalière. Pour nos voyages, nous nous chargeons du permis de chaque voyageur et organisons l’accompagnement sur place. Contactez-moi au moins deux semaines avant le départ. En 2026 et 2027, je facture 40 € par personne pour les démarches liées au permis. Si vous avez réservé un circuit, vérifiez si ces frais sont compris.",
        "Vérifiez les dates et la zone indiquées sur le permis et emportez l’original de votre passeport. Demandez au camp de yourtes ou à la maison d’hôtes de vous envoyer les coordonnées du rendez-vous. Le repère du lac sur la carte ne vous mènera pas à votre hébergement.",
      ] },
      { heading: "Les questions à poser à vos hôtes la veille",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Les versants rocheux sur le chemin de Kel-Suu",
          caption: "On aperçoit les falaises bien avant de voir le lac.",
        },
        paragraphs: [
        "Laissez la voiture dans la vallée et rejoignez le départ du sentier à pied. La veille, demandez à vos hôtes à quelle heure on sert le petit déjeuner, quand les chevaux seront prêts et où on viendra vous chercher au retour. Renseignez-vous aussi sur les bateaux. Les sorties dépendent de la météo et du niveau de l’eau.",
        "À trois, le trajet à cheval et le transfert en véhicule reviennent à peu près au même prix. À quatre, le groupe peut économiser environ 50 USD si le véhicule a assez de places. Vérifiez si le prix comprend l’attente et le retour. Prévoyez un budget pour le bateau si la balade ne fait pas partie du forfait.",
      ] },
      { heading: "Une nuit ou deux à Kok-Kiya ?", paragraphs: [
        "Quand on ne passe qu’une nuit dans la vallée, on part tôt pour le lac et on revient au camp pour le déjeuner avant de prendre la route de Naryn. Les 142 km affichés sur la carte peuvent être trompeurs. Je prévois environ sept heures pour ce trajet.",
        "Si vous voulez faire l’aller-retour à pied et profiter du lac en bateau, je vous conseille une deuxième nuit à Kok-Kiya. Vous pourrez attendre le bateau sans regarder votre montre et partir pour Naryn le lendemain matin.",
      ] },
    ],
    tip: "Enregistrez deux repères sur votre téléphone, l’un pour la yourte et l’autre pour le rendez-vous avec le chauffeur. En montrant les deux sur la carte, vous pourrez vous mettre d’accord sur le lieu de retour.",
    mapLabel: "Voir Kel-Suu sur la carte",
    relatedLabel: "Voir le circuit qui passe par Kok-Kiya",
  },
  it: {
    title: "Come raggiungere il lago Kel-Suu da Kok-Kiya",
    category: "Laghi di montagna",
    description: "Da Kok-Kiya a Kel-Suu a piedi, a cavallo o con un mezzo locale? Confronta i costi e valuta se fermarti una seconda notte prima di ripartire per Naryn.",
    alt: "Le pareti rocciose a picco sul lago Kel-Suu si riflettono nell’acqua",
    lead: "Dalla riva di Kel-Suu si vede solo fino alla prima curva del lago. Mi piace tenere libera una mattina per fare un giro in barca e scoprire cosa si nasconde dietro le pareti di roccia. Per questo la sera prima dormiamo nella valle di Kok-Kiya.",
    tableTitle: "Dal nostro campo al lago",
    rows: [
      ["A piedi", "Circa 5 km all’andata e altrettanti al ritorno. Da altri campi il percorso può essere più lungo."],
      ["A cavallo", "Calcola circa 50 USD a persona. Prenota i cavalli la sera prima."],
      ["Trasferimento locale", "Circa 150 USD per il gruppo fino al punto in cui si scende dal veicolo. Verifica i posti disponibili e come funziona il rientro."],
    ],
    sections: [
      { heading: "Prima di partire", paragraphs: [
        "Kel-Suu si trova in una zona di confine. Nei nostri viaggi ci occupiamo del permesso per ogni partecipante e organizziamo l’accompagnamento sul posto. Contattami almeno due settimane prima della partenza. Nel 2026 e nel 2027 il mio servizio per la richiesta del permesso costa 40 € a persona. Se hai prenotato un tour, controlla se la quota è inclusa.",
        "Verifica le date e la zona riportate sul permesso e porta con te il passaporto in originale. Chiedi al campo di yurte o alla pensione di inviarti la posizione del punto di ritrovo. Le coordinate del lago non ti porteranno al tuo alloggio.",
      ] },
      { heading: "Cosa chiedere a chi ti ospita la sera prima",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Versanti rocciosi lungo il percorso verso Kel-Suu",
          caption: "Le pareti di roccia si vedono molto prima di scorgere il lago.",
        },
        paragraphs: [
        "Lascia l’auto nella valle e raggiungi a piedi l’inizio del sentiero. La sera prima chiedi a che ora si fa colazione, quando saranno pronti i cavalli e dove verranno a riprenderti al ritorno. Informati anche sulle barche. Le uscite dipendono dal meteo e dal livello dell’acqua.",
        "In tre, andare a cavallo o prenotare un veicolo costa più o meno lo stesso. In quattro, se c’è posto per tutti, con il veicolo si possono risparmiare circa 50 USD in totale. Controlla se il prezzo comprende l’attesa e il ritorno. Calcola a parte il giro in barca se non è incluso nel pacchetto.",
      ] },
      { heading: "Una o due notti a Kok-Kiya?", paragraphs: [
        "Quando dormiamo nella valle una sola notte partiamo presto per il lago, rientriamo al campo per pranzo e poi ripartiamo per Naryn. I 142 km indicati sulla mappa possono trarre in inganno. Per questo tratto in auto calcolo circa sette ore.",
        "Se vuoi fare sia l’andata che il ritorno a piedi e goderti un giro in barca, ti consiglio una seconda notte a Kok-Kiya. Puoi aspettare la barca senza guardare l’orologio e ripartire per Naryn il mattino seguente.",
      ] },
    ],
    tip: "Salva due punti sulla mappa del telefono, uno per la yurta e l’altro per l’appuntamento con l’autista. È più facile accordarsi su dove ritrovarsi dopo la camminata se puoi mostrare entrambi.",
    mapLabel: "Trova Kel-Suu sulla mappa",
    relatedLabel: "Vedi l’itinerario che passa per Kok-Kiya",
  },
};
