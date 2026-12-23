import type { TravelGuide } from "./travel-guides";

export const snowGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Обсудить катание в Караколе и Жыргалане", context: "Хочу подобрать зимнюю программу в Караколе или Жыргалане с учётом уровня катания нашей группы." },
    en: { label: "Plan a ski trip to Karakol and Jyrgalan", context: "I’d like to plan a ski trip to Karakol or Jyrgalan that suits our group’s experience." }, fr: { label: "Planifiez une sortie ski à Karakol et Jyrgalan", context: "J’aimerais planifier un voyage en ski à Karakol ou Jyrgalan qui convient à notre expérience de groupe." }, it: { label: "Organizza un viaggio in sci a Karakol e Jyrgalan", context: "Vorrei pianificare un viaggio in sci a Karakol o Jyrgalan che si adatta all'esperienza del nostro gruppo." },
  },
  slug: "karakol-jyrgalan-skiing",
  image: "/field/ski-forest.webp",
  imagePosition: "50% 60%",
  map: "/map?tour=winter-freeride",
  related: "/winter-freeride",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/what-to-do/winter-sports/" },
    { label: "Destination Jyrgalan", href: "https://jyrgalan.com/what-to-do/winter-sports/" },
    { label: "Avalanche.org", href: "https://avalanche.org/avalanche-tutorial/get-the-gear.php" },
  ],
  ru: {
    title: "Где кататься зимой в Кыргызстане — Каракол или Жыргалан?",
    category: "Лыжи и сноуборд",
    description: "Как выбрать между трассами Каракола и фрирайдом в Жыргалане. Сколько дней уйдёт на катание, где ночевать и что обсудить с гидом до поездки.",
    alt: "Лыжник в оранжевой куртке у елового леса в Караколе",
    lead: "Если у вас два дня на склоне и компания с разным уровнем катания, я бы выбрал Каракол. Если все уверенно катаются по целине, оставил бы в программе и день в Жыргалане. Вот как я решаю, сколько времени отвести каждому месту.",
    tableTitle: "Как выбрать базу для поездки",
    rows: [
      ["Каракол", "Подъёмники и подготовленные трассы. Можно разделиться по уровню и встретиться внизу."],
      ["Жыргалан", "Выезд с гидом за пределы трасс. Склон выбирают с учётом снега и подготовки всей группы."],
      ["Ала-Тоо", "Ещё один день на курорте для тех, кому хочется сменить склоны и вернуться в Каракол к вечеру."],
    ],
    sections: [
      { heading: "Сколько дней вы проведёте на снегу?", paragraphs: [
        "В нашей восьмидневной экспедиции на лыжи и сноуборд отведено четыре дня. В первый день встречаем гостей в Бишкеке. На следующий едем вдоль Иссык-Куля, заглядываем в каньоны Ак-Сая и к красным скалам Джети-Огуза. До Каракола добираемся к вечеру.",
        "Первое утро на горе я оставляю для трасс Каракола. На нескольких спусках видно, кто любит длинные дуги, кому нужны частые остановки и как быстро группа собирается внизу. Заодно есть время поправить крепления и поменять неудобные ботинки.",
      ] },
      { heading: "Как проходит день в Жыргалане", paragraphs: [
        "На четвёртый день мы планируем катание в Каракольском ущелье, на пятый — в долине Жыргалан. В программе есть заброски на ратраке. Он поднимает группу к месту старта. Конкретный склон гид выбирает по погоде, состоянию снега и лавинной обстановке. Если условия не позволяют выйти, план меняется.",
        "Перед бронированием расскажите гиду, где и когда вы в последний раз катались вне трасс. Для такого выезда каждому нужны лавинный датчик, щуп, лопата и навыки работы с ними. Заранее уточните, что можно взять напрокат и какое обучение потребуется.",
      ] },
      { heading: "Стоит ли перевозить вещи в Жыргалан?", paragraphs: [
        "На один выезд удобнее оставить основной багаж в Караколе. Если ночуете в долине, заранее договоритесь, кто перевезёт чехлы и где сушить ботинки. В нашей программе после Жыргалана идёт день на трассах Ала-Тоо и вечер у горячих источников.",
      ] },
    ],
    tip: "Пришлите гиду короткое видео обычного спуска каждого участника. По нему легче подобрать программу для всей компании, особенно когда все называют себя «уверенными любителями».",
    mapLabel: "Зимний маршрут на карте",
    relatedLabel: "Программа на 8 дней",
  },
  en: {
    title: "Skiing in Kyrgyzstan — Karakol or Jyrgalan?",
    category: "Skiing and snowboarding",
    description: "Compare lift-served skiing in Karakol with guided freeriding in Jyrgalan. Count actual days on snow, decide where to sleep and plan what to ask your guide.",
    alt: "A skier in an orange jacket beside the spruce forest in Karakol",
    lead: "With two days on snow and friends who ski at different speeds, I’d base the trip in Karakol. If everyone is comfortable in deep, ungroomed snow, I’d make room for a day in Jyrgalan too. Here’s how I divide the week.",
    tableTitle: "Which area fits your group?",
    rows: [
      ["Karakol", "Lifts and groomed runs. Split up by ability and meet again at the bottom."],
      ["Jyrgalan Valley", "Guided cat skiing in the backcountry. Terrain depends on snow conditions and the whole group’s experience."],
      ["Ala-Too Resort", "Lift-served runs near Jyrgalan. You can ski here on a weekend trip without booking a snowcat."],
    ],
    sections: [
      { heading: "Count the days you’ll actually ski", paragraphs: [
        "For a Friday-to-Sunday trip from Bishkek or Almaty, I’d spend both nights in Karakol. Ski at Ala-Too on Saturday and stay close to town at Karakol Ski Resort on Sunday. If you’re returning to Almaty, plan the last run around the border crossing. Lift passes are extra on both weekends.",
        "Our eight-day expedition includes four days of skiing or riding. We meet in Bishkek on day one. The drive along Issyk-Kul the next day takes us past the Ak-Sai canyons and the red cliffs of Jeti-Oguz. We reach Karakol in the evening.",
        "I keep our first morning on snow for the pistes in Karakol. A few runs tell me who likes long turns, who needs frequent breaks and how quickly the group gets back together. There’s time to adjust bindings or swap a pair of boots before we head farther afield.",
      ] },
      { heading: "What a day in Jyrgalan involves", paragraphs: [
        "We set aside day four for Karakol Gorge and day five for the Jyrgalan Valley. A snowcat can take us up to a starting point. Our guide chooses terrain after assessing weather, snow stability, avalanche conditions and group ability. We change plans if the conditions rule out a descent.",
        "Before booking, describe your most recent day off piste. Everyone going into avalanche terrain needs a transceiver, probe and shovel, and the training to use them. Ask your guide about equipment hire and training requirements well before you travel.",
      ] },
      { heading: "Do you need to move hotels?", paragraphs: [
        "For one day out, I prefer leaving the main luggage in Karakol. If you stay in the valley, agree on who will move the ski bags and where you can dry your boots. We follow Jyrgalan with a resort day at Ala-Too and an evening at the hot springs.",
      ] },
    ],
    tip: "Send your guide a short clip of each person skiing or riding a typical run. It makes matching terrain to the group much easier when everyone says they’re a confident intermediate.",
    mapLabel: "Map the winter route",
    relatedLabel: "See the 8-day trip",
  },
  fr: {
    title: "Le ski au Kirghizistan — Karakol ou Jyrgalan ?",
    category: "Ski et snowboard",
    description: "Comparez le ski desservi par ascenseur à Karakol avec freeride guidé à Jyrgalan. Comptez les jours réels sur la neige, décidez où dormir et planifiez ce que vous devez demander à votre guide.",
    alt: "Un skieur en veste orange à côté de la forêt d’épinettes à Karakol",
    lead: "Avec deux jours de neige et des amis qui skient à des vitesses différentes, je me base sur le voyage à Karakol. Si tout le monde est à l’aise dans la neige profonde, non groomed, I,d faire place pour une journée à Jyrgalan aussi. Voici comment je divise la semaine.",
    tableTitle: "Quel domaine correspond à votre groupe ?",
    rows: [
      ["M. Karakol", "Des ascenseurs et des pistes damées. Se partager par la capacité et se retrouver à nouveau en bas."],
      ["Jyrgalan", "Une journée guidée dans l’arrière-pays. Terrain dépend des conditions de neige et de l’expérience de tout le groupe."],
      ["Ala-Too", "Un changement de décor pour une autre journée de resort, avec un retour à Karakol ce soir-là."],
    ],
    sections: [
      { heading: "Comptez les jours où vous allez skier", paragraphs: [
        "Notre expédition de huit jours comprend quatre jours de ski ou d’équitation. On se retrouve à Bichkek le premier jour. Le lendemain, la promenade le long d’Issyk-Koul nous emmène au-delà des canyons Ak-Sai et des falaises rouges de Jeti-Oguz. Nous atteignons Karakol dans la soirée.",
        "Je garde notre premier matin sur la neige pour les pistes de Karakol. Quelques tours me disent qui aime les longs virages, qui a besoin de pauses fréquentes et à quelle vitesse le groupe se retrouve. Il y a le temps d’ajuster les fixations ou d’échanger une paire de bottes avant de partir plus loin.",
      ] },
      { heading: "Quelle journée à Jyrgalan implique", paragraphs: [
        "Nous avons réservé le quatrième jour pour Karakol Gorge et le cinquième jour pour la vallée de Jyrgalan. Un chat-neige peut nous mener jusqu’à un point de départ. Notre guide choisit le terrain après évaluation du temps, de la stabilité de la neige, des conditions d’avalanche et de la capacité de groupe. Nous changeons de plan si les conditions excluent une descente.",
        "Avant de réserver, décrivez votre dernière journée de congé. Tout le monde qui se rend sur le terrain d’avalanche a besoin d’un émetteur, d’une sonde et d’une pelle, et de l’entraînement pour les utiliser. Demandez à votre guide des renseignements sur la location d’équipement et les exigences en matière de formation bien avant de voyager.",
      ] },
      { heading: "Vous devez déplacer des hôtels ?", paragraphs: [
        "Pour une journée, je préfère laisser les bagages principaux à Karakol. Si vous restez dans la vallée, convenez de qui déplacera les sacs de ski et où vous pourrez sécher vos bottes. Nous suivons Jyrgalan avec une journée de resort à Ala-Too et une soirée aux sources thermales.",
      ] },
    ],
    tip: "Envoyez à votre guide un court clip de chaque personne qui skie ou qui fait une course typique. Cela facilite beaucoup le jumelage avec le groupe quand tout le monde dit qu’il est un intermédiaire confiant.",
    mapLabel: "Carte de l’itinéraire hivernal",
    relatedLabel: "Voir le voyage de 8 jours",
  },
  it: {
    title: "Sciare in Kirghizistan — Karakol o Jyrgalan?",
    category: "Sci e snowboard",
    description: "Confronta sci con ski-served a Karakol con guida gratuita a Jyrgalan. Contare giorni reali sulla neve, decidere dove dormire e pianificare cosa chiedere alla tua guida.",
    alt: "Uno sciatore in una giacca arancione accanto alla foresta di abete a Karakol",
    lead: "Con due giorni di neve e amici che sciano a velocità diverse, io baserei il viaggio a Karakol. Se tutti sono comodi in neve profonda e non curata, farei spazio anche per una giornata a Jyrgalan. Ecco come divido la settimana.",
    tableTitle: "Quale zona si adatta al tuo gruppo?",
    rows: [
      ["Karakol", "Sollevamenti e piste curate. Spaccare per abilità e incontrarsi di nuovo in fondo."],
      ["Jyrgalan", "Una giornata guidata nel paese. Il terreno dipende dalle condizioni della neve e dall’esperienza di tutto il gruppo."],
      ["Ala-Too", "Un cambio di scenario per un altro giorno di resort, con un ritorno a Karakol quella sera."],
    ],
    sections: [
      { heading: "Contare i giorni che in realtà scierai", paragraphs: [
        "La nostra spedizione di otto giorni comprende quattro giorni di sci o di equitazione. Ci incontriamo a Bishkek il primo giorno. Il viaggio lungo Issyk-Kul il giorno successivo ci porta oltre i canyon Ak-Sai e le scogliere rosse di Jeti-Oguz. Arriviamo a Karakol la sera.",
        "Tengo la nostra prima mattina sulla neve per le piste a Karakol. Alcune piste mi dicono che a chi piacciono i lunghi giri, che hanno bisogno di frequenti pause e quanto velocemente il gruppo torna insieme. C'è tempo per regolare le rilegature o scambiare un paio di stivali prima di dirigere più lontano afield.",
      ] },
      { heading: "Che giornata in Jyrgalan coinvolge", paragraphs: [
        "Abbiamo messo da parte il giorno quattro per la gola di Karakol e il giorno cinque per la valle di Jyrgalan. Un gatto di neve può portarci fino a un punto di partenza. La nostra guida sceglie terreno dopo la valutazione del tempo, della stabilità della neve, delle condizioni di valanga e della capacità di gruppo. Cambiamo i piani se le condizioni escludono una discesa.",
        "Prima di prenotare, descrivere il tuo ultimo giorno di riposo pista. Tutti che entrano in un terreno valanga hanno bisogno di un ricetrasmettitore, sonda e pala, e l'allenamento per usarli. Chiedi alla tua guida circa il noleggio di attrezzature e requisiti di formazione ben prima di viaggiare.",
      ] },
      { heading: "Hai bisogno di spostare hotel?", paragraphs: [
        "Per un giorno fuori, preferisco lasciare i bagagli principali a Karakol. Se rimani nella valle, concorda su chi muoverà le borse da sci e dove è possibile asciugare i stivali. Seguiamo Jyrgalan con una giornata di resort a Ala-Too e una serata alle sorgenti calde.",
      ] },
    ],
    tip: "Invia la tua guida un breve clip di ogni persona sciare o cavalcare una corsa tipica. Rende il terreno corrispondente al gruppo molto più facile quando tutti dicono che sono un intermedio sicuro.",
    mapLabel: "Mappa del percorso invernale",
    relatedLabel: "Vedi il viaggio di 8 giorni",
  },
};
