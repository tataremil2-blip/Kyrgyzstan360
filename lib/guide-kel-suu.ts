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
    title: "Comment atteindre le lac Kel-Suu depuis Kok-Kiya",
    category: "Lacs de montagne",
    description: "Prévoyez une nuit à Kok-Kiya, comparez la marche, l’équitation et les transferts locaux au lac Kel-Suu, et décidez de rester une deuxième nuit avant de conduire à Naryn.",
    alt: "Des falaises sombres se reflètent dans l’eau du lac Kel-Suu",
    lead: "De la rive de Kel-Suu, vous ne pouvez voir que le premier virage. J’aime garder une matinée libre pour une promenade en bateau pour voir ce qui se trouve autour de ce coin. C’est pour ça qu’on dort dans la vallée de Kok-Kiya la veille.",
    tableTitle: "Aller au lac depuis notre camp",
    rows: [
      ["À pied", "Environ 5 km par chemin. Le sentier peut commencer plus loin si vous restez dans un autre camp."],
      ["A cheval", "Autoriser environ 50 USD par personne. Réservez des chevaux la veille."],
      ["Transfert local", "Environ 150 USD pour le groupe au point de chute. Vérifier la capacité des sièges et les dispositions de retour."],
    ],
    sections: [
      { heading: "Avant de voyager", paragraphs: [
        "Kel-Suu est dans une zone frontalière. Lors de nos voyages, nous organisons un permis pour chaque voyageur et une escorte. Prenez contact au moins deux semaines avant le départ. Mon service de permis coûte 40 € par personne pour 2026–27. Si vous avez réservé une visite, vérifiez si les frais sont inclus.",
        "Vérifiez les dates et la zone du permis délivré et emballez votre passeport original. Demandez au camp ou à la maison d’hôtes de la yourte d’envoyer une épingle pour le point de rencontre. La broche de lac ne vous emmène pas à votre logement.",
      ] },
      { heading: "Que demander au dîner",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Des pentes rocheuses sur l’approche de Kel-Suu",
          caption: "Les falaises entrent en vue bien avant que vous puissiez voir le lac.",
        },
        paragraphs: [
        "Laissez votre voiture dans la vallée et marchez jusqu’au sentier. Demandez à vos hôtes de prendre le petit déjeuner, quand les chevaux seront prêts, le point de retour et si les bateaux sont susceptibles de courir. Les excursions en bateau dépendent du temps et du niveau de l’eau.",
        "Pour trois personnes, le cheval et un véhicule fonctionnent à peu près pareil. Pour quatre, un véhicule pourrait sauver le groupe autour de 50 USD si tout le monde correspond. Vérifiez si le devis inclut le temps d’attente et le voyage de retour. Budget séparément pour une promenade en bateau à moins qu’il ne fasse partie de votre forfait.",
      ] },
      { heading: "Une nuit ou deux ?", paragraphs: [
        "Quand nous restons à Kok-Kiya, nous nous en sommes sortis tôt, nous sommes retournés au camp avant le déjeuner et nous sommes partis pour Naryn. Nous avons mis de côté environ sept heures pour cette promenade. La carte montre seulement 142 km, ce qui fait de ce point l’un des plus faciles à sous-estimer.",
        "Si vous voulez marcher les deux côtés et passer un moment sur l’eau, je vous réserve une deuxième nuit à Kok-Kiya. Vous pouvez attendre un bateau sans regarder l’horloge et commencer la route vers Naryn le lendemain matin.",
      ] },
    ],
    tip: "Garde deux broches sur ton téléphone, une pour ta yourte et une pour le point de ramassage. Il est beaucoup plus facile de s’entendre sur l’endroit où se rencontrer après la promenade quand vous pouvez pointer vers les deux.",
    mapLabel: "Retrouvez Kel-Suu sur la carte",
    relatedLabel: "Voir la boucle via Kok-Kiya",
  },
  it: {
    title: "Come raggiungere il lago Kel-Suu da Kok-Kiya",
    category: "Laghi di montagna",
    description: "Pianifica una notte a Kok-Kiya, confronta cammina, equitazione e trasferimenti locali al lago Kel-Suu, e decide se rimanere una seconda notte prima di guidare a Naryn.",
    alt: "Le scogliere Sheer riflesse nell'acqua del lago Kel-Suu",
    lead: "Dalla riva di Kel-Suu si può vedere solo fino alla prima curva. Mi piace tenere una mattinata libera per un giro in barca per vedere cosa si trova intorno a quell'angolo. Ecco perché dormiamo nella valle di Kok-Kiya la notte prima.",
    tableTitle: "Arrivare al lago dal nostro campo",
    rows: [
      ["A piedi", "Circa 5 km a ogni modo. Il sentiero può partire più lontano se si rimane in un campo diverso."],
      ["A cavallo", "Consentire circa USD 50 a persona. Prenotate i cavalli la sera prima."],
      ["Trasferimento locale", "Circa 150 USD per il gruppo al punto di partenza. Controllare la capacità dei posti a sedere e le modalità di ritorno."],
    ],
    sections: [
      { heading: "Prima di viaggiare", paragraphs: [
        "Kel-Suu si trova in una zona di confine. Nei nostri viaggi organizziamo un permesso per ogni viaggiatore e organizziamo una escort. Contattare almeno due settimane prima della partenza. Il mio servizio di permesso costa €40 a persona per 2026–27. Se hai prenotato un tour, controlla se la tassa è inclusa.",
        "Controlla le date e l'area sul permesso rilasciato e imballa il tuo passaporto originale. Chiedi al campo yurt o alla pensione di inviare un perno per il punto di incontro. Il pin del lago non vi porterà al vostro alloggio.",
      ] },
      { heading: "Cosa chiedere a cena",
        photo: {
          src: "/field/kel-suu-trail.webp", position: "50% 47%",
          alt: "Piste rocciose sull'approccio a Kel-Suu",
          caption: "Le scogliere vengono in vista molto prima di poter vedere il lago.",
        },
        paragraphs: [
        "Lascia la tua auto nella valle e cammina fino alla pista. Chiedi ai tuoi ospiti di colazione, quando i cavalli saranno pronti, il punto di pick-up di ritorno e se le barche sono suscettibili di correre. I viaggi in barca dipendono dal livello di tempo e acqua.",
        "Per tre persone, il giro di cavallo e un veicolo lavorano circa lo stesso. Per quattro, un veicolo potrebbe salvare il gruppo circa 50 USD se tutti si adattano. Verificare se il preventivo include il tempo di attesa e il viaggio di ritorno. Budget separatamente per un giro in barca a meno che non sia parte del vostro pacchetto.",
      ] },
      { heading: "Una notte o due?", paragraphs: [
        "Quando rimaniamo a Kok-Kiya ci siamo messi presto, torniamo al campo a pranzo e poi andiamo a Naryn. Abbiamo messo da parte circa sette ore per quell'unità. La mappa mostra solo 142 km, che rende questa una delle gambe più facili da sottovalutare.",
        "Se volete camminare entrambi i sensi e trascorrere un po 'in acqua, Prenoti una seconda notte a Kok-Kiya. Puoi aspettare una barca senza guardare l'orologio e iniziare la guida per Naryn la mattina successiva.",
      ] },
    ],
    tip: "Salva due perni sul tuo telefono, uno per il tuo yurt e uno per il punto di pickup. È molto più facile da accettare su dove incontrarsi dopo la passeggiata quando si può puntare a entrambi.",
    mapLabel: "Trova Kel-Suu sulla mappa",
    relatedLabel: "Vedere il loop via Kok-Kiya",
  },
};
