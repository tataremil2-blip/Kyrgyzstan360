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

export const travelGuides = [
  weekGuide, seasonGuide, sonKulGuide, bishkekGuide, issykKulGuide,
  snowGuide, budgetGuide, kelSuuGuide, arashanGuide, centralAsiaGuide,
];
export const findGuide = (slug: string) => travelGuides.find(guide => guide.slug === slug);

// From each article offer a practical next step, independent of publication order.
const furtherReading = new Map<TravelGuide, TravelGuide[]>([
  [weekGuide, [issykKulGuide, budgetGuide]],
  [seasonGuide, [sonKulGuide, snowGuide]],
  [sonKulGuide, [kelSuuGuide, seasonGuide]],
  [bishkekGuide, [weekGuide, issykKulGuide]],
  [issykKulGuide, [arashanGuide, weekGuide]],
  [snowGuide, [seasonGuide, bishkekGuide]],
  [budgetGuide, [weekGuide, sonKulGuide]],
  [kelSuuGuide, [sonKulGuide, budgetGuide]],
  [arashanGuide, [issykKulGuide, snowGuide]],
  [centralAsiaGuide, [weekGuide, bishkekGuide]],
]);
export const relatedGuides = (guide: TravelGuide) => furtherReading.get(guide) ?? [];
