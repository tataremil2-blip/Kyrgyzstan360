import type { TravelGuide } from "./travel-guides";

export const kelSuuGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Спланировать поездку на Кёль-Суу", context: "Хочу поехать на Кёль-Суу с ночёвкой в Кок-Кие. Подскажите, как организовать пропуск и дорогу к озеру." },
    en: { label: "Plan my trip to Kel-Suu", context: "I’d like to visit Kel-Suu and stay in Kok-Kiya. Please advise on permits and getting to the lake." },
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
};
