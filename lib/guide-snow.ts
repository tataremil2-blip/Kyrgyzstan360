import type { TravelGuide } from "./travel-guides";

export const snowGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Обсудить катание в Караколе и Жыргалане", context: "Хочу подобрать зимнюю программу в Караколе или Жыргалане с учётом уровня катания нашей группы." },
    en: { label: "Plan a ski trip to Karakol and Jyrgalan", context: "I’d like to plan a ski trip to Karakol or Jyrgalan that suits our group’s experience." },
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
      ["Jyrgalan", "A guided day in the backcountry. Terrain depends on snow conditions and the whole group’s experience."],
      ["Ala-Too", "A change of scenery for another resort day, with a return to Karakol that evening."],
    ],
    sections: [
      { heading: "Count the days you’ll actually ski", paragraphs: [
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
};
