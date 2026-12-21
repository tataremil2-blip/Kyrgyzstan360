type DayCopy = {
  date: string;
  distance?: string;
  route: string;
  overnight: string;
  description: string;
  note?: string;
};

export type ExpeditionDay = {
  day: number;
  km: number | null;
  en: DayCopy;
  ru: DayCopy;
};

// Date ranges cover the day's travel and overnight stay. Kilometres are driving distances only.
export const expeditionDays: ExpeditionDay[] = [
  {
    day: 1,
    km: null,
    en: {
      date: "8–9 Oct",
      route: "Arrival in Tashkent",
      overnight: "City Line Boutique Hotel, Tashkent",
      description: "We meet at Tashkent Airport on the evening of 8 October. It’s about a five-minute drive to City Line Boutique Hotel, where we check in and rest before our first long drive.",
    },
    ru: {
      date: "8–9 октября",
      route: "Прилёт в Ташкент",
      overnight: "City Line Boutique Hotel, Ташкент",
      description: "Вечером 8 октября встречаемся в аэропорту Ташкента. До City Line Boutique Hotel около пяти минут на машине. Заселяемся и отдыхаем перед первым длинным переездом.",
    },
  },
  {
    day: 2,
    km: 400,
    en: {
      date: "9–10 Oct",
      route: "Tashkent → Aibek border → Khujand → Fann Mountains",
      overnight: "Dilovar Homestay, Fann Mountains",
      description: "After an early breakfast, we cross into Tajikistan at the Aibek border and drive through Khujand into the Fann Mountains. We stop for a picnic along the way and check in at Dilovar Homestay in time for dinner.",
    },
    ru: {
      date: "9–10 октября",
      route: "Ташкент → КПП «Айбек» → Худжанд → Фанские горы",
      overnight: "Dilovar Homestay, Фанские горы",
      description: "После раннего завтрака выезжаем к КПП «Айбек» и пересекаем границу с Таджикистаном. Через Худжанд едем в Фанские горы. По пути устраиваем пикник, а к ужину заселяемся в гостевой дом Dilovar Homestay.",
    },
  },
  {
    day: 3,
    km: 250,
    en: {
      date: "10–11 Oct",
      route: "Fann Mountains → Seven Lakes",
      overnight: "Seven Lakes area",
      description: "After breakfast we head for the Seven Lakes, stopping along the shores to take in the mountain views. We have a picnic on the way and reach our accommodation by evening.",
    },
    ru: {
      date: "10–11 октября",
      route: "Фанские горы → Семь озёр",
      overnight: "Район Семи озёр",
      description: "После завтрака отправляемся к Семи озёрам. Делаем остановки на берегу, любуемся горными пейзажами и устраиваем пикник. К вечеру добираемся до места ночлега.",
    },
  },
  {
    day: 4,
    km: 250,
    en: {
      date: "11–12 Oct",
      route: "Seven Lakes → Samarkand",
      overnight: "Samarkand",
      description: "After breakfast we spend a little more time exploring the area around the lakes before crossing back into Uzbekistan. We stop for lunch along the way and reach Samarkand in time for dinner, hotel check-in and an evening walk.",
    },
    ru: {
      date: "11–12 октября",
      route: "Семь озёр → Самарканд",
      overnight: "Самарканд",
      description: "После завтрака ещё немного гуляем в окрестностях озёр и возвращаемся через границу в Узбекистан. Обедаем в пути. К ужину приезжаем в Самарканд, заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 5,
    km: 270,
    en: {
      date: "12–13 Oct",
      route: "Samarkand → Bukhara",
      overnight: "Bukhara",
      description: "We spend the morning exploring Samarkand after breakfast. After lunch we set off for Bukhara, where we check in at the hotel and head out for an evening walk.",
    },
    ru: {
      date: "12–13 октября",
      route: "Самарканд → Бухара",
      overnight: "Бухара",
      description: "После завтрака отправляемся на прогулку по Самарканду. Обедаем в городе и во второй половине дня выезжаем в Бухару. Вечером заселяемся в отель и знакомимся с городом пешком.",
    },
  },
  {
    day: 6,
    km: null,
    en: {
      date: "13–14 Oct",
      route: "Bukhara → Khiva",
      overnight: "Khiva",
      description: "After breakfast we explore the sights of Bukhara. We leave for Khiva after lunch, check in at the hotel in the evening and take a walk through the city.",
    },
    ru: {
      date: "13–14 октября",
      route: "Бухара → Хива",
      overnight: "Хива",
      description: "После завтрака знакомимся с достопримечательностями Бухары. После обеда выезжаем в Хиву. Вечером оставляем вещи в отеле и идём гулять по городу.",
    },
  },
  {
    day: 7,
    km: 300,
    en: {
      date: "14–15 Oct",
      route: "Khiva → Toprak-Kala → Ayaz-Kala → Nukus",
      overnight: "Nukus",
      description: "We take a short walk around Khiva after breakfast and leave before lunch. We visit Toprak-Kala first, then aim to reach Ayaz-Kala by sunset. We continue to Nukus for dinner, hotel check-in and an evening walk.",
    },
    ru: {
      date: "14–15 октября",
      route: "Хива → Топрак-Кала → Аяз-Кала → Нукус",
      overnight: "Нукус",
      description: "После завтрака успеваем ещё немного погулять по Хиве. До обеда выезжаем к крепости Топрак-Кала, а к закату стараемся попасть в Аяз-Калу. Дальше едем в Нукус, где ужинаем, заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 8,
    km: 400,
    en: {
      date: "15–16 Oct",
      route: "Nukus → Muynak Ship Cemetery → Nukus",
      overnight: "Nukus",
      description: "After breakfast at the hotel, we drive to Muynak to walk among the ships on the dry bed of the Aral Sea. We have a picnic before heading back to our hotel in Nukus and taking an evening stroll through the city.",
    },
    ru: {
      date: "15–16 октября",
      route: "Нукус → Кладбище кораблей в Муйнаке → Нукус",
      overnight: "Нукус",
      description: "После завтрака в отеле едем в Муйнак. Гуляем среди кораблей на высохшем дне Аральского моря и устраиваем пикник. Затем возвращаемся в отель в Нукусе, а вечером гуляем по городу.",
    },
  },
  {
    day: 9,
    km: 700,
    en: {
      date: "16–17 Oct",
      route: "Nukus → Navoi",
      overnight: "Navoi",
      description: "We visit the Savitsky Museum after breakfast, then set off towards Bukhara and Navoi. We’ll take the northern route across Uzbekistan only if local advice confirms the road is in good condition. We have dinner and check in at our hotel in Navoi.",
    },
    ru: {
      date: "16–17 октября",
      route: "Нукус → Навои",
      overnight: "Навои",
      description: "После завтрака заходим в музей Савицкого. Впереди длинный переезд в сторону Бухары и Навои. По северному маршруту через Узбекистан поедем, только если на месте подтвердят, что дорога в хорошем состоянии. В Навои ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 10,
    km: 570,
    en: {
      date: "17–18 Oct",
      route: "Navoi → Tashkent",
      overnight: "Tashkent",
      description: "We leave for Tashkent after breakfast and stop for lunch on the way. Once we’ve checked in at our hotel, we head out for an evening walk through the capital.",
    },
    ru: {
      date: "17–18 октября",
      route: "Навои → Ташкент",
      overnight: "Ташкент",
      description: "После завтрака выезжаем в Ташкент. В дороге делаем остановку на обед. В столице заселяемся в отель и выходим на вечернюю прогулку.",
    },
  },
  {
    day: 11,
    km: 414,
    en: {
      date: "18–19 Oct",
      route: "Tashkent → Osh",
      overnight: "Osh",
      description: "After breakfast we leave Tashkent and cross the border from Uzbekistan into Kyrgyzstan. We arrive in Osh in the evening for dinner and hotel check-in.",
    },
    ru: {
      date: "18–19 октября",
      route: "Ташкент → Ош",
      overnight: "Ош",
      description: "После завтрака берём курс на Ош. По пути пересекаем границу Узбекистана и Кыргызстана. Вечером приезжаем в город, ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 12,
    km: 202,
    en: {
      date: "19–20 Oct",
      route: "Osh → Arslanbob → Manas (Jalal-Abad)",
      overnight: "Manas (Jalal-Abad)",
      description: "After breakfast we drive to Arslanbob to see the waterfalls and have a picnic in the forest. We spend the night in Manas, formerly known as Jalal-Abad.",
    },
    ru: {
      date: "19–20 октября",
      route: "Ош → Арсланбоб → Манас (Джалал-Абад)",
      overnight: "Манас (Джалал-Абад)",
      description: "После завтрака едем в Арсланбоб. Идём к водопадам и устраиваем пикник в лесу. На ночь останавливаемся в Манасе, который раньше назывался Джалал-Абад.",
    },
  },
  {
    day: 13,
    km: 500,
    en: {
      date: "20–21 Oct",
      route: "Manas (Jalal-Abad) → Kyzyl-Oi",
      overnight: "Kyzyl-Oi",
      description: "We set out for Kyzyl-Oi after breakfast. We stop for lunch in Chychkan Gorge, then drive through the Suusamyr Valley and reach the village in time for dinner.",
    },
    ru: {
      date: "20–21 октября",
      route: "Манас (Джалал-Абад) → Кызыл-Ой",
      overnight: "Кызыл-Ой",
      description: "После завтрака отправляемся в Кызыл-Ой. На обед останавливаемся в ущелье Чычкан, затем едем через Суусамырскую долину. В село приезжаем к ужину.",
    },
  },
  {
    day: 14,
    km: 450,
    en: {
      date: "21–22 Oct",
      route: "Kyzyl-Oi → Song-Kul → Naryn",
      overnight: "Naryn",
      description: "After breakfast we drive over Kalmak-Ashuu Pass to Song-Kul for a lakeside picnic. We leave the lake via Moldo-Ashuu Pass and continue to Naryn to check in and have dinner.",
      note: "The visit to Song-Kul and both pass crossings depend on the day’s weather and road conditions.",
    },
    ru: {
      date: "21–22 октября",
      route: "Кызыл-Ой → Сон-Куль → Нарын",
      overnight: "Нарын",
      description: "После завтрака поднимаемся к Сон-Кулю через перевал Калмак-Ашуу. Устраиваем пикник на берегу озера. Через перевал Молдо-Ашуу спускаемся в сторону Нарына, где размещаемся на ночь и ужинаем.",
      note: "Поездка к озеру и проезд через оба перевала зависят от погоды и состояния дорог в этот день.",
    },
  },
  {
    day: 15,
    km: 300,
    en: {
      date: "22–23 Oct",
      route: "Naryn → Kel-Suu → Naryn",
      overnight: "Naryn",
      description: "We leave early and drive to the yurt camps. From there we walk about 5 km each way to Kel-Suu, a 10 km round trip. Most of the walk is straightforward, with an uphill stretch just before the lake. Afterwards we drive back to Naryn.",
      note: "The drive to the camps and the walk to the lake depend on local weather and road conditions.",
    },
    ru: {
      date: "22–23 октября",
      route: "Нарын → Кель-Суу → Нарын",
      overnight: "Нарын",
      description: "Рано утром выезжаем к юрточным лагерям. До озера идём пешком. Пройдём около 5 км в каждую сторону, всего 10 км. Большая часть пути несложная, перед самым озером есть подъём. После прогулки возвращаемся в Нарын.",
      note: "Возможность доехать до лагерей и пройти к озеру пешком зависит от погоды и состояния дороги.",
    },
  },
  {
    day: 16,
    km: 260,
    en: {
      date: "23–24 Oct",
      route: "Naryn → Ak-Sai Canyons → Kaji-Sai",
      overnight: "Kaji-Sai",
      description: "After breakfast we head for the southern shore of Issyk-Kul. We explore the Ak-Sai Canyons and have a picnic by the lake before driving on to our hotel in Kaji-Sai.",
    },
    ru: {
      date: "23–24 октября",
      route: "Нарын → каньоны Ак-Сай → Каджи-Сай",
      overnight: "Каджи-Сай",
      description: "После завтрака направляемся на южный берег Иссык-Куля. Осматриваем каньоны Ак-Сай и устраиваем пикник у озера. Затем едем в Каджи-Сай и заселяемся в отель.",
    },
  },
  {
    day: 17,
    km: 150,
    en: {
      date: "24–25 Oct",
      route: "Kaji-Sai → Skazka Canyon → Barskoon → Karakol",
      overnight: "Karakol",
      description: "We visit Skazka Canyon after breakfast, then continue to Barskoon for a walk to the waterfall. We stop for lunch on the way to Karakol and arrive in the evening for dinner and hotel check-in.",
    },
    ru: {
      date: "24–25 октября",
      route: "Каджи-Сай → каньон Сказка → Барскоон → Каракол",
      overnight: "Каракол",
      description: "После завтрака едем в каньон Сказка, а затем в Барскоон, где нас ждёт прогулка к водопаду. По дороге в Каракол останавливаемся на обед. Вечером ужинаем и заселяемся в отель.",
    },
  },
  {
    day: 18,
    km: 150,
    en: {
      date: "25–26 Oct",
      route: "Karakol → Jeti-Oguz → Karakol Gorge → Karakol",
      overnight: "Karakol",
      description: "After breakfast we explore Jeti-Oguz Gorge and head to Karakol Gorge. Here you can choose between a walk and an optional horse ride. We have a picnic outdoors and return to Karakol for dinner and a quiet evening.",
    },
    ru: {
      date: "25–26 октября",
      route: "Каракол → Джети-Огуз → ущелье Каракол → Каракол",
      overnight: "Каракол",
      description: "После завтрака исследуем ущелье Джети-Огуз и отправляемся в ущелье Каракол. Здесь можно прогуляться пешком или верхом. Устраиваем пикник на природе и возвращаемся в Каракол к ужину. Вечер оставляем для отдыха.",
    },
  },
  {
    day: 19,
    km: 60,
    en: {
      date: "26–27 Oct",
      route: "Karakol → Altyn-Arashan",
      overnight: "Altyn-Arashan",
      description: "We ride up to Altyn-Arashan Gorge in a vehicle equipped for mountain roads. After check-in we visit the hot springs, with time to explore the gorge on foot and relax.",
    },
    ru: {
      date: "26–27 октября",
      route: "Каракол → Алтын-Арашан",
      overnight: "Алтын-Арашан",
      description: "В ущелье Алтын-Арашан поднимаемся на машине, подготовленной для горных дорог. Размещаемся на ночь, идём к горячим источникам и оставляем время для прогулки по ущелью и отдыха.",
    },
  },
  {
    day: 20,
    km: 60,
    en: {
      date: "27–28 Oct",
      route: "Altyn-Arashan → Karakol",
      overnight: "Karakol",
      description: "We drive down from Altyn-Arashan to Karakol in the same type of mountain vehicle we used for the ascent.",
    },
    ru: {
      date: "27–28 октября",
      route: "Алтын-Арашан → Каракол",
      overnight: "Каракол",
      description: "Спускаемся из ущелья Алтын-Арашан обратно в Каракол на такой же машине, как на подъёме.",
    },
  },
  {
    day: 21,
    km: 300,
    en: {
      date: "28–29 Oct",
      route: "Karakol → Sary-Jaz → Enilchek → Karakol",
      overnight: "Karakol",
      description: "We leave early for the Sary-Jaz Valley. If the road ahead is open and clear, we continue to the hot springs at Enilchek. Otherwise we spend the day exploring Sary-Jaz. We return to Karakol either way.",
      note: "Even the first leg to Sary-Jaz depends on local weather and road conditions.",
    },
    ru: {
      date: "28–29 октября",
      route: "Каракол → Сары-Джаз → Энильчек → Каракол",
      overnight: "Каракол",
      description: "Рано утром выезжаем в долину Сары-Джаз. Если дорога дальше открыта и расчищена, едем к горячим источникам Энильчека. В противном случае остаёмся исследовать долину. Возвращаемся в Каракол.",
      note: "Выезд в Сары-Джаз тоже зависит от погоды и состояния дороги.",
    },
  },
  {
    day: 22,
    km: 280,
    en: {
      date: "29–30 Oct",
      route: "Karakol → Karkyra → Kegen border → Saty",
      overnight: "Saty",
      description: "After breakfast we drive through Karkyra Gorge and cross from Kyrgyzstan into Kazakhstan at Kegen. We walk by the Kolsai Lakes before checking in at our hotel in Saty and having dinner.",
    },
    ru: {
      date: "29–30 октября",
      route: "Каракол → Каркыра → КПП «Кеген» → Саты",
      overnight: "Саты",
      description: "После завтрака едем через ущелье Каркыра. На КПП «Кеген» пересекаем границу с Казахстаном. Гуляем у Кольсайских озёр, затем заселяемся в отель в посёлке Саты и ужинаем.",
    },
  },
  {
    day: 23,
    km: 320,
    en: {
      date: "30–31 Oct",
      route: "Saty → Charyn Canyon → Almaty",
      overnight: "Almaty",
      description: "After breakfast we drive to Charyn Canyon for a walk among the rock formations. We continue to Almaty, check in at the hotel and head out for an evening walk.",
    },
    ru: {
      date: "30–31 октября",
      route: "Саты → Чарынский каньон → Алматы",
      overnight: "Алматы",
      description: "После завтрака отправляемся в Чарынский каньон и гуляем среди скал. В Алматы заселяемся в отель и выходим на вечернюю прогулку по городу.",
    },
  },
  {
    day: 24,
    km: null,
    en: {
      date: "31 Oct–1 Nov",
      route: "Almaty city tour or contingency day",
      overnight: "Almaty",
      description: "If we’re on schedule, we spend the day touring Almaty. We’ve kept this day in reserve in case the journey takes up to a day longer than planned.",
      note: "We may use this day earlier in the trip for an optional visit to Jyrgalan Gorge around day 20 or 21.",
    },
    ru: {
      date: "31 октября – 1 ноября",
      route: "Алматы — экскурсия по городу или резервный день",
      overnight: "Алматы",
      description: "Если всё идёт по плану, проводим день на экскурсии по Алматы. На случай задержки в пути у нас есть один день в запасе.",
      note: "Резервный день можно использовать раньше, примерно на 20-й или 21-й день, для поездки в ущелье Джыргалан.",
    },
  },
  {
    day: 25,
    km: null,
    en: {
      date: "1–2 Nov",
      route: "Almaty hotel → Almaty Airport",
      overnight: "Departure, overnight stay not specified",
      description: "We take you from your hotel to Almaty Airport for your flight.",
    },
    ru: {
      date: "1–2 ноября",
      route: "Отель в Алматы → аэропорт Алматы",
      overnight: "Вылет, ночёвка не указана",
      description: "Отвозим вас из отеля в аэропорт Алматы к вашему рейсу.",
    },
  },
];

// The travel story keeps the original dates and hotels. The summer tour can
// start on another date, with accommodation confirmed for each group.
export function centralAsiaSummerDays(lang: "ru" | "en") {
  const ru = lang === "ru";
  return expeditionDays.map(({ day, km, ...copy }) => {
    const stop = { day, km, ...copy[lang], date: "" };
    if (day === 1) {
      stop.description = ru
        ? "Встречаемся в аэропорту Ташкента и едем в отель. За ужином обсудим завтрашний выезд в Таджикистан. Впереди длинная дорога, поэтому на первый вечер оставим время отдохнуть."
        : "We meet you at Tashkent Airport and drive to the hotel. Over dinner we’ll go over the next day’s drive to Tajikistan, then leave the evening free to rest.";
      stop.overnight = ru ? "Отель в Ташкенте" : "Hotel in Tashkent";
    }
    if (day === 2) {
      stop.description = ru
        ? "После раннего завтрака едем через КПП «Айбек» в Таджикистан. За Худжандом дорога уходит в Фанские горы. По пути устроим пикник, а к ужину доберёмся до гостевого дома."
        : "After an early breakfast we cross into Tajikistan at Aibek. Beyond Khujand the road climbs into the Fann Mountains. We stop for a picnic and reach our guesthouse in time for dinner.";
      stop.overnight = ru ? "Гостевой дом в Фанских горах" : "Guesthouse in the Fann Mountains";
    }
    if (day === 25) stop.overnight = ru ? "Аэропорт Алматы" : "Almaty Airport";
    return stop;
  });
}

export const expeditionStages = [
  { start: 1, end: 4, ru: "Ташкент и Фанские горы", en: "Tashkent & the Fann Mountains" },
  { start: 5, end: 10, ru: "От Самарканда до Арала", en: "Samarkand to the Aral Sea" },
  { start: 11, end: 15, ru: "Ош и горные озёра", en: "Osh & the high lakes" },
  { start: 16, end: 21, ru: "Иссык-Куль и Каракол", en: "Issyk-Kul & Karakol" },
  { start: 22, end: 25, ru: "Кольсай и Алматы", en: "Kolsai & Almaty" },
];
