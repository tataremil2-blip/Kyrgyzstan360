import { guideDescription } from "@/lib/guide-edition";
import type { Metadata } from "next";
import { locales, type Locale } from "./i18n";
import { activities } from "./activities";
import { journeys } from "./journeys";
import { findGuide, travelGuides } from "./travel-guides";
import { enilchekWinterImage, enilchekWinterSlug } from "./enilchek-winter";
import { kelSuuWinterImages, kelSuuWinterSlug } from "./kel-suu-winter";
import { weekendImages } from "./winter-weekends";
import {winterOffers,winterExperiencePath} from "./winter-offers";

export const siteOrigin = "https://www.kyrgyzstan360.com";
type Copy = { title: string; description: string };
type Entry = { en: Copy; ru: Copy; image?: string; kind?: "trip" | "story" };
const entry = (enTitle: string, enDescription: string, ruTitle: string, ruDescription: string, image?: string, kind?: Entry["kind"]): Entry => ({
  en: { title: enTitle, description: enDescription }, ru: { title: ruTitle, description: ruDescription }, image, kind,
});

export const staticSeo: Record<string, Entry> = {
  "/kyrgyzmap": entry("Kyrgyzstan Interactive Travel Map | KyrgyzMap", "Explore Kyrgyzstan by road with Emil’s interactive map. Preview local tips, driving times, overnight stops and a sample route PDF before signing in.", "Интерактивная карта Кыргызстана для путешествий | KyrgyzMap", "Выберите на карте Кыргызстана озёра, перевалы и ночёвки. Посмотрите фотографии мест, советы Эмиля и пример маршрута со сметой в PDF.", "/kyrgyzmap-full.png"),
  "/road-trip-planner": entry("Kyrgyzstan Road Trip Planner", "Choose a 1, 2 or 5-day drive from Bishkek. Check daily distances, driving times and overnight stops, then change the route on KyrgyzMap.", "Планировщик маршрутов по Кыргызстану на машине", "Выберите поездку из Бишкека на 1, 2 или 5 дней. Сравните время за рулём, километраж и ночёвки по дням и откройте остановки на карте.", "/journeys/12-days/route-planning.jpeg"),
  "/trip-calculator": entry("Kyrgyzstan Travel Cost Calculator", "Compare a rental SUV with a guided jeep tour for two or four people. See fuel, food, accommodation and the refundable deposit on a five-day drive.", "Калькулятор стоимости поездки по Кыргызстану", "Сравните аренду внедорожника и джип-тур с гидом для двоих или четверых. Пример на пять дней с расходами на дорогу, жильё, питание и отдельным залогом.", "/journeys/12-days/winding-mountain-road.jpeg"),
  "/guides": entry("Kyrgyzstan Travel Tips from a Local Guide", "Plan your trip with Emil’s guides to ski areas, mountain lakes, hiking transfers, road trip costs and itineraries across Central Asia.", "Советы гида по путешествиям в Кыргызстане", "Эмиль Закиров объясняет, как спланировать поездку по Кыргызстану, рассчитать расходы, добраться до горных озёр и выбрать место для катания.", "/journeys/12-days/hero-mountain-road.jpeg"),
  "": entry("Kyrgyzstan Tours & Private Adventures", "Explore Kyrgyzstan and Central Asia with local guides: private road trips, mountain experiences and tailor-made itineraries.", "Туры по Кыргызстану и Центральной Азии", "Авторские путешествия с местными гидами: индивидуальные маршруты, горные приключения и джип-туры.", "/hero-kyrgyzstan.jpg"),
  "/about-emil": entry("Emil Zakirov — Local Adventure Guide", "Meet Emil Zakirov, founder of Kyrgyzstan360, and discover his journey into mountain travel and guiding across Central Asia.", "Эмиль Закиров — гид по Кыргызстану", "Познакомьтесь с основателем Kyrgyzstan360, его историей и подходом к путешествиям по горам и дорогам Центральной Азии.", "/founder-kyrgyzstan.jpg"),
  "/guide-book": entry("Kyrgyzstan Travel Guide 2027", guideDescription.en, "Путеводитель по Кыргызстану 2027", guideDescription.ru, "/guide-2027.webp"),
  "/journeys": entry("Travel Stories from Kyrgyzstan & Central Asia", "Discover real journeys, expedition stories and ideas for exploring Kyrgyzstan and Central Asia.", "Истории путешествий по Кыргызстану и Центральной Азии", "Реальные экспедиции, истории с дороги и идеи для будущих путешествий по Кыргызстану и Центральной Азии."),
  "/tours": entry("Summer and Winter Tours in Kyrgyzstan & Central Asia", "Compare private and group trips, from a ski weekend in Kyrgyzstan to a 25-day summer expedition across four countries. See prices, dates and itineraries.", "Летние и зимние туры по Кыргызстану и Центральной Азии", "Сравните летние и зимние туры, от выходных в горах Кыргызстана до экспедиции на 25 дней по четырём странам. Программы, даты и цены.", "/journeys/25-days/central-asia-river-crossing.jpg"),
  "/trips": entry("Kyrgyzstan Trip Ideas & Itineraries", "Explore mountains, lakes and winter adventure formats; choose a starting point for your own Kyrgyzstan itinerary.", "Идеи путешествий и маршруты по Кыргызстану", "Горы, озёра и зимние приключения: выберите основу для индивидуального маршрута по Кыргызстану."),
  "/rent": entry("4x4, Motorcycle & Hiking Gear Rental in Kyrgyzstan", "Ask about availability of off-road vehicles, motorcycles and hiking equipment for independent travel.", "Аренда внедорожников, мотоциклов и снаряжения в Кыргызстане", "Узнайте о доступности внедорожников, мотоциклов и туристического снаряжения для самостоятельного путешествия.", "/journeys/25-days/central-asia-river-road-4x4.jpg"),
  "/plan-your-trip": entry("Plan Your Trip to Kyrgyzstan", "Tell us your dates, interests and group size. Our local team will help plan a journey around you.", "Спланируйте поездку по Кыргызстану", "Расскажите о датах, интересах и составе группы — местная команда поможет подобрать маршрут."),
  "/winter-freeride": entry("Jyrgalan & Karakol Freeride Ski Tour in Kyrgyzstan", "8 days / 7 nights from Bishkek: Karakol, Ala-Too Resort near Jyrgalan and two planned cat-ski freeride days for private groups of up to three guests.", "Фрирайд-тур в Джыргалане и Караколе — Кыргызстан", "8 дней и 7 ночей из Бишкека: Каракол, Ала-Тоо Резорт в районе Жыргалана и два плановых дня кэтски-фрирайда для групп до трёх человек.", "/winter/expedition/group-ski-tour.jpg", "trip"),
  "/legal": entry("Legal Information", "Information about Kyrgyzstan360, tour booking, payment and cancellation policies.", "Юридическая информация", "Информация о Kyrgyzstan360, бронировании туров, оплате и правилах отмены."),
  "/privacy": entry("Privacy Policy", "Learn how Kyrgyzstan360 handles personal information and protects visitor privacy.", "Политика конфиденциальности", "Узнайте, как Kyrgyzstan360 обрабатывает персональные данные и защищает конфиденциальность посетителей."),
  "/terms": entry("Booking & Travel Terms", "Read the terms and conditions for booking and participating in Kyrgyzstan360 travel experiences.", "Условия бронирования и путешествий", "Правила бронирования и участия в путешествиях Kyrgyzstan360."),
  "/cookies": entry("Cookie Policy", "Learn about cookies and privacy choices on the Kyrgyzstan360 website.", "Политика файлов cookie", "Информация об использовании файлов cookie и настройках конфиденциальности сайта Kyrgyzstan360."),
};

