import type { Locale } from "./i18n";

export const weekendSlugs = ["ski-weekend-bishkek", "ski-weekend-almaty"] as const;
export type WeekendSlug = typeof weekendSlugs[number];
export function isWeekendSlug(slug: string): slug is WeekendSlug {
  return weekendSlugs.some(value => value === slug);
}

export const weekendImages: Record<WeekendSlug, string> = {
  "ski-weekend-bishkek": "/winter/expedition/chairlift-snow.jpg",
  "ski-weekend-almaty": "/winter/expedition/snowboarders-slope.jpg",
};

export function weekendCopy(slug: WeekendSlug, lang: Locale) {
  const bishkek = slug === "ski-weekend-bishkek";
  const city = bishkek ? (lang === "ru" ? "Бишкек" : "Bishkek") : (lang === "ru" ? "Алматы" : "Almaty");
  const from = bishkek ? "Бишкека" : "Алматы";
  const price = bishkek ? (lang === "ru" ? "17 000 сом (≈ $194)" : "KGS 17,000 (≈ $194)") : (lang === "ru" ? "от 26 200 KGS (≈ $300)" : "from 26 200 KGS (≈ $300)");
  const image = weekendImages[slug];
  if (lang === "ru") return {
    city, image, price, title: `Ала-Тоо Резорт и Каракол — горнолыжный тур из ${from}`,
    subtitle: `Два дня катания на лыжах и сноуборде, горы и горячие источники. Выезд из ${from} в пятницу${bishkek ? " вечером" : ""}, возвращение в воскресенье ночью.`,
    photoAlt: bishkek ? "Подъёмник среди снежного леса в Кыргызстане" : "Сноубордисты на заснеженном горном склоне",
    priceLabel: "за человека", duration: "3 дня / 2 ночи", group: "До 4 человек",
    priceNote: bishkek ? "Цена на обычные выходные — 17 000 сом (≈ $194) с человека. На праздничные и новогодние даты стоимость уточняйте." : "Цена от 26 200 KGS (≈ $300) с человека. Итоговая стоимость зависит от дат и состава группы; на праздничные даты уточняйте.",
    days: [
      ["Пятница — дорога в Каракол", bishkek ? "Вечером выезжаем из Бишкека, приезжаем в Каракол и размещаемся в гостинице." : "Время выезда из Алматы согласуем заранее с учётом графика выбранного КПП. В Караколе заселяемся в гостиницу."],
      ["Суббота — Ala-Too Resort", "Полноценный день катания на новом курорте в районе Жыргалана. Вечером по желанию отдыхаем в горячих источниках или бане."],
      ["Воскресенье — горнолыжная база Каракол", bishkek ? "Второй день катания на базе Каракол. После катания выезжаем обратно и возвращаемся в Бишкек ночью. Время зависит от дороги и условий поездки." : "Катаемся на базе Каракол. Время выезда выбираем по графику КПП, оставляя запас на дорогу и очередь на границе. В Алматы возвращаемся ночью."],
    ],
    includes: ["Трансфер туда и обратно и поездки до курортов на комфортном внедорожнике Lexus LX 470.", "Проживание в Караколе (2 ночи).", "Сопровождение сноуборд-инструктора.", "Небольшая группа."],
    excludes: ["Ски-пассы.", "Обеды и ужины.", "Горячие источники и баня — по желанию, отдельно."],
    extra: "Аренду снаряжения, завтраки и дополнительные занятия уточняйте при бронировании.",
    customTitle: "Индивидуальный тур в любые даты",
    custom: bishkek ? "Выезд из Бишкека по запросу, от 3 дней, от 17 000 сом (≈ $194) с человека при группе до 4 человек. Маршрут, даты и итоговую цену согласуем индивидуально." : "Можем организовать индивидуальный выезд из Алматы по запросу. Даты, продолжительность, маршрут и цену согласуем отдельно.",
    faq: [
      ["Можно ли поехать в другие дни?", "Да, индивидуальный выезд возможен по запросу."],
      ["Включены ли ски-пассы?", "Нет, ски-пассы оплачиваются отдельно."],
      ["Когда возвращаемся?", "В воскресенье ночью; точное время зависит от дорожных условий."],
      ...(bishkek ? [] : [["Как проходит поездка через границу?", "Перед выездом согласуем маршрут, актуальные условия пересечения границы и необходимые документы."]]),
    ],
    context: `Хочу горнолыжный тур на Ала-Тоо Резорт и Каракол из ${from} на выходные.`,
    customContext: `Хочу индивидуальный горнолыжный тур на Ала-Тоо Резорт из ${from}. Уточните стоимость на мои даты.`,
  };
  return {
    city, image, price, title: `Ala-Too Resort & Karakol Ski Weekend from ${city}`,
    subtitle: `Two days of skiing or snowboarding, mountain scenery and optional hot springs. Leave ${city} on Friday${bishkek ? " evening" : ""} and return late on Sunday.`,
    photoAlt: bishkek ? "Chairlift above a snow-covered forest in Kyrgyzstan" : "Snowboarders on a snowy mountain slope",
    priceLabel: "per person", duration: "3 days / 2 nights", group: "Up to 4 guests",
    priceNote: bishkek ? "Regular weekends: KGS 17,000 (≈ $194) per person. Please ask for a quote for public holidays and New Year dates." : "From 26 200 KGS (≈ $300) per person. The final price depends on dates and group size; please ask for holiday rates.",
    days: [
      ["Friday — travel to Karakol", bishkek ? "Leave Bishkek in the evening, arrive in Karakol and check into your hotel." : "We confirm the departure time from Almaty in advance based on the opening hours of the chosen border crossing. Check into your hotel in Karakol."],
      ["Saturday — Ala-Too Resort", "Spend a full day skiing or snowboarding at the resort near Jyrgalan. Relax at optional hot springs or a sauna in the evening."],
      ["Sunday — Karakol Ski Resort", bishkek ? "A second riding day at Karakol Ski Resort. After riding, return to Bishkek, arriving late on Sunday night, subject to road and travel conditions." : "Ski at Karakol Ski Resort. We plan the return journey around border opening hours, allowing time for the drive and queues. Expect to reach Almaty late on Sunday."],
    ],
    includes: ["Round-trip transport and resort transfers in a comfortable Lexus LX 470 4×4.", "Two nights of accommodation in Karakol.", "Snowboard instructor accompaniment.", "Small-group travel."],
    excludes: ["Lift passes.", "Lunches and dinners.", "Optional hot springs and sauna."],
    extra: "Please confirm equipment rental, breakfasts and additional lessons when booking.",
    customTitle: "Private ski trips on request",
    custom: bishkek ? "Depart from Bishkek on your chosen dates for 3 days or more, from KGS 17,000 (≈ $194) per person for a group of up to 4 guests. We will confirm the route, dates and final price with you." : "Private departures from Almaty are available on request. We will agree the dates, duration, route and price with you.",
    faq: [
      ["Can I travel on other dates?", "Yes, private departures are available on request."],
      ["Are lift passes included?", "No, lift passes are paid separately."],
      ["When do we get back?", "Late on Sunday night, depending on road conditions."],
      ...(bishkek ? [] : [["How does the border crossing work?", "Before departure, we confirm the route, current crossing requirements and necessary travel documents."]]),
    ],
    context: `I would like the Ala-Too Resort and Karakol ski weekend from ${city}.`,
    customContext: `I would like a private Ala-Too Resort ski trip from ${city}. Please quote my preferred dates.`,
  };
}
