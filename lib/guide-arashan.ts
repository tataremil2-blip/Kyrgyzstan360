import type { TravelGuide } from "./travel-guides";

export const arashanGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Спланировать выезд в Алтын-Арашан", context: "Хочу попасть из Каракола в Алтын-Арашан. Помогите выбрать между пешим подъёмом и горным такси." },
    en: { label: "Plan my trip to Altyn Arashan", context: "I’d like to visit Altyn Arashan from Karakol. Please help me choose between hiking and a mountain taxi." },
  },
  slug: "altyn-arashan-from-karakol",
  image: "/field/arashan-valley.webp",
  imagePosition: "50% 57%",
  map: "/map?stops=karakol,altyn-arashan",
  related: "/guides/kyrgyzstan-road-trip-cost",
  sources: [{ label: "Karakol.kg", href: "https://karakol.kg/en/places/valley/" }],
  ru: {
    title: "В Алтын-Арашан из Каракола пешком или на горном такси?",
    category: "Пешие маршруты",
    description: "Как спланировать выход из Ак-Суу к горячим источникам Алтын-Арашана, где оставить вещи и сколько времени отвести на подъём и возвращение в Каракол.",
    alt: "Река извивается между еловыми склонами в долине Алтын-Арашан",
    lead: "На карте до горячих источников остаётся всего около десяти километров, когда обычная дорога заканчивается. На этот отрезок я закладываю примерно четыре часа пешком или два на горном такси. Оба ориентира — только на подъём.",
    tableTitle: "Сколько времени заложить",
    rows: [
      ["Из Каракола", "Отдельно договоритесь о подвозе до начала горного участка со стороны Ак-Суу."],
      ["Пеший подъём", "Около 4 часов от нашей точки высадки. На остановки у реки добавьте время."],
      ["Горное такси", "Ориентировочно 2 часа в одну сторону. Заранее уточните место и время обратного выезда."],
      ["После спуска", "Мы ночуем в Караколе и выезжаем в Бишкек следующим утром."],
    ],
    sections: [
      { heading: "Где оставить рюкзаки и машину", paragraphs: [
        "Если идёте пешком, удобнее сначала заселиться в Караколе. Договоритесь с гостевым домом о хранении вещей и возьмите на день небольшой рюкзак. После спуска можно сразу вернуться в знакомое место, забрать вещи и поужинать.",
        "Ещё в городе попросите водителя отметить на карте точку высадки у Ак-Суу. Уточните, до какого места он довезёт и откуда заберёт. От этого зависит длина пешей части. У разных групп маршрут может начинаться в нескольких километрах друг от друга.",
      ] },
      { heading: "Как выбрать способ подъёма",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "Путешественник на каменистой тропе у реки Арашан",
          caption: "На пешем подъёме можно свернуть к реке и устроить привал.",
        },
        paragraphs: [
        "Если вам хочется провести день у реки, по пути останавливаться для фотографий и наблюдать, как за поворотами раскрывается долина, выходите пешком с утра. До старта решите, во сколько пора поворачивать назад. Время на спуск и обратный трансфер нужно оставить, даже если вы задержались у источников.",
        "Если едете после длинного переезда с южного берега Иссык-Куля, я бы заранее заказал местное горное такси. Уточните, где заканчивается поездка, сколько водитель ждёт и за что указана цена — за место, за машину или за весь рейс туда и обратно.",
      ] },
      { heading: "Почему я оставляю ещё одну ночь в Караколе", paragraphs: [
        "В восьмидневной поездке Алтын-Арашан приходится на предпоследний день. Вечером мы возвращаемся в Каракол. Впереди ещё около 450 км до Бишкека. На этот участок с остановками я обычно отвожу около семи часов и выделяю для него последний день целиком.",
      ] },
    ],
    tip: "Увеличьте карту возле источников. Пунктир между автомобильной дорогой и меткой обозначает разрыв в автомобильном маршруте. Точный путь и состояние тропы уточните в Ак-Суу перед выходом.",
    mapLabel: "Из Каракола на карте",
    relatedLabel: "Бюджет поездки через Алтын-Арашан",
  },
  en: {
    title: "Altyn Arashan from Karakol — hike or mountain taxi?",
    category: "Day hikes",
    description: "Plan the climb from Ak-Suu to the Altyn Arashan hot springs, compare hiking and local transfers, and leave time for the return to Karakol.",
    alt: "The river winding between spruce-covered slopes in Altyn Arashan",
    lead: "When the regular road ends, the hot springs look tantalisingly close on the map. I allow about four hours on foot or two in a local mountain taxi for the last ten kilometres from our drop-off. Both estimates are for the climb alone.",
    tableTitle: "Time to allow for each part of the day",
    rows: [
      ["From Karakol", "Arrange a separate ride to the start of the mountain track on the Ak-Suu side."],
      ["On foot", "Roughly 4 hours uphill from our drop-off point. Add time for breaks by the river."],
      ["Mountain taxi", "Typically 2 hours each way. Agree on a pickup point and a return time in advance."],
      ["After the descent", "We stay in Karakol and leave for Bishkek the following morning."],
    ],
    sections: [
      { heading: "Leave the big bags in Karakol", paragraphs: [
        "If you plan to hike, check into your accommodation in Karakol first. Ask your guesthouse to store your bags and take a daypack up the valley. After the descent you can head straight back to a familiar place, pick up your gear and have dinner.",
        "Before you leave town, ask your driver to mark the drop-off near Ak-Suu on your map. Find out exactly how far they’ll drive and where they’ll collect you. People quote different walking distances because their starting points can be several kilometres apart.",
      ] },
      { heading: "Choose how to go up the valley",
        photo: {
          src: "/field/arashan-hike.webp", position: "50% 62%",
          alt: "A walker on the rocky trail beside the Arashan River",
          caption: "On foot you can stop for a break beside the river.",
        },
        paragraphs: [
        "If the appeal is a long walk by the river, with time to stop for photos as the valley opens up, start on foot in the morning. Decide when you’ll turn back before you set off. Allow time to walk down and catch your ride even if you linger at the springs.",
        "After a long drive from Issyk-Kul’s southern shore, I’d book a local mountain taxi ahead of time. Ask where the ride ends, how long the driver will wait and whether the price covers a seat, a whole vehicle or a return trip.",
      ] },
      { heading: "Why we sleep in Karakol afterwards", paragraphs: [
        "Altyn Arashan falls on the penultimate day of our eight-day loop. We return to Karakol that evening. There are still roughly 450 km to cover to Bishkek. I usually allow about seven hours with stops and keep the entire last day free for that drive.",
      ] },
    ],
    tip: "Zoom in near the springs. The dotted line marks the gap between the driving route and the pin. Check the actual trail and its condition in Ak-Suu before setting out.",
    mapLabel: "Map the approach from Karakol",
    relatedLabel: "Budget for the trip via Altyn Arashan",
  },
};