export const tourSeo: Record<string, Entry> = {
  "central-asia-25-days": entry(
    "25-Day Central Asia Tour from Tashkent to Almaty",
    "Explore Uzbekistan, Tajikistan, Kyrgyzstan and Kazakhstan with Emil. See the 25-day route, map, overnight stops and price for a private group of up to four.",
    "Тур по Центральной Азии на 25 дней из Ташкента в Алматы",
    "Узбекистан, Таджикистан, Кыргызстан и Казахстан с Эмилем. Карта, программа на 25 дней, ночёвки и стоимость индивидуальной экспедиции для группы до четырёх человек.",
    "/journeys/25-days/central-asia-tiled-arch-orange.jpg", "trip",
  ),
  "osh-to-bishkek": entry(
    "Osh to Bishkek in 12 Days by Private 4×4",
    "Camp by Sary-Chelek and cross the mountains to Song-Kul, Kel-Suu and Enilchek. Explore the route, all 11 overnight stops and a private group estimate.",
    "Джип-тур из Оша в Бишкек за 12 дней",
    "Из Оша через Сары-Челек и Сон-Куль к Кёль-Суу и горячим источникам Энылчека. Карта, программа на 12 дней, все 11 ночёвок и стоимость тура для вашей группы.",
    "/journeys/12-days/camp-by-lake.jpeg", "trip",
  ),
  "highland-loop": entry("10-Day Private 4×4 Tour of Kyrgyzstan", "Ride through Chon-Kemin, visit Tash Rabat, take a boat on Kel-Suu and explore Enilchek and Karkyra. See all ten days and nine overnight stops on the map.", "Большое путешествие по Кыргызстану на джипе за 10 дней", "Из Бишкека через Сон-Куль и Таш-Рабат к Кель-Суу, Энильчеку и Каркыре. Катер входит в стоимость. Программа на 10 дней, карта и девять ночёвок.", "/journeys/12-days/son-kul-lake.jpeg", "trip"),
  [enilchekWinterSlug]: entry("Enilchek Ghost Town Winter 4x4 Expedition from Bishkek", "Three-day winter tour via Issyk-Kul canyons, Karakol, Sary-Jaz and Enilchek hot springs. From 104 900 KGS (≈ $1,200) per expedition; border permit required, book 14 days ahead.", "Зимняя экспедиция в заброшенный город Энильчек", "Джип-тур на 3 дня из Бишкека через каньоны Иссык-Куля, Каракол и Сары-Джаз в Энильчек. От 104 900 KGS (≈ $1,200) за экспедицию, нужен погранпропуск; бронирование за 14 дней.", enilchekWinterImage, "trip"),
  [kelSuuWinterSlug]: entry("Frozen Kel-Suu Lake Winter 4x4 Expedition from Bishkek", "Three-day extreme private winter expedition to frozen Kel-Suu via Naryn. Two vehicles, English-speaking guide and mechanic. From 262 300 KGS (≈ $3,000) per expedition; book 14 days ahead.", "Зимняя экспедиция на замёрзшее озеро Кель-Суу", "Экстремальный джип-тур из Бишкека на 3 дня через Нарын: две машины, гид и механик. От 262 300 KGS (≈ $3,000) за экспедицию, бронирование за 14 дней.", kelSuuWinterImages.lake, "trip"),
  "ski-weekend-bishkek": entry("Ala-Too Resort & Karakol Ski Weekend from Bishkek", "Friday to Sunday ski and snowboard tour from Bishkek: two resort days, accommodation and transfers. KGS 17,000 (≈ $194) per person on regular weekends.", "Ала-Тоо Резорт и Каракол — тур из Бишкека", "Горнолыжный тур на выходные из Бишкека: два дня катания, проживание, трансфер. 17 000 сом (≈ $194) с человека; праздничные даты уточняйте.", weekendImages["ski-weekend-bishkek"], "trip"),
  "ski-weekend-almaty": entry("Almaty to Karakol & Ala-Too Resort Ski Weekend", "Explore two Kyrgyzstan ski resorts on a Friday to Sunday trip from Almaty with accommodation and transfers. From 26 200 KGS (≈ $300) per person.", "Горнолыжный тур из Алматы в Каракол и Ала-Тоо Резорт", "Два дня катания в Кыргызстане с выездом из Алматы, проживанием и трансфером. От 26 200 KGS (≈ $300) с человека.", weekendImages["ski-weekend-almaty"], "trip"),
  individual: entry("Private Kyrgyzstan Tours with a Local Guide", "Create a private itinerary around your interests, from mountain lakes and yurt stays to off-road adventures.", "Индивидуальные туры по Кыргызстану с гидом", "Составьте личный маршрут: горные озёра, юрты, поездки на внедорожнике и приключения в вашем темпе.", "/journeys/25-days/central-asia-highland-road.jpg", "trip"),
  group: entry("Group 4x4 Expeditions in Kyrgyzstan", "Explore Kyrgyzstan on a group expedition through remote mountain valleys, high lakes and nomadic landscapes.", "Групповые джип-туры по Кыргызстану", "Групповые экспедиции на внедорожниках по высокогорным озёрам, удалённым долинам и кочевым маршрутам.", "/journeys/25-days/central-asia-river-crossing.jpg", "trip"),
  "extreme-group": entry("Adventure & Extreme Group Tours in Kyrgyzstan", "Discover challenging mountain routes and remote landscapes with experienced local support.", "Экстремальные групповые туры по Кыргызстану", "Откройте удалённые горные маршруты и приключения с поддержкой опытной местной команды.", "/journeys/25-days/central-asia-highland-road.jpg", "trip"),
};

