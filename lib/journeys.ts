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
  { src: "/journeys/12-days/hero-mountain-road.jpeg", alt: { en: "A mountain road winding through the Kyrgyz landscape", fr: "Route en lacets dans les montagnes du Kirghizistan", it: "Una strada tortuosa tra le montagne del Kirghizistan", ru: "Горная дорога среди пейзажей Кыргызстана" } },
  { src: "/journeys/12-days/camp-by-lake.jpeg", alt: { en: "A tent beside Sary-Chelek Lake", fr: "Une tente près du lac Sary-Chelek", it: "Una tenda accanto al lago di Sary-Chelek", ru: "Палатка у озера Сары-Челек" } },
  { src: "/journeys/12-days/yurt-sunset.jpeg", alt: { en: "Yurts beneath a colorful sunset", fr: "Yourtes au coucher du soleil", it: "Yurte al tramonto", ru: "Юрты на фоне яркого заката" } },
  { src: "/journeys/12-days/guide-map-bishkek.jpeg", alt: { en: "Daniel and his guide looking at a map before the expedition", fr: "Daniel et son guide regardant une carte avant l’expédition", it: "Daniel e la sua guida che guardano una mappa prima della spedizione", ru: "Даниэль и гид изучают карту перед экспедицией" } },
  { src: "/journeys/12-days/mountain-rain.jpeg", alt: { en: "Rain over a green mountain valley", fr: "Pluie sur une vallée de montagne verte", it: "Pioggia su una verde valle di montagna", ru: "Дождь над зелёной горной долиной" } },
  { src: "/journeys/12-days/route-planning.jpeg", alt: { en: "Daniel and his guide planning the journey by a map", fr: "Daniel et son guide préparent l’itinéraire sur une carte", it: "Daniel e la sua guida studiano l’itinerario sulla carta", ru: "Даниэль и гид планируют путешествие по карте" } },
  { src: "/journeys/12-days/waterfall-canyon.jpeg", alt: { en: "Waterfall flowing through a rocky canyon", fr: "Cascade dans un canyon rocheux", it: "Una cascata tra le pareti di roccia di un canyon", ru: "Водопад в скалистом ущелье" } },
  { src: "/journeys/12-days/winding-mountain-road.jpeg", alt: { en: "Winding road through Kyrgyz mountain highlands", fr: "Piste sinueuse sur les hauts plateaux du Kirghizistan", it: "Tornanti sugli altopiani del Kirghizistan", ru: "Извилистая дорога в высокогорье Кыргызстана" } },
  { src: "/journeys/12-days/son-kul-lake.jpeg", alt: { en: "A lake and distant mountains beneath a blue sky", fr: "Un lac et des montagnes lointaines sous un ciel bleu", it: "Un lago e montagne lontane sotto un cielo blu", ru: "Озеро и далёкие горы под голубым небом" } },
  { src: "/journeys/12-days/mountain-overlook.jpeg", alt: { en: "A traveller looking over a dramatic mountain valley", fr: "Un voyageur contemple la vallée depuis les hauteurs", it: "Un viaggiatore osserva la valle dall’alto", ru: "Путешественник смотрит на горную долину" } },
  { src: "/journeys/12-days/highland-sky.jpeg", alt: { en: "A traveller beneath a wide highland sky", fr: "Voyageur sous le ciel immense des hauts plateaux", it: "Un viaggiatore sotto il cielo aperto dell’altopiano", ru: "Путешественник под широким высокогорным небом" } },
  { src: "/journeys/12-days/green-waterfall.jpeg", alt: { en: "Waterfall in a green mountain ravine", fr: "Cascade dans une gorge verdoyante", it: "Una cascata tra le pareti verdi di una gola", ru: "Водопад в зелёном горном ущелье" } },
  { src: "/journeys/12-days/forest-waterfall.jpeg", alt: { en: "Forest waterfall in the mountains", fr: "Cascade en pleine forêt dans les montagnes", it: "Una cascata nel bosco in montagna", ru: "Лесной водопад в горах" } },
  { src: "/journeys/12-days/sary-chelek-lake.jpeg", alt: { en: "Sary-Chelek Lake", fr: "Lac Sary-Chelek", it: "Lago di Sary-Chelek", ru: "Озеро Сары-Челек" } },
  { src: "/journeys/12-days/campfire.jpeg", alt: { en: "Campfire by the lake at night", fr: "Feu de camp au bord du lac à la nuit tombée", it: "Falò notturno in riva al lago", ru: "Ночной костёр у озера" } },
  { src: "/journeys/12-days/mountain-trail.jpeg", alt: { en: "A traveller on a mountain trail", fr: "Un voyageur sur un sentier de montagne", it: "Un viaggiatore su un sentiero di montagna", ru: "Путешественник на горной тропе" } },
];

