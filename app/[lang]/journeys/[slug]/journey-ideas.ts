import type { Locale } from "@/lib/i18n";
import { freerideFieldPhotos, winterHorsebackPhotos, type Journey } from "@/lib/journeys";

type Article = NonNullable<Journey["article"]>[Locale];
type Idea = Pick<Article, "title" | "subtitle" | "sections" | "ctaHeading" | "ctaLabel"> & {
  photos: [string, string, ...string[]];
  prompt: string;
};

// Only the full articles have an account of a particular trip. These suggestions
// use the published itineraries and archive photos, not invented guest stories.
const ideas: Record<string, Record<Locale, Idea>> = {
  "private-adventure-with-friends": {
    ru: {
      title: "С друзьями к озёрам Кыргызстана",
      subtitle: "Представьте, что у вас появилось свободное утро. Кто-то из друзей хочет в седло, кто-то — к воде с камерой. На каком озере вы бы задержались?",
      photos: ["Внедорожник на высокогорной дороге", "Горный пейзаж Кыргызстана"],
      sections: [
        { heading: "Первая ночь на Сон-Куле", paragraphs: [
          "За основу можно взять наш шестидневный маршрут из Бишкека. После Кочкора дорога поднимается к Сон-Кулю. Здесь я бы оставил вечер для прогулки вдоль берега и ужина в юрте.",
          "Если мечтаете о конной прогулке, скажите об этом до выезда. Можно попросить хозяев лагеря подобрать лошадей и договориться, где встретиться с друзьями, которые останутся у озера.",
        ] },
        { heading: "Где пригодится лишний день", paragraphs: [
          "В Кок-Кие до воды ещё нужно добраться. От нашего лагеря до Кёль-Суу около пяти километров в одну сторону. Часть компании может пойти пешком, а остальные — поехать верхом. Время встречи у озера лучше согласовать накануне.",
          "По обычной программе после прогулки едем в Нарын. Если хочется провести у озера целый день, я бы предложил вторую ночь в Кок-Кие. Именно так мы спланировали этот участок в поездке с Даниэлем из Оша в Бишкек.",
        ] },
      ],
      ctaHeading: "На каком озере вы бы остались подольше?",
      prompt: "Напишите, сколько вас, сколько дней есть на поездку и что каждый хочет успеть. Подберём ночёвки и посчитаем стоимость для вашей компании.",
      ctaLabel: "Обсудить поездку к озёрам",
    },
    en: {
      title: "A road trip to Kyrgyzstan’s lakes with friends",
      subtitle: "Give your friends a free morning. One wants to ride, another wants to take a camera down to the shore. Which lake would you linger at?",
      photos: ["A 4×4 on a highland track", "Mountain scenery in Kyrgyzstan"],
      sections: [
        { heading: "The first night at Song-Kul", paragraphs: [
          "Our six-day private itinerary is a useful starting point. From Bishkek, the road leads through Kochkor and climbs to Song-Kul. I’d keep the evening free for a walk along the shore and dinner in a yurt.",
          "If you’d like to ride, tell me before we leave. We can ask the camp hosts about horses and pick a meeting point with friends staying by the water.",
        ] },
        { heading: "Where an extra day makes a difference", paragraphs: [
          "At Kok-Kiya you still have the journey to Kel-Suu ahead of you. From our camp it’s about five kilometres each way. Some friends might hike while others ride. Agree on a time to meet at the lake the night before.",
          "We usually drive to Naryn that afternoon. For a full day at the lake, I’d add a second night in Kok-Kiya. That’s how we arranged this stretch on Daniel’s trip from Osh to Bishkek.",
        ] },
      ],
      ctaHeading: "Which lake would you stay longer at?",
      prompt: "Tell me your group size, how many days you have and what each friend would love to do. We’ll work out where to stay and what the trip would cost.",
      ctaLabel: "Plan a trip to the lakes",
    },
  },
  "4x4-adventure-with-friends": {
    ru: {
      title: "На внедорожнике с друзьями по высокогорью Кыргызстана",
      subtitle: "На карте от Сон-Куля до Таш-Рабата всего несколько меток. На серпантинах перевала МЭЛС под этот отрезок я бы оставил целый день.",
      photos: ["Внедорожник пересекает горную реку", "Серпантин над речной долиной в горах Кыргызстана"],
      sections: [
        { heading: "Как разложить кольцо на восемь дней", paragraphs: [
          "Из Бишкека можно заехать к башне Бурана и переночевать в Чон-Кемине. На второй день через Кочкор и перевал Калмак-Ашуу выйдете к Сон-Кулю. Третью ночь удобно провести у каменного караван-сарая Таш-Рабат.",
          "Дальше предлагаю разделить подъезд к Кёль-Суу и саму прогулку. Вечером остановитесь в долине Кок-Кия, утром отправляйтесь к озеру, а после обеда — в Нарын. Пограничные пропуска для всей компании нужно оформить заранее.",
        ] },
        { heading: "Что посчитать до аренды машины", paragraphs: [
          "В смете разделите аренду и топливо на всю компанию. Проживание, питание и поездки верхом посчитайте отдельно для каждого. Возвратный залог за машину покажите отдельной строкой, чтобы понять, сколько денег понадобится при получении ключей.",
          "На участке от Нарына к Иссык-Кулю через Тосор нужен подготовленный внедорожник и опытный водитель. Перед выездом уточним проезд. Если перевал закрыт, пересчитаем километраж и ночёвки для объезда.",
        ] },
      ],
      ctaHeading: "Сколько будет стоить ваш джип-тур?",
      prompt: "Укажите месяц, число участников и хотите ли вы вести машину сами. Обсудим дорогу и сравним расходы с вариантом поездки с водителем-гидом.",
      ctaLabel: "Рассчитать поездку на 4×4",
    },
    en: {
      title: "A 4×4 trip through Kyrgyzstan’s highlands with friends",
      subtitle: "Only a few pins separate Song-Kul and Tash Rabat on the map. I’d set aside a full day for the switchbacks over MELS Pass.",
      photos: ["A 4×4 crossing a mountain river", "Switchbacks above a river valley in Kyrgyzstan"],
      sections: [
        { heading: "Breaking up an eight-day loop", paragraphs: [
          "From Bishkek, stop at Burana Tower and spend the first night in Chon-Kemin. The next day takes you through Kochkor and over Kalmak-Ashuu Pass to Song-Kul. By the third evening you can settle in near the stone caravanserai at Tash Rabat.",
          "For Kel-Suu, I’d split the drive and the walk across two days. Stay in Kok-Kiya, visit the lake in the morning and head for Naryn after lunch. Arrange border permits for everyone in advance.",
        ] },
        { heading: "Before you hire a vehicle", paragraphs: [
          "Split the rental and fuel between friends. Budget for beds, meals and horse rides per person. List the refundable deposit separately so you know how much you’ll need when you collect the keys.",
          "The route from Naryn to Issyk-Kul via Tosor Pass needs an experienced driver and a properly equipped 4×4. We’ll check access before departure and recalculate the distance and overnight stops if a detour is needed.",
        ] },
      ],
      ctaHeading: "What would the drive cost your group?",
      prompt: "Tell me the month, how many friends are coming and who would like to drive. We can compare the costs of driving yourselves and travelling with a driver-guide.",
      ctaLabel: "Estimate my 4×4 trip",
    },
  },
  "summer-festival-adventure": {
    ru: {
      title: "Как совместить летний фестиваль и поездку по Кыргызстану",
      subtitle: "Если ради одного выступления вы готовы проехать полстраны, начните планирование с него. Дорогу, ночёвки и прогулки можно собрать вокруг этой даты.",
      photos: ["Путешественник под открытым небом в высокогорье", "Горы Кыргызстана"],
      sections: [
        { heading: "От площадки до места ночёвки", paragraphs: [
          "Пришлите название фестиваля или ссылку на афишу и отметьте событие, которое хотите увидеть. Сначала уточним у организаторов место и время. От них зависит, получится ли приехать утром или лучше переночевать рядом накануне.",
          "На вечер я бы оставил запас. Если представление затянется, удобнее вернуться в ближайший гостевой дом, а длинный переезд запланировать на утро.",
        ] },
        { heading: "Что добавить к празднику", paragraphs: [
          "Если дорога проходит через Кочкор, можно заглянуть в мастерскую и посмотреть, как работают с войлоком. Для тех, кто хочет попробовать стрельбу из лука или познакомиться с национальными играми, обсудим отдельную встречу с местными жителями.",
          "Когда мы организовывали день рождения на Иссык-Куле для 45 гостей, в программе были прогулка по каньону Сказка и представление в юрте. Из той поездки можно взять идею для своей компании. Состав участников и программу фестиваля определяют его организаторы.",
        ] },
      ],
      ctaHeading: "На какое событие вы собираетесь?",
      prompt: "Укажите даты и что вам интереснее всего. Проверим, как вписать фестиваль в маршрут и где остановиться поблизости.",
      ctaLabel: "Спланировать поездку на фестиваль",
    },
    en: {
      title: "Planning a summer festival trip in Kyrgyzstan",
      subtitle: "If there’s one performance you’d cross the country to see, start with that date. The drives, overnight stops and walks can fit around it.",
      photos: ["A traveller beneath a wide highland sky", "Mountain scenery in Kyrgyzstan in summer"],
      sections: [
        { heading: "From the venue to your guesthouse", paragraphs: [
          "Send the festival name or a link to the programme and tell me which event you want to catch. We’ll confirm the venue and timing with the organisers before deciding whether to arrive in the morning or stay nearby the night before.",
          "I’d leave the evening open. If the performance runs late, you can return to a nearby guesthouse and save the long drive for the morning.",
        ] },
        { heading: "What else could fit into the trip?", paragraphs: [
          "If your route passes through Kochkor, you could visit a felt workshop. If you’d like to try archery or learn about traditional games, we can discuss arranging a separate visit with local hosts.",
          "For a birthday trip to Issyk-Kul with 45 guests, we combined a walk through Skazka Canyon with a performance in a yurt. You could borrow that idea for your group. The festival organisers set their own programme.",
        ] },
      ],
      ctaHeading: "Which event would you like to see?",
      prompt: "Share the dates and what interests you most. We’ll look at where to stay and how to fit the festival into your journey.",
      ctaLabel: "Plan a festival trip",
    },
  },
  "freeride-in-jyrgalan": {
    ru: {
      title: "Фрирайд в Жыргалане с выездом из Каракола",
      subtitle: "До выезда в Жыргалан стоит провести день вместе на трассах Каракола. За несколько спусков станет понятнее, какой ритм подходит всей группе.",
      photos: ["Лыжники пересекают заснеженную горную долину", "Сноубордист делает поворот в свежем снегу", ...freerideFieldPhotos.map(photo => photo.alt.ru)],
      sections: [
        { heading: "Четыре дня на снегу", paragraphs: [
          "В нашей восьмидневной зимней программе первый день катания проходит на базе Каракол. Следом планируем два выезда с ратраком. Один день отводим на Каракольское ущелье, другой — на долину Жыргалан.",
          "После Жыргалана возвращаемся на подготовленные трассы Ала-Тоо. Вечером можно поехать на горячие источники. Если на катание есть только выходные, я бы выбрал два курорта и оставил фрирайд для отдельной поездки.",
        ] },
        { heading: "О чём поговорить с гидом", paragraphs: [
          "Вспомните последний день вне трасс. Какой был снег? Как долго вы катались и на каком участке пришлось остановиться? Полезно услышать ответ каждого участника.",
          "Ночёвку можно планировать в Караколе или в Жыргалане. Конкретный склон и возможность выезда гид оценивает с учётом состояния снега, погоды и подготовки группы.",
        ] },
      ],
      ctaHeading: "Хочется провести день в Жыргалане?",
      prompt: "Напишите, кто катается на лыжах, кто на сноуборде и какой у каждого опыт вне трасс. Обсудим подходящую программу.",
      ctaLabel: "Обсудить фрирайд в Жыргалане",
    },
    en: {
      title: "Freeriding in Jyrgalan from Karakol",
      subtitle: "Before heading to Jyrgalan, I’d spend a day together on the pistes at Karakol. A few runs give the group a chance to find a pace that works for everyone.",
      photos: ["Skiers crossing a snowy mountain valley", "A snowboarder turning in fresh powder", ...freerideFieldPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "Four days on snow", paragraphs: [
          "Our eight-day winter itinerary starts the riding at Karakol Ski Resort. Next come two planned snowcat days, one in Karakol Gorge and one in the Jyrgalan Valley.",
          "After Jyrgalan we’re back on the groomed runs at Ala-Too, with time for the hot springs afterwards. If you only have a weekend on snow, I’d pick the two resorts and save freeriding for a separate trip.",
        ] },
        { heading: "What to tell your guide", paragraphs: [
          "Think of your last day off piste. What was the snow like? How long did you ride and where did you need a break? It helps to hear each person’s answer.",
          "We can plan a night in Karakol or Jyrgalan. The guide assesses the snow, weather and group experience before deciding whether to head out and which terrain to consider.",
        ] },
      ],
      ctaHeading: "Would you like a day in Jyrgalan?",
      prompt: "Tell me who skis, who snowboards and how much off-piste experience each person has. We’ll discuss which itinerary fits.",
      ctaLabel: "Discuss a Jyrgalan trip",
    },
  },
  "winter-adventures-kyrgyzstan": {
    ru: {
      title: "Зимний Кыргызстан для тех, кто не катается на лыжах",
      subtitle: "Что делать в Караколе, пока друзья на склоне? Один день можно провести в седле, а ещё по дороге к городу остановиться у красных скал над снегом.",
      photos: ["Заснеженные горы и сноуборд на переднем плане", "Всадники на заснеженной лесной тропе", ...winterHorsebackPhotos.map(photo => photo.alt.ru)],
      sections: [
        { heading: "По южному берегу Иссык-Куля", paragraphs: [
          "По пути из Бишкека в Каракол можно свернуть в каньоны Ак-Сая. Если хочется больше времени для фотографий, я бы выбрал одну прогулку и оставил запас на светлое время у скал Джети-Огуза.",
          "Вечером удобно остановиться в Караколе. Здесь можно договориться, кто утром поедет на базу, а кто останется в городе. Заранее согласуйте время и место встречи с водителем для каждой части компании.",
        ] },
        { heading: "День, который можно провести вместе", paragraphs: [
          "В зимней программе есть конная прогулка с сопровождающим по Каракольскому ущелью. Скажите, кто впервые садится в седло. От этого зависит, какой длины прогулку предложат местные проводники.",
          "Если хочется целиком посвятить выходные дороге, рассмотрите трёхдневную поездку из Бишкека через Каракол в Энильчек. Для неё заранее уточним пропуска и состояние перевала.",
        ] },
      ],
      ctaHeading: "Какую зиму вы хотите увидеть?",
      prompt: "Расскажите, сколько человек едет и кто хочет кататься, гулять или фотографировать. Подберём общие остановки и раздельные выезды.",
      ctaLabel: "Собрать зимний маршрут",
    },
    en: {
      title: "Winter in Kyrgyzstan for non-skiers",
      subtitle: "What can you do while your friends are on the slopes in Karakol? Spend a morning on horseback and look for red rocks rising above the snow on the drive into town.",
      photos: ["Snowy mountain panorama with a snowboard in the foreground", "Riders following a snow-covered forest trail", ...winterHorsebackPhotos.map(photo => photo.alt.en)],
      sections: [
        { heading: "Along the south shore of Issyk-Kul", paragraphs: [
          "On the drive from Bishkek to Karakol, take a detour into the Ak-Sai canyons. If photography is a priority, I’d pick one walk there and save some daylight for the red cliffs at Jeti-Oguz.",
          "Stay in Karakol and decide who wants to go up to the ski resort the next morning and who wants to explore town. Agree on a pickup time and place for each group with the driver.",
        ] },
        { heading: "A day everyone can share", paragraphs: [
          "Our winter programme includes a guided horse ride through Karakol Gorge. Mention anyone who’s never ridden before so the local guides can suggest a suitable length for the ride.",
          "If you’d rather spend a long weekend on the road, consider a three-day trip from Bishkek via Karakol to Enilchek. We’ll check permits and conditions on the pass in advance.",
        ] },
      ],
      ctaHeading: "How would you spend a winter day?",
      prompt: "Tell me how many people are coming and who wants to ski, walk or take photos. We can plan shared stops and separate outings.",
      ctaLabel: "Plan a winter route",
    },
  },
  "fwtq-kyrgyzstan": {
    ru: {
      title: "FWTQ в Кыргызстане и поездка в горы",
      subtitle: "Если вы планируете поездку вокруг соревнований, сначала сверьте даты и место у организаторов. Здесь можно обсудить дорогу и катание в свободные дни.",
      photos: ["Лыжник на освещённом солнцем горном склоне", "Сноубордист в свежем снегу"],
      sections: [
        { heading: "С чего начать планирование", paragraphs: [
          "Пришлите ссылку на выбранный этап FWTQ и укажите, едете ли вы как участник или поддерживаете друзей. Отметьте обязательные встречи и время, к которому нужно быть на месте. Если в расписании есть резервный день, оставьте его свободным.",
          "По этим данным можно подобрать трансфер, решить, где удобнее ночевать, и оставить время на сборы. Даты этапа, регистрацию и условия доступа на площадку уточняйте у организаторов соревнований.",
        ] },
        { heading: "Если осталось два свободных дня", paragraphs: [
          "Если вам по пути в Каракол, можно взять за основу наши горнолыжные выходные. В субботу по программе катаемся на Ала-Тоо, в воскресенье — на базе Каракол. После катания отправляемся в обратный путь.",
          "Для выезда вне трасс в Жыргалан понадобится отдельный план с гидом. В заявке укажите, сколько человек хочет кататься и какой у каждого опыт на целине.",
        ] },
      ],
      ctaHeading: "Нужны трансфер и проживание в дни соревнований?",
      prompt: "Пришлите расписание и число участников. Обсудим логистику поездки. Регистрация на FWTQ оформляется отдельно у организаторов.",
      ctaLabel: "Обсудить поездку на FWTQ",
    },
    en: {
      title: "Planning a mountain trip around FWTQ in Kyrgyzstan",
      subtitle: "Start by confirming the venue and dates with the event organisers. We can help with travel arrangements and skiing on your free days.",
      photos: ["A skier descending a sunlit slope", "A snowboarder riding through fresh snow"],
      sections: [
        { heading: "What to check before booking a transfer", paragraphs: [
          "Send a link to the FWTQ event you have in mind and tell me whether you’re competing or supporting friends. Mark any compulsory meetings and the time you need to be on site. Keep any reserve days in the schedule free.",
          "With those details we can work out pickup times, where to stay and how long to allow for packing gear. Confirm event dates, registration and access to the venue with the organisers.",
        ] },
        { heading: "Two days free to ride?", paragraphs: [
          "If Karakol fits your travel plans, our ski weekend is one option. The itinerary pairs Saturday at Ala-Too with Sunday at Karakol Ski Resort before the return drive.",
          "For a freeride day in Jyrgalan, plan a separate outing with a guide. Include the number of riders and each person’s experience in fresh snow in your enquiry.",
        ] },
      ],
      ctaHeading: "Need transport and accommodation around the event?",
      prompt: "Share your schedule and group size so we can plan the travel. FWTQ registration is handled separately by the organisers.",
      ctaLabel: "Discuss travel around FWTQ",
    },
  },
};

