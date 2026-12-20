import type { Locale } from "./i18n";
import { arashanGuide } from "./guide-arashan";
import { budgetGuide } from "./guide-budget";
import { centralAsiaGuide } from "./guide-central-asia";
import { kelSuuGuide } from "./guide-kel-suu";
import { snowGuide } from "./guide-snow";

type GuideText = {
  title: string;
  description: string;
  category: string;
  alt: string;
  lead: string;
  tableTitle: string;
  rows: [string, string][];
  sections: { heading: string; paragraphs: string[] }[];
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
  map: string;
  related: string;
  credit?: { name: string; url: string; license: string; terms: string };
  sources?: { label: string; href: string }[];
};

export const travelGuides = [snowGuide, budgetGuide, kelSuuGuide, arashanGuide, centralAsiaGuide];
export const findGuide = (slug: string) => travelGuides.find(guide => guide.slug === slug);
