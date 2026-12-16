import type { Locale } from "./i18n";

export const enilchekWinterSlug = "enilchek-winter-expedition";
export const enilchekWinterPhotos = [
  { image: "/winter/enilchek/enilchek-photo-1.jpg", source: "https://commons.wikimedia.org/wiki/File:K160462_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The former mining settlement, September 2016", ru: "Бывший шахтёрский посёлок, сентябрь 2016" } },
  { image: "/winter/enilchek/enilchek-photo-2.jpg", source: "https://commons.wikimedia.org/wiki/File:K160483_Juergen_Groesel_Kirgisistan_2016.jpg", caption: { en: "The valley around Enilchek, September 2016", ru: "Долина вокруг Энильчека, сентябрь 2016" } },
] as const;
export const enilchekWinterImage = enilchekWinterPhotos[0].image;
export const enilchekPhotoCredit = { author: "Jürgen Grösel", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: enilchekWinterPhotos[0].source };


export function enilchekWinterCopy(lang: Locale) {
  if (lang === "ru") return {
    title: "Зимняя экспедиция в заброшенный город Энильчек",
    subtitle: "Три дня на внедорожнике: каньоны южного берега Иссык-Куля, Каракол, заснеженный перевал Чон-Ашуу, долина Сары-Джаз и бывший шахтёрский посёлок Энильчек.",
    duration: "3 дня / 2 ночи",
    price: "от 104 900 KGS (≈ $1,200)",
    priceLabel: "за всю экспедицию",
    priceNote: "Итоговая стоимость уточняется после согласования дат и состава группы.",
    route: "Бишкек → Каракол → Энильчек → Каракол → Бишкек",
    difficulty: "Зимний горный маршрут",
    leadTime: "Бронирование минимум за 14 дней",
    intro: "Увидеть другую сторону зимнего Кыргызстана: от красных каньонов Иссык-Куля до суровых гор Сары-Джаза. Энильчек (Энилчек, Иныльчек) — бывший шахтёрский посёлок с заброшенными советскими зданиями, окружённый горными долинами. Здесь мы знакомимся с историей места, уважаем местных жителей и наслаждаемся природными горячими источниками при подходящих условиях.",
    itinerary: [
      ["День 1 — Бишкек → Каракол", "Выезжаем из Бишкека вдоль южного берега Иссык-Куля. Посещаем каньоны Ак-Сай и Сказка, гуляем среди зимних пейзажей. Вечером приезжаем в Каракол, заселяемся в отель и отдыхаем."],
      ["День 2 — Каракол → Энильчек → Каракол", "Ранним утром отправляемся через перевал Чон-Ашуу и долину Сары-Джаз к бывшему шахтёрскому посёлку Энильчек. Осматриваем заброшенные здания с безопасных доступных участков, знакомимся с горячей штольней снаружи и посещаем природные горячие источники при безопасных условиях. Перекусываем и возвращаемся в Каракол на вторую ночь."],
      ["День 3 — Каракол → Бишкек", "После завтрака отправляемся по северному берегу Иссык-Куля. Заезжаем в Семёновское ущелье, гуляем по зимнему лесу, обедаем в Чолпон-Ате и вечером возвращаемся в Бишкек."],
    ],
    includes: ["Трансфер на внедорожнике по маршруту.", "Сопровождение гида.", "Две ночи в отеле в Караколе с завтраками."],
    clarify: "Остальные расходы и условия, включая оформление пограничного пропуска, обеды, ужины и дополнительные услуги, согласуем при бронировании.",
    permit: "Для поездки в Энильчек нужен погранпропуск. Напишите Эмилю минимум за две недели до выезда. Для иностранных граждан пропуск обычно оформляем на месяц. Отправляемся после получения разрешения.",
    safety: "Маршрут проходит через удалённые горы и зависит от снега, погоды, состояния перевала, дороги и доступа в пограничную зону. Осмотр заброшенных зданий и горячей штольни проводится с безопасной территории; вход в аварийные сооружения и шахтные выработки не входит в программу. Купание в источниках возможно только при подходящих условиях. При необходимости маршрут меняется или поездка переносится.",
    faq: [
      ["Нужен ли погранпропуск?", "Да. Оформление и сроки согласуем при бронировании; заявку оставляйте минимум за 14 дней."],
      ["Сколько стоит поездка?", "От 104 900 KGS (≈ $1,200) за всю экспедицию, не за человека. Итоговую стоимость уточняем по датам и составу группы."],
      ["Гарантирован ли выезд в Энильчек зимой?", "Нет. Доступ зависит от разрешений, погоды и состояния горной дороги; при небезопасных условиях маршрут корректируется."],
    ],
    context: "Хочу зимнюю 3-дневную экспедицию Бишкек — Каракол — Энильчек. Уточните цену, доступные даты и пограничный пропуск.",
    imageAlt: "Фотография бывшего шахтёрского посёлка Энильчек осенью",
    imageNote: "Документальные фотографии Энильчека, сентябрь 2016 года; не зимние кадры.",
  };
  return {
    title: "Enilchek Ghost Town Winter 4×4 Expedition",
    subtitle: "Three days by off-road vehicle: Issyk-Kul's southern-shore canyons, Karakol, the snowy Chong-Ashuu Pass, Sary-Jaz Valley and the former mining settlement of Enilchek.",
    duration: "3 days / 2 nights",
    price: "from 104 900 KGS (≈ $1,200)",
    priceLabel: "per expedition (not per person)",
    priceNote: "The final price is confirmed once your dates and group size are agreed.",
    route: "Bishkek → Karakol → Enilchek → Karakol → Bishkek",
    difficulty: "Winter mountain route",
    leadTime: "Book at least 14 days in advance",
    intro: "Discover a different side of winter Kyrgyzstan, from the red canyons of Issyk-Kul to the rugged mountains of Sary-Jaz. Enilchek (Engilchek, Inylchek) is a former mining settlement known for its disused Soviet-era buildings and mountain setting. Learn about the area's history, respect local residents and enjoy natural hot springs when conditions allow.",
    itinerary: [
      ["Day 1 — Bishkek → Karakol", "Depart Bishkek along the southern shore of Issyk-Kul. Visit Ak-Sai Canyon and Skazka (Fairy Tale) Canyon for walks through the winter landscape. Arrive in Karakol in the evening, check into your hotel and rest."],
      ["Day 2 — Karakol → Enilchek → Karakol", "Set out early across Chong-Ashuu Pass and Sary-Jaz Valley towards Enilchek. Explore the former mining settlement from safe, accessible areas, see the exterior of the hot-water mine adit and visit the natural hot springs if conditions are safe. Enjoy a snack before returning to Karakol for your second hotel night."],
      ["Day 3 — Karakol → Bishkek", "After breakfast, travel along the northern shore of Issyk-Kul. Stop for a walk through the snowy forest of Semenov Gorge, have lunch in Cholpon-Ata and return to Bishkek in the evening."],
    ],
    includes: ["Off-road vehicle transfers throughout the itinerary.", "Guide accompaniment.", "Two hotel nights in Karakol with breakfasts."],
    clarify: "Other expenses and arrangements, including the border-zone permit, lunches, dinners and additional services, are confirmed when booking.",
    permit: "You need a border permit for Enilchek. Contact Emil at least two weeks before departure. We usually arrange a one-month permit for foreign visitors. The trip can proceed once the permit is approved.",
    safety: "This remote winter mountain route depends on snow, weather, pass and road conditions, and border-zone access. Disused buildings and the hot-water mine adit are viewed from safe areas; entry into unstable structures and mine workings is not included. Hot-spring bathing is subject to safe conditions. The itinerary may change or the trip may be postponed when necessary.",
    faq: [
      ["Is a border permit required?", "Yes. Permit arrangements and timing are confirmed at booking; request your trip at least 14 days in advance."],
      ["How much does the trip cost?", "From 104 900 KGS (≈ $1,200) for the whole expedition, not per person. We confirm the final price based on the dates and size of your group."],
      ["Is winter access to Enilchek guaranteed?", "No. Access depends on permits, weather and mountain-road conditions; the itinerary may change if conditions are unsafe."],
    ],
    context: "I would like the three-day Bishkek–Karakol–Enilchek winter expedition. Please confirm pricing, dates and border permit arrangements.",
    imageAlt: "Photograph of the former Enilchek mining settlement in autumn",
    imageNote: "Documentary photographs of Enilchek, September 2016; not winter photographs.",
  };
}
