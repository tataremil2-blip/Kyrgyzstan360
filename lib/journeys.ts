import type { Locale } from "./i18n";
import offers from "./travel/tour-offers.json";

export type JourneySeason = "summer" | "winter";

type JourneyArticleSection = {
  heading: string;
  paragraphs: string[];
};

type JourneyArticleFact = {
  label: string;
  value: string;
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
  thumbnailPosition?: string;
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


export const freerideFieldPhotos: JourneyArticleImage[] = [
  {
    src: "/field/ski-forest.webp",
    alt: { en: "A skier in an orange jacket beside the spruce trees at Karakol", fr: "Un skieur en veste orange à côté des épinettes à Karakol", it: "Uno sciatore in una giacca arancione accanto agli alberi di abete a Karakol", ru: "Лыжник в оранжевой куртке у елей на склоне в Караколе" },
  },
  {
    src: "/field/jyrgalan-valley.webp",
    alt: { en: "A small group crossing the snow below the forest in Jyrgalan Valley", fr: "Un petit groupe traversant la neige sous la forêt de la vallée de Jyrgalan", it: "Un piccolo gruppo che attraversa la neve sotto la foresta nella valle di Jyrgalan", ru: "Группа идёт по снегу у кромки леса в долине Жыргалан" },
  },
  {
    src: "/field/jyrgalan-approach.webp",
    alt: { en: "Riders carrying snowboards up a narrow track through deep snow in Jyrgalan", fr: "Des cavaliers transportant des snowboards sur une piste étroite à travers la neige profonde à Jyrgalan", it: "I piloti che trasportano snowboard su una stretta pista attraverso la neve profonda in Jyrgalan", ru: "Райдеры со сноубордами поднимаются по узкой тропе в глубоком снегу в Жыргалане" },
  },
];

export const winterHorsebackPhotos: JourneyArticleImage[] = [
  {
    src: "/field/mountain-riders.webp",
    alt: { en: "A rider on a black and white horse between tall spruce trees near Karakol", fr: "Un cavalier sur un cheval noir et blanc entre de grands épinettes près de Karakol", it: "Un cavaliere su un cavallo bianco e nero tra alberi di abete alto vicino a Karakol", ru: "Всадник на чёрно-белой лошади среди высоких елей под Караколом" },
  },
  {
    src: "/field/snowy-trail.webp",
    alt: { en: "A rider follows the bends of a partly frozen river in a snowy valley", fr: "Un cavalier suit les virages d’une rivière partiellement gelée dans une vallée enneigée", it: "Un cavaliere segue le curve di un fiume parzialmente ghiacciato in una valle nevosa", ru: "Всадник едет по заснеженной долине вдоль извилистой реки с полыньями" },
  },
  {
    src: "/field/horses-in-snow.webp",
    alt: { en: "A horse and rider cast a long shadow on the snowy trail to the forest", fr: "Un cheval et un cavalier ont jeté une longue ombre sur le sentier enneigé jusqu’à la forêt", it: "Un cavallo e un cavaliere gettano una lunga ombra sul sentiero innevato verso la foresta", ru: "Длинная тень всадника на заснеженной тропе к лесу" },
  },
];

const birthdayArticleImages: JourneyArticleImage[] = [
  { src: "/journeys/birthday-45/arrival-transport.jpeg", alt: { en: "Transport welcoming the group in Kyrgyzstan", fr: "Transport accueillant le groupe au Kirghizistan", it: "Trasporti che accolgono il gruppo in Kirghizistan", ru: "Транспорт для встречи группы в Кыргызстане" } },
  { src: "/journeys/birthday-45/skazka-canyon.jpeg", alt: { en: "Guests exploring Skazka Canyon", fr: "Invités à explorer le Canyon de Skazka", it: "Gli ospiti che esplorano il Canyon di Skazka", ru: "Гости в каньоне Сказка" } },
  { src: "/journeys/birthday-45/eagle-show-audience.jpeg", alt: { en: "Guests watching an eagle-hunting demonstration", fr: "Les invités regardent une démonstration de chasse à l’aigle", it: "Gli ospiti che guardano una dimostrazione di caccia di aquile", ru: "Гости смотрят демонстрацию охоты с беркутом" } },
  { src: "/journeys/birthday-45/eagle-show.jpeg", alt: { en: "Horse riders at a cultural demonstration", fr: "Cavaliers lors d’une manifestation culturelle", it: "Cavalieri in una manifestazione culturale", ru: "Всадники на культурном представлении" } },
  { src: "/journeys/birthday-45/group-photo.jpeg", alt: { en: "The group together during their Kyrgyzstan journey", fr: "Le groupe ensemble pendant son voyage au Kirghizistan", it: "Il gruppo si unì durante il loro viaggio in Kirghizistan", ru: "Группа вместе во время путешествия по Кыргызстану" } },
];

export const twelveDayExpeditionImages: JourneyArticleImage[] = [
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { en: "A mountain road winding through the Kyrgyz landscape", fr: "Une route de montagne serpentant dans le paysage kirghize", it: "Una strada di montagna che si snoda attraverso il paesaggio di Kyrgyz", ru: "Горная дорога среди пейзажей Кыргызстана" } },
  { src: "/journeys/12-days/camp-by-lake.jpeg", alt: { en: "A tent beside Sary-Chelek Lake", fr: "Une tente près du lac Sary-Chelek", it: "Una tenda accanto al lago di Sary-Chelek", ru: "Палатка у озера Сары-Челек" } },
  { src: "/journeys/12-days/yurt-sunset.jpeg", alt: { en: "Yurts beneath a colorful sunset", fr: "Des yurtes sous un coucher de soleil coloré", it: "Idee sotto un tramonto colorato", ru: "Юрты на фоне яркого заката" } },
  { src: "/journeys/12-days/guide-map-bishkek.jpeg", alt: { en: "Daniel and his guide looking at a map before the expedition", fr: "Daniel et son guide regardant une carte avant l’expédition", it: "Daniel e la sua guida che guardano una mappa prima della spedizione", ru: "Даниэль и гид изучают карту перед экспедицией" } },
  { src: "/journeys/12-days/mountain-rain.jpeg", alt: { en: "Rain over a green mountain valley", fr: "Pluie sur une vallée de montagne verte", it: "Pioggia su una verde valle di montagna", ru: "Дождь над зелёной горной долиной" } },
  { src: "/journeys/12-days/route-planning.jpeg", alt: { en: "Daniel and his guide planning the journey by a map", fr: "Daniel et son guide planifient le voyage par une carte", it: "Daniel e la sua guida che pianificano il viaggio con una mappa", ru: "Даниэль и гид планируют путешествие по карте" } },
  { src: "/journeys/12-days/waterfall-canyon.jpeg", alt: { en: "Waterfall flowing through a rocky canyon", fr: "Cascades traversant un canyon rocheux", it: "Cascata che scorre attraverso un canyon roccioso", ru: "Водопад в скалистом ущелье" } },
  { src: "/journeys/12-days/winding-mountain-road.jpeg", alt: { en: "Winding road through Kyrgyz mountain highlands", fr: "Route à voile à travers les hauts plateaux de montagne kirghizes", it: "Strada di avvolgimento attraverso le montagne di Kyrgyz", ru: "Извилистая дорога в высокогорье Кыргызстана" } },
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { en: "A lake and distant mountains beneath a blue sky", fr: "Un lac et des montagnes lointaines sous un ciel bleu", it: "Un lago e montagne lontane sotto un cielo blu", ru: "Озеро и далёкие горы под голубым небом" } },
  { src: "/journeys/12-days/mountain-overlook.jpeg", alt: { en: "A traveller looking over a dramatic mountain valley", fr: "Un voyageur qui regarde au-dessus d’une vallée de montagne spectaculaire", it: "Un viaggiatore che guarda sopra una drammatica valle di montagna", ru: "Путешественник смотрит на горную долину" } },
  { src: "/journeys/12-days/highland-sky.jpeg", alt: { en: "A traveller beneath a wide highland sky", fr: "Un voyageur sous un ciel large", it: "Un viaggiatore sotto un cielo alto", ru: "Путешественник под широким высокогорным небом" } },
  { src: "/journeys/12-days/green-waterfall.jpeg", alt: { en: "Waterfall in a green mountain ravine", fr: "Cascade dans un ravin vert de montagne", it: "Cascata in una gola di montagna verde", ru: "Водопад в зелёном горном ущелье" } },
  { src: "/journeys/12-days/forest-waterfall.jpeg", alt: { en: "Forest waterfall in the mountains", fr: "cascade forestière dans les montagnes", it: "Cascata forestale in montagna", ru: "Лесной водопад в горах" } },
  { src: "/journeys/12-days/sary-chelek-lake.jpeg", alt: { en: "Sary-Chelek Lake", fr: "Lac Sary-Chelek", it: "Lago di Sary-Chelek", ru: "Озеро Сары-Челек" } },
  { src: "/journeys/12-days/campfire.jpeg", alt: { en: "Campfire by the lake at night", fr: "Feu de camp au bord du lac la nuit", it: "Il fuoco di Campfire vicino al lago di notte", ru: "Ночной костёр у озера" } },
  { src: "/journeys/12-days/mountain-trail.jpeg", alt: { en: "A traveller on a mountain trail", fr: "Un voyageur sur un sentier de montagne", it: "Un viaggiatore su un sentiero di montagna", ru: "Путешественник на горной тропе" } },
];