export function journeyIdea(journey: Journey, lang: Locale): Article | undefined {
  const copy = ideas[journey.slug];
  if (!copy) return;
  const { photos, prompt, ...article } = copy[lang];
  const galleryHeading = lang === "ru" ? "Из фотоархива Эмиля" : "From Emil’s photo archive";
  return {
    ...article,
    cardTitle: article.title,
    cardSubtitle: article.subtitle,
    heroAlt: photos[0],
    galleryHeading,
    ctaParagraphs: [prompt],
    photoAlbum: {
      heading: galleryHeading,
      images: journey.galleryImages.map((src, i) => ({ src, alt: { ru: copy.ru.photos[i], en: copy.en.photos[i] } })),
    },
  };
}

type Reading = { href: string } & Record<Locale, string>;
const lakes = { href: "/guides/kel-suu-kok-kiya", en: "Getting to Kel-Suu from Kok-Kiya", ru: "Как добраться до Кёль-Суу из Кок-Кии" };
const skiing = { href: "/guides/karakol-jyrgalan-skiing", en: "Where to ride in Karakol and Jyrgalan", ru: "Где кататься в Караколе и Жыргалане" };
const routes = { href: "/guides/central-asia-itinerary", en: "Compare the 12-day and 25-day routes", ru: "Сравнить маршруты на 12 и 25 дней" };
const winter = { href: "/winter-freeride", en: "Eight-day winter itinerary and prices", ru: "Зимняя экспедиция на восемь дней и цены" };

