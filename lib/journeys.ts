import type { Locale } from "./i18n";

export type JourneySeason = "summer" | "winter";

type JourneyArticleSection = {
  heading: string;
  paragraphs: string[];
};

type JourneyArticleFact = {
  label: string;
  value: string;
};

type JourneyItineraryGroup = {
  country: string;
  places: string;
};

type JourneyArticleCopy = {
  title: string;
  subtitle: string;
  cardTitle: string;
  cardSubtitle: string;
  heroAlt: string;
  sections: JourneyArticleSection[];
  galleryHeading: string;
  ctaHeading: string;
  ctaParagraphs: string[];
  ctaLabel: string;
  ctaLinks?: Array<{ label: string; href: string; variant?: "secondary" }>;
  galleryAfterIntro?: boolean;
  pricingSummary?: string;
  media?: JourneyMedia;
  routeMap?: JourneyRouteMap;
  photoAlbum?: JourneyPhotoAlbum;
  facts?: JourneyArticleFact[];
  itinerary?: {
    heading: string;
    intro: string;
    groups: JourneyItineraryGroup[];
    note: string;
  };
};

export type JourneyReel = {
  title: Record<Locale, string>;
  url: string;
};

export type JourneyDocumentary = {
  title: Record<Locale, string>;
  url: string;
};

export type JourneyMedia = {
  reels?: JourneyReel[];
  documentary?: JourneyDocumentary;
};

export type JourneyRouteMap = {
  src: string;
  alt: Record<Locale, string>;
  heading: Record<Locale, string>;
  caption: Record<Locale, string>;
};

export type JourneyPhotoAlbum = {
  heading: string;
  images: JourneyArticleImage[];
};

export type JourneyArticleImage = {
  src: string;
  alt: Record<Locale, string>;
};

export type Journey = {
  slug: string;
  title: string;
  season: JourneySeason;
  coverImage: string;
  galleryImages: string[];
  duration?: string;
  countries?: string[];
  locations?: string[];
  story?: string;
  route?: string[];
  review?: string;
  reviewerName?: string;
  instagramReelUrl?: string;
  featured?: boolean;
  article?: Record<Locale, JourneyArticleCopy>;
  articleImages?: JourneyArticleImage[];
};


const birthdayArticleImages: JourneyArticleImage[] = [
  { src: "/journeys/birthday-45/arrival-transport.jpeg", alt: { en: "Transport welcoming the group in Kyrgyzstan", ru: "Транспорт для встречи группы в Кыргызстане" } },
  { src: "/journeys/birthday-45/skazka-canyon.jpeg", alt: { en: "Guests exploring Skazka Canyon", ru: "Гости в каньоне Сказка" } },
  { src: "/journeys/birthday-45/eagle-show-audience.jpeg", alt: { en: "Guests watching an eagle-hunting demonstration", ru: "Гости смотрят демонстрацию охоты с беркутом" } },
  { src: "/journeys/birthday-45/eagle-show.jpeg", alt: { en: "Horse riders at a cultural demonstration", ru: "Всадники на культурном представлении" } },
  { src: "/journeys/birthday-45/group-photo.jpeg", alt: { en: "The group together during their Kyrgyzstan journey", ru: "Группа вместе во время путешествия по Кыргызстану" } },
];

const twelveDayExpeditionImages: JourneyArticleImage[] = [
  { src: "/journeys/12-days/guide-map-bishkek.jpeg", alt: { en: "Daniel and his guide looking at a map before the expedition", ru: "Даниэль и гид изучают карту перед экспедицией" } },
  { src: "/journeys/12-days/mountain-rain.jpeg", alt: { en: "Rain over a green mountain valley", ru: "Дождь над зелёной горной долиной" } },
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { en: "A mountain road winding through the Kyrgyz landscape", ru: "Горная дорога среди пейзажей Кыргызстана" } },
  { src: "/journeys/12-days/yurt-sunset.jpeg", alt: { en: "Yurts beneath a colorful sunset", ru: "Юрты на фоне яркого заката" } },
  { src: "/journeys/12-days/route-planning.jpeg", alt: { en: "Daniel and his guide planning the journey by a map", ru: "Даниэль и гид планируют путешествие по карте" } },
  { src: "/journeys/12-days/waterfall-canyon.jpeg", alt: { en: "Waterfall flowing through a rocky canyon", ru: "Водопад в скалистом ущелье" } },
  { src: "/journeys/12-days/winding-mountain-road.jpeg", alt: { en: "Winding road through Kyrgyz mountain highlands", ru: "Извилистая дорога в высокогорье Кыргызстана" } },
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { en: "A lake and distant mountains beneath a blue sky", ru: "Озеро и далёкие горы под голубым небом" } },
  { src: "/journeys/12-days/mountain-overlook.jpeg", alt: { en: "A traveller looking over a dramatic mountain valley", ru: "Путешественник смотрит на горную долину" } },
  { src: "/journeys/12-days/highland-sky.jpeg", alt: { en: "A traveller beneath a wide highland sky", ru: "Путешественник под широким высокогорным небом" } },
  { src: "/journeys/12-days/green-waterfall.jpeg", alt: { en: "Waterfall in a green mountain ravine", ru: "Водопад в зелёном горном ущелье" } },
  { src: "/journeys/12-days/forest-waterfall.jpeg", alt: { en: "Forest waterfall in the mountains", ru: "Лесной водопад в горах" } },
  { src: "/journeys/12-days/sary-chelek-lake.jpeg", alt: { en: "Sary-Chelek Lake", ru: "Озеро Сары-Челек" } },
  { src: "/journeys/12-days/camp-by-lake.jpeg", alt: { en: "A tent beside Sary-Chelek Lake", ru: "Палатка у озера Сары-Челек" } },
  { src: "/journeys/12-days/campfire.jpeg", alt: { en: "Campfire by the lake at night", ru: "Ночной костёр у озера" } },
  { src: "/journeys/12-days/mountain-trail.jpeg", alt: { en: "A traveller on a mountain trail", ru: "Путешественник на горной тропе" } },
];