export const centralAsiaExpeditionImages: JourneyArticleImage[] = [
  { src: "/journeys/25-days/central-asia-tiled-arch-orange.jpg", alt: { en: "Traveler beneath a tiled historic arch", fr: "Voyageur sous une arche ornée de mosaïques", it: "Un viaggiatore sotto un arco decorato a mosaico", ru: "Путешественник под мозаичной исторической аркой" } },
  { src: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg", alt: { en: "Travelers in a boat on a turquoise mountain lake", fr: "Voyageurs en bateau sur un lac de montagne turquoise", it: "Viaggiatori in una barca su un lago di montagna turchese", ru: "Путешественники в лодке на бирюзовом горном озере" } },
  { src: "/journeys/25-days/central-asia-aral-ship-desert.jpg", alt: { en: "Traveler beside a shipwreck in the desert", fr: "Voyageur près de l’épave d’un bateau dans le désert", it: "Un viaggiatore accanto al relitto di una nave nel deserto", ru: "Путешественник рядом с кораблём в пустыне" } },
  { src: "/journeys/25-days/central-asia-group-bridge.jpg", alt: { en: "Travelers standing on a wooden bridge above a mountain river", fr: "Des voyageurs debout sur un pont en bois au-dessus d’une rivière de montagne", it: "Viaggiatori in piedi su un ponte di legno sopra un fiume di montagna", ru: "Путешественники на деревянном мосту над горной рекой" } },
  { src: "/journeys/25-days/central-asia-tiled-arch-entrance.jpg", alt: { en: "Tiled entrance of a historic building", fr: "Portail d’un édifice historique orné de mosaïques", it: "Ingresso a mosaico di un edificio storico", ru: "Мозаичный вход в историческое здание" } },
  { src: "/journeys/25-days/central-asia-river-road-4x4.jpg", alt: { en: "A 4×4 on a cliffside road beside a mountain river", fr: "Un 4×4 sur une route à flanc de falaise au-dessus d’une rivière", it: "Un fuoristrada su una strada a strapiombo sul fiume", ru: "Внедорожник на горной дороге у реки" } },
  { src: "/journeys/25-days/central-asia-donkey-mountains.jpg", alt: { en: "Local people with a donkey in a mountain valley", fr: "Les gens du coin avec un âne dans une vallée de montagne", it: "Persone locali con un asino in una valle di montagna", ru: "Местные жители с ослом в горной долине" } },
  { src: "/journeys/25-days/central-asia-lakeside-cliff-road.jpg", alt: { en: "Travelers in a 4×4 on a narrow road beside a mountain lake", fr: "Voyageurs dans un 4×4 sur une route étroite à côté d’un lac de montagne", it: "Viaggiatori in un 4×4 su una strada stretta accanto a un lago di montagna", ru: "Путешественники на внедорожнике на узкой дороге у горного озера" } },
  { src: "/journeys/25-days/central-asia-market-hat.jpg", alt: { en: "Traveler at a market wearing a traditional fur hat", fr: "Voyageur sur un marché portant un chapeau de fourrure traditionnel", it: "Viaggiatore in un mercato con un cappello di pelliccia tradizionale", ru: "Путешественник на рынке в традиционной меховой шапке" } },
  { src: "/journeys/25-days/central-asia-desert-ruins.jpg", alt: { en: "Ancient ruins in a desert landscape", fr: "Des ruines anciennes dans un paysage désertique", it: "Antiche rovine in un paesaggio desertico", ru: "Древние руины в пустынном пейзаже" } },
  { src: "/journeys/25-days/central-asia-aral-ship-top.jpg", alt: { en: "A shipwreck on the dry seabed near the former Aral Sea", fr: "Épave sur le fond asséché de la mer d’Aral", it: "Il relitto di una nave sul fondale prosciugato del lago d’Aral", ru: "Корабль на высохшем дне бывшего Аральского моря" } },
  { src: "/journeys/25-days/central-asia-desert-canyon.jpg", alt: { en: "Desert canyon landscape", fr: "Un canyon au milieu du désert", it: "Un canyon nel deserto", ru: "Пустынный каньон" } },
  { src: "/journeys/25-days/central-asia-horses-river-road.jpg", alt: { en: "Horses on a road beside a mountain river", fr: "Chevaux sur une route près d’une rivière de montagne", it: "Cavalli su una strada accanto a un fiume di montagna", ru: "Лошади на дороге у горной реки" } },
  { src: "/journeys/25-days/central-asia-highland-road.jpg", alt: { en: "Off-road vehicle on a highland track", fr: "Un 4×4 sur une piste d’altitude", it: "Un fuoristrada su una pista d’alta quota", ru: "Внедорожник на высокогорной дороге" } },
  { src: "/journeys/25-days/central-asia-mountain-panorama.jpg", alt: { en: "Snowy mountain range above a high plateau", fr: "Sommets enneigés au-dessus d’un haut plateau", it: "Cime innevate sopra un altopiano", ru: "Заснеженный горный хребет над высокогорным плато" } },
  { src: "/journeys/25-days/central-asia-eagle-hunting-demo.jpg", alt: { en: "Traditional eagle-hunting demonstration", fr: "Démonstration de chasse traditionnelle à l’aigle royal", it: "Dimostrazione di caccia tradizionale con l’aquila reale", ru: "Традиционная демонстрация охоты с беркутом" } },
  { src: "/journeys/25-days/central-asia-river-crossing.jpg", alt: { en: "Off-road vehicle crossing a mountain river", fr: "Un 4×4 traverse une rivière de montagne", it: "Un fuoristrada guada un fiume di montagna", ru: "Внедорожник пересекает горную реку" } },
  { src: "/journeys/25-days/central-asia-eagle-hunter.jpg", alt: { en: "Local eagle hunter with a golden eagle", fr: "Un fauconnier et son aigle royal", it: "Un falconiere con la sua aquila reale", ru: "Местный беркутчи с беркутом" } },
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
        title: "25 days in Central Asia from Tashkent to Almaty",
        subtitle: "In autumn 2026 I drove a family of four across Uzbekistan, Tajikistan, Kyrgyzstan and Kazakhstan. We left Uzbekistan the morning after they landed and came back two days later by a different road.",
        cardTitle: "25 days across Central Asia",
        cardSubtitle: "A family journey from Tashkent to Almaty",
        heroAlt: "Travelers in a boat on a turquoise mountain lake",
        facts: [
          { label: "Duration", value: "25 days" },
          { label: "Countries", value: "4" },
          { label: "Departure", value: "Tashkent" },
          { label: "Arrival", value: "Almaty" },
        ],
        sections: [
          {
            heading: "Why we went to Tajikistan first",
            paragraphs: [
              "It took us three days to get from Tashkent to Samarkand. If you follow our route on the map, you’ll see why. The road through Tajikistan let us spend two nights in the Fann Mountains and carry on to Samarkand without doubling back to Tashkent.",
              "We crossed into Tajikistan at Aibek, drove through Khujand and climbed into the mountains. The first night was at a guesthouse. That gave us the next day for the Seven Lakes, with a second night nearby before we crossed back into Uzbekistan for Samarkand.",
              "That stretch is the first one I’d look at before buying flights for a similar trip. You’ll enter Uzbekistan twice, so check the re-entry rules for your passport.",
            ],
          },
          {
            heading: "Two nights in Nukus",
            paragraphs: [
              "After Samarkand, Bukhara and Khiva, we headed west to Nukus. What I remember most from that part of the drive is walking between the ships at Muynak. We were standing on sand where the Aral Sea had been.",
              "I’d keep both nights in Nukus if I were planning this again. We could leave our bags there for the trip to Muynak. The next morning we had about 700 km ahead of us just to reach Navoi, and another day on the road to get back to Tashkent.",
            ],
          },
          {
            heading: "What I left open in Kyrgyzstan",
            paragraphs: [
              "From Tashkent the route turned east to Osh. I’d planned the drive through Arslanbob and the Suusamyr Valley to Kyzyl-Oi, then over the passes to Song-Kul. In October the decision about those passes comes down to conditions on the day.",
              "The two nights I’d allowed in Naryn gave us a day for Kel-Suu if the road was open. Even after reaching the yurt camps, you still have about five kilometres to walk to the lake and another five back.",
              "Further east, our plan took us along the south shore of Issyk-Kul to Karakol. For the day in the Sary-Jaz Valley I had two options. We could continue to the hot springs at Enilchek if the road allowed, or spend the day in the valley. Either way, we’d sleep in Karakol.",
            ],
          },
          {
            heading: "A day to spare in Almaty",
            paragraphs: [
              "Our last crossing was into Kazakhstan. I’d planned a night in Saty near the Kolsai Lakes, then a walk in Charyn Canyon on the way to Almaty.",
              "The family’s flight was on day 25, so I planned to reach Almaty on the evening of day 23. That left a whole day to see the city, or a day we could use earlier if a mountain road held us up.",
            ],
          },
        ],
        galleryHeading: "Photos from the expedition",
        ctaHeading: "Plan a summer trip through four countries",
        ctaParagraphs: [
          "The dates above are from our autumn journey. For a private summer trip, tell me when you’d like to arrive in Tashkent, how many people are coming and which places you’d like to explore at a slower pace.",
          "I’ll suggest transport and places to stay, then send a quote in Kyrgyz som showing what’s included and what you’ll pay locally.",
        ],
        ctaLabel: "See the summer itinerary",
        pricingSummary: `25 days · 4 countries · Tashkent to Almaty · Estimated price ${offers["central-asia-25-days"].en.amount} for a private group of up to 4 travellers.`,
        photoAlbum: { heading: "Photos from the expedition", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "See the 25-day summer tour", href: "/tours/central-asia-25-days" },
          { label: "Ask Emil for a quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20custom%20Central%20Asia%20expedition.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
      fr: {
        title: "25 jours en Asie centrale, de Tachkent à Almaty",
        subtitle: "À l’automne 2026, j’ai accompagné une famille de quatre personnes à travers l’Ouzbékistan, le Tadjikistan, le Kirghizistan et le Kazakhstan. Dès le lendemain de leur arrivée à Tachkent, on a quitté l’Ouzbékistan pour y revenir deux jours plus tard par une autre route.",
        cardTitle: "25 jours en Asie centrale",
        cardSubtitle: "De Tachkent à Almaty en famille, à travers quatre pays",
        heroAlt: "Des voyageurs en barque sur un lac de montagne aux eaux turquoise",
        facts: [
          { label: "Durée", value: "25 jours" },
          { label: "Pays", value: "4" },
          { label: "Départ", value: "Tachkent" },
          { label: "Arrivée", value: "Almaty" },
        ],
        sections: [
          {
            heading: "Pourquoi passer par le Tadjikistan avant Samarcande ?",
            paragraphs: [
              "On a mis trois jours pour aller de Tachkent à Samarcande. Un coup d’œil à la carte explique ce détour. En passant par le Tadjikistan, on pouvait dormir deux nuits dans les monts Fann et rejoindre ensuite Samarcande sans repasser par Tachkent.",
              "À Aibek, on a franchi la frontière tadjike. Après Khodjent, la route a commencé à grimper vers les monts Fann. Après une première nuit en maison d’hôtes, on avait la journée pour explorer les Sept Lacs. On a dormi tout près avant de rentrer en Ouzbékistan, direction Samarcande.",
              "Si vous envisagez le même trajet, pensez à cette étape avant d’acheter vos billets d’avion. Vous entrerez deux fois en Ouzbékistan. Vérifiez les conditions de la seconde entrée selon votre nationalité.",
            ],
          },
          {
            heading: "Deux nuits à Noukous pour aller jusqu’à la mer d’Aral",
            paragraphs: [
              "Après Samarcande, Boukhara et Khiva, on a continué vers l’ouest jusqu’à Noukous. De cette partie du voyage, je me souviens surtout de notre marche entre les épaves de bateaux à Mouïnak. On avait du sable sous les pieds, là où s’étendait autrefois la mer d’Aral.",
              "Si c’était à refaire, je garderais les deux nuits à Noukous. On a pu y laisser les bagages pour la journée à Mouïnak. Le lendemain matin, on avait près de 700 km à parcourir rien que pour arriver à Navoï, puis encore une journée de route jusqu’à Tachkent.",
            ],
          },
          {
            heading: "Au Kirghizistan, des étapes à décider le matin même",
            paragraphs: [
              "Depuis Tachkent, on a pris la route de l’est vers Osh. J’avais prévu de passer par Arslanbob et la vallée de Suusamyr pour rejoindre Kyzyl-Oi, puis de franchir les cols vers le lac Song-Kul. En octobre, c’est l’état de la piste le jour même qui décide du passage.",
              "J’avais réservé deux nuits à Naryn pour pouvoir consacrer une journée au lac Kel-Suu si la route était ouverte. Une fois au camp de yourtes, il reste environ cinq kilomètres à pied jusqu’au lac et autant pour revenir.",
              "Plus à l’est, notre itinéraire longeait la rive sud de l’Issyk-Kul jusqu’à Karakol. Dans la vallée de Sary-Jaz, on avait le choix entre pousser jusqu’aux sources chaudes d’Enilchek si la route le permettait ou passer la journée dans la vallée. Dans les deux cas, on rentrait dormir à Karakol.",
            ],
          },
          {
            heading: "Une journée de marge à Almaty",
            paragraphs: [
              "Notre dernière frontière était celle du Kazakhstan. J’avais prévu une nuit à Saty, près des lacs Kolsai, puis une marche dans le canyon de Charyn en chemin vers Almaty.",
              "La famille reprenait l’avion le 25ᵉ jour. Je tenais donc à ce qu’on arrive à Almaty le soir du 23ᵉ. On avait ainsi une journée entière pour visiter la ville, avec la possibilité de l’utiliser plus tôt si une route de montagne nous retardait.",
            ],
          },
        ],
        galleryHeading: "Notre traversée de l’Asie centrale en photos",
        ctaHeading: "Cet itinéraire en été, à votre rythme",
        ctaParagraphs: [
          "Les dates du récit sont celles de notre voyage d’automne. Pour préparer votre circuit privé en été, indiquez-moi votre date d’arrivée à Tachkent, le nombre de voyageurs et les étapes où vous aimeriez prendre votre temps.",
          "Je vous proposerai des moyens de transport et des hébergements. Vous recevrez ensuite un devis en soms kirghiz précisant ce qui est inclus et ce qui reste à régler sur place.",
        ],
        ctaLabel: "Voir le circuit d’été de 25 jours",
        pricingSummary: `25 jours · 4 pays · De Tachkent à Almaty · Budget indicatif ${offers["central-asia-25-days"].fr.amount} pour un groupe privé de 4 personnes maximum.`,
        photoAlbum: { heading: "Notre traversée de l’Asie centrale en photos", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Voir le circuit d’été de 25 jours", href: "/tours/central-asia-25-days" },
          { label: "Demander un devis à Emil", href: "/plan-your-trip?trip=Je%20souhaite%20un%20devis%20pour%20un%20circuit%20priv%C3%A9%20de%2025%20jours%20en%20Asie%20centrale%2C%20de%20Tachkent%20%C3%A0%20Almaty.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
        ],
      },
      it: {
        title: "25 giorni in Asia centrale, da Tashkent ad Almaty",
        subtitle: "Nell’autunno del 2026 ho accompagnato una famiglia di quattro persone attraverso Uzbekistan, Tagikistan, Kirghizistan e Kazakistan. La mattina dopo il loro arrivo a Tashkent eravamo già in viaggio verso il confine. Due giorni dopo siamo rientrati in Uzbekistan da un’altra strada.",
        cardTitle: "25 giorni in Asia centrale",
        cardSubtitle: "Un viaggio in famiglia da Tashkent ad Almaty attraverso quattro Paesi",
        heroAlt: "Viaggiatori in barca sulle acque turchesi di un lago di montagna",
        facts: [
          { label: "Durata", value: "25 giorni" },
          { label: "Paesi", value: "4" },
          { label: "Partenza", value: "Tashkent" },
          { label: "Arrivo", value: "Almaty" },
        ],
        sections: [
          {
            heading: "Perché siamo passati dal Tagikistan prima di Samarcanda",
            paragraphs: [
              "Per andare da Tashkent a Samarcanda ci abbiamo messo tre giorni. Il motivo si capisce seguendo il percorso sulla mappa. Passando dal Tagikistan potevamo fermarci due notti sui monti Fann e proseguire per Samarcanda senza tornare a Tashkent.",
              "Abbiamo attraversato il confine ad Aibek e superato Khujand prima di salire in montagna. Dopo la prima notte in una pensione avevamo tutta la giornata per esplorare i Sette Laghi. Abbiamo dormito lì vicino prima di rientrare in Uzbekistan e raggiungere Samarcanda.",
              "Se stai pensando a un viaggio simile, prima di prenotare i voli controlla le condizioni di rientro in Uzbekistan per chi viaggia con il tuo passaporto. Questo itinerario prevede due ingressi nel Paese.",
            ],
          },
          {
            heading: "Due notti a Nukus per arrivare fino al lago d’Aral",
            paragraphs: [
              "Da Samarcanda abbiamo proseguito verso ovest passando per Bukhara e Khiva fino a Nukus. Di questo tratto ricordo soprattutto la passeggiata tra i relitti delle navi a Muynak. Sotto i nostri piedi c’era sabbia dove un tempo c’era il lago d’Aral.",
              "Se dovessi rifare il viaggio, terrei entrambe le notti a Nukus. Abbiamo potuto lasciare lì i bagagli per la gita a Muynak. La mattina dopo ci aspettavano circa 700 km solo per arrivare a Navoi e un’altra giornata di strada per tornare a Tashkent.",
            ],
          },
          {
            heading: "Le tappe da decidere strada facendo in Kirghizistan",
            paragraphs: [
              "Da Tashkent siamo ripartiti verso est in direzione di Osh. Avevo previsto di raggiungere Kyzyl-Oi passando per Arslanbob e la valle di Suusamyr, poi di superare i valichi verso il lago Song-Kul. A ottobre si decide se passare in base alle condizioni della pista quel giorno.",
              "Con due notti a Naryn avremmo avuto una giornata intera per il Kel-Suu, se la strada fosse stata aperta. Anche una volta raggiunto il campo di yurte restano da percorrere circa cinque chilometri a piedi fino al lago e altrettanti al ritorno.",
              "Più a est l’itinerario seguiva la sponda meridionale dell’Issyk-Kul fino a Karakol. Nella valle di Sary-Jaz avevo due possibilità. Se la strada lo permetteva, potevamo spingerci fino alle sorgenti termali di Enilchek, altrimenti ci saremmo fermati in valle per la giornata. In entrambi i casi si tornava a dormire a Karakol.",
            ],
          },
          {
            heading: "Un giorno di margine ad Almaty",
            paragraphs: [
              "L’ultimo confine che abbiamo attraversato è stato quello con il Kazakistan. Avevo previsto una notte a Saty, vicino ai laghi Kolsai, e una passeggiata nel canyon di Charyn lungo la strada per Almaty.",
              "La famiglia aveva il volo di ritorno il 25° giorno, perciò volevo arrivare ad Almaty la sera del 23°. Se una pista di montagna ci avesse rallentati, avremmo avuto un giorno di margine. Altrimenti avremmo avuto tutto il giorno per visitare la città.",
            ],
          },
        ],
        galleryHeading: "Le foto del nostro viaggio in Asia centrale",
        ctaHeading: "Come organizzare il viaggio in estate",
        ctaParagraphs: [
          "Le date del diario si riferiscono al viaggio d’autunno. Per organizzare il tuo tour privato in estate, scrivimi quando vorresti arrivare a Tashkent, in quanti viaggiate e a quali tappe vorreste dedicare più tempo.",
          "Ti proporrò diverse soluzioni per i trasporti e i pernottamenti. Riceverai un preventivo in som kirghisi con le spese incluse e quelle da pagare sul posto.",
        ],
        ctaLabel: "Vedi il tour estivo di 25 giorni",
        pricingSummary: `25 giorni · 4 Paesi · Da Tashkent ad Almaty · Prezzo indicativo ${offers["central-asia-25-days"].it.amount} per un gruppo privato fino a 4 persone.`,
        photoAlbum: { heading: "Le foto del nostro viaggio in Asia centrale", images: centralAsiaExpeditionImages },
        ctaLinks: [
          { label: "Vedi il tour estivo di 25 giorni", href: "/tours/central-asia-25-days" },
          { label: "Chiedi un preventivo a Emil", href: "/plan-your-trip?trip=Vorrei%20un%20preventivo%20per%20un%20viaggio%20privato%20di%2025%20giorni%20in%20Asia%20centrale%2C%20da%20Tashkent%20ad%20Almaty.&duration=25&source=journey-25-days-central-asia", variant: "secondary" },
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
        title: "12 days in Kyrgyzstan from Osh to Bishkek",
        subtitle: "Daniel came from Switzerland hoping to camp beside a mountain lake. I suggested Sary-Chelek. By the time we pitched our tent on the second evening, it had started to rain.",
        cardTitle: "12 days from Osh to Bishkek",
        cardSubtitle: "Camping at Sary-Chelek with Daniel",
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
              "When Daniel first wrote to me, he wanted to get off the main roads. We met in Osh, loaded the gear and drove north. At Arkyt we took the forest road up to the lake.",
              "We’d left the whole of our second day for Sary-Chelek. That evening we grilled shashlik and sat talking about our travels. The rain drummed on the tent all night.",
              "In the morning I unzipped the tent. The sky had cleared and the mountains were reflected in the water right in front of us. That’s the moment I remember most clearly from those three thousand kilometres.",
            ],
          },
          {
            heading: "Why I kept two nights for Kel-Suu",
            paragraphs: [
              "From Sary-Chelek we went on through the walnut groves of Kara-Alma and over Moldo-Ashuu to the yurts at Song-Kul. A night near the stone caravanserai at Tash Rabat broke up the drive to the Kok-Kiya Valley.",
              "At Kel-Suu the drive ends at the yurts. The lake is still a walk up the valley. With a second night at camp, we could leave our bags in the yurt and stay by the water as long as the weather allowed.",
              "I’d keep that extra night even on a shorter trip. The next morning we had about 540 km to cover to reach Karakol, and we wanted time to walk through the red canyons of Ak-Sai along the way.",
            ],
          },
          {
            heading: "Back over Chon-Ashuu",
            paragraphs: [
              "From Karakol we crossed Chon-Ashuu Pass into the Sary-Jaz Valley and spent a night near Enilchek. On the way back I could watch the bare slopes give way to spruce forest as we descended towards Karakol.",
              "That left us one last morning by the water, this time on the shore of Issyk-Kul. Beyond Balykchy the road turned into Boom Gorge and took us down into the Chuy Valley for the last stretch to Bishkek.",
            ],
          },
        ],
        galleryHeading: "Photos from Daniel’s trip",
        ctaHeading: "Which lake would you like to wake up beside?",
        ctaParagraphs: [
          "Tell me your dates, how many of you are travelling and where you’d like an extra night. I’ll plan the walks and driving days around those stops.",
          "The estimate is for your whole group. The final price depends on your dates, group size, vehicle, accommodation and activities.",
        ],
        ctaLabel: "See the private tour",
        pricingSummary: `12 days · About 3,000 km · Estimated price per private trip ${offers["osh-to-bishkek"].en.amount}.`,
        photoAlbum: { heading: "Photos from Daniel’s trip", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "See the 12-day private tour", href: "/tours/osh-to-bishkek" },
          { label: "Ask Emil for a quote", href: "/plan-your-trip?trip=I%20would%20like%20a%20similar%20private%20journey%20through%20Kyrgyzstan.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      fr: {
        title: "12 jours au Kirghizistan, d’Osh à Bichkek",
        subtitle: "Daniel venait de Suisse avec l’envie de planter sa tente au bord d’un lac de montagne. Je lui ai proposé Sary-Chelek. Le deuxième soir, quand on a monté la tente, les premières gouttes tombaient déjà.",
        cardTitle: "12 jours d’Osh à Bichkek",
        cardSubtitle: "Bivouac avec Daniel au bord du lac Sary-Chelek",
        heroAlt: "Les lacets d’une route de montagne au Kirghizistan",
        facts: [
          { label: "Durée", value: "12 jours" },
          { label: "Distance", value: "Environ 3 000 km" },
          { label: "Départ", value: "Osh" },
          { label: "Arrivée", value: "Bichkek" },
        ],
        sections: [
          {
            heading: "Le réveil à Sary-Chelek",
            paragraphs: [
              "Dans son premier message, Daniel m’avait dit qu’il voulait quitter les grands axes. On s’est retrouvés à Osh, on a chargé le matériel et on a mis le cap au nord. À Arkyt, on a pris la piste qui monte au lac à travers la forêt.",
              "J’avais gardé toute la deuxième journée pour Sary-Chelek. Le soir, on a fait griller des brochettes en se racontant nos voyages. Puis la pluie a tambouriné sur la toile toute la nuit.",
              "Au réveil, j’ai ouvert la tente. Le ciel s’était dégagé et les montagnes se reflétaient dans le lac, juste devant nous. De ces trois mille kilomètres sur les routes du Kirghizistan, c’est cette image qui me reste.",
            ],
          },
          {
            heading: "Pourquoi j’ai prévu deux nuits près du lac Kel-Suu",
            paragraphs: [
              "Après Sary-Chelek, on a traversé les forêts de noyers de Kara-Alma et franchi le col de Moldo-Ashuu pour rejoindre les yourtes de Song-Kul. Pour couper la route jusqu’à la vallée de Kok-Kiya, on a dormi près du caravansérail de pierre de Tach Rabat.",
              "À Kok-Kiya, on laisse le 4×4 au camp de yourtes. Il faut ensuite remonter la vallée à pied pour atteindre le lac Kel-Suu. Comme on dormait une deuxième nuit au camp, on a laissé les sacs dans la yourte et on est restés au bord de l’eau aussi longtemps que le temps le permettait.",
              "Même sur un séjour plus court, je garderais cette deuxième nuit. Le lendemain, près de 540 km nous attendaient pour rejoindre Karakol et on tenait à faire une halte en chemin pour marcher dans les canyons rouges d’Ak-Sai.",
            ],
          },
          {
            heading: "Le retour par le col de Chon-Ashuu",
            paragraphs: [
              "De Karakol, on a franchi le col de Chon-Ashuu pour descendre dans la vallée de Sary-Jaz et passer la nuit près d’Enilchek. Au retour, à mesure qu’on redescendait vers Karakol, j’ai vu les forêts d’épicéas réapparaître sur les pentes dénudées.",
              "Il nous restait une dernière matinée au bord de l’eau, cette fois sur la rive du lac Issyk-Kul. Après Balykchy, la route s’est engagée dans les gorges de Boom avant de déboucher dans la vallée de la Tchouï. Bichkek n’était plus très loin.",
            ],
          },
        ],
        galleryHeading: "Le voyage de Daniel en photos",
        ctaHeading: "Au bord de quel lac aimeriez-vous vous réveiller ?",
        ctaParagraphs: [
          "Dites-moi quand vous aimeriez partir, combien vous serez et où vous voudriez passer une nuit de plus. J’organiserai les marches et les étapes en voiture autour de ces haltes.",
          "L’estimation vaut pour l’ensemble du groupe. Le montant du devis dépend des dates, du nombre de voyageurs, du véhicule, des hébergements et des activités choisis.",
        ],
        ctaLabel: "Voir le circuit privé de 12 jours",
        pricingSummary: `12 jours · Environ 3 000 km · Budget indicatif de ${offers["osh-to-bishkek"].fr.amount} pour tout le groupe.`,
        photoAlbum: { heading: "Le voyage de Daniel en photos", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Voir le circuit privé de 12 jours", href: "/tours/osh-to-bishkek" },
          { label: "Demander un devis à Emil", href: "/plan-your-trip?trip=Je%20souhaite%20un%20devis%20pour%20un%20circuit%20priv%C3%A9%20de%2012%20jours%20au%20Kirghizistan%2C%20d%E2%80%99Osh%20%C3%A0%20Bichkek.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
        ],
      },
      it: {
        title: "12 giorni in Kirghizistan, da Osh a Bishkek",
        subtitle: "Daniel era partito dalla Svizzera con il desiderio di dormire in tenda sulle rive di un lago di montagna. Gli ho proposto Sary-Chelek. La seconda sera, mentre montavamo la tenda, ha cominciato a piovere.",
        cardTitle: "12 giorni da Osh a Bishkek",
        cardSubtitle: "In tenda con Daniel sulle rive del lago Sary-Chelek",
        heroAlt: "I tornanti di una strada di montagna in Kirghizistan",
        facts: [
          { label: "Durata", value: "12 giorni" },
          { label: "Distanza", value: "Circa 3.000 km" },
          { label: "Partenza", value: "Osh" },
          { label: "Arrivo", value: "Bishkek" },
        ],
        sections: [
          {
            heading: "Il risveglio sul lago Sary-Chelek",
            paragraphs: [
              "Già nel primo messaggio Daniel mi aveva detto di voler lasciare le strade principali. Ci siamo incontrati a Osh, abbiamo caricato l’attrezzatura e siamo partiti verso nord. Ad Arkyt abbiamo imboccato la pista che sale al lago attraverso il bosco.",
              "Avevamo tenuto il secondo giorno tutto per Sary-Chelek. La sera abbiamo cotto gli spiedini alla brace e ci siamo raccontati i nostri viaggi. Poi la pioggia ha battuto sul telo della tenda per tutta la notte.",
              "Al mattino ho aperto la cerniera della tenda. Il cielo si era schiarito e proprio davanti a noi le montagne si specchiavano nel lago. Di quei tremila chilometri in Kirghizistan è l’immagine che ricordo meglio.",
            ],
          },
          {
            heading: "Perché ho scelto di fermarmi due notti vicino al Kel-Suu",
            paragraphs: [
              "Lasciato Sary-Chelek, abbiamo attraversato i boschi di noci di Kara-Alma e superato il passo di Moldo-Ashuu per raggiungere le yurte di Song-Kul. Per spezzare il viaggio verso la valle di Kok-Kiya abbiamo dormito vicino al caravanserraglio di pietra di Tash Rabat.",
              "A Kok-Kiya si lascia il fuoristrada al campo di yurte. Per arrivare al lago Kel-Suu si risale la valle a piedi. Sapendo di avere un’altra notte al campo, abbiamo lasciato i bagagli nella yurta e siamo rimasti sulla riva finché il tempo ce l’ha permesso.",
              "Anche con qualche giorno in meno terrei quella seconda notte. L’indomani ci aspettavano circa 540 km fino a Karakol e lungo il percorso volevamo fermarci a camminare nei canyon rossi di Ak-Sai.",
            ],
          },
          {
            heading: "Il ritorno dal passo di Chon-Ashuu",
            paragraphs: [
              "Da Karakol abbiamo valicato il passo di Chon-Ashuu per entrare nella valle di Sary-Jaz e abbiamo passato la notte nei pressi di Enilchek. Al ritorno, scendendo verso Karakol, ho visto i pendii spogli cedere il posto ai boschi di abeti.",
              "Ci restava un’ultima mattina in riva a un lago, questa volta l’Issyk-Kul. Superata Balykchy abbiamo attraversato la gola di Boom e siamo scesi nella valle del Ču per l’ultimo tratto di strada fino a Bishkek.",
            ],
          },
        ],
        galleryHeading: "Le foto del viaggio di Daniel",
        ctaHeading: "Sulle rive di quale lago vorresti svegliarti?",
        ctaParagraphs: [
          "Scrivimi quando vorresti partire, in quanti viaggiate e dove ti piacerebbe fermarti una notte in più. Da lì partirò per organizzare le camminate e le tappe in auto.",
          "La stima è per l’intero gruppo. Il prezzo finale dipende dalle date, dal numero di partecipanti, dal veicolo, dagli alloggi e dalle attività che scegliete.",
        ],
        ctaLabel: "Vedi il tour privato di 12 giorni",
        pricingSummary: `12 giorni · Circa 3.000 km · Prezzo indicativo di ${offers["osh-to-bishkek"].it.amount} per l’intero gruppo.`,
        photoAlbum: { heading: "Le foto del viaggio di Daniel", images: twelveDayExpeditionImages },
        ctaLinks: [
          { label: "Vedi il tour privato di 12 giorni", href: "/tours/osh-to-bishkek" },
          { label: "Chiedi un preventivo a Emil", href: "/plan-your-trip?trip=Vorrei%20un%20preventivo%20per%20un%20viaggio%20privato%20di%2012%20giorni%20in%20Kirghizistan%2C%20da%20Osh%20a%20Bishkek.&duration=12&source=journey-12-days-kyrgyzstan", variant: "secondary" },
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
