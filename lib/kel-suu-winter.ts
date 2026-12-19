import type { Locale } from "./i18n";

export const kelSuuWinterSlug = "kel-suu-winter-expedition";
export const kelSuuWinterImages = {
  lake: "/winter/kel-suu/kel-suu-september.jpg",
  naryn: "/winter/kel-suu/naryn-february.jpg",
  boat: "/journeys/25-days/central-asia-turquoise-lake-boat.jpg",
} as const;
export const kelSuuPhotoCredit = {
  author: "Калачев Сергей",
  source: "https://commons.wikimedia.org/wiki/File:Кель-Суу_-_panoramio_(3).jpg",
  license: "CC BY 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
} as const;
export const narynPhotoCredit = {
  author: "Artelow",
  source: "https://commons.wikimedia.org/wiki/File:Нарын_районундагы_кыш.jpg",
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
} as const;

export const kelSuuPhotoText = {
  ru: { lakeAlt: "Озеро Кель-Суу между скалами с заснеженными вершинами", imageNote: "Сентябрь 2013 (осень)" },
  en: { lakeAlt: "Kel-Suu Lake framed by cliffs and snow-dusted peaks", imageNote: "September 2013 (autumn)" },
} as const;
// Add user-owned YouTube videos here when their IDs are supplied.
export const kelSuuWinterVideos: { id: string; title: { en: string; ru: string } }[] = [];

