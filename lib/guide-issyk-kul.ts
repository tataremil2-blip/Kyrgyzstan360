import type { TravelGuide } from "./travel-guides";

export const issykKulGuide: TravelGuide = {
  published: "2026-12-20", updated: "2026-12-20",
  inquiry: {
    ru: { label: "Подобрать маршрут по Иссык-Кулю", context: "Хочу съездить из Бишкека на Иссык-Куль и в Каракол. Помогите выбрать берег, остановки и ночёвки под наши даты и бюджет." },
    en: { label: "Plan my Issyk-Kul trip", context: "I’d like to travel from Bishkek to Issyk-Kul and Karakol. Please help me choose a shore, stops and overnight stays for our dates and budget." },
  },
  slug: "issyk-kul-north-or-south",
  image: "/map-photos/74267097.jpg",
  credit: { name: "Ninara from Helsinki, Finland", url: "https://commons.wikimedia.org/wiki/File:Issyk-Kul,_Kyrgyzstan_(43943254394).jpg", license: "CC BY 2.0", terms: "https://creativecommons.org/licenses/by/2.0/" },
  map: "/map?stops=bishkek,cholpon-ata,karakol",
  related: "/tours/group",
  sources: [
    { label: "Visit Kyrgyzstan · Issyk-Kul", href: "https://visitkyrgyzstan.kg/tour/around-issyk-kul-lake-2027/" },
    { label: "Destination Karakol · Jeti-Oguz", href: "https://destinationkarakol.com/what-to-do/day-trips/" },
  ],
  ru: {
    title: "Иссык-Куль — какой берег выбрать, северный или южный?",
    category: "Маршруты у озера",
    description: "Два пути из Бишкека в Каракол. Сравниваем пляжи Чолпон-Аты и каньоны южного берега Иссык-Куля, считаем километры и выбираем место для ночёвки.",
    alt: "Юрты у песчаной бухты Иссык-Куля, за озером видны горы",
    lead: "Представьте первое утро у озера. Хочется после завтрака дойти до пляжа и оставить машину у гостиницы? Я бы поселился в Чолпон-Ате на севере. Если к завтраку вы уже готовы ехать за фотографиями красных скал, присмотритесь к южному берегу и ночёвке в Каджи-Сае.",
    tableTitle: "Из Бишкека в Каракол",
    rows: [
      ["Север через Чолпон-Ату", "Около 399 км и 6 ч 30 мин за рулём."],
      ["Юг с заездом к скалам «Семь Быков»", "Около 429 км и 7 ч 15 мин за рулём."],
      ["Что входит в расчёт", "KyrgyzMap учитывает дорогу по выбранным точкам в одну сторону. Добавьте время на прогулки, обед и съезды с трассы."],
      ["Одна ночь по пути", "На севере я бы выбрал Чолпон-Ату, на юге — Каджи-Сай или Тосор."],
    ],
    sections: [
      { heading: "Северный берег для отдыха у воды", paragraphs: [
        "На развилке у Балыкчы выбирайте дорогу на Чолпон-Ату. Из Бишкека до города около 257 км. Если вы едете с детьми или просто хотите провести пару дней у воды, узнайте у отеля, где находится вход на пляж, нужно ли переходить трассу и входит ли пользование пляжем в стоимость номера.",
        "Утром сходите в музей петроглифов под открытым небом. Среди камней с рисунками можно провести час, а потом вернуться к воде. Если вечером хотите быть в Караколе, оставьте на дорогу из Чолпон-Аты около двух с половиной часов плюс запас на остановки и трафик.",
      ] },
      { heading: "Южный берег для прогулок и красных скал",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Гости на тропе среди цветных гребней каньона Сказка",
          caption: "Каньон Сказка у Тосора. На эту остановку по южному берегу оставьте время для прогулки.",
        },
        paragraphs: [
        "Из Балыкчы поезжайте через Боконбаево в сторону Каджи-Сая. Я бы разбил дорогу на два дня. Первый вечер оставьте для прогулки по берегу. На следующее утро заедьте в каньон Сказка рядом с селом Тосор, где тропинки петляют между рыжими гребнями.",
        "Ближе к Караколу сверните в ущелье Джети-Огуз к скалам «Семь Быков». Оттуда до города остаётся около 32 км. Если хотите пройти выше по долине, выделите на ущелье отдельный день из Каракола.",
        "На карте южный путь задан через «Семь Быков». Съезд в Сказку и заезд к вашему жилью добавьте к расчёту отдельно. Дорога идёт вдоль озера через село Тосор. На высокогорный перевал Тосор подниматься не нужно.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "По южному берегу к «Семи Быкам»" },
      { heading: "Во сколько обойдётся разница в пути", paragraphs: [
        "У этих двух маршрутов разница около 30 км. При условном расходе 10 литров на 100 км получится примерно 40 литров по северу и 43 по югу. Умножьте разницу в три литра на цену на заправке. Затем сравните стоимость ночёвки и питания в двух посёлках на ваши даты.",
        "Если вы уже в Караколе без машины, можно отдельно съездить к «Семи Быкам». Destination Karakol указывает ориентир в 1 500–2 000 сом за машину в одну сторону. Для четверых это 375–500 сом с человека. Заранее уточните цену возвращения и ожидания. Просите довезти до курорта Джети-Огуз у скал. Одноимённое село вы проедете раньше.",
      ] },
      { heading: "Как увидеть оба берега за четыре дня", paragraphs: [
        "В первый день доезжайте до Чолпон-Аты и оставайтесь у воды. Во второй после петроглифов отправляйтесь в Каракол с ночёвкой. На третий день поезжайте обратно по южному берегу через Джети-Огуз до Тосора. В четвёртый утром загляните в Сказку и возвращайтесь в Бишкек через Балыкчы.",
        "Если на всё есть только выходные, я бы выбрал один берег и две остановки. На севере это пляж и петроглифы Чолпон-Аты. На юге — вечер в Каджи-Сае и утро в Сказке. Путь до Каракола в таком случае лучше оставить на другую поездку.",
      ] },
    ],
    tip: "Если выбираете жильё по фотографии пляжа, попросите хозяев показать на карте калитку к воде. От неё проложите пеший путь до вашей комнаты. Так будет понятно, удобно ли возвращаться в номер с детьми или вещами.",
    mapLabel: "По северу через Чолпон-Ату",
    relatedLabel: "Групповой тур с обоими берегами",
  },
  en: {
    title: "Issyk-Kul Lake — north or south shore?",
    category: "Lakeside routes",
    description: "Compare two drives from Bishkek to Karakol, from the beaches of Cholpon-Ata to the red cliffs of Jeti-Oguz. Pick a base and plan your stops around Issyk-Kul.",
    alt: "Yurts beside a sandy bay on Lake Issyk-Kul with mountains across the water",
    lead: "Picture your first morning at the lake. Would you walk down to the beach after breakfast and leave the car at the hotel? I’d stay in Cholpon-Ata on the north shore. If you’d have your camera packed and be ready to head for the red cliffs, try a night in Kadji-Sai on the south shore.",
    tableTitle: "Bishkek to Karakol",
    rows: [
      ["North via Cholpon-Ata", "About 399 km and 6 hr 30 min of driving."],
      ["South via the Seven Bulls cliffs", "About 429 km and 7 hr 15 min of driving."],
      ["What the times cover", "KyrgyzMap estimates one-way driving time between the selected stops. Allow extra time for walks, lunch and detours."],
      ["One night on the way", "I’d pick Cholpon-Ata in the north and Kadji-Sai or Tosor in the south."],
    ],
    sections: [
      { heading: "The north shore for days on the beach", paragraphs: [
        "At Balykchy, take the road to Cholpon-Ata, about 257 km from Bishkek. If you’re travelling with children or simply want a couple of days on the beach, ask your hotel where the entrance is, whether you have to cross the main road and whether beach access is included in your room rate.",
        "Spend an hour among the stone carvings at the open-air petroglyph museum in the morning, then head back to the water. To reach Karakol by evening, allow about two and a half hours for the drive from Cholpon-Ata, plus a margin for stops and traffic.",
      ] },
      { heading: "The south shore for walks and red rock formations",
        photo: {
          src: "/journeys/birthday-45/skazka-canyon.jpeg", position: "50% 57%",
          alt: "Visitors on a trail through the colourful ridges of Skazka Canyon",
          caption: "Skazka Canyon near Tosor. Leave time for a walk at this stop on the south shore.",
        },
        paragraphs: [
        "From Balykchy, drive through Bokonbaevo towards Kadji-Sai. I’d split this journey over two days and spend the first evening walking along the shore. The next morning, stop at Skazka, also known as Fairytale Canyon, near Tosor village. Footpaths wind between rust-coloured ridges.",
        "Closer to Karakol, turn up the Jeti-Oguz valley to the Seven Bulls cliffs. You’ll have about 32 km left to drive to town. If you’d like to hike further up the valley, give Jeti-Oguz a day of its own from Karakol.",
        "The map follows the south shore via the Seven Bulls. Allow extra distance for the turn into Skazka and the drive to your accommodation. Stay on the lakeside road through Tosor village. There’s no need to climb Tosor Pass.",
      ], map: "/map?stops=bishkek,seven-bulls,karakol", mapLabel: "South shore via the Seven Bulls" },
      { heading: "How much extra does the longer drive cost?", paragraphs: [
        "The two routes differ by about 30 km. For a car averaging 10 litres per 100 km, that’s roughly 40 litres on the north shore and 43 on the south. Multiply the extra three litres by the price at the pump, then compare the cost of a room and meals in each village for your dates.",
        "Already in Karakol without a car? Destination Karakol lists a private taxi to Jeti-Oguz at roughly 1,500–2,000 KGS per car one way. Four people splitting the fare would pay 375–500 KGS each. Check the cost of waiting and the return journey before leaving. Ask for Jeti-Oguz Resort by the cliffs. The village of the same name comes first.",
      ] },
      { heading: "A four-day loop taking in both shores", paragraphs: [
        "Spend the first day getting to Cholpon-Ata and enjoying the beach. Visit the petroglyphs on day two and continue to Karakol for the night. On day three, head west along the south shore via Jeti-Oguz and sleep in Tosor. Visit Skazka on the fourth morning before returning to Bishkek via Balykchy.",
        "With just a weekend, I’d choose one shore and two stops. In the north, pair the beach with the rock carvings in Cholpon-Ata. In the south, spend an evening in Kadji-Sai and a morning in Skazka. Save Karakol for another trip.",
      ] },
    ],
    tip: "If a beach photo catches your eye, ask the host to mark the gate down to the water on a map. Trace the walking route back to your room to see how easy it will be with children or beach gear.",
    mapLabel: "North shore via Cholpon-Ata",
    relatedLabel: "Group tour covering both shores",
  },
};
