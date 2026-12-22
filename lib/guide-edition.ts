// Keep the listing for the paid, digest-verified file unchanged until the new PDF is released.
export const fieldEdition = process.env.VERCEL_ENV !== "production";
export const guidePages = fieldEdition ? 94 : 72;
// Four alternatives for three days bring the nine trip lengths to twelve itineraries.
export const guideRoutes = fieldEdition ? 12 : 9;
export const guideDescription = {
  en: fieldEdition
    ? `Preview Emil’s ${guidePages}-page guide to Kyrgyzstan. Compare ${guideRoutes} itineraries, find local group trips, book a ride and plan a hike over Ala-Kul Pass.`
    : "Preview Emil Zakirov’s 72-page English PDF guide to Kyrgyzstan. Explore 70 places and 9 itineraries from 2 to 21 days, with tips on roads and overnight stops.",
  fr: "Feuilletez le guide du Kirghizistan d’Emil Zakirov. En 94 pages, découvrez 70 lieux, 9 itinéraires de 2 à 21 jours et 3 circuits en 4×4. PDF en français.",
  it: "Sfoglia la guida del Kirghizistan di Emil Zakirov. Nel PDF in italiano trovi 94 pagine con 70 luoghi, 12 itinerari da 2 a 21 giorni e i contatti degli operatori locali.",
  ru: fieldEdition
    ? `В гайдбуке Эмиля Закирова на ${guidePages} страницах собраны 70 мест и ${guideRoutes} маршрутов по Кыргызстану. Сравните цены на сборные туры и найдите местных организаторов.`
    : "Загляните в гайдбук Эмиля Закирова о Кыргызстане. В английском PDF на 72 страницах собраны 70 мест, 9 маршрутов от 2 до 21 дня и советы по дорогам и ночёвкам.",
};
