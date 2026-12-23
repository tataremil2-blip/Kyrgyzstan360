// Spelling variants that cannot be recovered by removing separators and accents.
/** @type {Record<string, string[]>} */
const aliases = {
  bokonbaevo: ["Бөкөнбаев", "Боконбаев", "Bokonbaev", "Bokonbayevo", "Bokonbayev"],
  "eagle-hunting": ["Беркутчи", "Бүркүтчү", "Шоу беркутчи", "Охота с беркутом", "Охота с орлом", "Охота с беркутами", "Беркут", "Eagle show", "Golden eagle", "Berkutchi", "Falconeria", "Fauconnerie"],
  issyk: ["Issyk Kol", "Isyk Kul", "Ysyk Kol", "Ысык-Көл"],
  sonkol: ["Son Kul", "Son Kol", "Song Kol", "Сон-Көл", "Сонг-Куль"],
  "kel-suu": ["Kol Suu", "Көл-Суу", "Кел-Суу"],
  "chon-ak-suu-gorge": ["Чон Ак Суу", "Чон Аксу", "Chon Aksu", "Chong Ak Suu", "Chong Aksu"],
  "chong-kemin": ["Chon Kemin"],
  "kadji-sai": ["Kadji Sai", "Каджи-Сай"],
  "seven-bulls": ["Jeti Oguz", "Джети-Огуз", "Жети-Өгүз"],
  jyrgalan: ["Jergalan", "Джыргалан"],
  enilchek: ["Inylchek", "Иныльчек", "Энильчек"],
  "skazka-canyon": ["Fairy Tale Canyon"],
  "kok-moynok-canyons": ["Kok Moinok Canyons", "Каньон Кок-Мойнок"],
  "toktogul-viewpoint": ["Токтогульское водохранилище", "Смотровая Токтогульского водохранилища", "Токтогул", "Токтогул суу сактагычы"],
  "toktogul-camp": ["Токтогульское водохранилище", "Кемпинг на Токтогуле", "Съезд к Токтогульскому водохранилищу", "Токтогул", "Токтогул суу сактагычы"],
  arslanbob: ["Arstanbap", "Арсланбоб"],
  "sary-mogol": ["Sary Mogul", "Сары-Могул"],
  "riad-bar": ["Риад бар"],
  "no-name-bar": ["Но Нейм бар"],
  "big-d-lake-view": ["Биг Ди Лейк Вью"],
};

/** @param {string} value */
function key(value) {
  return value.toLowerCase().normalize("NFD")
    .replace(/[^\p{L}\p{N}]/gu, "")
    .replace(/кэмп/g, "кемп").replace(/тогтогул/g, "токтогул")
    .replace(/пограничнаязастава/g, "погранзастава").replace(/kokkiya/g, "kokkyya")
    .replace(/ө/g, "о").replace(/ү/g, "у").replace(/ң/g, "н");
}

/** @param {Record<string, {ru: string, en: string, it?: string, fr?: string}>} points */
export function createPlaceSearch(points) {
  const index = Object.entries(points).map(([id, point]) => ({
    id, names: [point.ru, point.en, ...(point.it ? [point.it] : []), ...(point.fr ? [point.fr] : []), ...(aliases[id] ?? [])].map(key),
  }));

  /** @param {string} query */
  return function search(query) {
    const needle = key(query);
    if (!needle) return query.trim() ? [] : index.map(place => place.id);
    // Exact matches (e.g. Osh) come before substrings (Koshoy-Korgon).
    const exact = [], partial = [];
    for (const {id, names} of index) {
      if (names.includes(needle)) exact.push(id);
      else if (names.some(name => name.includes(needle))) partial.push(id);
    }
    return exact.concat(partial);
  };
}
