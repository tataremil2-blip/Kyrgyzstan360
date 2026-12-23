import type { Locale } from "./i18n";
import { arashanGuide } from "./guide-arashan";
import { budgetGuide } from "./guide-budget";
import { centralAsiaGuide } from "./guide-central-asia";
import { kelSuuGuide } from "./guide-kel-suu";
import { snowGuide } from "./guide-snow";
import { sonKulGuide } from "./guide-son-kul";
import { issykKulGuide } from "./guide-issyk-kul";
import { seasonGuide } from "./guide-seasons";
import { weekGuide } from "./guide-week";
import { bishkekGuide } from "./guide-bishkek";
import { rentalGuide } from "./guide-rental";
import { comparisonGuide } from "./guide-comparison";
import { jeepGuide } from "./guide-jeep";
import { placesGuide } from "./guide-places";
import { alayGuide } from "./guide-alay";
import { horsesGuide } from "./guide-horses";
import { essentialsGuide } from "./guide-essentials";
import { hikingGuide } from "./guide-hiking";
import { karakolGuide } from "./guide-karakol";
import { cityGuide } from "./guide-bishkek-city";
import { motorcycleGuide } from "./guide-motorcycle";
import { gpxGuide } from "./guide-gpx";
import { alaKulGuide } from "./guide-ala-kul";
import { summerGuide } from "./guide-summer-2027";
import { summerFamilyGuide } from "./guide-summer-family";
import { summerYurtGuide } from "./guide-summer-yurt";

type PhotoCredit = { name: string; url: string; license: string; terms: string };
type GuideSection = {
  heading: string;
  paragraphs: string[];
  photo?: { src: string; alt: string; caption: string; position?: string; credit?: PhotoCredit };
} & (
  { map: string; mapLabel: string } | { map?: never; mapLabel?: never }
);

type GuideText = {
  title: string;
  description: string;
  category: string;
  alt: string;
  lead: string;
  tableTitle: string;
  rows: [string, string][];
  sections: GuideSection[];
  tip: string;
  relatedLabel: string;
  mapLabel: string;
};

export type TravelGuide = Record<Locale, GuideText> & {
  slug: string;
  packingList?: boolean;
  published: string;
  updated: string;
  inquiry: Record<Locale, { label: string; context: string }>;
  image: string;
  imagePosition?: string;
  map: string;
  related: string;
  credit?: PhotoCredit;
  sources?: { label: string; href: string }[];
};

export const guideTopics = [
  { id: "summer-2027", ru: "Лето 2027", en: "Summer 2027", fr: "Été 2027", it: "Estate 2027",
    guides: [summerGuide, summerFamilyGuide, summerYurtGuide] },
  { id: "start", ru: "Первая поездка", en: "Your first trip", fr: "Votre premier voyage", it: "Il tuo primo viaggio",
    guides: [seasonGuide, essentialsGuide, placesGuide, centralAsiaGuide] },
  { id: "drive", ru: "За рулём и с гидом", en: "Driving and costs", fr: "Conduite et coûts", it: "Guida e costi",
    guides: [rentalGuide, motorcycleGuide, comparisonGuide, jeepGuide, gpxGuide, budgetGuide] },
  { id: "cities", ru: "Города и выезды на день", en: "Cities and day trips", fr: "Villes et excursions d’une journée", it: "Città e gite di un giorno",
    guides: [cityGuide, bishkekGuide, karakolGuide, alayGuide] },
  { id: "mountains", ru: "Горы и озёра", en: "Mountains and lakes", fr: "Montagnes et lacs", it: "Montagne e laghi",
    guides: [sonKulGuide, issykKulGuide, kelSuuGuide, arashanGuide, horsesGuide, hikingGuide, alaKulGuide, snowGuide] },
];
export const travelGuides = [weekGuide, ...guideTopics.flatMap(topic => topic.guides)];
export const findGuide = (slug: string) => travelGuides.find(guide => guide.slug === slug);

// From each article offer a practical next step, independent of publication order.
const furtherReading = new Map<TravelGuide, TravelGuide[]>([
  [weekGuide, [issykKulGuide, comparisonGuide]],
  [summerGuide, [summerFamilyGuide, summerYurtGuide]],
  [summerFamilyGuide, [issykKulGuide, summerGuide]],
  [summerYurtGuide, [sonKulGuide, summerGuide]],
  [seasonGuide, [summerGuide, snowGuide]],
  [sonKulGuide, [summerYurtGuide, horsesGuide]],
  [bishkekGuide, [cityGuide, hikingGuide]],
  [issykKulGuide, [summerFamilyGuide, weekGuide]],
  [snowGuide, [seasonGuide, bishkekGuide]],
  [budgetGuide, [rentalGuide, comparisonGuide]],
  [kelSuuGuide, [jeepGuide, budgetGuide]],
  [arashanGuide, [karakolGuide, alaKulGuide]],
  [centralAsiaGuide, [weekGuide, alayGuide]],
  [cityGuide, [bishkekGuide, essentialsGuide]],
  [essentialsGuide, [placesGuide, seasonGuide]],
  [placesGuide, [alayGuide, weekGuide]],
  [comparisonGuide, [rentalGuide, budgetGuide]],
  [rentalGuide, [comparisonGuide, motorcycleGuide]],
  [motorcycleGuide, [rentalGuide, gpxGuide]],
  [jeepGuide, [kelSuuGuide, gpxGuide]],
  [gpxGuide, [jeepGuide, issykKulGuide]],
  [alayGuide, [centralAsiaGuide, placesGuide]],
  [karakolGuide, [issykKulGuide, arashanGuide]],
  [horsesGuide, [sonKulGuide, hikingGuide]],
  [hikingGuide, [alaKulGuide, horsesGuide]],
  [alaKulGuide, [arashanGuide, hikingGuide]],
]);
export const relatedGuides = (guide: TravelGuide) => furtherReading.get(guide) ?? [];
