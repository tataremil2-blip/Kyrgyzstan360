// Emil's advice for planning a trip. These notes never assert live road status.
const permit = {
  ru: "Напишите Эмилю минимум за две недели до выезда. Для иностранных граждан он обычно оформляет пропуск на месяц. Сверьте даты и район поездки с выданным пропуском.",
  en: "Contact Emil at least two weeks before departure. He usually arranges a one-month permit for foreign visitors. Check the dates and area on your issued permit.",
};

const kelSuu = {
  place: {ru: "Кель-Суу", en: "Kel-Suu"},
  headline: {ru: "Пропуск за 40 € · заявка за 2 недели", en: "€40 permit service · apply 2 weeks ahead"},
  text: {
    ru: [
      "Для поездки к озеру каждому участнику нужен погранпропуск и организованное сопровождение. В 2026–2027 годах оформление через Эмиля стоит 40 €. До заказа мы подтвердим сумму в сомах. Уточните, входит ли оно в выбранный тур.",
      permit.ru,
      "Летом до начала тропы лучше ехать на полноприводном кроссовере. Даже летом бывает снег. На само озеро выезжать нельзя. Зимой не выезжайте одной машиной. Можно присоединиться к экспедиции Эмиля.",
    ],
    en: [
      "Everyone visiting the lake needs a border permit and an organised tour. Emil charges €40 to arrange the permit in 2026–2027. We’ll confirm the fee in KGS before you order. Ask whether your tour includes this service.",
      permit.en,
      "Even in summer it can snow on the approach. Emil recommends an all-wheel-drive crossover to reach the trailhead. Vehicles are prohibited on the lake. In winter, avoid travelling in a single vehicle. You can join Emil’s expedition.",
    ],
  },
  contact: {ru: "Уточнить пропуск или тур", en: "Ask about a permit or tour"},
};

const enilchek = {
  place: {ru: "Чон-Ашуу и Энильчек", en: "Chon-Ashuu Pass and Enilchek"},
  headline: {ru: "Погранпропуск · заявка за 2 недели", en: "Border permit · apply 2 weeks ahead"},
  text: {
    ru: [
      "Для поездки в Энильчек нужен погранпропуск. " + permit.ru,
      "По опыту Эмиля, на кроссовере можно проехать через Чон-Ашуу в любое время года, когда перевал открыт. Зимой дорогу чистят, но после снегопадов проезд могут закрыть. Проверьте обстановку перед выездом.",
      "К источникам Кара-Таш и к штольне можно подъехать на машине. Уточните у гида, где остановиться. Вход в горные выработки в программу тура не входит.",
    ],
    en: [
      "You need a border permit for Enilchek. " + permit.en,
      "In Emil’s experience, a crossover can reach the village in any season when Chon-Ashuu Pass is open. The road is cleared in winter, but snow can cause closures. Check conditions before setting out.",
      "You can drive up to Kara-Tash hot springs and the mine tunnel. Ask your guide where to stop. The tour does not include entering the mine workings.",
    ],
  },
  contact: {ru: "Уточнить пропуск и проезд", en: "Ask about permits and access"},
};

const kegen = {
  place: {ru: "Кеген — Каркыра", en: "Kegen–Karkyra"},
  checkpoint: true,
  headline: {ru: "До 17:00 по Бишкеку · зимой 4×4", en: "Before 17:00 Bishkek time · 4×4 in winter"},
  text: {
    ru: [
      "На пути между Алматы и Караколом Эмиль рекомендует пройти границу до 17:00 по Бишкеку (16:00 по Алматы). Оставьте запас на очередь. Перед выездом проверьте часы работы обеих сторон на вашу дату.",
      "Зимой выбирайте для этого маршрута только полноприводный внедорожник 4×4.",
    ],
    en: [
      "Between Almaty and Karakol, Emil recommends completing the crossing before 17:00 Bishkek time (16:00 in Almaty). Allow time for queues. Check both checkpoints’ opening hours for your travel date.",
      "In winter, use a 4×4 off-road vehicle for this route.",
    ],
  },
};

const songKul = {
  place: {ru: "Сон-Куль", en: "Song-Kul"},
  headline: {ru: "Лучше летом · зимой по согласованию", en: "Best in summer · winter by arrangement"},
  text: {
    ru: [
      "Эмиль рекомендует лето. Для поездки с мая по ноябрь заранее уточните, какой перевал открыт. В мае снег ещё может лежать на дороге, а осенью отдельные подъезды закрываются уже в октябре.",
      "Зимой дороги к озеру обычно не чистят. Не планируйте самостоятельный проезд. Эмиль может организовать выезд на двух машинах, если позволят условия.",
    ],
    en: [
      "Emil recommends summer. For trips from May through November, check which pass is open. Snow can linger into May and some approaches close as early as October.",
      "The roads are usually not cleared in winter. Avoid driving independently. Emil can arrange a two-vehicle expedition if conditions allow.",
    ],
  },
  contact: {ru: "Обсудить поездку на Сон-Куль", en: "Plan a Song-Kul trip"},
  seasonalTrip: true,
};

const tosor = {
  place: {ru: "Перевал Тосор", en: "Tosor Pass"},
  headline: {ru: "Только летом · подготовленный 4×4", en: "Summer only · equipped 4×4"},
  text: {
    ru: [
      "Маршрут из Нарына на южный берег Иссык-Куля через перевал Тосор планируйте только на лето. Даже в период с мая по ноябрь снег может перекрыть перевал. Перед выездом уточните, открыт ли он.",
      "Нужны подготовленный внедорожник 4×4 и опыт езды по бездорожью. На легковой машине или низком кроссовере выбирайте другой путь.",
    ],
    en: [
      "Plan the crossing between Naryn and the south shore of Issyk-Kul via Tosor Pass for summer only. Snow can block the pass even between May and November. Check that it is open before departure.",
      "You need a properly equipped 4×4 and off-road driving experience. Choose another route if you have a passenger car or a low-clearance crossover.",
    ],
  },
};

/** @typedef {{ru:string,en:string}} Copy
 * @typedef {{place:Copy,headline:Copy,text:{ru:string[],en:string[]},contact?:Copy,seasonalTrip?:boolean,checkpoint?:boolean}} Advice */
/** @type {Map<string,Advice>} */
const places = new Map([
  ["kel-suu", kelSuu], ["sonkol", songKul], ["kegen-border", kegen], ["tosor-pass", tosor],
  ["enilchek", enilchek], ["enilchek-hot-adit", enilchek], ["enilchek-hot-springs", enilchek],
]);

/** Include each area once, in travel order, even on a return journey.
 * @param {string[]} ids */
export function guideAdvice(ids) {
  /** @type {Set<Advice>} */
  const notes = new Set();
  for (const id of ids) {
    const note = places.get(id);
    if (note) notes.add(note);
  }
  return [...notes];
}
