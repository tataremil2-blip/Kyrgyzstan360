import type { Locale } from "./i18n";

// Keep the listing for the paid, digest-verified file unchanged until the new PDF is released.
export const fieldEdition = process.env.VERCEL_ENV !== "production";
export const guidePages = fieldEdition ? 94 : 72;
// Four alternatives for three days bring the nine trip lengths to twelve itineraries.
export const guideRoutes = fieldEdition ? 12 : 9;
// The translated editions have their own expanded samples, even on the main site.
export function guideEdition(locale: Locale) {
  const translated = locale === "it" || locale === "fr";
  return {
    expanded: translated || fieldEdition,
    pages: translated ? 94 : guidePages,
    routes: translated ? 12 : guideRoutes,
    cover: translated ? `/guidebook-sample/${locale}/cover.png` : "/guide-2027.webp",
  };
}

export const guideDescription = {
  en: fieldEdition
    ? "Plan a Kyrgyzstan road trip with Emil Zakirov’s English PDF guide. Compare 12 itineraries from 2 to 21 days, find places to stay and preview six pages."
    : "Explore 70 places and 9 itineraries from 2 to 21 days in Emil Zakirov’s 72-page Kyrgyzstan PDF guide. Preview six pages on seasons, transport and Bishkek.",
  fr: "Préparez votre voyage au Kirghizistan en autonomie. Feuilletez six pages du guide PDF en français et comparez 12 itinéraires de 2 à 21 jours au départ de Bichkek.",
  it: "Organizza un viaggio fai da te in Kirghizistan con la guida PDF in italiano. Sfoglia sei pagine e scegli tra 12 itinerari da 2 a 21 giorni con tappe e pernottamenti.",
  ru: fieldEdition
    ? `В гайдбуке Эмиля Закирова на ${guidePages} страницах собраны 70 мест и ${guideRoutes} маршрутов по Кыргызстану. Сравните цены на сборные туры и найдите местных организаторов.`
    : "Загляните в гайдбук Эмиля Закирова о Кыргызстане. В английском PDF на 72 страницах собраны 70 мест, 9 маршрутов от 2 до 21 дня и советы по дорогам и ночёвкам.",
};
