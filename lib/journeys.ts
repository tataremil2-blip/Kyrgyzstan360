import type { Locale } from "./i18n";

export type JourneySeason = "summer" | "winter";

type JourneyArticleSection = {
  heading: string;
  paragraphs: string[];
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
  media?: JourneyMedia;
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

const imageSet = ["/individual-tour.jpg", "/hero-kyrgyzstan.jpg", "/rent-service-camp.jpg", "/guide-book-hiker-map.png"];

const birthdayArticleImages: JourneyArticleImage[] = [
  { src: "/journeys/birthday-45/arrival-transport.jpeg", alt: { en: "Transport welcoming the group in Kyrgyzstan", ru: "Транспорт для встречи группы в Кыргызстане" } },
  { src: "/journeys/birthday-45/skazka-canyon.jpeg", alt: { en: "Guests exploring Skazka Canyon", ru: "Гости в каньоне Сказка" } },
  { src: "/journeys/birthday-45/eagle-show-audience.jpeg", alt: { en: "Guests watching an eagle-hunting demonstration", ru: "Гости смотрят демонстрацию охоты с беркутом" } },
  { src: "/journeys/birthday-45/eagle-show.jpeg", alt: { en: "Horse riders at a cultural demonstration", ru: "Всадники на культурном представлении" } },
  { src: "/journeys/birthday-45/group-photo.jpeg", alt: { en: "The group together during their Kyrgyzstan journey", ru: "Группа вместе во время путешествия по Кыргызстану" } },
];

export const journeys: Journey[] = [
  { slug: "25-days-central-asia", title: "25 DAYS ACROSS CENTRAL ASIA", season: "summer", coverImage: "/hero-kyrgyzstan.jpg", galleryImages: imageSet, duration: "25 days", countries: ["Kazakhstan", "Kyrgyzstan", "Uzbekistan", "Tajikistan"], route: ["Kazakhstan", "Kyrgyzstan", "Uzbekistan", "Tajikistan"], featured: true },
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
    articleImages: [
      { src: "/journeys/12-days/route-planning.jpeg", alt: { en: "Daniel and his guide planning the journey by a map", ru: "Даниэль и гид планируют путешествие по карте" } },
      { src: "/journeys/12-days/sary-chelek-lake.jpeg", alt: { en: "Sary-Chelek Lake", ru: "Озеро Сары-Челек" } },
      { src: "/journeys/12-days/camp-by-lake.jpeg", alt: { en: "A tent beside Sary-Chelek Lake", ru: "Палатка у озера Сары-Челек" } },
      { src: "/journeys/12-days/campfire.jpeg", alt: { en: "Campfire by the lake at night", ru: "Ночной костёр у озера" } },
      { src: "/journeys/12-days/mountain-trail.jpeg", alt: { en: "A traveller on a mountain trail", ru: "Путешественник на горной тропе" } },
    ],
    article: {
      en: {
        title: "12 Days Across Kyrgyzstan: A 3,000 km Adventure",
        subtitle: "A private expedition through Kyrgyzstan, beginning in Osh.",
        cardTitle: "12 Days Across Kyrgyzstan",
        cardSubtitle: "A private expedition from Osh to Sary-Chelek",
        heroAlt: "A mountain road winding through the Kyrgyz landscape",
        sections: [
          {
            heading: "A Meeting in Osh",
            paragraphs: [
              "Daniel, a solo traveller from Switzerland, contacted us through IndiGuide to plan a private expedition across Kyrgyzstan.",
              "The journey began in Osh, where our guide met Daniel before the road led west towards Sary-Chelek.",
            ],
          },
          {
            heading: "Day One: Osh to Sary-Chelek",
            paragraphs: [
              "The first day of the expedition took the route from Osh to Sary-Chelek, moving from the city into Kyrgyzstan’s mountain landscapes.",
            ],
          },
          {
            heading: "A Night by the Lake",
            paragraphs: [
              "On the second day, Daniel stayed at Sary-Chelek. The group camped by the lake, with rain during the night, a campfire and barbecue in the evening, and lake views the following morning.",
            ],
          },
          {
            heading: "The Road Ahead",
            paragraphs: [
              "The wider 12-day itinerary includes further planned destinations. The complete GPS route is still being verified, so this story shares only the confirmed beginning of the expedition.",
            ],
          },
        ],
        galleryHeading: "Moments from the first days",
        ctaHeading: "Planning your own Kyrgyzstan adventure?",
        ctaParagraphs: ["Tell us what you have in mind, and we’ll help shape a private journey around your interests and pace."],
        ctaLabel: "Plan your trip",
      },
      ru: {
        title: "12 дней вокруг Кыргызстана: 3000 километров приключений",
        subtitle: "Частная экспедиция по Кыргызстану, начавшаяся в Оше.",
        cardTitle: "12 дней вокруг Кыргызстана",
        cardSubtitle: "Частная экспедиция из Оша в Сары-Челек",
        heroAlt: "Горная дорога среди пейзажей Кыргызстана",
        sections: [
          {
            heading: "Встреча в Оше",
            paragraphs: [
              "Даниэль, путешественник из Швейцарии, отправившийся в путь один, обратился к нам через IndiGuide, чтобы организовать частную экспедицию по Кыргызстану.",
              "Путешествие началось в Оше: здесь гид встретил Даниэля, и затем дорога повела их на запад, к Сары-Челеку.",
            ],
          },
          {
            heading: "Первый день: Ош — Сары-Челек",
            paragraphs: [
              "Первый день экспедиции прошёл в дороге из Оша в Сары-Челек — от города к горным пейзажам Кыргызстана.",
            ],
          },
          {
            heading: "Ночь у озера",
            paragraphs: [
              "На второй день Даниэль остановился у Сары-Челека. Мы разбили лагерь у озера; ночью шёл дождь, вечером были костёр и барбекю, а утром открывались виды на озеро.",
            ],
          },
          {
            heading: "Дорога впереди",
            paragraphs: [
              "В полный 12-дневный маршрут включены и другие запланированные места. Точный GPS-трек всей экспедиции ещё проверяется, поэтому в этой истории мы рассказываем только о подтверждённом начале пути.",
            ],
          },
        ],
        galleryHeading: "Моменты первых дней",
        ctaHeading: "Планируете своё путешествие по Кыргызстану?",
        ctaParagraphs: ["Расскажите, что вам интересно, — и мы поможем составить частное путешествие в вашем темпе."],
        ctaLabel: "Спланировать поездку",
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
  { slug: "colors-and-traditions", title: "COLORS & TRADITIONS OF KYRGYZSTAN", season: "summer", coverImage: "/guide-book-hiker-map.png", galleryImages: ["/guide-book-hiker-map.png", "/hero-kyrgyzstan.jpg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "private-adventure-with-friends", title: "A PRIVATE ADVENTURE WITH FRIENDS", season: "summer", coverImage: "/group-tour.jpg", galleryImages: ["/group-tour.jpg", "/hero-kyrgyzstan.jpg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "4x4-adventure-with-friends", title: "4×4 ADVENTURE WITH FRIENDS", season: "summer", coverImage: "/rent-service-camp.jpg", galleryImages: ["/rent-service-camp.jpg", "/individual-tour.jpg"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "summer-festival-adventure", title: "SUMMER FESTIVAL ADVENTURE", season: "summer", coverImage: "/winter-promo-freeride.png", galleryImages: ["/winter-promo-freeride.png", "/hero-kyrgyzstan.jpg"], countries: ["Kyrgyzstan"] },
  { slug: "freeride-in-jyrgalan", title: "FREERIDE IN JYRGALAN", season: "winter", coverImage: "/winter-freeride-snowcat.png", galleryImages: ["/winter-freeride-snowcat.png", "/winter-promo-freeride.png"], countries: ["Kyrgyzstan"], locations: ["Jyrgalan"], featured: true },
  { slug: "winter-adventures-kyrgyzstan", title: "WINTER ADVENTURES IN KYRGYZSTAN", season: "winter", coverImage: "/winter-promo-freeride.png", galleryImages: ["/winter-promo-freeride.png", "/winter-freeride-snowcat.png"], countries: ["Kyrgyzstan"], featured: true },
  { slug: "fwtq-kyrgyzstan", title: "FWTQ KYRGYZSTAN", season: "winter", coverImage: "/winter-freeride-snowcat.png", galleryImages: ["/winter-freeride-snowcat.png", "/winter-promo-freeride.png"], countries: ["Kyrgyzstan"], featured: true },
];

export function getJourney(slug: string) { return journeys.find((journey) => journey.slug === slug); }