export const centralAsiaExpeditionImages: JourneyArticleImage[] = [
  { src: "/journeys/25-days/central-asia-tiled-arch-orange.jpg", alt: { en: "Traveler beneath a tiled historic arch", fr: "Voyageur sous une arche historique carrelée", it: "Viaggiatore sotto un arco storico incagliato", ru: "Путешественник под мозаичной исторической аркой" } },
  { src: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg", alt: { en: "Travelers in a boat on a turquoise mountain lake", fr: "Voyageurs en bateau sur un lac de montagne turquoise", it: "Viaggiatori in una barca su un lago di montagna turchese", ru: "Путешественники в лодке на бирюзовом горном озере" } },
  { src: "/journeys/25-days/central-asia-aral-ship-desert.jpg", alt: { en: "Traveler beside a shipwreck in the desert", fr: "Voyageur à côté d’un naufrage dans le désert", it: "Viaggiatore accanto a un naufragio nel deserto", ru: "Путешественник рядом с кораблём в пустыне" } },
  { src: "/journeys/25-days/central-asia-group-bridge.jpg", alt: { en: "Travelers standing on a wooden bridge above a mountain river", fr: "Des voyageurs debout sur un pont en bois au-dessus d’une rivière de montagne", it: "Viaggiatori in piedi su un ponte di legno sopra un fiume di montagna", ru: "Путешественники на деревянном мосту над горной рекой" } },
  { src: "/journeys/25-days/central-asia-tiled-arch-entrance.jpg", alt: { en: "Tiled entrance of a historic building", fr: "Entrée carrelée d’un bâtiment historique", it: "Ingresso in piastrelle di un edificio storico", ru: "Мозаичный вход в историческое здание" } },
  { src: "/journeys/25-days/central-asia-river-road-4x4.jpg", alt: { en: "A 4×4 on a cliffside road beside a mountain river", fr: "A 4×4 sur une route en bord de falaise à côté d’une rivière de montagne", it: "A 4×4 su una strada a scoglio accanto a un fiume di montagna", ru: "Внедорожник на горной дороге у реки" } },
  { src: "/journeys/25-days/central-asia-donkey-mountains.jpg", alt: { en: "Local people with a donkey in a mountain valley", fr: "Les gens du coin avec un âne dans une vallée de montagne", it: "Persone locali con un asino in una valle di montagna", ru: "Местные жители с ослом в горной долине" } },
  { src: "/journeys/25-days/central-asia-lakeside-cliff-road.jpg", alt: { en: "Travelers in a 4×4 on a narrow road beside a mountain lake", fr: "Voyageurs dans un 4×4 sur une route étroite à côté d’un lac de montagne", it: "Viaggiatori in un 4×4 su una strada stretta accanto a un lago di montagna", ru: "Путешественники на внедорожнике на узкой дороге у горного озера" } },
  { src: "/journeys/25-days/central-asia-market-hat.jpg", alt: { en: "Traveler at a market wearing a traditional fur hat", fr: "Voyageur sur un marché portant un chapeau de fourrure traditionnel", it: "Viaggiatore in un mercato con un cappello di pelliccia tradizionale", ru: "Путешественник на рынке в традиционной меховой шапке" } },
  { src: "/journeys/25-days/central-asia-desert-ruins.jpg", alt: { en: "Ancient ruins in a desert landscape", fr: "Des ruines anciennes dans un paysage désertique", it: "Antiche rovine in un paesaggio desertico", ru: "Древние руины в пустынном пейзаже" } },
  { src: "/journeys/25-days/central-asia-aral-ship-top.jpg", alt: { en: "A shipwreck on the dry seabed near the former Aral Sea", fr: "Un naufrage sur le fond sec près de l’ancienne mer d’Aral", it: "Un naufragio sul fondale secco vicino all'ex Mare d'Aral", ru: "Корабль на высохшем дне бывшего Аральского моря" } },
  { src: "/journeys/25-days/central-asia-desert-canyon.jpg", alt: { en: "Desert canyon landscape", fr: "Paysage du canyon du désert", it: "Paesaggio del canyon del deserto", ru: "Пустынный каньон" } },
  { src: "/journeys/25-days/central-asia-horses-river-road.jpg", alt: { en: "Horses on a road beside a mountain river", fr: "Chevaux sur une route près d’une rivière de montagne", it: "Cavalli su una strada accanto a un fiume di montagna", ru: "Лошади на дороге у горной реки" } },
  { src: "/journeys/25-days/central-asia-highland-road.jpg", alt: { en: "Off-road vehicle on a highland track", fr: "Véhicule hors route sur une voie de haute altitude", it: "Autoveicolo fuoristrada su una pista di alto livello", ru: "Внедорожник на высокогорной дороге" } },
  { src: "/journeys/25-days/central-asia-mountain-panorama.jpg", alt: { en: "Snowy mountain range above a high plateau", fr: "Montagne enneigée au-dessus d’un haut plateau", it: "Gamma di montagna nevosa sopra un altopiano", ru: "Заснеженный горный хребет над высокогорным плато" } },
  { src: "/journeys/25-days/central-asia-eagle-hunting-demo.jpg", alt: { en: "Traditional eagle-hunting demonstration", fr: "Manifestation traditionnelle de chasse à l’aigle", it: "Manifestazione tradizionale dell'aquila", ru: "Традиционная демонстрация охоты с беркутом" } },
  { src: "/journeys/25-days/central-asia-river-crossing.jpg", alt: { en: "Off-road vehicle crossing a mountain river", fr: "Véhicule hors route traversant une rivière de montagne", it: "Autoveicoli fuori strada che attraversa un fiume di montagna", ru: "Внедорожник пересекает горную реку" } },
  { src: "/journeys/25-days/central-asia-eagle-hunter.jpg", alt: { en: "Local eagle hunter with a golden eagle", fr: "Chasseur d’aigle local avec un aigle doré", it: "Cacciatore di aquile locale con un'aquila d'oro", ru: "Местный беркутчи с беркутом" } },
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
        pricingSummary: `25 days · 4 countries · Tashkent to Almaty · Estimated price ${offers["central-asia-25-days"].en.amount} for a private group of up to 4 travellers.`,
        photoAlbum: { heading: "Photos from the expedition", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Explore the 25-day tour", href: "/tours/central-asia-25-days" },
          { label: "Get a Custom Quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Central%20Asia%20expedition.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
      fr: {
        title: "25 jours en Asie centrale à travers quatre pays",
        subtitle: "Des anciennes villes de la Route de la Soie aux montagnes à couper le souffle du Tian Shan. Vingt-cinq jours, quatre pays et des milliers de kilomètres de routes inoubliables.",
        cardTitle: "25 jours en Asie centrale",
        cardSubtitle: "Quatre pays, une expédition privée par voie terrestre",
        heroAlt: "Voyageurs en bateau sur un lac de montagne turquoise",
        facts: [
          { label: "Durée", value: "25 jours" },
          { label: "Pays", value: "4" },
          { label: "Départ", value: "Tachkent" },
          { label: "Arrivée", value: "Almaty" },
        ],
        sections: [
          {
            heading: "Un voyage, quatre pays",
            paragraphs: [
              "À l’automne 2026, j’ai entrepris l’une des expéditions les plus ambitieuses de ma carrière de guide, un voyage de 25 jours en Asie centrale avec une famille de quatre voyageurs.",
              "J’ai accompagné le groupe comme guide-pilote, aidant à coordonner la route, le transport, la logistique et les expériences en cours de route.",
              "Notre expédition a réuni quatre pays incroyables : l’Ouzbékistan, le Tadjikistan, le Kirghizistan et le Kazakhstan.",
              "Des villes anciennes, des déserts, des cols de montagne, des lacs turquoise, des villages reculés et des paysages magnifiques, tous sont devenus une aventure extraordinaire.",
            ],
          },
          {
            heading: "Ouzbékistan — Suivre la route de la soie",
            paragraphs: [
              "Notre voyage a commencé à Tachkent.",
              "L’Ouzbékistan est un pays aux contrastes fascinants, où les villes modernes se dressent aux côtés de chefs-d'œuvre architecturaux centenaires.",
              "Samarkand est célèbre pour ses majestueuses madrasas et sa place du Régistan. Bukhara vous ramène aux jours des anciens commerçants de Route de la Soie, tandis que Khiva accueille les voyageurs avec ses murs de ville historiques et le labyrinthe de rues étroites.",
              "Mais nous voulions découvrir plus que les célèbres points forts touristiques.",
              "Notre voyage s’est poursuivi vers le Karakalpakstan, vers Nukus, Muynak et l’ancienne mer d’Aral.",
              "Les navires abandonnés près de Muynak racontent une histoire puissante sur l’une des catastrophes environnementales les plus importantes au monde.",
              "Se tenant là où la mer autrefois étendue à travers le paysage vous donne une perspective complètement différente sur la région.",
              "Notre itinéraire comprenait également le musée Savitsky et les anciennes forteresses désertiques de Khorezm.",
            ],
          },
          {
            heading: "Tadjikistan — Dans les montagnes de Fann",
            paragraphs: [
              "En passant par Khujand, notre itinéraire a conduit vers les spectaculaires montagnes de Fann et les célèbres sept lacs.",
              "Le Tadjikistan révèle un autre côté de l’Asie centrale : paysages de montagne spectaculaires, routes sinueuses, villages traditionnels et vallées paisibles.",
              "C’est le genre d’endroit où vous pouvez laisser le bruit de la ville derrière et tout simplement profiter de la beauté de la nature.",
            ],
          },
          {
            heading: "Kirghizistan — Le cœur des montagnes",
            paragraphs: [
              "Après les villes antiques et les paysages désertiques de l’Ouzbékistan, notre expédition a continué dans un monde complètement différent.",
              "Le Kirghizistan est un pays de routes de montagne, de lacs incroyables et de paysages en constante évolution.",
              "Notre itinéraire relie Osh, Arslanbob, la vallée de Suusamyr, Kyzyl-Oi et les hauts plateaux spectaculaires autour de Naryn.",
              "Les principaux points saillants prévus comprenaient également les lacs Son-Koul et Kel-Suu, la rive sud d’Issyk-Koul, le Canyon de Skazka, Barskoon et Karakol.",
              "Des expériences de montagne comme Altyn-Arashan, célèbre pour ses sources thermales, et la région éloignée de Sary-Jaz faisaient également partie du programme d’expédition.",
              "Le voyage à travers le Kirghizistan exige une certaine souplesse. La météo en montagne, les conditions routières et l’accès saisonnier peuvent parfois changer les plans.",
              "Mais ces défis font partie de ce qui rend une véritable expédition terrestre si spéciale.",
            ],
          },
          {
            heading: "Kazakhstan — Le dernier chapitre",
            paragraphs: [
              "La dernière étape de notre itinéraire a conduit de l’est du Kirghizistan au Kazakhstan.",
              "L’itinéraire comprenait la région des lacs Kolsai, le village de montagne de Saty et les paysages extraordinaires du canyon Charyn.",
              "Notre aventure s’est achevée à Almaty.",
              "En seulement 25 jours, nous avons vécu la diversité incroyable de l’Asie centrale, des anciennes villes de Silk Road et de vastes déserts aux vallées vertes, aux sommets enneigés et aux lacs de haute altitude.",
            ],
          },
          {
            heading: "Plus qu’une simple visite",
            paragraphs: [
              "Au fil des ans, j’ai appris que les voyages les plus mémorables ne suivent pas toujours les itinéraires touristiques traditionnels.",
              "Une véritable expédition est beaucoup plus que de vérifier des endroits célèbres hors d’une liste.",
              "Il s’agit des routes entre les destinations, des personnes que vous rencontrez, des découvertes inattendues et de la liberté d’explorer quelque part de nouveau.",
              "C’est exactement le genre d’expérience de voyage personnalisée que nous créons chez Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Photos de l’expédition",
        ctaHeading: "Découvrez l’Asie centrale",
        ctaParagraphs: [
          "Vous souhaitez explorer quatre pays dans une expédition privée inoubliable ?",
          "Nous pouvons organiser un voyage personnalisé de 25 jours à travers l’Asie centrale, conçu autour de vos intérêts, dates préférées, et la taille du groupe.",
          "Commence à Tachkent, Ouzbékistan. Terminer à Almaty, Kazakhstan.",
          "Que vous soyez intéressé par l’histoire de la Route de la Soie, les aventures de montagne, les voyages routiers, les expériences culturelles ou les destinations éloignées, nous vous aiderons à créer le bon itinéraire.",
          "Notre équipe peut vous aider à planifier vos itinéraires, à transporter, à organiser vos logements, à organiser vos activités locales et à vous guider tout au long de votre aventure.",
          "Dites-nous quand vous voulez voyager et avec qui vous voyagez, et nous préparerons une proposition personnalisée.",
        ],
        ctaLabel: "Choisissez cette route",
        pricingSummary: `25 jours · 4 pays · Tachkent à Almaty · Prix estimé ${offers["central-asia-25-days"].fr.amount} pour un groupe privé de 4 voyageurs au maximum.`,
        photoAlbum: { heading: "Photos de l’expédition", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Découvrez la visite de 25 jours", href: "/tours/central-asia-25-days" },
          { label: "Obtenez une citation personnalisée", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Central%20Asia%20expedition.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
      it: {
        title: "25 giorni in Asia centrale: quattro paesi, un'avventura epica",
        subtitle: "Dalle antiche città della Via della Seta alle montagne mozzafiato del Tian Shan. Venticinque giorni, quattro paesi e migliaia di chilometri di strade indimenticabili.",
        cardTitle: "25 giorni in Asia centrale",
        cardSubtitle: "Quattro paesi, una spedizione privata",
        heroAlt: "Viaggiatori in una barca su un lago di montagna turchese",
        facts: [
          { label: "Durata", value: "25 giorni" },
          { label: "Paesi", value: "4" },
          { label: "Partenza", value: "Tashkent" },
          { label: "Arrivo", value: "Almaty" },
        ],
        sections: [
          {
            heading: "Un viaggio, quattro Paesi",
            paragraphs: [
              "Nell'autunno del 2026, mi sono imbarcato su una delle spedizioni più ambiziose della mia carriera guida — un viaggio di 25 giorni in Asia centrale con una famiglia di quattro viaggiatori.",
              "Ho accompagnato il gruppo come loro guida, aiutando a coordinare il percorso, il trasporto, la logistica e le esperienze lungo il percorso.",
              "La nostra spedizione ha riunito quattro paesi incredibili: Uzbekistan, Tagikistan, Kirghizistan e Kazakistan.",
              "Città antiche, deserti, passi di montagna, laghi turchesi, villaggi remoti e paesaggi mozzafiato — tutti sono diventati parte di una straordinaria avventura.",
            ],
          },
          {
            heading: "Uzbekistan — Dopo la strada della seta",
            paragraphs: [
              "Il nostro viaggio è iniziato a Tashkent.",
              "Uzbekistan è un paese di contrasti affascinanti, dove le città moderne si affiancano a capolavori architettonici secolari.",
              "Samarkand è famosa per le sue maestose madrasa e Piazza del Registan. Bukhara ti riporta ai giorni degli antichi commercianti di Silk Road, mentre Khiva accoglie i viaggiatori con le sue storiche mura cittadine e il labirinto di stradine strette.",
              "Ma abbiamo voluto scoprire più dei famosi punti salienti turistici.",
              "Il nostro viaggio continuò in Karakalpakstan, verso Nukus, Muynak e l'ex Mare d'Aral.",
              "Le navi abbandonate vicino a Muynak raccontano una storia potente su uno dei più significativi disastri ambientali del mondo.",
              "In piedi dove il mare una volta teso attraverso il paesaggio vi dà una prospettiva completamente diversa sulla regione.",
              "Il nostro itinerario comprendeva anche il Museo Savitsky e le antiche fortezze del deserto di Khorezm.",
            ],
          },
          {
            heading: "Tajikistan — In montagna Fann",
            paragraphs: [
              "Attraversando Khujand, il nostro percorso ha portato verso le spettacolari montagne Fann e i famosi sette laghi.",
              "Il Tagikistan rivela un altro lato dell'Asia centrale: paesaggi di montagna drammatici, strade tortuose, villaggi tradizionali e valli tranquille.",
              "E' il tipo di posto dove si può lasciare il rumore della città dietro e semplicemente godere la bellezza della natura.",
            ],
          },
          {
            heading: "Kirghizistan — Il cuore delle montagne",
            paragraphs: [
              "Dopo le antiche città e i paesaggi desertici dell'Uzbekistan, la nostra spedizione continuò in un mondo completamente diverso.",
              "Il Kirghizistan è un paese di strade di montagna, laghi incredibili, e paesaggi in continuo cambiamento.",
              "Il nostro itinerario ha collegato Osh, Arslanbob, la Suusamyr Valley, Kyzyl-Oi, e le spettacolari alte sfere intorno a Naryn.",
              "Tra i punti salienti previsti figurano anche i laghi Song-Kul e Kel-Suu, la riva meridionale di Issyk-Kul, Skazka Canyon, Barskoon e Karakol.",
              "Esperienze di montagna come Altyn-Arashan, famosa per le sue sorgenti calde, e la regione remota di Sary-Jaz facevano parte del programma di spedizione.",
              "Viaggiare attraverso il Kirghizistan richiede flessibilità. Tempo di montagna, condizioni stradali e l'accesso stagionale può a volte cambiare i piani.",
              "Ma queste sfide fanno parte di ciò che rende una vera spedizione per l'entroterra così speciale.",
            ],
          },
          {
            heading: "Kazakistan — Il capitolo finale",
            paragraphs: [
              "La fase finale del nostro itinerario ha portato dal Kirghizistan orientale al Kazakistan.",
              "Il percorso comprendeva la regione dei Laghi di Kolsai, il villaggio di montagna di Saty, e gli straordinari paesaggi del Charyn Canyon.",
              "La nostra avventura si è conclusa ad Almaty.",
              "In soli 25 giorni, abbiamo sperimentato quanto incredibilmente vario l'Asia centrale può essere - dalle antiche città della Silk Road e vasti deserti alle valli verdi, cime ricoperte di neve, e laghi ad alta quota.",
            ],
          },
          {
            heading: "Più di un semplice giro",
            paragraphs: [
              "Nel corso degli anni, ho imparato che i viaggi più memorabili non sempre seguono itinerari turistici tradizionali.",
              "Una vera spedizione è molto più che controllare i luoghi famosi fuori una lista.",
              "Si tratta delle strade tra le destinazioni, le persone che incontri, scoperte inaspettate, e la libertà di esplorare da qualche parte nuovo.",
              "Questo è esattamente il tipo di esperienza di viaggio personalizzata che creiamo a Kyrgyzstan360.",
            ],
          },
        ],
        galleryHeading: "Foto della spedizione",
        ctaHeading: "Esperienza Asia Centrale La tua strada",
        ctaParagraphs: [
          "Volete esplorare quattro paesi in una spedizione privata indimenticabile?",
          "Possiamo organizzare un viaggio personalizzato di 25 giorni in tutta l'Asia centrale, progettato intorno ai vostri interessi, date preferite e dimensione del gruppo.",
          "Inizia a Tashkent, Uzbekistan. Finisci ad Almaty, in Kazakhstan.",
          "Che tu sia interessato alla storia della Via della Seta, alle avventure di montagna, ai viaggi panoramici su strada, alle esperienze culturali o a destinazioni remote, aiuteremo a creare il percorso giusto.",
          "Il nostro team può assistere con pianificazione del percorso, trasporto, sistemazione, attività locali e guida per tutta la vostra avventura.",
          "Dicci quando vuoi viaggiare e con chi viaggi, e prepareremo una proposta personalizzata.",
        ],
        ctaLabel: "Scegli questo percorso",
        pricingSummary: `25 giorni · 4 paesi · Da Tashkent ad Almaty · Prezzo stimato ${offers["central-asia-25-days"].it.amount} per un gruppo privato fino a 4 viaggiatori.`,
        photoAlbum: { heading: "Foto della spedizione", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Esplora il tour di 25 giorni", href: "/tours/central-asia-25-days" },
          { label: "Ottieni un preventivo personalizzato", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Central%20Asia%20expedition.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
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
        pricingSummary: `25 дней · 4 страны · Ташкент — Алматы · Предварительная стоимость ${offers["central-asia-25-days"].ru.amount} за группу до 4 человек.`,
        photoAlbum: { heading: "Фотографии экспедиции", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Посмотреть тур на 25 дней", href: "/tours/central-asia-25-days" },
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
        title: "12 days in Kyrgyzstan, from Osh to Bishkek",
        subtitle: "Daniel travelled from Switzerland to spend a night beside a mountain lake. I planned a journey through the walnut groves of the south, over the passes of Song-Kul and into the Sary-Jaz Valley.",
        cardTitle: "12 Days Across Kyrgyzstan",
        cardSubtitle: "3,000 km of mountains, lakes and remote roads",
        heroAlt: "A mountain road winding through the Kyrgyz highlands",
        facts: [
          { label: "Duration", value: "12 days" },
          { label: "Distance", value: "About 3,000 km" },
          { label: "Start", value: "Osh" },
          { label: "Finish", value: "Bishkek" },
        ],
        sections: [
          {
            heading: "The morning after the rain",
            paragraphs: [
              "When Daniel wrote to me, he had two requests. He wanted to get off the main roads and spend a night by a mountain lake. We met in Osh, loaded the gear and headed towards Sary-Chelek.",
              "On our second evening, the rain started just as we set up camp. We grilled shashlik and sat talking about our travels. The rain drummed on the tent all night.",
              "In the morning I unzipped the tent. The sky had cleared and the mountains were reflected in the water right in front of us. That’s the moment I remember most clearly from those three thousand kilometres.",
            ],
          },
          {
            heading: "Two nights near Kel-Suu",
            paragraphs: [
              "At Kel-Suu we left a whole day between the drive in and the drive out. We could leave our bags in the yurt, walk up the valley and stay by the water as long as the weather allowed.",
              "That extra night made a difference. By the next morning we were ready for the long drive to Issyk-Kul, with time to get out and walk through the red canyons of Ak-Sai.",
            ],
          },
        ],
        galleryHeading: "Moments from the expedition",
        ctaHeading: "Plan your own journey from Osh to Bishkek",
        ctaParagraphs: [
          "We can adjust the walks, overnight stays and pace to suit you. The estimate covers a private trip for your group. The final price depends on your dates, group size, vehicle, accommodation and activities.",
          "Tell us when you’d like to travel, how many people are coming and which stops you’d like to spend more time at.",
        ],
        ctaLabel: "Choose This Route",
        pricingSummary: `12 days · About 3,000 km · Estimated price per private trip ${offers["osh-to-bishkek"].en.amount}.`,
        photoAlbum: { heading: "Photos from Our Expedition", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Explore the 12-day tour", href: "/tours/osh-to-bishkek" },
          { label: "Get a Custom Quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20similar%20private%20journey%20through%20Kyrgyzstan.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      fr: {
        title: "12 jours au Kirghizistan, d’Osh à Bichkek",
        subtitle: "Daniel a voyagé de Suisse pour passer une nuit près d’un lac de montagne. J’ai planifié un voyage à travers les noyers du sud, sur les cols de Son-Koul et dans la vallée de Sary-Jaz.",
        cardTitle: "12 jours au Kirghizistan",
        cardSubtitle: "3000 km de montagnes, lacs et routes éloignées",
        heroAlt: "Une route de montagne serpentant à travers les hauts plateaux kirghizes",
        facts: [
          { label: "Durée", value: "12 jours" },
          { label: "Distance", value: "Environ 3 000 km" },
          { label: "Départ", value: "Osh" },
          { label: "Arrivée", value: "Bichkek" },
        ],
        sections: [
          {
            heading: "Le matin après la pluie",
            paragraphs: [
              "Quand Daniel m’a écrit, il a eu deux requêtes. Il voulait descendre des routes principales et passer une nuit près d’un lac de montagne. Nous nous sommes rencontrés à Osh, avons chargé le train et nous sommes dirigés vers Sary-Chelek.",
              "Le deuxième soir, la pluie a commencé tout comme nous avons installé le camp. Nous avons grillé shashlik et nous sommes assis en parlant de nos voyages. La pluie a traîné sur la tente toute la nuit.",
              "Le matin, j’ai déverrouillé la tente. Le ciel s’était dégagé et les montagnes se reflétaient dans l’eau juste devant nous. C’est le moment où je me souviens le plus clairement de ces trois mille kilomètres.",
            ],
          },
          {
            heading: "Deux nuits près de Kel-Suu",
            paragraphs: [
              "À Kel-Suu, nous avons quitté toute une journée entre le trajet et le trajet. Nous pourrions laisser nos sacs dans la yourte, marcher dans la vallée et rester près de l’eau aussi longtemps que le temps le permet.",
              "Cette nuit supplémentaire a fait une différence. Le lendemain matin, nous étions prêts pour la longue route vers Issyk-Koul, avec le temps de sortir et de marcher à travers les canyons rouges d’Ak-Sai.",
            ],
          },
        ],
        galleryHeading: "Moments de l’expédition",
        ctaHeading: "Planifiez votre propre voyage de Osh à Bichkek",
        ctaParagraphs: [
          "Nous pouvons ajuster les promenades, les nuitées et le rythme pour vous. L’estimation couvre un voyage privé pour votre groupe. Le prix final dépend de vos dates, de la taille de votre groupe, de votre véhicule, de votre hébergement et de vos activités.",
          "Dites-nous quand vous voulez voyager, combien de personnes viennent et qui vous arrête, vous voulez passer plus de temps à.",
        ],
        ctaLabel: "Choisissez cette route",
        pricingSummary: `12 jours · Environ 3000 km · Prix estimé par voyage privé ${offers["osh-to-bishkek"].fr.amount}.`,
        photoAlbum: { heading: "Photos de notre expédition", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Découvrez la tournée de 12 jours", href: "/tours/osh-to-bishkek" },
          { label: "Obtenez une citation personnalisée", href: "/plan-your-trip?trip=I%20would%20like%20a%20similar%20private%20journey%20through%20Kyrgyzstan.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      it: {
        title: "12 giorni in Kirghizistan, da Osh a Bishkek",
        subtitle: "Daniel viaggiò dalla Svizzera per trascorrere una notte accanto a un lago di montagna. Ho pianificato un viaggio attraverso i nociti del sud, sopra i passi di Song-Kul e nella valle di Sary-Jaz.",
        cardTitle: "12 giorni in Kirghizistan",
        cardSubtitle: "3.000 km di montagne, laghi e strade remote",
        heroAlt: "Una strada di montagna che si snoda attraverso le alte montagne di Kyrgyz",
        facts: [
          { label: "Durata", value: "12 giorni" },
          { label: "Distanza", value: "Circa 3.000 km" },
          { label: "Inizia", value: "Osh" },
          { label: "Finitura", value: "Bishkek" },
        ],
        sections: [
          {
            heading: "La mattina dopo la pioggia",
            paragraphs: [
              "Quando Daniel mi ha scritto, aveva due richieste. Voleva scendere dalle strade principali e passare una notte da un lago di montagna. Ci siamo incontrati a Osh, abbiamo caricato la marcia e siamo diretti verso Sary-Chelek.",
              "La seconda sera, la pioggia è iniziata proprio mentre abbiamo organizzato il campo. Abbiamo grigliato shashlik e ci siamo seduti a parlare dei nostri viaggi. La pioggia ha suonato la tenda tutta la notte.",
              "La mattina ho staccato la tenda. Il cielo si era sgomberato e le montagne si sono riflesse nell'acqua proprio di fronte a noi. Questo è il momento che ricordo più chiaramente da quei tremila chilometri.",
            ],
          },
          {
            heading: "Due notti vicino a Kel-Suu",
            paragraphs: [
              "A Kel-Suu abbiamo lasciato un giorno intero tra il drive dentro e il drive out. Potremmo lasciare le nostre borse nella yurt, camminare sulla valle e stare in acqua fino a quando il tempo consentito.",
              "Quella notte in piu' ha fatto la differenza. La mattina dopo eravamo pronti per il lungo viaggio verso Issyk-Kul, con il tempo di uscire e camminare attraverso i canyon rossi di Ak-Sai.",
            ],
          },
        ],
        galleryHeading: "Momenti della spedizione",
        ctaHeading: "Organizza il tuo viaggio da Osh a Bishkek",
        ctaParagraphs: [
          "Possiamo regolare le passeggiate, pernottamenti e ritmo per soddisfare voi. Il preventivo copre un viaggio privato per il vostro gruppo. Il prezzo finale dipende dalle date, dalle dimensioni del gruppo, dal veicolo, dalle strutture ricettive e dalle attività.",
          "Dicci quando vuoi viaggiare, quante persone stanno arrivando e che si fermano che ti piacerebbe trascorrere più tempo.",
        ],
        ctaLabel: "Scegli questo percorso",
        pricingSummary: `12 giorni · Circa 3.000 km · Prezzo stimato per viaggio privato ${offers["osh-to-bishkek"].it.amount}.`,
        photoAlbum: { heading: "Foto della nostra spedizione", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Esplora il tour di 12 giorni", href: "/tours/osh-to-bishkek" },
          { label: "Ottieni un preventivo personalizzato", href: "/plan-your-trip?trip=I%20would%20like%20a%20similar%20private%20journey%20through%20Kyrgyzstan.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      ru: {
        title: "12 дней по Кыргызстану от Оша до Бишкека",
        subtitle: "Даниэль из Швейцарии мечтал переночевать у горного озера. Я собрал для него маршрут через ореховые леса юга, перевалы Сон-Куля и долину Сары-Джаз.",
        cardTitle: "12 дней по Кыргызстану",
        cardSubtitle: "3 000 км горных дорог от Оша до Бишкека",
        heroAlt: "Извилистая дорога в горах Кыргызстана",
        facts: [
          { label: "Продолжительность", value: "12 дней" },
          { label: "Расстояние", value: "Около 3 000 км" },
          { label: "Старт", value: "Ош" },
          { label: "Финиш", value: "Бишкек" },
        ],
        sections: [
          {
            heading: "Утро после дождя на Сары-Челеке",
            paragraphs: [
              "Когда Даниэль написал мне, он хотел проехать по горным дорогам вдали от больших трасс и переночевать у озера. Мы встретились в Оше, загрузили снаряжение и отправились на Сары-Челек.",
              "На второй вечер, едва мы разбили лагерь, пошёл дождь. Мы жарили шашлык и за разговорами о путешествиях просидели до темноты. Капли стучали по палатке всю ночь.",
              "А утром я расстегнул молнию и увидел прямо перед собой озеро. Небо прояснилось, в воде отражались горы. Из всех трёх тысяч километров мне особенно запомнилось это утро.",
            ],
          },
          {
            heading: "Зачем мы оставили две ночи у Кёль-Суу",
            paragraphs: [
              "Между двумя длинными переездами у нас был целый день на озеро. Можно было оставить вещи в юрте, пройти по долине налегке и провести у воды столько времени, сколько позволит погода.",
              "На следующее утро мы были готовы к дороге на Иссык-Куль. И по пути у нас осталось время выйти из машины и пройтись между красными стенами каньонов Ак-Сай.",
            ],
          },
        ],
        galleryHeading: "Моменты экспедиции",
        ctaHeading: "Проехать от Оша до Бишкека с Эмилем",
        ctaParagraphs: [
          "Подберём темп, прогулки и ночёвки под вашу группу. Стоимость всей поездки зависит от дат, числа участников, транспорта, проживания и выбранных занятий.",
          "Расскажите, когда хотите поехать, сколько вас будет и где хотелось бы задержаться подольше.",
        ],
        ctaLabel: "Выбрать этот маршрут",
        pricingSummary: `12 дней · Около 3 000 км · Ориентировочно ${offers["osh-to-bishkek"].ru.amount} за индивидуальную поездку.`,
        photoAlbum: { heading: "Фотографии нашего путешествия", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Посмотреть тур на 12 дней", href: "/tours/osh-to-bishkek" },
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
      fr: {
        title: "Une aventure anniversaire au Kirghizistan pour 45 invités",
        subtitle: "45 invités, des montagnes à couper le souffle, des aventures inoubliables et une célébration extraordinaire d’anniversaire.",
        cardTitle: "Une aventure anniversaire au Kirghizistan",
        cardSubtitle: "Une célébration spéciale, 45 invités, et des aventures inoubliables",
        heroAlt: "Invités équitation dans les montagnes vertes du Kirghizistan",
        sections: [
          {
            heading: "Un anniversaire qui a fait une aventure",
            paragraphs: [
              "Nous avons reçu une demande spéciale : pour aider à organiser une fête d’anniversaire au Kirghizistan pour un groupe de 45 invités.",
              "L’idée était de créer quelque chose de plus qu’une fête traditionnelle, un voyage rempli de paysages magnifiques, de culture locale, d’activités passionnantes et d’expériences partagées inoubliables.",
              "Notre équipe a aidé à coordonner les transports, les activités, les arrangements de voyage et les conseils tout au long du voyage.",
              "Nous avons accueilli les 45 invités à l’aéroport, et l’aventure a commencé!",
            ],
          },
          {
            heading: "De Issyk-Koul Lake aux montagnes",
            paragraphs: [
              "Tout au long du voyage, nos invités ont découvert certains des plus beaux endroits au Kirghizistan.",
              "Nous avons exploré les formations rocheuses colorées du Canyon de Skazka, avons apprécié la natation dans les eaux du lac Issyk-Koul, et l’équitation expérimenté à travers des paysages de montagne luxuriants et des forêts de pins.",
              "Un autre point fort a été une manifestation traditionnelle de chasse à l’aigle, qui a présenté le groupe à l’une des traditions culturelles les plus fascinantes du Kirghizistan.",
            ],
          },
          {
            heading: "Une célébration avec les traditions kirghizes",
            paragraphs: [
              "Une performance culturelle spéciale a également été organisée dans une grande yourte traditionnelle entourée de montagnes.",
              "C’était une merveilleuse occasion de découvrir l’hospitalité kirghize, de découvrir les coutumes locales et de célébrer ensemble dans un cadre extraordinaire.",
              "Mais la partie la plus mémorable du voyage a été les gens — leurs sourires, leurs rires, leurs aventures partagées, et les souvenirs qu’ils ont créés ensemble.",
            ],
          },
          {
            heading: "45 invités, innombrables souvenirs",
            paragraphs: [
              "Faire partie de cette expérience en tant que guides et aider à organiser une telle célébration spéciale a été incroyablement gratifiant.",
              "À la fin du voyage, nos invités partageaient des commentaires enthousiastes. Beaucoup ont dit qu’ils aimeraient retourner au Kirghizistan.",
              "Des moments comme ceux-ci sont exactement la raison pour laquelle nous aimons créer des expériences de voyage.",
            ],
          },
        ],
        galleryHeading: "Moments du voyage",
        ctaHeading: "Vous préparez votre propre événement spécial au Kirghizistan ?",
        ctaParagraphs: [
          "Que vous organisiez une fête d’anniversaire, une retraite d’entreprise, une expérience de team-building, une réunion de famille ou un voyage privé avec un grand groupe, nous sommes là pour vous aider.",
          "Nous pouvons vous aider avec des itinéraires personnalisés, le transport, l’hébergement, les activités de plein air, les expériences culturelles et le guidage local.",
          "Dites-nous votre idée, et faisons de cette aventure une aventure inoubliable.",
        ],
        ctaLabel: "Planifiez votre aventure en groupe",
      },
      it: {
        title: "Un'avventura di compleanno in Kirghizistan per 45 ospiti",
        subtitle: "45 ospiti, montagne mozzafiato, avventure indimenticabili, e una straordinaria celebrazione di compleanno.",
        cardTitle: "Un'avventura di compleanno in Kirghizistan",
        cardSubtitle: "Una celebrazione speciale, 45 ospiti, e avventure indimenticabili",
        heroAlt: "Gli ospiti cavalcano nelle verdi montagne del Kirghizistan",
        sections: [
          {
            heading: "Un compleanno che si è rivelato un'avventura",
            paragraphs: [
              "Abbiamo ricevuto una richiesta speciale: per aiutare a organizzare una festa di compleanno in Kirghizistan per un gruppo di 45 ospiti.",
              "L'idea era quella di creare qualcosa di più di un partito tradizionale — un viaggio pieno di paesaggi bellissimi, cultura locale, attività emozionanti, e esperienze condivise indimenticabili.",
              "Il nostro team ha aiutato a coordinare i trasporti, le attività, le modalità di viaggio e guida durante il viaggio.",
              "Abbiamo accolto tutti i 45 ospiti dell'aeroporto, e l'avventura è iniziata!",
            ],
          },
          {
            heading: "Dal lago di Issyk-Kul alle montagne",
            paragraphs: [
              "Durante il viaggio, i nostri ospiti hanno scoperto alcuni dei luoghi più belli del Kirghizistan.",
              "Abbiamo esplorato le colorate formazioni rocciose del Canyon Skazka, goduto nuotare nelle acque del lago Issyk-Kul, e a cavallo sperimentato cavalcare attraverso paesaggi di montagna rigogliosi e pinete.",
              "Un altro punto culminante è stata una tradizionale dimostrazione di caccia all'aquila, che ha introdotto il gruppo in una delle tradizioni culturali più affascinanti del Kirghizistan.",
            ],
          },
          {
            heading: "Una celebrazione con le tradizioni di Kirghizistan",
            paragraphs: [
              "Una speciale performance culturale è stata anche organizzata in un grande yurt tradizionale circondato da montagne.",
              "È stata una splendida opportunità di sperimentare l'ospitalità di Kyrgyz, scoprire le usanze locali, e celebrare insieme in un ambiente straordinario.",
              "Ma la parte più memorabile del viaggio è stata la gente — i loro sorrisi, risate, avventure condivise, e i ricordi che hanno creato insieme.",
            ],
          },
          {
            heading: "45 Ospiti, Memorie Incontestabili",
            paragraphs: [
              "Essere parte di questa esperienza come guide e aiutare a organizzare una celebrazione così speciale è stato incredibilmente gratificante.",
              "Alla fine del viaggio, i nostri ospiti condividevano un feedback entusiasta. Molti hanno detto che sarebbero felici di tornare in Kirghizistan di nuovo.",
              "Momenti come questi sono esattamente il motivo per cui amiamo creare esperienze di viaggio.",
            ],
          },
        ],
        galleryHeading: "Momenti dal viaggio",
        ctaHeading: "Stai pianificando un evento speciale in Kirghizistan?",
        ctaParagraphs: [
          "Che tu stia organizzando una festa di compleanno, un ritiro aziendale, un'esperienza di team building, un incontro di famiglia o un viaggio privato con un grande gruppo, siamo qui per aiutare.",
          "Possiamo assistere con itinerari personalizzati, trasporti, alloggi, attività all'aperto, esperienze culturali, e guida locale.",
          "Dicci la tua idea e trasformiamola in un'avventura indimenticabile.",
        ],
        ctaLabel: "Organizza la tua avventura di gruppo",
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
      fr: {
        title: "Couleurs et traditions du Kirghizistan",
        subtitle: "Séjournez dans une yourte kirghize traditionnelle, faites du cheval dans des paysages de montagne spectaculaires et vivez l’héritage vivant de la culture nomade de l’Asie centrale.",
        cardTitle: "Couleurs et traditions du Kirghizistan",
        cardSubtitle: "Vie nomade, séjours à la yourte, équitation et expériences culturelles",
        heroAlt: "",
        sections: [
          {
            heading: "Découvrez l’âme du Kirghizistan",
            paragraphs: [
              "Le Kirghizistan est bien plus que des montagnes à couper le souffle, des lacs cristallins et de beaux paysages naturels.",
              "C’est un pays façonné par des siècles de traditions, d’hospitalité et de liens profonds entre les gens, les animaux et la terre.",
              "Pendant des générations, les communautés nomades et semi-nomades se sont déplacées entre les pâturages saisonniers, ont vécu dans des yourtes, ont élevé des chevaux et ont transmis leurs connaissances et leurs coutumes d’une génération à l’autre.",
              "Aujourd’hui, ce patrimoine remarquable reste une part importante de l’identité kirghize.",
              "À Kyrgyzstan360, nous croyons que la meilleure façon de découvrir une culture est de l’expérimenter directement.",
              "Nous pouvons vous aider à créer un voyage où vous ne vous contentez pas d’observer les traditions locales — vous devenez partie intégrante de l’expérience.",
            ],
          },
          {
            heading: "Dormir sous les étoiles dans une junte traditionnelle",
            paragraphs: [
              "Imaginez vous réveiller entouré de montagnes vertes, sortir de votre yourte, et regarder le soleil du matin se répandre dans les pâturages alpins sans fin.",
              "La yourte est une maison traditionnelle et l’un des symboles les plus reconnaissables de la culture nomade kirghize.",
              "Nous pouvons organiser des séjours dans des camps de yourtes authentiques, où vous aurez l’occasion de vivre l’hospitalité locale, la nourriture traditionnelle et le rythme paisible de la vie dans les montagnes.",
              "Vous voulez apprendre comment une yourte est construite ?",
              "Nous pouvons également organiser une introduction au processus traditionnel de yourte-assemblage, de son cadre en bois à son revêtement feutre, lorsque les hôtes locaux et les conditions saisonnières le permettent.",
            ],
          },
          {
            heading: "Explorez les montagnes sur le cheval",
            paragraphs: [
              "Les chevaux ont joué un rôle essentiel dans l’histoire et la vie quotidienne du Kirghizistan.",
              "Pendant des générations, ils étaient bien plus que des transports, ils étaient des compagnons dans les montagnes et une partie vitale de la culture nomade.",
              "Nous pouvons organiser des voyages à cheval guidés à travers des vallées pittoresques, des prairies alpines et des paysages de montagne à couper le souffle.",
              "Que vous soyez un cavalier ou un passionné de chevaux expérimenté, nous pouvons vous aider à choisir un itinéraire et une expérience d’équitation adaptés.",
            ],
          },
          {
            heading: "Essayez les jeux traditionnels d’arc et de nomades",
            paragraphs: [
              "Avez-vous déjà demandé quelles compétences étaient importantes dans la vie des nomades d’Asie centrale ?",
              "Découvrez le tir à l’arc traditionnel, les jeux culturels et les manifestations inspirées par le riche patrimoine nomade de la région.",
              "Avec des instructeurs expérimentés, vous pouvez essayer le tir à l’arc et en apprendre davantage sur sa signification historique.",
              "Selon la disponibilité, nous pouvons également organiser des spectacles à cheval traditionnels et des démonstrations de jeux nationaux.",
            ],
          },
          {
            heading: "Vêtements traditionnels, artisanat et patrimoine kirghize",
            paragraphs: [
              "Les costumes traditionnels colorés, les vêtements brodés, les tapis en feutre et les ornements complexes font tous partie de l’identité culturelle remarquable du Kirghizistan.",
              "Découvrez les vêtements traditionnels, découvrez les significations des motifs locaux et essayez des costumes nationaux pour des photographies mémorables lorsqu’ils sont organisés avec des hôtes locaux.",
              "Nous pouvons également vous présenter des artisans locaux qui continuent à préserver les métiers et techniques traditionnels.",
            ],
          },
          {
            heading: "Goûtez les saveurs du Kirghizistan",
            paragraphs: [
              "Aucun voyage culturel n’est complet sans découvrir la cuisine locale.",
              "Boorsok fraîchement préparé, beshbarmak traditionnel, plats faits maison, thé, et kumis sont juste quelques-unes des saveurs associées à l’hospitalité kirghize.",
              "Nous pouvons organiser des repas traditionnels dans les yourtes, des introductions aux traditions culinaires locales et des occasions de rencontrer les personnes qui gardent ces coutumes vivantes.",
            ],
          },
          {
            heading: "Votre propre expérience culturelle nomade",
            paragraphs: [
              "Chaque voyage peut être différent.",
              "Vous pourriez vouloir passer une nuit dans un camp de yourtes de montagne, profiter d’une promenade à cheval paisible, ou rejoindre un programme culturel qui réunit la cuisine locale, les jeux traditionnels, l’artisanat, et le patrimoine nomade quotidien.",
              "Certains voyageurs préfèrent une courte expérience culturelle. D’autres veulent plusieurs jours de vie authentique en montagne.",
              "Nous vous aiderons à concevoir un itinéraire personnalisé en fonction de vos intérêts, dates de voyage et taille de groupe.",
              "Découvrez le Kirghizistan à travers ses habitants, ses histoires et ses traditions vivantes.",
            ],
          },
        ],
        galleryHeading: "Photos d’expériences culturelles",
        photoAlbum: { heading: "Photos d’expériences culturelles", images: colorsAndTraditionsImages },
        ctaHeading: "Créez votre propre aventure culturelle",
        ctaParagraphs: [
          "Dites-nous ce que vous aimeriez vivre, quand vous prévoyez de visiter, et combien de personnes voyageront.",
          "Nous vous aiderons à organiser des activités, un hébergement, un transport et un itinéraire personnalisé.",
        ],
        ctaLabel: "Planifiez votre expérience culturelle",
        pricingSummary: "Sur demande",
        ctaLinks: [
          { label: "Planifiez votre expérience culturelle", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Kyrgyz%20cultural%20experience%20with%20yurt%20stays%2C%20horseback%20riding%20and%20living%20traditions.&source=journey-colors-and-traditions" },
        ],
      },
      it: {
        title: "Colori e tradizioni del Kirghizistan",
        subtitle: "Soggiorna in un tradizionale Kyrgyz yurt, cavalca i cavalli attraverso paesaggi spettacolari di montagna, e vivi il patrimonio vivente della cultura nomade dell'Asia centrale.",
        cardTitle: "Colori e tradizioni del Kirghizistan",
        cardSubtitle: "Vita nomade, soggiorni di yurt, equitazione ed esperienze culturali",
        heroAlt: "",
        sections: [
          {
            heading: "Scopri l'anima del Kirghizistan",
            paragraphs: [
              "Il Kirghizistan è molto più che montagne mozzafiato, laghi cristallini e bellissimi paesaggi naturali.",
              "È un paese a forma di secoli di tradizioni, di ospitalità, e un profondo legame tra persone, animali e la terra.",
              "Per generazioni, comunità nomadiche e seminomadi si muovevano tra pascoli stagionali, vivevano in yurts, allevavano cavalli, e passavano la loro conoscenza e la loro dogana da una generazione all'altra.",
              "Oggi, questa notevole eredità rimane una parte importante dell'identità di Kyrgyz.",
              "A Kyrgyzstan360, crediamo che il modo migliore per scoprire una cultura è di sperimentarla di persona.",
              "Possiamo aiutarvi a creare un viaggio in cui non si osserva semplicemente le tradizioni locali – si diventa parte dell'esperienza.",
            ],
          },
          {
            heading: "Dormire sotto le stelle in una  Yurt tradizionale",
            paragraphs: [
              "Immaginate di svegliarsi circondati da verdi montagne, di uscire dal vostro yurt, e guardare la luce del sole del mattino si diffuse attraverso pascoli alpini senza fine.",
              "La yurt è una casa portatile tradizionale e uno dei simboli più riconoscibili della cultura nomade di Kyrgyz.",
              "Possiamo organizzare soggiorni in campi di yurt autentici, dove avrete l'opportunità di sperimentare l'ospitalità locale, il cibo tradizionale, e il ritmo di vita tranquillo in montagna.",
              "Interessato a imparare come si costruisce un yurt?",
              "Possiamo anche organizzare un'introduzione al tradizionale processo di assemblaggio di yurt, dal suo quadro in legno alla sua copertura feltro, quando gli host locali e le condizioni stagionali permettono.",
            ],
          },
          {
            heading: "Esplora le montagne a Horseback",
            paragraphs: [
              "I cavalli hanno svolto un ruolo essenziale nella storia di Kyrgyz e nella vita quotidiana.",
              "Per generazioni erano molto più che trasporto — erano compagni in montagna e una parte vitale della cultura nomade.",
              "Possiamo organizzare escursioni guidate a cavallo attraverso vallate panoramiche, prati alpini e paesaggi mozzafiato di montagna.",
              "Che tu sia un pilota di prima volta o un appassionato di cavalli esperto, possiamo aiutare a selezionare un percorso adatto e l'esperienza di guida.",
            ],
          },
          {
            heading: "Prova a tiro tradizionale e giochi nomadi",
            paragraphs: [
              "Vi siete mai chiesti quali abilità erano importanti nella vita dei nomadi dell'Asia centrale?",
              "Scoprite l'archeo tradizionale, i giochi culturali e le dimostrazioni ispirate al ricco patrimonio nomade della regione.",
              "Con istruttori esperti, si può provare tiro con l'arco e conoscere il suo significato storico.",
              "A seconda della disponibilità, possiamo anche organizzare spettacoli di cavallo tradizionali e dimostrazioni di giochi nazionali.",
            ],
          },
          {
            heading: "Abbigliamento tradizionale, Artigianato e Kyrgyz Heritage",
            paragraphs: [
              "Costumi tradizionali colorati, capi ricamati, tappeti in feltro e ornamenti intricati fanno parte della notevole identità culturale del Kirghizistan.",
              "Scopri i vestiti tradizionali, impara i significati dietro i modelli locali, e prova i costumi nazionali per le fotografie memorabili quando organizzato con gli host locali.",
              "Vi presentiamo anche artigiani locali che continuano a conservare artigianato e tecniche tradizionali.",
            ],
          },
          {
            heading: "Gustare i sapori del Kirghizistan",
            paragraphs: [
              "Nessun viaggio culturale è completo senza scoprire la cucina locale.",
              "Boorsok appena preparato, tradizionale beshbarmak, piatti fatti in casa, tè e kumis sono solo alcuni dei sapori associati con l'ospitalità di Kyrgyz.",
              "Possiamo organizzare piatti tradizionali in yurts, presentazioni alle tradizioni culinarie locali, e opportunità di incontrare le persone che mantengono viva queste usanze.",
            ],
          },
          {
            heading: "La tua esperienza culturale nomade",
            paragraphs: [
              "Ogni viaggio può essere diverso.",
              "Si potrebbe desiderare di trascorrere una notte in un campo di montagna yurt, godere di una tranquilla passeggiata a cavallo, o unire un programma culturale che riunisce cucina locale, giochi tradizionali, artigianato, e patrimonio nomade di tutti i giorni.",
              "Alcuni viaggiatori preferiscono una breve esperienza culturale. Altri vogliono diversi giorni di autentica vita di montagna.",
              "Ti aiuteremo a progettare un itinerario personalizzato in base ai tuoi interessi, alle date di viaggio e alle dimensioni del gruppo.",
              "Scopri il Kirghizistan attraverso le sue persone, storie e tradizioni viventi.",
            ],
          },
        ],
        galleryHeading: "Foto di esperienze culturali",
        photoAlbum: { heading: "Foto di esperienze culturali", images: colorsAndTraditionsImages },
        ctaHeading: "Crea il tuo proprio avventura culturale",
        ctaParagraphs: [
          "Dicci cosa ti piacerebbe sperimentare, quando hai intenzione di visitare, e quante persone saranno in viaggio.",
          "Aiuteremo a organizzare attività, alloggi, trasporti e un itinerario personalizzato.",
        ],
        ctaLabel: "Pianifica la tua esperienza culturale",
        pricingSummary: "Su richiesta",
        ctaLinks: [
          { label: "Pianifica la tua esperienza culturale", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Kyrgyz%20cultural%20experience%20with%20yurt%20stays%2C%20horseback%20riding%20and%20living%20traditions.&source=journey-colors-and-traditions" },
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
  {
    slug: "summer-festival-adventure", title: "KOLFEST at Issyk-Kul", season: "summer",
    coverImage: "/field/issyk-kul-evening.webp", countries: ["Kyrgyzstan"],
    galleryImages: ["/field/issyk-kul-evening.webp", "/field/skazka-camp.webp", "/journeys/birthday-45/skazka-canyon.jpeg", "/field/canyon-ridge.webp"],
  },
  { slug: "freeride-in-jyrgalan", title: "FREERIDE IN JYRGALAN", season: "winter", coverImage: "/winter/expedition/group-ski-tour.jpg", galleryImages: ["/winter/expedition/group-ski-tour.jpg", "/winter/expedition/powder-rider.jpg", ...freerideFieldPhotos.map(photo => photo.src)], countries: ["Kyrgyzstan"], locations: ["Jyrgalan"], featured: true },
  { slug: "winter-adventures-kyrgyzstan", title: "WINTER ADVENTURES IN KYRGYZSTAN", season: "winter", coverImage: "/winter/expedition/winter-panorama.jpg", galleryImages: ["/winter/expedition/winter-panorama.jpg", "/winter/expedition/horseback-trail.jpg", ...winterHorsebackPhotos.map(photo => photo.src)], countries: ["Kyrgyzstan"], featured: true },
  { slug: "fwtq-kyrgyzstan", title: "FWTQ KYRGYZSTAN", season: "winter", coverImage: "/winter/expedition/ski-descent.jpg", galleryImages: ["/winter/expedition/ski-descent.jpg", "/winter/expedition/powder-rider.jpg"], countries: ["Kyrgyzstan"], featured: true },
];

export function getJourney(slug: string) { return journeys.find((journey) => journey.slug === slug); }