const journeyFallback: Record<string, Entry> = {
  "private-adventure-with-friends": entry("A Private Trip to Song-Kul and Kel-Suu with Friends", "Plan a trip to Kyrgyzstan’s lakes with friends. Combine riding and hiking, spend a night in a yurt and decide where to add an extra day.", "С друзьями на Сон-Куль и Кёль-Суу", "Идея поездки по Кыргызстану для компании друзей. Где переночевать в юрте, прокатиться верхом и провести целый день у озера."),
  "4x4-adventure-with-friends": entry("Kyrgyzstan by 4×4 with Friends", "Plan an eight-day highland loop from Bishkek. See where to spend the night, allow time for mountain passes and split the costs of a 4×4.", "Джип-путешествие с друзьями по Кыргызстану", "Как распределить восемь дней в горах, где ночевать по дороге к Кёль-Суу и как разделить расходы на внедорожник между друзьями."),
  "summer-festival-adventure": entry(
    "KOLFEST 2027 at Issyk-Kul | Kyrgyzstan 360 Camp",
    "Join our 40-person camp on the south shore of Issyk-Kul for KOLFEST, 16–18 July 2027. Bring your own tent or use our gear. Festival transfers available.",
    "KOLFEST 2027 на Иссык-Куле и лагерь Kyrgyzstan 360",
    "16–18 июля 2027 года на южном берегу Иссык-Куля пройдёт KOLFEST. Готовим лагерь на 40 человек с местами под свои палатки, готовыми комплектами и трансфером.",
  ),
  "freeride-in-jyrgalan": entry("Freeriding in Jyrgalan from Karakol", "Fit a day in Jyrgalan into a winter trip from Karakol. See when to plan resort runs, where to stay and what to discuss with your guide.", "Фрирайд в Жыргалане с выездом из Каракола", "Как совместить катание на трассах Каракола с выездом в Жыргалан, где переночевать и что обсудить с гидом до поездки."),
  "winter-adventures-kyrgyzstan": entry("Winter in Kyrgyzstan for Non-Skiers", "Explore the south shore of Issyk-Kul, plan a guided horse ride in Karakol Gorge and see how skiers and non-skiers can share a winter trip.", "Зима в Кыргызстане для тех, кто не катается на лыжах", "Каньоны Ак-Сая, скалы Джети-Огуза и прогулка верхом в Каракольском ущелье. Идеи для зимней поездки в компании лыжников."),
  "fwtq-kyrgyzstan": entry("Planning Travel Around FWTQ in Kyrgyzstan", "Plan transfers, accommodation and free days around your FWTQ schedule. Check dates, event registration and venue access with the organisers.", "Как спланировать поездку на FWTQ в Кыргызстане", "Что уточнить у организаторов соревнований, как выбрать ночёвки и трансфер и где покататься в свободные дни рядом с Караколом."),
};