const centralAsiaExpeditionImages: JourneyArticleImage[] = [
  { src: "/journeys/25-days/central-asia-group-bridge.jpg", alt: { en: "Travelers standing on a wooden bridge above a mountain river", ru: "Путешественники на деревянном мосту над горной рекой" } },
  { src: "/journeys/25-days/central-asia-tiled-arch-entrance.jpg", alt: { en: "Tiled entrance of a historic building", ru: "Мозаичный вход в историческое здание" } },
  { src: "/journeys/25-days/central-asia-river-road-4x4.jpg", alt: { en: "A 4×4 on a cliffside road beside a mountain river", ru: "Внедорожник на горной дороге у реки" } },
  { src: "/journeys/25-days/central-asia-donkey-mountains.jpg", alt: { en: "Local people with a donkey in a mountain valley", ru: "Местные жители с ослом в горной долине" } },
  { src: "/journeys/25-days/central-asia-lakeside-cliff-road.jpg", alt: { en: "Travelers in a 4×4 on a narrow road beside a mountain lake", ru: "Путешественники на внедорожнике на узкой дороге у горного озера" } },
  { src: "/journeys/25-days/central-asia-tiled-arch-orange.jpg", alt: { en: "Traveler beneath a tiled historic arch", ru: "Путешественник под мозаичной исторической аркой" } },
  { src: "/journeys/25-days/central-asia-market-hat.jpg", alt: { en: "Traveler at a market wearing a traditional fur hat", ru: "Путешественник на рынке в традиционной меховой шапке" } },
  { src: "/journeys/25-days/central-asia-desert-ruins.jpg", alt: { en: "Ancient ruins in a desert landscape", ru: "Древние руины в пустынном пейзаже" } },
  { src: "/journeys/25-days/central-asia-aral-ship-top.jpg", alt: { en: "A shipwreck on the dry seabed near the former Aral Sea", ru: "Корабль на высохшем дне бывшего Аральского моря" } },
  { src: "/journeys/25-days/central-asia-aral-ship-desert.jpg", alt: { en: "Traveler beside a shipwreck in the desert", ru: "Путешественник рядом с кораблём в пустыне" } },
  { src: "/journeys/25-days/central-asia-desert-canyon.jpg", alt: { en: "Desert canyon landscape", ru: "Пустынный каньон" } },
  { src: "/journeys/25-days/central-asia-horses-river-road.jpg", alt: { en: "Horses on a road beside a mountain river", ru: "Лошади на дороге у горной реки" } },
  { src: "/journeys/25-days/central-asia-highland-road.jpg", alt: { en: "Off-road vehicle on a highland track", ru: "Внедорожник на высокогорной дороге" } },
  { src: "/journeys/25-days/central-asia-mountain-panorama.jpg", alt: { en: "Snowy mountain range above a high plateau", ru: "Заснеженный горный хребет над высокогорным плато" } },
  { src: "/journeys/25-days/central-asia-eagle-hunting-demo.jpg", alt: { en: "Traditional eagle-hunting demonstration", ru: "Традиционная демонстрация охоты с беркутом" } },
  { src: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg", alt: { en: "Travelers in a boat on a turquoise mountain lake", ru: "Путешественники в лодке на бирюзовом горном озере" } },
  { src: "/journeys/25-days/central-asia-river-crossing.jpg", alt: { en: "Off-road vehicle crossing a mountain river", ru: "Внедорожник пересекает горную реку" } },
  { src: "/journeys/25-days/central-asia-eagle-hunter.jpg", alt: { en: "Local eagle hunter with a golden eagle", ru: "Местный беркутчи с беркутом" } },
];

// This stays deliberately empty until the owner supplies approved cultural-experience photographs.
// The shared album appears automatically as soon as images are added here.
const colorsAndTraditionsImages: JourneyArticleImage[] = [];

export const journeys: Journey[] = [
  {
    slug: "25-days-central-asia",
    title: "25 DAYS ACROSS CENTRAL ASIA",
    season: "summer",
    coverImage: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg",
    galleryImages: centralAsiaExpeditionImages.map((image) => image.src),
    duration: "25 days",
    countries: ["Uzbekistan", "Tajikistan", "Kyrgyzstan", "Kazakhstan"],
    route: ["Tashkent", "Almaty"],
    featured: true,
    article: {
      en: {
        title: "25 Days Across Central Asia: Four Countries, One Epic Adventure",
        subtitle: "From the ancient cities of the Silk Road to the breathtaking mountains of the Tian Shan. Twenty-five days, four countries, and thousands of kilometers of unforgettable roads.",
        cardTitle: "25 Days Across Central Asia",
        cardSubtitle: "Four countries, one private overland expedition",
        heroAlt: "Travelers in a boat on a turquoise mountain lake",
        facts: [
          { label: "Duration", value: "25 days" },
          { label: "Countries", value: "4" },
          { label: "Departure", value: "Tashkent" },
          { label: "Arrival", value: "Almaty" },
        ],
        sections: [
          {
            heading: "One Journey, Four Countries",
            paragraphs: [
              "In autumn 2026, I set off on one of the most ambitious expeditions of my guiding career — a 25-day journey across Central Asia with a family of four travelers.",
              "I accompanied the group as their driver-guide, helping coordinate the route, transportation, logistics, and experiences along the way.",
              "Our expedition brought together four incredible countries: Uzbekistan, Tajikistan, Kyrgyzstan, and Kazakhstan.",
              "Ancient cities, deserts, mountain passes, turquoise lakes, remote villages, and stunning landscapes — all became part of one extraordinary adventure.",
            ],
          },
          {
            heading: "Uzbekistan — Following the Silk Road",
            paragraphs: [
              "Our journey began in Tashkent.",
              "Uzbekistan is a country of fascinating contrasts, where modern cities stand alongside centuries-old architectural masterpieces.",
              "Samarkand is famous for its majestic madrasas and Registan Square. Bukhara takes you back to the days of ancient Silk Road traders, while Khiva welcomes travelers with its historic city walls and maze of narrow streets.",
              "But we wanted to discover more than the famous tourist highlights.",
              "Our journey continued into Karakalpakstan, toward Nukus, Muynak, and the former Aral Sea.",
              "The abandoned ships near Muynak tell a powerful story about one of the world's most significant environmental disasters.",
              "Standing where the sea once stretched across the landscape gives you a completely different perspective on the region.",
              "Our itinerary also included the Savitsky Museum and the ancient desert fortresses of Khorezm.",
            ],
          },
          {
            heading: "Tajikistan — Into the Fann Mountains",
            paragraphs: [
              "Traveling through Khujand, our route led toward the spectacular Fann Mountains and the famous Seven Lakes.",
              "Tajikistan reveals another side of Central Asia: dramatic mountain landscapes, winding roads, traditional villages, and peaceful valleys.",
              "It's the kind of place where you can leave the noise of the city behind and simply enjoy the beauty of nature.",
            ],
          },
          {
            heading: "Kyrgyzstan — The Heart of the Mountains",
            paragraphs: [
              "After Uzbekistan's ancient cities and desert landscapes, our expedition continued into a completely different world.",
              "Kyrgyzstan is a country of mountain roads, incredible lakes, and constantly changing scenery.",
              "Our itinerary connected Osh, Arslanbob, the Suusamyr Valley, Kyzyl-Oi, and the dramatic highlands around Naryn.",
              "The planned highlights also included Song-Kul and Kel-Suu lakes, the southern shore of Issyk-Kul, Skazka Canyon, Barskoon, and Karakol.",
              "Mountain experiences such as Altyn-Arashan, famous for its hot springs, and the remote Sary-Jaz region were also part of the expedition program.",
              "Traveling through Kyrgyzstan requires flexibility. Mountain weather, road conditions, and seasonal access can sometimes change plans.",
              "But these challenges are part of what makes a true overland expedition so special.",
            ],
          },
          {
            heading: "Kazakhstan — The Final Chapter",
            paragraphs: [
              "The final stage of our itinerary led from eastern Kyrgyzstan into Kazakhstan.",
              "The route included the Kolsai Lakes region, the mountain village of Saty, and the extraordinary landscapes of Charyn Canyon.",
              "Our adventure concluded in Almaty.",
              "In just 25 days, we experienced how incredibly diverse Central Asia can be — from ancient Silk Road cities and vast deserts to green valleys, snow-covered peaks, and high-altitude lakes.",
            ],
          },
          {
            heading: "More Than Just a Tour",
            paragraphs: [
              "Over the years, I've learned that the most memorable journeys don't always follow traditional tourist itineraries.",
              "A real expedition is about much more than checking famous places off a list.",
              "It's about the roads between destinations, the people you meet, unexpected discoveries, and the freedom of exploring somewhere new.",
              "That's exactly the kind of personalized travel experience we create at Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Photos from the expedition",
        ctaHeading: "Experience Central Asia Your Way",
        ctaParagraphs: [
          "Would you like to explore four countries in one unforgettable private expedition?",
          "We can organize a customized 25-day journey across Central Asia, designed around your interests, preferred dates, and group size.",
          "Start in Tashkent, Uzbekistan. Finish in Almaty, Kazakhstan.",
          "Whether you're interested in Silk Road history, mountain adventures, scenic road trips, cultural experiences, or remote destinations, we'll help create the right itinerary.",
          "Our team can assist with route planning, transportation, accommodation arrangements, local activities, and guiding throughout your adventure.",
          "Tell us when you'd like to travel and who you're traveling with, and we'll prepare a personalized proposal.",
        ],
        ctaLabel: "Choose This Route",
        pricingSummary: "25 days / 4 countries / Tashkent to Almaty / Indicative price from 1 408 900 KGS (≈ €15,000) per private expedition for up to 4 travelers.",
        itinerary: {
          heading: "Route outline",
          intro: "A compact overview of the expedition program, grouped by country.",
          groups: [
            { country: "Uzbekistan", places: "Tashkent, Samarkand, Bukhara, Khiva, Karakalpakstan, Nukus and Muynak" },
            { country: "Tajikistan", places: "Khujand, the Fann Mountains and the Seven Lakes" },
            { country: "Kyrgyzstan", places: "Osh, Arslanbob, Suusamyr, Kyzyl-Oi, Naryn, Song-Kul, Kel-Suu, Issyk-Kul and Karakol" },
            { country: "Kazakhstan", places: "Kolsai Lakes, Saty, Charyn Canyon and Almaty" },
          ],
          note: "Some mountain locations are weather- and access-dependent; the final route remains flexible.",
        },
        routeMap: {
          src: "/journeys/25-days/central-asia-route-map.png",
          alt: { en: "Owner-provided map overview of the Central Asia expedition from Tashkent to Almaty", ru: "Предоставленная владельцем карта маршрута экспедиции по Центральной Азии от Ташкента до Алматы" },
          heading: { en: "Expedition route", ru: "Маршрут экспедиции" },
          caption: { en: "A visual route overview from Tashkent to Almaty, provided by the expedition owner.", ru: "Визуальная схема пути от Ташкента до Алматы, предоставленная владельцем экспедиции." },
        },
        photoAlbum: { heading: "Photos from the expedition", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Choose This Route", href: "/plan-your-trip?trip=I%20would%20like%20the%2025-day%20Central%20Asia%20expedition%20from%20Tashkent%20to%20Almaty.&duration=25&source=journey-25-days-central-asia" },
          { label: "Get a Custom Quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Central%20Asia%20expedition.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
      ru: {
        title: "25 дней по Центральной Азии: четыре страны, одно большое приключение",
        subtitle: "От древних городов Шёлкового пути до высокогорных озёр Тянь-Шаня. 25 дней, четыре страны и тысячи километров удивительных дорог.",
        cardTitle: "25 дней по Центральной Азии",
        cardSubtitle: "Четыре страны и одна большая индивидуальная экспедиция",
        heroAlt: "Путешественники в лодке на бирюзовом горном озере",
        facts: [
          { label: "Продолжительность", value: "25 дней" },
          { label: "Страны", value: "4" },
          { label: "Старт", value: "Ташкент" },
          { label: "Финиш", value: "Алматы" },
        ],
        sections: [
          {
            heading: "Одно путешествие — четыре страны",
            paragraphs: [
              "Осенью 2026 года я отправился в одну из самых масштабных экспедиций за время своей работы гидом — 25-дневное путешествие по Центральной Азии с семьёй из четырёх человек.",
              "В этой поездке я сопровождал гостей как гид и водитель, помогал организовывать маршрут, решать логистические вопросы и знакомил путешественников с интересными местами.",
              "Мы объединили четыре страны — Узбекистан, Таджикистан, Кыргызстан и Казахстан — в одно большое приключение.",
              "Древние города, пустыни, высокогорные перевалы, бирюзовые озёра, маленькие горные деревни и бесконечно красивые дороги — всё это стало частью нашего путешествия.",
            ],
          },
          {
            heading: "Узбекистан — по следам Великого шёлкового пути",
            paragraphs: [
              "Наше путешествие началось в Ташкенте.",
              "Узбекистан удивляет контрастами. Здесь современные города соседствуют с архитектурными памятниками, которым сотни лет.",
              "Самарканд впечатляет величественными медресе и площадью Регистан. Бухара переносит в атмосферу древнего торгового города, а Хива встречает крепостными стенами и лабиринтами старинных улочек.",
              "Но мы хотели увидеть не только известные туристические достопримечательности.",
              "Поэтому отправились дальше, в Каракалпакстан — к Нукусу, Муйнаку и бывшему Аральскому морю.",
              "Кладбище кораблей в Муйнаке — место, которое заставляет задуматься о масштабах экологических изменений. Там, где когда-то была вода, сегодня простираются огромные пространства высохшего морского дна.",
              "В программе также были музей Савицкого и древние крепости Хорезма.",
            ],
          },
          {
            heading: "Таджикистан — невероятные Фанские горы",
            paragraphs: [
              "Через Худжанд наш маршрут проходил в сторону Фанских гор и знаменитых Семи озёр.",
              "Таджикистан открывает совершенно другую сторону Центральной Азии: высокие горы, глубокие ущелья, извилистые дороги и небольшие поселения.",
              "Здесь особенно приятно забыть о городской суете, остановиться среди гор и просто наслаждаться окружающей природой.",
            ],
          },
          {
            heading: "Кыргызстан — настоящее приключение начинается в горах",
            paragraphs: [
              "После исторических городов и пустынных пейзажей нас ждала совсем другая Центральная Азия.",
              "Кыргызстан — это свобода горных дорог, невероятные озёра и постоянно меняющиеся пейзажи.",
              "Маршрут был спланирован через Ош, Арсланбоб, долину Суусамыр, Кызыл-Ой и высокогорные районы Нарына.",
              "В программе были запланированы озёра Сон-Куль и Кель-Суу, южное побережье Иссык-Куля, каньон Сказка, Барскоон и Каракол.",
              "Горные направления Алтын-Арашан с горячими источниками и труднодоступные районы Сары-Джаза также были частью программы экспедиции.",
              "В таких поездках каждый день — это небольшое приключение. Погода, состояние дорог и высота горных перевалов могут менять планы, поэтому настоящий экспедиционный маршрут всегда требует гибкости.",
              "Но именно благодаря этому путешествия по Кыргызстану получаются такими живыми и запоминающимися.",
            ],
          },
          {
            heading: "Казахстан — финальная глава путешествия",
            paragraphs: [
              "Заключительный этап маршрута проходил через восточный Кыргызстан в Казахстан.",
              "В программу вошли район Кольсайских озёр, посёлок Саты и знаменитый Чарынский каньон с его необычными скальными образованиями.",
              "Финальной точкой нашего большого путешествия стал Алматы.",
              "За 25 дней мы увидели, насколько разной может быть Центральная Азия — от древних городов и пустынь до зелёных долин, заснеженных вершин и высокогорных озёр.",
            ],
          },
          {
            heading: "Больше, чем обычный тур",
            paragraphs: [
              "За годы работы гидом я понял одну вещь: самые интересные путешествия редко укладываются в стандартные туристические программы.",
              "Большая экспедиция — это не просто поездка от одной достопримечательности к другой.",
              "Это новые знакомства, неожиданные открытия, дороги, которые сами становятся частью приключения, и воспоминания, которые остаются на всю жизнь.",
              "Именно такие индивидуальные путешествия мы создаём в Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Фотографии экспедиции",
        ctaHeading: "Путешествие по Центральной Азии под ваши интересы",
        ctaParagraphs: [
          "Хотите пройти через четыре страны в одной большой индивидуальной экспедиции?",
          "Мы можем организовать для вас 25-дневное путешествие по Центральной Азии, адаптировав программу под ваши даты, интересы и количество путешественников.",
          "Начало — Ташкент, Узбекистан. Завершение — Алматы, Казахстан.",
          "Исторические города, горные маршруты, природные достопримечательности, внедорожные приключения или сочетание всего сразу — маршрут строится вокруг ваших пожеланий.",
          "Мы поможем с планированием поездки, транспортом, размещением, активностями и сопровождением.",
          "Расскажите нам, с кем и когда хотите отправиться в путь, — и мы подготовим индивидуальное предложение.",
        ],
        ctaLabel: "Выбрать этот маршрут",
        pricingSummary: "25 дней / 4 страны / Ташкент — Алматы / предварительная стоимость от 1 408 900 KGS (≈ €15,000) за индивидуальную экспедицию для группы до 4 человек.",
        itinerary: {
          heading: "Обзор маршрута",
          intro: "Краткая схема экспедиционной программы по странам.",
          groups: [
            { country: "Узбекистан", places: "Ташкент, Самарканд, Бухара, Хива, Каракалпакстан, Нукус и Муйнак" },
            { country: "Таджикистан", places: "Худжанд, Фанские горы и Семь озёр" },
            { country: "Кыргызстан", places: "Ош, Арсланбоб, Суусамыр, Кызыл-Ой, Нарын, Сон-Куль, Кель-Суу, Иссык-Куль и Каракол" },
            { country: "Казахстан", places: "Кольсайские озёра, Саты, Чарынский каньон и Алматы" },
          ],
          note: "Часть горных направлений зависит от погоды и доступности; окончательный маршрут остаётся гибким.",
        },
        routeMap: {
          src: "/journeys/25-days/central-asia-route-map.png",
          alt: { en: "Owner-provided map overview of the Central Asia expedition from Tashkent to Almaty", ru: "Предоставленная владельцем карта маршрута экспедиции по Центральной Азии от Ташкента до Алматы" },
          heading: { en: "Expedition route", ru: "Маршрут экспедиции" },
          caption: { en: "A visual route overview from Tashkent to Almaty, provided by the expedition owner.", ru: "Визуальная схема пути от Ташкента до Алматы, предоставленная владельцем экспедиции." },
        },
        photoAlbum: { heading: "Фотографии экспедиции", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Выбрать этот маршрут", href: "/plan-your-trip?trip=%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%2025-%D0%B4%D0%BD%D0%B5%D0%B2%D0%BD%D1%83%D1%8E%20%D1%8D%D0%BA%D1%81%D0%BF%D0%B5%D0%B4%D0%B8%D1%86%D0%B8%D1%8E%20%D0%BF%D0%BE%20%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9%20%D0%90%D0%B7%D0%B8%D0%B8%20%D0%B8%D0%B7%20%D0%A2%D0%B0%D1%88%D0%BA%D0%B5%D0%BD%D1%82%D0%B0%20%D0%B2%20%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B.&duration=25&source=journey-25-days-central-asia" },
          { label: "Рассчитать моё путешествие", href: "/plan-your-trip?trip=%D0%A5%D0%BE%D1%87%D1%83%20%D1%80%D0%B0%D1%81%D1%81%D1%87%D0%B8%D1%82%D0%B0%D1%82%D1%8C%20%D0%B8%D0%BD%D0%B4%D0%B8%D0%B2%D0%B8%D0%B4%D1%83%D0%B0%D0%BB%D1%8C%D0%BD%D1%83%D1%8E%20%D1%8D%D0%BA%D1%81%D0%BF%D0%B5%D0%B4%D0%B8%D1%86%D0%B8%D1%8E%20%D0%BF%D0%BE%20%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9%20%D0%90%D0%B7%D0%B8%D0%B8.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
    },
  },
  {
    slug: "12-days-kyrgyzstan",
    title: "12 DAYS ACROSS KYRGYZSTAN",
    season: "summer",
    coverImage: "/journeys/12-days/hero-mountain-road.jpeg",
    galleryImages: [
      "/journeys/12-days/route-planning.jpeg",
      "/journeys/12-days/sary-chelek-lake.jpeg",
      "/journeys/12-days/camp-by-lake.jpeg",
      "/journeys/12-days/campfire.jpeg",
      "/journeys/12-days/mountain-trail.jpeg",
    ],
    countries: ["Kyrgyzstan"],
    featured: true,
    article: {
      en: {
        title: "12 Days Across Kyrgyzstan: A 3,000 km Adventure",
        subtitle: "One traveler from Switzerland. One local guide. Twelve days exploring Kyrgyzstan's mountains, lakes, and breathtaking landscapes.",
        cardTitle: "12 Days Across Kyrgyzstan",
        cardSubtitle: "3,000 km of mountains, lakes and remote roads",
        heroAlt: "A mountain road winding through the Kyrgyz landscape",
        sections: [
          {
            heading: "It All Started with One Travel Request",
            paragraphs: [
              "One day, I received a message from Daniel, a traveler from Switzerland who wanted to experience something different in Kyrgyzstan.",
              "He wasn't looking for a typical sightseeing tour. He wanted a real adventure — remote mountain lakes, hidden valleys, winding mountain passes, off-road routes, and nights surrounded by nature.",
              "I designed a personalized 12-day itinerary covering approximately 3,000 kilometers, taking care of the route planning and expedition logistics.",
              "Once everything was arranged, we met in Osh, packed our equipment, and set off to explore Kyrgyzstan.",
            ],
          },
          {
            heading: "Our First Adventure — Sary-Chelek",
            paragraphs: [
              "Our journey began with a drive toward one of Kyrgyzstan's most beautiful mountain lakes: Sary-Chelek.",
              "Winding roads, green valleys, small villages, and constantly changing landscapes made even the first day of driving an adventure.",
              "The following day, we explored the area around the lake and set up camp near the water.",
              "That evening, it started raining.",
              "We prepared a barbecue, made a campfire, and spent the evening sharing stories about travel and adventure.",
              "The rain continued throughout the night.",
              "But when morning arrived, the clouds cleared, revealing an incredible mountain lake right outside our tent.",
              "It became one of the most memorable camping experiences of the entire journey.",
            ],
          },
          {
            heading: "Kyrgyzstan Beyond the Tourist Trails",
            paragraphs: [
              "Our mission was simple but ambitious: discover as much of Kyrgyzstan's incredible diversity as possible in just twelve days.",
              "We planned an expedition through remote highlands, historical landmarks, mountain valleys, and some of the country's most scenic roads.",
              "Our itinerary included the Sary-Chelek region, the ancient Tash-Rabat caravanserai, the Kel-Suu Lake area, the Naryn highlands, Issyk-Kul, and Karakol.",
              "A journey like this requires careful planning, flexibility, and extensive knowledge of local conditions.",
              "But that's what makes a private expedition special. Every day offers new landscapes, experiences, and opportunities to discover something unexpected.",
            ],
          },
          {
            heading: "Twelve Days of Real Adventure",
            paragraphs: [
              "Throughout the trip, we filmed our experiences, captured memorable moments, and shared parts of the journey through our travel blog.",
              "On this page, you can explore our Instagram Reels, expedition photographs, and a full-length travel video.",
              "It's a chance to discover Kyrgyzstan through our own experience — real moments, real landscapes, and real adventures.",
            ],
          },
          {
            heading: "More Than Just a Tour",
            paragraphs: [
              "For me, the best part of being a local guide is creating journeys that truly match each traveler's interests.",
              "Some people want to discover famous lakes and landmarks. Others dream of exploring remote mountain roads. And some simply want to escape the crowds and experience the freedom of traveling through nature.",
              "That's exactly the kind of personalized adventure we create at Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Moments from the expedition",
        ctaHeading: "Experience This Journey Yourself",
        ctaParagraphs: [
          "12 days · Around 3,000 km · Private expedition",
          "Inspired by Daniel's adventure?",
          "We can organize a similar 12-day journey across Kyrgyzstan, customized to your interests, travel dates, and group size.",
          "Indicative Trip Price — 306 100 KGS (≈ $3,500). This is an estimated price for a private trip, not a per-person rate. The final quotation depends on the number of travelers, vehicle, accommodation, travel dates, and selected activities.",
          "Tell us how many people will be traveling and what you'd love to experience. We'll create a personalized travel proposal for you.",
        ],
        ctaLabel: "Choose This Route",
        galleryAfterIntro: true,
        pricingSummary: "12 days / Approx. 3,000 km / Indicative price 306 100 KGS (≈ $3,500) per private trip.",
        routeMap: {
          src: "/journeys/12-days/expedition-route-map.png",
          alt: {
            en: "Map overview of the 12-day Kyrgyzstan expedition route",
            ru: "Карта маршрута 12-дневной экспедиции по Кыргызстану",
          },
          heading: { en: "Route overview", ru: "Карта маршрута" },
          caption: {
            en: "A visual overview of the expedition route across Kyrgyzstan.",
            ru: "Визуальная схема маршрута экспедиции по Кыргызстану.",
          },
        },
        photoAlbum: { heading: "Photos from Our Expedition", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Choose This Route", href: "/plan-your-trip?trip=I%20would%20like%20the%2012-day%20Kyrgyzstan%20route%2C%20around%203%2C000%20km.&duration=12&source=journey-12-days-kyrgyzstan" },
          { label: "Get a Custom Quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20similar%20private%20journey%20through%20Kyrgyzstan.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      ru: {
        title: "12 дней вокруг Кыргызстана: 3000 километров приключений",
        subtitle: "Один путешественник из Швейцарии. Один местный гид. 12 дней среди гор, озёр и невероятных пейзажей Кыргызстана.",
        cardTitle: "12 дней вокруг Кыргызстана",
        cardSubtitle: "3000 км гор, озёр и труднодоступных дорог",
        heroAlt: "Горная дорога среди пейзажей Кыргызстана",
        sections: [
          {
            heading: "Всё началось с одной заявки",
            paragraphs: [
              "Однажды ко мне обратился Даниэль — путешественник из Швейцарии, который хотел организовать необычное путешествие по Кыргызстану.",
              "Его интересовали не стандартные экскурсии, а настоящее приключение: высокогорные озёра, труднодоступные ущелья, перевалы, горные дороги и ночёвки на природе.",
              "Я разработал для него индивидуальную программу на 12 дней с маршрутом протяжённостью около 3000 километров, продумал логистику и организацию экспедиции.",
              "После согласования всех деталей мы встретились в городе Ош, загрузили необходимое снаряжение и отправились исследовать Кыргызстан.",
            ],
          },
          {
            heading: "Первое приключение — Сары-Челек",
            paragraphs: [
              "Наше путешествие началось с дороги к одному из самых живописных озёр Кыргызстана — Сары-Челек.",
              "Горные дороги, зелёные долины, небольшие деревни и постоянно меняющиеся пейзажи сделали даже первый переезд настоящей частью приключения.",
              "На следующий день мы исследовали окрестности озера и разбили лагерь у воды.",
              "Вечером начался дождь. Мы приготовили шашлык, развели костёр и провели вечер за разговорами о путешествиях. Дождь продолжался всю ночь.",
              "А утром небо прояснилось, и прямо из палатки открылся потрясающий вид на горное озеро. Эта ночёвка стала одним из самых ярких воспоминаний нашего путешествия.",
            ],
          },
          {
            heading: "Кыргызстан за пределами обычных маршрутов",
            paragraphs: [
              "Наша задача была простой и одновременно амбициозной — за 12 дней увидеть как можно больше разных уголков страны.",
              "Мы планировали путешествие через высокогорные районы, исторические места, отдалённые долины и живописные дороги Кыргызстана.",
              "В программу вошли направления Сары-Челек, Таш-Рабат, район озера Кель-Суу, горные долины Нарына, Иссык-Куль и Каракол.",
              "Такое путешествие требует тщательной подготовки, гибкого графика и хорошего понимания местных дорог и условий. Но именно в этом и заключается особая атмосфера индивидуальной экспедиции: каждый новый день может подарить совершенно другие пейзажи, впечатления и открытия.",
            ],
          },
          {
            heading: "12 дней настоящих эмоций",
            paragraphs: [
              "Во время путешествия мы снимали видео, фотографировали самые интересные моменты и делились происходящим в своём тревел-блоге.",
              "Рилсы, фотографии экспедиции и полноценный фильм появятся на этой странице по мере публикации. Это возможность увидеть Кыргызстан таким, каким мы увидели его сами — без постановочных кадров и заранее написанных сценариев.",
            ],
          },
          {
            heading: "Не просто тур, а путешествие под ваши интересы",
            paragraphs: [
              "Для меня самое интересное в работе гида — создавать путешествия, которые подходят конкретному человеку.",
              "Кто-то хочет увидеть знаменитые озёра и достопримечательности. Кто-то мечтает о труднодоступных горных маршрутах. А кому-то важно просто уехать подальше от городской суеты и почувствовать настоящую свободу.",
              "Именно такие индивидуальные путешествия мы создаём в Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Моменты экспедиции",
        ctaHeading: "Повторите это приключение",
        ctaParagraphs: [
          "12 дней · Около 3000 км · Индивидуальная экспедиция",
          "Хотите отправиться по похожему маршруту? Мы можем организовать для вас 12-дневное путешествие по Кыргызстану, адаптировав программу под ваши интересы, количество участников и желаемые даты.",
          "Ориентировочная стоимость — 306 100 KGS (≈ $3,500). Это предварительный ориентир за индивидуальную поездку, а не цена за человека. Итоговая стоимость зависит от количества путешественников, выбранного транспорта, проживания, дат и дополнительных активностей.",
          "Расскажите нам, сколько человек планирует путешествовать и какие места вы хотите посетить. Мы подготовим для вас индивидуальное предложение.",
        ],
        ctaLabel: "Выбрать этот маршрут",
        galleryAfterIntro: true,
        pricingSummary: "12 дней / около 3000 км / ориентировочная стоимость 306 100 KGS (≈ $3,500) за индивидуальную поездку.",
        routeMap: {
          src: "/journeys/12-days/expedition-route-map.png",
          alt: {
            en: "Map overview of the 12-day Kyrgyzstan expedition route",
            ru: "Карта маршрута 12-дневной экспедиции по Кыргызстану",
          },
          heading: { en: "Route overview", ru: "Карта маршрута" },
          caption: {
            en: "A visual overview of the expedition route across Kyrgyzstan.",
            ru: "Визуальная схема маршрута экспедиции по Кыргызстану.",
          },
        },
        photoAlbum: { heading: "Фотографии нашего путешествия", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Выбрать этот маршрут", href: "/plan-your-trip?trip=%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%2012-%D0%B4%D0%BD%D0%B5%D0%B2%D0%BD%D1%8B%D0%B9%20%D0%BC%D0%B0%D1%80%D1%88%D1%80%D1%83%D1%82%20%D0%BF%D0%BE%20%D0%9A%D1%8B%D1%80%D0%B3%D1%8B%D0%B7%D1%81%D1%82%D0%B0%D0%BD%D1%83%20%D0%BE%D0%BA%D0%BE%D0%BB%D0%BE%203000%20%D0%BA%D0%BC.&duration=12&source=journey-12-days-kyrgyzstan" },
          { label: "Рассчитать похожее путешествие", href: "/plan-your-trip?trip=%D0%A5%D0%BE%D1%87%D1%83%20%D0%BF%D0%BE%D1%85%D0%BE%D0%B6%D0%B5%D0%B5%20%D0%B8%D0%BD%D0%B4%D0%B8%D0%B2%D0%B8%D0%B4%D1%83%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B5%20%D0%BF%D1%83%D1%82%D0%B5%D1%88%D0%B5%D1%81%D1%82%D0%B2%D0%B8%D0%B5%20%D0%BF%D0%BE%20%D0%9A%D1%8B%D1%80%D0%B3%D0%B8%D0%B7%D1%81%D1%82%D0%B0%D0%BD%D1%83.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
    },
  },
  {
    slug: "birthday-in-kyrgyzstan",
    title: "A BIRTHDAY IN KYRGYZSTAN",
    season: "summer",
    coverImage: "/journeys/birthday-45/IMG_7157.jpeg",
    galleryImages: birthdayArticleImages.map(({ src }) => src),
    countries: ["Kyrgyzstan"],
    featured: true,
    articleImages: birthdayArticleImages,
    article: {
      en: {
        title: "A Birthday Adventure in Kyrgyzstan for 45 Guests",
        subtitle: "45 guests, breathtaking mountains, unforgettable adventures, and one extraordinary birthday celebration.",
        cardTitle: "A Birthday Adventure in Kyrgyzstan",
        cardSubtitle: "A special celebration, 45 guests, and unforgettable adventures",
        heroAlt: "Guests horseback riding in the green mountains of Kyrgyzstan",
        sections: [
          {
            heading: "A Birthday That Became an Adventure",
            paragraphs: [
              "We received a special request: to help organize a birthday celebration in Kyrgyzstan for a group of 45 guests.",
              "The idea was to create something more than a traditional party — a journey filled with beautiful landscapes, local culture, exciting activities, and unforgettable shared experiences.",
              "Our team helped coordinate transportation, activities, travel arrangements, and guiding throughout the trip.",
              "We welcomed all 45 guests at the airport, and the adventure began!",
            ],
          },
          {
            heading: "From Issyk-Kul Lake to the Mountains",
            paragraphs: [
              "Throughout the journey, our guests discovered some of the most beautiful places in Kyrgyzstan.",
              "We explored the colorful rock formations of Skazka Canyon, enjoyed swimming in the waters of Issyk-Kul Lake, and experienced horseback riding through lush mountain landscapes and pine forests.",
              "Another highlight was a traditional eagle-hunting demonstration, introducing the group to one of Kyrgyzstan's most fascinating cultural traditions.",
            ],
          },
          {
            heading: "A Celebration with Kyrgyz Traditions",
            paragraphs: [
              "A special cultural performance was also arranged in a large traditional yurt surrounded by mountains.",
              "It was a wonderful opportunity to experience Kyrgyz hospitality, discover local customs, and celebrate together in an extraordinary setting.",
              "But the most memorable part of the journey was the people — their smiles, laughter, shared adventures, and the memories they created together.",
            ],
          },
          {
            heading: "45 Guests, Countless Memories",
            paragraphs: [
              "Being part of this experience as guides and helping organize such a special celebration was incredibly rewarding.",
              "By the end of the trip, our guests were sharing enthusiastic feedback. Many said they would love to return to Kyrgyzstan again.",
              "Moments like these are exactly why we love creating travel experiences.",
            ],
          },
        ],
        galleryHeading: "Moments from the journey",
        ctaHeading: "Planning your own special event in Kyrgyzstan?",
        ctaParagraphs: [
          "Whether you're organizing a birthday celebration, corporate retreat, team-building experience, family gathering, or a private journey with a large group, we're here to help.",
          "We can assist with customized itineraries, transportation, accommodations, outdoor activities, cultural experiences, and local guiding.",
          "Tell us your idea, and let's turn it into an unforgettable adventure.",
        ],
        ctaLabel: "Plan your group adventure",
      },
      ru: {
        title: "День рождения в Кыргызстане для 45 гостей",
        subtitle: "45 гостей, горы, приключения и незабываемый праздник в сердце Кыргызстана.",
        cardTitle: "День рождения в Кыргызстане",
        cardSubtitle: "Особенный праздник, 45 гостей и незабываемые приключения",
        heroAlt: "Гости на конной прогулке среди зелёных гор Кыргызстана",
        sections: [
          {
            heading: "День рождения, который стал настоящим путешествием",
            paragraphs: [
              "К нам обратились с необычным запросом — помочь организовать день рождения в Кыргызстане для большой компании из 45 человек.",
              "Хотелось создать не просто праздничное мероприятие, а настоящее приключение: познакомить гостей с природой Кыргызстана, его культурой и традициями, подарить яркие эмоции и воспоминания.",
              "Наша команда помогала с организацией поездки, транспортом, программой мероприятий и сопровождением гостей. Мы встретили всех 45 участников в аэропорту — и отправились навстречу приключениям!",
            ],
          },
          {
            heading: "От Иссык-Куля до горных ущелий",
            paragraphs: [
              "За время путешествия гости увидели одни из самых красивых мест Кыргызстана.",
              "Мы посетили удивительный каньон Сказка с его разноцветными скалами, искупались в озере Иссык-Куль и отправились на конные прогулки среди зелёных гор и хвойных лесов.",
              "Одним из ярких впечатлений стало Eagle Show — знакомство с древней кыргызской традицией охоты с беркутом.",
            ],
          },
          {
            heading: "Праздник с кыргызским колоритом",
            paragraphs: [
              "Для гостей также организовали специальное культурное представление в большой традиционной юрте среди гор.",
              "Это была возможность ближе познакомиться с кыргызскими обычаями, почувствовать местное гостеприимство и провести незабываемое время вместе.",
              "Но главное в таких путешествиях — люди. Их улыбки, смех, новые впечатления и моменты, которые остаются в памяти надолго.",
            ],
          },
          {
            heading: "45 гостей — тысячи эмоций",
            paragraphs: [
              "Для нас было особенно приятно стать частью этого события, помогать с организацией и сопровождать участников в качестве гидов.",
              "По окончании поездки гости делились восторженными впечатлениями. Многим настолько понравился Кыргызстан, что они выразили желание вернуться сюда снова.",
              "Именно ради таких моментов мы и создаём путешествия.",
            ],
          },
        ],
        galleryHeading: "Моменты путешествия",
        ctaHeading: "Хотите организовать своё мероприятие в Кыргызстане?",
        ctaParagraphs: [
          "День рождения, корпоративный выезд, тимбилдинг, семейный праздник или путешествие большой компанией — мы поможем разработать индивидуальную программу.",
          "Маршруты, транспорт, размещение, активности, культурные мероприятия и местные гиды — всё подбирается под ваши пожелания и формат поездки.",
          "Расскажите нам свою идею — и мы поможем превратить её в настоящее приключение.",
        ],
        ctaLabel: "Организовать групповую поездку",
      },
    },
  },
  {
    slug: "colors-and-traditions",
    title: "COLORS & TRADITIONS OF KYRGYZSTAN",
    season: "summer",
    coverImage: "",
    galleryImages: colorsAndTraditionsImages.map((image) => image.src),
    countries: ["Kyrgyzstan"],
    featured: true,
    article: {
      en: {
        title: "Colors & Traditions of Kyrgyzstan",
        subtitle: "Stay in a traditional Kyrgyz yurt, ride horses through spectacular mountain landscapes, and experience the living heritage of Central Asia's nomadic culture.",
        cardTitle: "Colors & Traditions of Kyrgyzstan",
        cardSubtitle: "Nomadic life, yurt stays, horse riding and cultural experiences",
        heroAlt: "",
        sections: [
          {
            heading: "Discover the Soul of Kyrgyzstan",
            paragraphs: [
              "Kyrgyzstan is much more than breathtaking mountains, crystal-clear lakes, and beautiful natural landscapes.",
              "It is a country shaped by centuries of traditions, hospitality, and a deep connection between people, animals, and the land.",
              "For generations, nomadic and semi-nomadic communities moved between seasonal pastures, lived in yurts, raised horses, and passed their knowledge and customs from one generation to the next.",
              "Today, this remarkable heritage remains an important part of Kyrgyz identity.",
              "At Kyrgyzstan360, we believe the best way to discover a culture is to experience it firsthand.",
              "We can help you create a journey where you don't simply observe local traditions — you become part of the experience.",
            ],
          },
          {
            heading: "Sleep Under the Stars in a Traditional Yurt",
            paragraphs: [
              "Imagine waking up surrounded by green mountains, stepping outside your yurt, and watching the morning sunlight spread across endless alpine pastures.",
              "The yurt is a traditional portable home and one of the most recognizable symbols of Kyrgyz nomadic culture.",
              "We can arrange stays in authentic yurt camps, where you'll have the opportunity to experience local hospitality, traditional food, and the peaceful rhythm of life in the mountains.",
              "Interested in learning how a yurt is built?",
              "We can also arrange an introduction to the traditional yurt-assembly process, from its wooden framework to its felt covering, when local hosts and seasonal conditions allow.",
            ],
          },
          {
            heading: "Explore the Mountains on Horseback",
            paragraphs: [
              "Horses have played an essential role in Kyrgyz history and everyday life.",
              "For generations, they were much more than transportation — they were companions in the mountains and a vital part of nomadic culture.",
              "We can organize guided horseback journeys through scenic valleys, alpine meadows, and breathtaking mountain landscapes.",
              "Whether you're a first-time rider or an experienced horse enthusiast, we can help select a suitable route and riding experience.",
            ],
          },
          {
            heading: "Try Traditional Archery and Nomadic Games",
            paragraphs: [
              "Have you ever wondered what skills were important in the lives of Central Asian nomads?",
              "Discover traditional archery, cultural games, and demonstrations inspired by the region's rich nomadic heritage.",
              "With experienced instructors, you can try archery and learn about its historical significance.",
              "Depending on availability, we can also arrange traditional horseback performances and demonstrations of national games.",
            ],
          },
          {
            heading: "Traditional Clothing, Crafts, and Kyrgyz Heritage",
            paragraphs: [
              "Colorful traditional costumes, embroidered garments, felt carpets, and intricate ornaments are all part of Kyrgyzstan's remarkable cultural identity.",
              "Discover traditional clothing, learn about the meanings behind local patterns, and try on national costumes for memorable photographs when arranged with local hosts.",
              "We can also introduce you to local artisans who continue to preserve traditional crafts and techniques.",
            ],
          },
          {
            heading: "Taste the Flavors of Kyrgyzstan",
            paragraphs: [
              "No cultural journey is complete without discovering local cuisine.",
              "Freshly prepared boorsok, traditional beshbarmak, homemade dishes, tea, and kumis are just some of the flavors associated with Kyrgyz hospitality.",
              "We can arrange traditional meals in yurts, introductions to local cooking traditions, and opportunities to meet the people who keep these customs alive.",
            ],
          },
          {
            heading: "Your Own Nomadic Cultural Experience",
            paragraphs: [
              "Every journey can be different.",
              "You might want to spend a night in a mountain yurt camp, enjoy a peaceful horseback ride, or join a cultural program that brings together local cuisine, traditional games, crafts, and everyday nomadic heritage.",
              "Some travelers prefer a short cultural experience. Others want several days of authentic mountain life.",
              "We'll help design a personalized itinerary based on your interests, travel dates, and group size.",
              "Discover Kyrgyzstan through its people, stories, and living traditions.",
            ],
          },
        ],
        galleryHeading: "Photos from cultural experiences",
        photoAlbum: { heading: "Photos from cultural experiences", images: colorsAndTraditionsImages },
        ctaHeading: "Create Your Own Cultural Adventure",
        ctaParagraphs: [
          "Tell us what you'd love to experience, when you're planning to visit, and how many people will be traveling.",
          "We'll help arrange suitable activities, accommodation, transportation, and a personalized itinerary.",
        ],
        ctaLabel: "Plan Your Cultural Experience",
        pricingSummary: "On request",
        ctaLinks: [
          { label: "Plan Your Cultural Experience", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Kyrgyz%20cultural%20experience%20with%20yurt%20stays%2C%20horseback%20riding%20and%20living%20traditions.&source=journey-colors-and-traditions" },
        ],
      },
      ru: {
        title: "Краски и традиции Кыргызстана",
        subtitle: "Поживите в настоящей кыргызской юрте, отправьтесь на конную прогулку среди гор и откройте для себя культуру кочевников, которая живёт на этой земле уже многие столетия.",
        cardTitle: "Краски и традиции Кыргызстана",
        cardSubtitle: "Кочевая жизнь, юрты, конные прогулки и культурные впечатления",
        heroAlt: "",
        sections: [
          {
            heading: "Откройте для себя душу Кыргызстана",
            paragraphs: [
              "Кыргызстан — это не только высокие горы, кристально чистые озёра и невероятная природа.",
              "Это страна с богатой историей, самобытными традициями и культурой, которая формировалась на протяжении многих поколений.",
              "На протяжении веков кочевой образ жизни был неотъемлемой частью кыргызской культуры. Люди перемещались со своими стадами между сезонными пастбищами, жили в юртах, разводили лошадей и бережно передавали традиции из поколения в поколение.",
              "И сегодня в Кыргызстане можно познакомиться с этим удивительным наследием не только в музеях, но и в настоящей жизни.",
              "Мы в Kyrgyzstan360 поможем организовать путешествие, в котором вы сможете не просто увидеть кыргызскую культуру, а стать её частью.",
            ],
          },
          {
            heading: "Ночь в настоящей кыргызской юрте",
            paragraphs: [
              "Представьте: вы просыпаетесь среди зелёных гор, выходите из юрты, вдыхаете свежий горный воздух и наблюдаете, как солнце освещает бескрайние пастбища.",
              "Юрта — традиционный переносной дом кочевников, ставший одним из символов кыргызской культуры.",
              "Во время путешествия мы можем организовать проживание в юрточных лагерях, где вы познакомитесь с традиционным бытом, национальной кухней и гостеприимством местных жителей.",
              "А если вам интересно узнать, как устроена юрта, мы можем организовать знакомство с процессом её установки — от деревянного каркаса до войлочного покрытия.",
              "Это возможность прикоснуться к традициям, которые сохраняются и сегодня.",
            ],
          },
          {
            heading: "Верхом через горы и долины",
            paragraphs: [
              "Лошадь занимает особое место в истории Кыргызстана.",
              "Для кочевников она была не просто средством передвижения, а настоящим спутником жизни.",
              "Мы можем организовать конные прогулки по живописным горным долинам, высокогорным пастбищам и красивым ущельям.",
              "Неважно, впервые ли вы садитесь в седло или уже уверенно держитесь верхом — маршрут можно подобрать под ваш опыт и пожелания.",
            ],
          },
          {
            heading: "Стрельба из лука и традиционные игры",
            paragraphs: [
              "Хотите попробовать себя в занятиях, связанных с историей кочевников?",
              "Мы можем организовать знакомство с традиционной стрельбой из лука, национальными играми и культурными представлениями.",
              "Под руководством опытных инструкторов вы сможете попробовать стрельбу из лука и больше узнать о навыках, которые имели значение в жизни степных народов.",
              "А при желании мы включим в программу конные выступления и демонстрации национальных игр.",
            ],
          },
          {
            heading: "Национальные костюмы и кыргызский колорит",
            paragraphs: [
              "Красочные национальные наряды, традиционные головные уборы, вышивка, войлочные изделия и орнаменты — всё это часть богатого культурного наследия Кыргызстана.",
              "Вы сможете познакомиться с национальной одеждой, узнать значение традиционных узоров и, при соответствующей организации, примерить костюмы для памятных фотографий.",
              "Мы также можем познакомить вас с местными мастерами, которые сохраняют традиционные ремёсла.",
            ],
          },
          {
            heading: "Вкус настоящего Кыргызстана",
            paragraphs: [
              "Знакомство с культурой невозможно представить без национальной кухни.",
              "Ароматные боорсоки, бешбармак, традиционный чай, кумыс и блюда, приготовленные по семейным рецептам, помогают лучше понять местные традиции.",
              "По желанию мы можем организовать традиционный обед или ужин в юрте, знакомство с приготовлением национальных блюд и тёплую встречу с местными жителями.",
            ],
          },
          {
            heading: "Ваше собственное путешествие в культуру Кыргызстана",
            paragraphs: [
              "Каждое путешествие мы разрабатываем индивидуально.",
              "Кому-то хочется провести одну ночь в юрте и покататься на лошадях. Другие мечтают о нескольких днях среди гор, знакомстве с местными семьями, национальных играх и настоящем погружении в кочевой образ жизни.",
              "Мы поможем составить программу, в которой будут именно те впечатления, которые интересны вам.",
              "Откройте Кыргызстан не только глазами путешественника, но и через его людей, историю и живые традиции.",
            ],
          },
        ],
        galleryHeading: "Фотографии культурных путешествий",
        photoAlbum: { heading: "Фотографии культурных путешествий", images: colorsAndTraditionsImages },
        ctaHeading: "Создайте своё культурное приключение",
        ctaParagraphs: [
          "Расскажите нам, какие традиции Кыргызстана вы хотели бы узнать, сколько человек будет путешествовать и когда вы планируете приехать.",
          "Мы подберём маршрут, активности, проживание и подготовим индивидуальное предложение.",
        ],
        ctaLabel: "Создать культурное путешествие",
        pricingSummary: "По запросу",
        ctaLinks: [
          { label: "Создать культурное путешествие", href: "/plan-your-trip?trip=%D0%AF%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B8%D0%BD%D0%B4%D0%B8%D0%B2%D0%B8%D0%B4%D1%83%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%B5%20%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%BD%D0%BE%D0%B5%20%D0%BF%D1%83%D1%82%D0%B5%D1%88%D0%B5%D1%81%D1%82%D0%B2%D0%B8%D0%B5%20%D0%BF%D0%BE%20%D0%9A%D1%8B%D1%80%D0%B3%D0%B8%D0%B7%D1%81%D1%82%D0%B0%D0%BD%D1%83%20%D1%81%20%D1%8E%D1%80%D1%82%D0%B0%D0%BC%D0%B8%2C%20%D0%BB%D0%BE%D1%88%D0%B0%D0%B4%D1%8C%D0%BC%D0%B8%20%D0%B8%20%D0%B6%D0%B8%D0%B2%D1%8B%D0%BC%D0%B8%20%D1%82%D1%80%D0%B0%D0%B4%D0%B8%D1%86%D0%B8%D1%8F%D0%BC%D0%B8.&source=journey-colors-and-traditions" },
        ],
      },
    },
  },
  { slug: "private-adventure-with-friends", title: "A PRIVATE ADVENTURE WITH FRIENDS", season: "summer", coverImage: "/journeys/25-days/central-asia-highland-road.jpg", galleryImages: ["/journeys/25-days/central-asia-highland-road.jpg", "/hero-kyrgyzstan.jpg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "4x4-adventure-with-friends", title: "4×4 ADVENTURE WITH FRIENDS", season: "summer", coverImage: "/journeys/25-days/central-asia-river-crossing.jpg", galleryImages: ["/journeys/25-days/central-asia-river-crossing.jpg", "/journeys/12-days/winding-mountain-road.jpeg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "summer-festival-adventure", title: "SUMMER FESTIVAL ADVENTURE", season: "summer", coverImage: "/journeys/12-days/highland-sky.jpeg", galleryImages: ["/journeys/12-days/highland-sky.jpeg", "/hero-kyrgyzstan.jpg"], countries: ["Kyrgyzstan"] },
  { slug: "freeride-in-jyrgalan", title: "FREERIDE IN JYRGALAN", season: "winter", coverImage: "/winter/expedition/group-ski-tour.jpg", galleryImages: ["/winter/expedition/group-ski-tour.jpg", "/winter/expedition/powder-rider.jpg"], countries: ["Kyrgyzstan"], locations: ["Jyrgalan"], featured: true },
  { slug: "winter-adventures-kyrgyzstan", title: "WINTER ADVENTURES IN KYRGYZSTAN", season: "winter", coverImage: "/winter/expedition/winter-panorama.jpg", galleryImages: ["/winter/expedition/winter-panorama.jpg", "/winter/expedition/horseback-trail.jpg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "fwtq-kyrgyzstan", title: "FWTQ KYRGYZSTAN", season: "winter", coverImage: "/winter/expedition/ski-descent.jpg", galleryImages: ["/winter/expedition/ski-descent.jpg", "/winter/expedition/powder-rider.jpg"], countries: ["Kyrgyzstan"], featured: true },
];

export function getJourney(slug: string) { return journeys.find((journey) => journey.slug === slug); }
