import type { TravelGuide } from "./travel-guides";

export const snowGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Обсудить катание в Караколе и Жыргалане", context: "Хочу подобрать зимнюю программу в Караколе или Жыргалане с учётом уровня катания нашей группы." },
    en: { label: "Plan a ski trip to Karakol and Jyrgalan", context: "I’d like to plan a ski trip to Karakol or Jyrgalan that suits our group’s experience." },
    fr: { label: "Préparer mon séjour au ski", context: "J’aimerais organiser un séjour au ski à Karakol ou à Jyrgalan. Quel programme conseillez-vous pour le niveau de notre groupe ?" },
    it: { label: "Organizza il tuo viaggio sulla neve", context: "Vorrei organizzare un viaggio sulla neve a Karakol o a Jyrgalan. Quale programma consigli per il livello del nostro gruppo?" },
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
    title: "Où skier au Kirghizistan, à Karakol ou à Jyrgalan ?",
    category: "Ski et snowboard",
    description: "Pistes de Karakol et d’Ala-Too ou cat-ski à Jyrgalan ? Mes conseils pour choisir où dormir, prévoir vos journées de ski et préparer une sortie hors-piste.",
    alt: "Skieur en veste orange en lisière d’une forêt d’épicéas à Karakol",
    lead: "Pour deux jours de ski entre amis de niveaux différents, je vous conseille de poser vos valises à Karakol. Si tout le monde est à l’aise en poudreuse, je garderais aussi une journée pour le hors-piste à Jyrgalan. Voici comment je répartis les sorties.",
    tableTitle: "Où skier selon votre niveau ?",
    rows: [
      ["Karakol", "Des remontées mécaniques et des pistes damées. Chacun peut choisir sa piste et retrouver les autres en bas."],
      ["Vallée de Jyrgalan", "Du cat-ski avec un guide. On monte en chenillette et on descend hors-piste, sur une pente choisie en fonction de la neige et du niveau du groupe."],
      ["Ala-Too Resort", "Une station près de Jyrgalan, avec ses propres remontées mécaniques. On peut y skier le week-end sans réserver de chenillette."],
    ],
    sections: [
      { heading: "Combien de jours skie-t-on vraiment ?", paragraphs: [
        "Pour un week-end du vendredi au dimanche au départ de Bichkek ou d’Almaty, je conseille de passer les deux nuits à Karakol. Le samedi, on va à Ala-Too. Le dimanche, on reste près de la ville, à la station de Karakol. Pour rentrer à Almaty, il faut prévoir la dernière descente en fonction des horaires du poste-frontière. Dans les deux formules, les forfaits de ski sont en supplément.",
        "Sur les huit jours de notre séjour freeride, on en passe quatre à ski ou en snowboard. Le premier jour, on se retrouve à Bichkek. Le lendemain, on longe le lac Issyk-Koul et on passe par les canyons d’Ak-Saï et les falaises rouges de Jeti-Oguz. On arrive à Karakol le soir.",
        "Je réserve la première matinée de ski aux pistes de Karakol. En quelques descentes, je vois qui aime enchaîner les grandes courbes, qui a besoin de faire des pauses et combien de temps il nous faut pour nous retrouver en bas. C’est aussi le moment de régler les fixations ou de changer de chaussures si elles font mal.",
      ] },
      { heading: "Comment se passe une journée de cat-ski à Jyrgalan ?", paragraphs: [
        "Le quatrième jour, on prévoit de skier dans les gorges de Karakol et le cinquième, dans la vallée de Jyrgalan. Une chenillette peut nous déposer au départ de la descente. Le guide choisit la pente selon la météo, la stabilité du manteau neigeux, le risque d’avalanche et le niveau de chacun. Si les conditions ne permettent pas de descendre, on change de programme.",
        "Avant de réserver, racontez au guide votre dernière sortie hors-piste. En terrain avalancheux, chacun doit avoir un détecteur de victimes d’avalanche (DVA), une sonde et une pelle, et savoir s’en servir. Demandez au guide bien avant le départ quel matériel vous pouvez louer et quelle formation est nécessaire.",
      ] },
      { heading: "Faut-il changer d’hôtel pour skier à Jyrgalan ?", paragraphs: [
        "Pour une seule journée, je préfère laisser les bagages à Karakol. Si vous dormez dans la vallée, vérifiez qui transportera les housses de ski et où faire sécher vos chaussures. Dans notre programme, le lendemain de Jyrgalan, on skie à Ala-Too avant de passer la soirée aux sources chaudes.",
      ] },
    ],
    tip: "Envoyez au guide une courte vidéo de chaque participant sur une descente ordinaire. Quand tout le monde se dit « bon skieur », quelques virages en disent bien plus sur les pentes qui conviendront à tout le groupe.",
    mapLabel: "Voir l’itinéraire sur la carte",
    relatedLabel: "Séjour freeride de 8 jours",
  },
  it: {
    title: "Dove sciare in Kirghizistan, a Karakol o a Jyrgalan?",
    category: "Sci e snowboard",
    description: "Meglio le piste di Karakol e Ala-Too o il catski a Jyrgalan? Come scegliere dove dormire, quanti giorni dedicare allo sci e cosa chiedere alla guida.",
    alt: "Sciatore con giacca arancione ai margini di un bosco di abeti a Karakol",
    lead: "Se hai due giorni per sciare e viaggi con amici di livelli diversi, ti consiglio di fare base a Karakol. Se tutti se la cavano bene nella neve fresca e profonda, terrei anche una giornata per il fuoripista a Jyrgalan. Ecco come organizzo la settimana.",
    tableTitle: "Quale zona fa per il tuo gruppo?",
    rows: [
      ["Karakol", "Impianti di risalita e piste battute. Ognuno può scegliere la pista più adatta al proprio livello e ritrovare gli altri a valle."],
      ["Valle di Jyrgalan", "Catski con guida. Si sale in gatto delle nevi e si scende in fuoripista. La guida sceglie il pendio in base alla neve e all’esperienza di tutto il gruppo."],
      ["Ala-Too Resort", "È un comprensorio vicino a Jyrgalan, con impianti di risalita. Puoi sciarci nel weekend senza prenotare il gatto delle nevi."],
    ],
    sections: [
      { heading: "Quanti giorni si scia davvero?", paragraphs: [
        "Per un weekend da venerdì a domenica con partenza da Bishkek o da Almaty, ti consiglio di passare entrambe le notti a Karakol. Sabato si scia ad Ala-Too e domenica sulle piste di Karakol, vicino alla città. Se rientri ad Almaty, tieni conto degli orari del valico prima di fare l’ultima discesa. In entrambi i weekend gli skipass si pagano a parte.",
        "Nel nostro viaggio freeride di otto giorni ne passiamo quattro sugli sci o sullo snowboard. Il primo giorno ci incontriamo a Bishkek. Il giorno dopo costeggiamo il lago Issyk-Kul, passando per i canyon di Ak-Sai e le rocce rosse di Jeti-Oguz. Arriviamo a Karakol in serata.",
        "Dedico la prima mattina sugli sci alle piste di Karakol. Mi bastano poche discese per capire chi ama le curve ampie, chi ha bisogno di fermarsi spesso e quanto tempo ci vuole per ritrovarci tutti a valle. Abbiamo anche il tempo di regolare gli attacchi o cambiare gli scarponi se danno fastidio.",
      ] },
      { heading: "Come si svolge una giornata di catski a Jyrgalan?", paragraphs: [
        "Il quarto giorno è dedicato alla gola di Karakol, il quinto alla valle di Jyrgalan. Un gatto delle nevi può portarci al punto di partenza della discesa. La guida valuta il meteo, la stabilità del manto nevoso, il pericolo di valanghe e il livello di ciascuno prima di scegliere il pendio. Se le condizioni non permettono di scendere, cambiamo programma.",
        "Prima di prenotare, racconta alla guida la tua ultima uscita in fuoripista. Su terreni esposti al pericolo di valanghe, ciascuno deve avere con sé ARTVA, sonda e pala e saperli usare. Chiedi per tempo alla guida quale attrezzatura puoi noleggiare e quale preparazione serve.",
      ] },
      { heading: "Per sciare a Jyrgalan devo cambiare hotel?", paragraphs: [
        "Per un’uscita in giornata preferisco lasciare i bagagli a Karakol. Se dormi nella valle, concorda in anticipo chi trasporterà le sacche da sci e dove potrai asciugare gli scarponi. Nel nostro viaggio, il giorno dopo Jyrgalan sciamo ad Ala-Too e passiamo la serata alle terme.",
      ] },
    ],
    tip: "Manda alla guida un breve video di ciascun partecipante mentre scende come fa di solito. Quando tutti si definiscono di livello intermedio, bastano poche curve per capire quali pendii possono andare bene per l’intero gruppo.",
    mapLabel: "Vedi il percorso sulla mappa",
    relatedLabel: "Viaggio freeride di 8 giorni",
  },
};