export function publicSeoEntries(): Record<string, Entry> {
  return {
    ...staticSeo,
    ...Object.fromEntries(travelGuides.map(g => ["/guides/" + g.slug,
      entry(g.en.title, g.en.description, g.ru.title, g.ru.description, g.image, "story")])),
    ...Object.fromEntries(Object.entries(tourSeo).map(([slug, data]) => ["/tours/" + slug, data])),
    ...Object.fromEntries(activities.map(a => ["/experiences/" + a.slug, entry(a.en.title + " in Kyrgyzstan", a.en.summary, a.ru.title + " в Кыргызстане", a.ru.summary, a.image)])),
    ...Object.fromEntries(journeys.map(j => {
      const fallback = journeyFallback[j.slug];
      const en = j.article?.en;
      const ru = j.article?.ru;
      if (!en && !ru && !fallback) throw new Error("Missing localized journey SEO: " + j.slug);
      return ["/journeys/" + j.slug, {
        en: en ? { title: en.title, description: en.subtitle } : fallback.en,
        ru: ru ? { title: ru.title, description: ru.subtitle } : fallback.ru,
        image: j.coverImage, kind: j.article ? "story" : undefined,
      } satisfies Entry];
    })),
  };
}
export function canonical(locale: Locale, path: string) { return siteOrigin + "/" + locale + path; }
export function languageAlternates(path: string) { return { en: canonical("en", path), ru: canonical("ru", path), "x-default": canonical("en", path) }; }
export function publicUrls() { return Object.keys(publicSeoEntries()).flatMap(path => locales.map(locale => ({ url: canonical(locale, path), alternates: { languages: languageAlternates(path) } }))); }
export function metadataFor(locale: Locale, path: string): Metadata {
  const data = publicSeoEntries()[path];
  if (!data) throw new Error("Unknown SEO path: " + path);
  const copy = data[locale], url = canonical(locale, path);
  const image = new URL(data.image ?? "/hero-kyrgyzstan.jpg", siteOrigin).href;
  return { metadataBase: new URL(siteOrigin), title: copy.title + " | Kyrgyzstan360", description: copy.description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: { type: data.kind === "story" ? "article" : "website", siteName: "Kyrgyzstan360", url, title: copy.title, description: copy.description, locale: locale === "en" ? "en_US" : "ru_RU", alternateLocale: [locale === "en" ? "ru_RU" : "en_US"], images: [{ url: image }] },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: [image] },
    ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  };
}
export function siteSchema() {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "TravelAgency", "@id": siteOrigin + "/#organization", name: "Kyrgyzstan360", url: siteOrigin, areaServed: { "@type": "Country", name: "Kyrgyzstan" }, founder: { "@id": siteOrigin + "/#emil" } },
    { "@type": "Person", "@id": siteOrigin + "/#emil", name: "Emil Zakirov", url: canonical("en", "/about-emil"), image: siteOrigin + "/founder-kyrgyzstan.jpg" },
    { "@type": "WebSite", "@id": siteOrigin + "/#website", name: "Kyrgyzstan360", url: siteOrigin, inLanguage: locales, publisher: { "@id": siteOrigin + "/#organization" } },
  ] };
}
export function pageSchema(locale: Locale, path: string) {
  const data = publicSeoEntries()[path], copy = data[locale], url = canonical(locale, path);
  const guide = path.startsWith("/guides/") ? findGuide(path.slice("/guides/".length)) : undefined;
  const collection = ["/tours", "/guides", "/journeys"].includes(path);
  const graph: Record<string, unknown>[] = [
    { "@type": collection ? "CollectionPage" : "WebPage", "@id": url + "#webpage", url, name: copy.title, description: copy.description, inLanguage: locale, isPartOf: { "@id": siteOrigin + "/#website" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: locale === "en" ? "Home" : "Главная", item: canonical(locale, "") },
      ...(guide ? [{ "@type": "ListItem", position: 2, name: staticSeo["/guides"][locale].title, item: canonical(locale, "/guides") }] : []),
      { "@type": "ListItem", position: guide ? 3 : 2, name: copy.title, item: url },
    ] },
  ];
  if (path === "/guides") graph.push({
    "@type": "ItemList", name: copy.title,
    itemListElement: travelGuides.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item[locale].title, url: canonical(locale, "/guides/" + item.slug),
    })),
  });
  if(path===winterExperiencePath) graph.push({"@type":"ItemList",name:copy.title,itemListElement:winterOffers(locale).map((offer,i)=>({"@type":"ListItem",position:i+1,name:offer.title,url:canonical(locale,offer.href)}))});
  if (data.kind === "trip") graph.push({ "@type": "TouristTrip", name: copy.title, description: copy.description, url, provider: { "@id": siteOrigin + "/#organization" }, inLanguage: locale });
  if (data.kind === "story") graph.push({
    "@type": "Article", headline: copy.title, description: copy.description, url,
    mainEntityOfPage: { "@id": url + "#webpage" }, inLanguage: locale,
    publisher: { "@id": siteOrigin + "/#organization" },
    ...(guide ? { author: { "@id": siteOrigin + "/#emil" }, datePublished: guide.published, dateModified: guide.updated } : {}),
    ...(data.image ? { image: new URL(data.image, siteOrigin).href } : {}),
  });
  return { "@context": "https://schema.org", "@graph": graph };
}
