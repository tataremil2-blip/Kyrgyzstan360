import type { TravelGuide } from "./travel-guides";

export const seasonGuide: TravelGuide = {
  slug: "best-time-to-visit-kyrgyzstan",
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать маршрут на мои даты", context: "Даты отпуска уже примерно известны. Подскажите, куда поехать в это время года и чем заменить горный участок, если дорогу закроют." },
    en: { label: "Find a route for my dates", context: "I have a travel window in mind. Which places would you recommend for that time of year, and what could we do if a mountain road closes?" },
  },
  image: "/journeys/12-days/highland-sky.jpeg",
  imagePosition: "50% 88%",
  map: "/map?stops=bishkek,burana,cholpon-ata,karakol",
  related: "/tours",
  sources: [
    { label: "Destination Karakol", href: "https://destinationkarakol.com/plan-your-trip/when-to-visit/" },
    { label: "Visit Alay", href: "https://visitalay.com/plan-your-trip/" },
    { label: "Калмак-Ашуу · Kalmak-Ashuu", href: "https://mtd.gov.kg/Нарынская-область-Перевал-Калмак-Ашу/" },
    { label: "Кыргызгидромет · Kyrgyzhydromet", href: "https://www.meteo.kg/" },
  ],
  ru: {
    title: "Когда лучше ехать в Кыргызстан",
    description: "Календарь поездок по месяцам. Когда ночевать в юрте на Сон-Куле, кататься в Караколе и ехать вокруг Иссык-Куля, если высокие перевалы ещё в снегу.",
    category: "По сезонам",
    alt: "Путешественник у грунтовой дороги смотрит на озеро под низкими облаками",
    lead: "Если мечтаете проснуться в юрте у Сон-Куля, я бы выбрал июль или август. Для лыж в Караколе присмотрелся бы к январю и февралю. А если отпуск выпал на май, покажу, как доехать от башни Бурана до Иссык-Куля и оставить в плане целый день у воды.",
    tableTitle: "Выберите месяц по тому, что хочется увидеть",
    rows: [
      ["Январь и февраль", "Снег в Караколе. Для первого знакомства с горами начните с трасс у подъёмника."],
      ["Март и апрель", "Бишкек, башня Бурана и ночь в Чон-Кемине."],
      ["Май и июнь", "Северный берег Иссык-Куля и Каракол. Состояние высоких троп уточните на месте."],
      ["Июль и август", "Юрты на Сон-Куле и пешие выходы в горах."],
      ["Сентябрь и октябрь", "Ущелья рядом с Караколом и красные скалы Джети-Огуза."],
      ["Ноябрь и декабрь", "Города и озеро. Для катания дождитесь подтверждения от базы."],
    ],
    sections: [
      { heading: "Январь и февраль. Сколько дней оставить на снег", paragraphs: [
        "Для короткой поездки я бы остановился в Караколе на три ночи. В первый день спокойно доедете из Бишкека, на второй и третий останется время на склоны. В день возвращения не придётся торопиться к последнему подъёмнику и потом ехать в темноте.",
        "Если часть компании только встаёт на лыжи, договоритесь, где встретитесь на обед у базы. Внетрассовый выезд в Жыргалан планируйте отдельно с местным гидом. Обсудите опыт каждого участника и лавинную обстановку на конкретный день.",
      ], map: "/map?tour=winter-freeride", mapLabel: "Посмотреть зимнюю экспедицию на карте" },
      { heading: "Март и апрель. Выходные в Чуйской долине", paragraphs: [
        "В марте в Бишкеке можно попасть на празднование Нооруза. Проверьте городскую афишу на 21 марта и оставьте утро свободным. В апреле я бы взял два дня на поездку к башне Бурана и в Чон-Кемин. По дороге туда осмотрите каменные изваяния у башни, а второе утро проведите в долине.",
        "После дождя попросите хозяев гостевого дома подсказать короткую прогулку из села. Если тропа раскисла, можно договориться о совместном приготовлении ужина. Спросите об этом при бронировании.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Открыть маршрут на выходные" },
      { heading: "Май и июнь. Что делать, если Сон-Куль пока недоступен", paragraphs: [
        "В мае я бы поехал по северному берегу Иссык-Куля. В первый день остановитесь у Бураны и доезжайте до Чолпон-Аты. На следующий оставьте машину у гостевого дома, сходите к воде и погуляйте по берегу. В Каракол можно выехать на третье утро.",
        "В июне сначала позвоните в юрточный лагерь на Сон-Куле. Задайте два разных вопроса. По какому перевалу сегодня приехали гости? Принимает ли лагерь на ночёвку в ваши даты? После расчистки дороги до открытия конкретного лагеря может пройти время.",
      ] },
      { heading: "Июль и август. Утро на Сон-Куле", paragraphs: [
        "Чтобы застать озеро в утреннем свете, приезжайте накануне. Удобно переночевать в Кочкоре, утром проверить дорогу через Калмак-Ашуу и ехать к лагерю с запасом до темноты. Если хотите покататься верхом, на месте обсудите с проводником продолжительность прогулки и время возвращения.",
        "Даже летом я беру тёплую одежду и защиту от дождя. На следующий день оставьте время на завтрак и прогулку у воды, прежде чем загружать машину. Если уезжать на рассвете, легко пропустить именно то утро, ради которого сюда ехали.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Из Кочкора к озеру через Калмак-Ашуу" },
      { heading: "Сентябрь и октябрь. Когда перенести ночёвку в город", paragraphs: [
        "В начале сентября можно ещё успеть в горы, если погода и дорога позволяют. Перед выездом выясните, до какого числа работает выбранный лагерь. К октябрю я бы перенёс ночёвки в Каракол и оттуда съездил к скалам «Семь быков» в Джети-Огузе.",
        "У такого плана есть преимущество для фотографов. Можно выбрать утро с хорошей видимостью, а на дождливый день оставить рынок и обед в Караколе. При выезде из города уточните обратный трансфер, если едете без своей машины.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Из Каракола в Джети-Огуз и обратно" },
      { heading: "Ноябрь и декабрь. Как не зависеть от открытия трасс",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Следы на снегу у берега Иссык-Куля, на горизонте заснеженные горы",
          caption: "Иссык-Куль зимой. Даже в короткий день стоит остановиться у воды, пока светло.",
        },
        paragraphs: [
        "На ноябрь я бы запланировал несколько дней в Бишкеке и Караколе с переездом вдоль Иссык-Куля. На остановку у озера оставьте светлую часть дня. В декабре до бронирования проката уточните у базы, какие подъёмники и трассы уже работают.",
        "Если вас интересует тур с гидом, сравнивайте предложения на одинаковое число гостей и дней. Например, ориентир на сайте для восьмидневной зимней экспедиции — 196 300 сом за всю частную поездку. Это отдельная программа для опытных райдеров. Цену на свои даты, прокат и ски-пассы уточните до бронирования.",
      ] },
    ],
    tip: "Отметьте в календаре одну ночёвку, ради которой затевали поездку. Если это юрта на озере, оставьте рядом свободный день. Тогда при непогоде можно поменять дни местами и сохранить главное.",
    mapLabel: "Из Бишкека вдоль Иссык-Куля",
    relatedLabel: "Летние и зимние туры",
  },
  en: {
    title: "Best time to visit Kyrgyzstan, month by month",
    description: "Choose a month for skiing in Karakol, a yurt stay at Song-Kul or a road trip around Issyk-Kul. Find alternatives when high passes are still under snow.",
    category: "Seasons",
    alt: "A traveller by a dirt road looking towards the lake under low clouds",
    lead: "If you want to wake up in a yurt by Song-Kul, I’d pick July or August. For skiing in Karakol, I’d look at January and February. If your only week off is in May, you can take the road past Burana Tower and spend a whole day on the shore of Issyk-Kul.",
    tableTitle: "Pick a month for the trip you have in mind",
    rows: [
      ["January and February", "Snow in Karakol. Start with the lift-served runs if you’re new to the mountains."],
      ["March and April", "Bishkek, Burana Tower and a night in Chong-Kemin."],
      ["May and June", "The north shore of Issyk-Kul and Karakol. Ask locally about the higher trails."],
      ["July and August", "Yurt stays by Song-Kul and hiking in the mountains."],
      ["September and October", "Valleys near Karakol and the red rocks of Jeti-Oguz."],
      ["November and December", "Towns and lakeside stops. Wait for the resort to confirm ski conditions."],
    ],
    sections: [
      { heading: "January and February. Give yourself two days on the snow", paragraphs: [
        "For a short ski break I’d book three nights in Karakol. Use the first day for the drive from Bishkek. That gives you two full days on the mountain and a morning departure for the city, without having to drive back after the last lift.",
        "If some of your friends are learning to ski, pick a spot near the base to meet for lunch. Arrange any off-piste outing in Jyrgalan separately with a local guide. Discuss everyone’s experience and the avalanche conditions for that day.",
      ], map: "/map?tour=winter-freeride", mapLabel: "See the winter expedition on the map" },
      { heading: "March and April. Spend a weekend in the Chuy Valley", paragraphs: [
        "In March, check Bishkek’s calendar for the Nooruz spring celebrations on 21 March. In April I’d take two days for Burana Tower and Chong-Kemin. Look for the carved stone figures around the tower on your way out, then save the following morning for a walk in the valley.",
        "After rain, ask your hosts about a short walk from the village. If the trails are muddy, you could spend the afternoon helping prepare dinner instead. Ask about cooking together when you book.",
      ], map: "/map?stops=bishkek,burana,chong-kemin,bishkek", mapLabel: "Open the weekend route" },
      { heading: "May and June. Where to go if Song-Kul is still out of reach", paragraphs: [
        "In May I’d take the north shore of Issyk-Kul. Stop at Burana on the first day and continue to Cholpon-Ata for the night. Leave the car at your guesthouse the next morning and take your time walking along the shore. Head to Karakol on day three.",
        "In June, call your yurt camp at Song-Kul before setting off. Ask two questions. Which pass did guests use today? Will the camp be hosting people overnight on your dates? A road can open well before the family has set up its yurts.",
      ] },
      { heading: "July and August. Save a morning for Song-Kul", paragraphs: [
        "To catch the morning light on the lake, arrive the day before. Spend the previous night in Kochkor, check the road over Kalmak-Ashuu Pass at breakfast and leave plenty of daylight to find your camp. If you’d like to go riding, agree on a ride length and a return time with the local horse guide.",
        "Even in summer I pack a warm layer and a rain jacket. Give yourself time for breakfast and a stroll by the water before loading the car. If you set off at dawn, you’ll miss the very morning you came for.",
      ], map: "/map?stops=kochkor,kalmak-ashuu-pass,sonkol", mapLabel: "Kochkor to Song-Kul via Kalmak-Ashuu" },
      { heading: "September and October. When to move your base to town", paragraphs: [
        "Early September can still work for the high country if the weather and roads cooperate. Check the camp’s closing date first. By October I’d sleep in Karakol and take a day trip to the Seven Bulls, a row of red cliffs at Jeti-Oguz.",
        "If you’re bringing a camera, staying in town gives you a choice of mornings. Pick the clearest one for the cliffs and spend a rainy one at the market over a long lunch. If you’re hiring a driver, agree on the return pickup before leaving town.",
      ], map: "/map?stops=karakol,seven-bulls,karakol", mapLabel: "Karakol to Jeti-Oguz and back" },
      { heading: "November and December. Plan a trip that works before the lifts open",
        photo: {
          src: "/winter/expedition/winter-lake-walk.jpg", position: "50% 50%",
          alt: "Tracks in the snow on the shore of Issyk-Kul with snowy peaks across the water",
          caption: "Winter on Issyk-Kul. On short winter days, plan to reach the lake while it’s light.",
        },
        paragraphs: [
        "For November I’d spend a few days in Bishkek and Karakol, travelling between them along Issyk-Kul. Time your lakeside stop for daylight. In December, check which lifts and runs are open before committing to equipment hire.",
        "Compare guided trips for the same group size and number of days. For instance, the indicative price for our eight-day winter expedition is 196,300 KGS for the whole private trip. It’s a programme for experienced freeriders. Confirm the quote for your dates and ask about rentals and lift passes before booking.",
      ] },
    ],
    tip: "Pick the one night you’d be sorry to miss. If it’s the yurt by the lake, keep a day free on either side of that stay so you can swap plans if the weather turns.",
    mapLabel: "Bishkek to Karakol via Issyk-Kul",
    relatedLabel: "Summer and winter tours",
  },
};