export function kelSuuWinterCopy(lang: Locale) {
  if (lang === "ru") return {
    title: "Зимняя экспедиция на замёрзшее озеро Кель-Суу",
    subtitle: "Три дня в горах Кыргызстана. Два внедорожника, заснеженный высокогорный маршрут и озеро среди отвесных скал.",
    duration: "3 дня / 2 ночи", difficulty: "Экстремальный", price: "от 262 300 KGS (≈ $3,000)", priceLabel: "за экспедицию, не за человека",
    route: "Бишкек → Нарын → Кель-Суу → Нарын → Бишкек",
    leadTime: "Бронирование минимум за 14 дней",
    permit: "Каждому участнику нужен погранпропуск. В 2026–2027 годах оформление через Эмиля стоит 40 €. До заказа мы подтвердим сумму в сомах. Обратитесь минимум за две недели и уточните, входит ли оформление в стоимость тура. Для иностранных граждан пропуск обычно оформляем на месяц. Въезд возможен только после получения разрешения.",
    intro: "Это не обычная зимняя экскурсия, а настоящая внедорожная экспедиция в удалённые горы Нарынской области. Едем в составе двух машин с англоязычным гидом, механиком и машиной сопровождения. Главная цель — увидеть замёрзшее озеро Кель-Суу между высокими скалами.",
    itinerary: [
      ["День 1 — Бишкек → Нарын", "Выезжаем из Бишкека в Нарын. По прибытии размещаемся в номерах отеля, отдыхаем и готовимся к раннему выезду следующего дня."],
      ["День 2 — Нарын → Кель-Суу → Нарын", "Ранним утром отправляемся к озеру на двух внедорожниках. Нас ждут заснеженные дороги, суровые высокогорные пейзажи и сложные участки бездорожья, включая возможные замёрзшие речки. У озера планируем обед среди высоких скал. Вечером возвращаемся в Нарын и ночуем в отеле."],
      ["День 3 — Нарын → Бишкек", "После завтрака выезжаем из Нарына и возвращаемся в Бишкек."],
    ],
    includes: ["Два внедорожника, включая машину сопровождения.", "Две ночи в отелях Нарына на базе завтрака.", "Англоязычный гид.", "Механик и сопровождение экспедиции."],
    clarify: "Точную стоимость под состав группы, обеды, ужины и оформление погранпропуска согласуем при бронировании.",
    safety: "Экстремальный маршрут. Доступность озера, переезды и программа зависят от погоды, снежной обстановки, состояния дорог, водных препятствий и разрешений. Команда оценивает условия перед выездом и по пути; при небезопасной обстановке маршрут меняется или поездка переносится. Выход на лёд озера и пересечение водных препятствий не гарантируются.",
    faq: [
      ["Сколько стоит тур?", "От 262 300 KGS (≈ $3,000) за всю экспедицию, а не за каждого участника. Итоговая цена согласуется после уточнения состава группы и даты."],
      ["За сколько дней бронировать?", "Минимум за две недели до выезда. Нужен пограничный пропуск; разрешение должно быть получено до отправления."],
      ["Гарантирован ли выезд к озеру?", "Нет. Это экстремальная поездка в удалённые горы; маршрут зависит от фактических условий и решений команды по безопасности."],
    ],
    context: "Хочу забронировать зимнюю 3-дневную экспедицию Бишкек — Нарын — Кель-Суу. Уточните даты, состав группы, стоимость и пограничный пропуск.",
    ...kelSuuPhotoText.ru,
  };
  return {
    title: "Frozen Kel-Suu Lake Winter 4×4 Expedition",
    subtitle: "Three days in the mountains of Kyrgyzstan. Two off-road vehicles, snow-covered highland trails and a lake framed by dramatic cliffs.",
    duration: "3 days / 2 nights", difficulty: "Extreme", price: "from 262 300 KGS (≈ $3,000)", priceLabel: "per expedition, not per person",
    route: "Bishkek → Naryn → Kel-Suu → Naryn → Bishkek",
    leadTime: "Book at least 14 days in advance",
    permit: "Every participant needs a border permit. Emil charges €40 to arrange it in 2026–2027. We’ll confirm the fee in KGS before you order. Contact him at least two weeks ahead and ask whether the tour price includes this service. We usually arrange a one-month permit for foreign visitors. Entry requires prior approval.",
    intro: "This is a genuine winter off-road expedition into the remote mountains of Naryn, not a standard sightseeing excursion. Travel with two 4×4 vehicles, an English-speaking guide, a mechanic and a support vehicle. Our objective is the frozen Kel-Suu (Kol-Suu) lake beneath towering cliffs.",
    itinerary: [
      ["Day 1 — Bishkek → Naryn", "Depart Bishkek for Naryn, check into your hotel rooms on arrival, rest and prepare for the next day's early departure."],
      ["Day 2 — Naryn → Kel-Suu → Naryn", "Set out early with two off-road vehicles. Experience snow-covered highland roads, rugged mountain scenery and demanding off-road terrain, which may include frozen streams. We plan lunch by the lake beneath the cliffs before returning to Naryn in the evening for an overnight hotel stay."],
      ["Day 3 — Naryn → Bishkek", "After breakfast, leave Naryn and return to Bishkek."],
    ],
    includes: ["Two off-road vehicles, including a support vehicle.", "Two hotel nights in Naryn with breakfasts.", "English-speaking guide.", "Mechanic and expedition support."],
    clarify: "Final pricing for your group, lunches, dinners and border-permit arrangements are confirmed when booking.",
    safety: "Extreme route. Access to the lake, crossings and the itinerary depend on weather, snow, road and water conditions, and permits. The team assesses conditions before and during the trip; unsafe conditions may require an alternative itinerary or postponement. Access onto lake ice and water crossings are not guaranteed.",
    faq: [
      ["How much does the expedition cost?", "From 262 300 KGS (≈ $3,000) for the entire expedition, not per person. We confirm the final price based on group size and dates."],
      ["How far ahead should I book?", "At least two weeks before departure. A border-zone permit is required and must be approved before travel."],
      ["Is reaching the lake guaranteed?", "No. It is a remote, extreme winter expedition; access depends on actual conditions and the team's safety decisions."],
    ],
    context: "I would like to book the 3-day Bishkek–Naryn–Kel-Suu winter expedition. Please confirm dates, group size, final price and border permit arrangements.",
    ...kelSuuPhotoText.en,
  };
}