export const journeyReading: Record<string, Reading[]> = {
  "12-days-kyrgyzstan": [lakes, routes, { href: "/guides/song-kul-lake", ru: "Как доехать до Сон-Куля", en: "Getting to Song-Kul" }],
  "25-days-central-asia": [routes],
  "private-adventure-with-friends": [lakes, { href: "/guides/day-trips-from-bishkek", ru: "Куда поехать из Бишкека на день", en: "Day trips from Bishkek" },
    { href: "/tours/individual", en: "Six-day private tour and prices", ru: "Индивидуальный тур на шесть дней и цены" }],
  "4x4-adventure-with-friends": [
    { href: "/guides/kyrgyzstan-road-trip-cost", en: "An eight-day budget for four friends", ru: "Смета поездки на восемь дней для четверых" },
    { href: "/tours/highland-loop", en: "A ten-day private 4×4 tour with Emil", ru: "На внедорожнике с Эмилем на 10 дней" },
  ],
  "summer-festival-adventure": [
    { href: "/guides/issyk-kul-north-or-south", ru: "Какой берег Иссык-Куля выбрать", en: "Choosing a shore of Issyk-Kul" },
    { href: "/journeys/birthday-in-kyrgyzstan", en: "A birthday by Issyk-Kul for 45 guests", ru: "День рождения на Иссык-Куле для 45 гостей" },
    { href: "/journeys/colors-and-traditions", en: "Yurt stays and traditional games", ru: "Ночёвки в юртах и национальные игры" },
  ],
  "freeride-in-jyrgalan": [skiing, winter],
  "winter-adventures-kyrgyzstan": [winter, { href: "/tours/enilchek-winter-expedition", en: "A winter drive to Enilchek", ru: "Зимняя поездка в Энильчек" }],
  "fwtq-kyrgyzstan": [skiing, { href: "/tours/ski-weekend-bishkek", en: "Ski weekend from Bishkek", ru: "Горнолыжные выходные из Бишкека" }],
};
