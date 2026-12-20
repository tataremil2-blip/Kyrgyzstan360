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
    en: { label: "Add a day in Bishkek", context: "I’d like a day in Bishkek before heading into the mountains. Help me fit a city walk around our arrival and the start of the trip." },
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
};
