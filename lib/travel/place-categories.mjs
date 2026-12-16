// Keep the guest view independent of the full catalogue. The caller supplies
// the IDs already allowed by access, text search and favourites, in that order.
const guestCategories = new Map([
  ["bishkek", "towns"], ["issyk", "lakes"], ["alaarcha", "mountains"],
  ["sonkol", "lakes"], ["karakol", "towns"], ["kel-suu", "lakes"],
  ["osh", "towns"], ["sarychelek", "lakes"], ["burana", "culture"],
  ["sary-mogol", "towns"],
]);

// The English kind is the same in both interface languages. For older cards
// with no kind, use the corresponding description in place-summaries.json.
const categories = [
  {id: "lakes", ru: "Озёра", en: "Lakes",
    kinds: ["lake", "alpine lake", "lake and nature reserve"]},
  {id: "mountains", ru: "Горы и природа", en: "Mountains & nature",
    kinds: ["mountains and nature", "national park", "canyon", "canyons", "viewpoint", "mountain valley",
      "rock formation", "rock formations", "gorge", "valley", "glacier", "mine tunnel"],
    untyped: ["ratsek-hut", "konorchek-access", "lenin-peak-panorama", "padysha-ata-yurt-camp"]},
  {id: "towns", ru: "Города и сёла", en: "Towns & villages",
    kinds: ["city", "mountain gateway", "mountain village", "mountain town", "mountain settlement", "village", "town"],
    untyped: ["sary-mogol", "sary-tash", "daroot-korgon", "arslanbob"]},
  {id: "culture", ru: "История и культура", en: "History & culture",
    kinds: ["history", "historic fortress", "historic site", "cultural centre", "sacred site",
      "museum and shop", "square", "market", "museum"],
    untyped: ["sulaiman-too", "saimaluu-tash-access", "padysha-ata-mausoleum", "kan-i-gut", "manas-ordo", "manas-gumbez"]},
  {id: "passes", ru: "Перевалы", en: "Passes",
    kinds: ["pass", "mountain pass"], untyped: ["too-ashuu-pass", "taldyk-pass"]},
  {id: "waterfalls", ru: "Водопады", en: "Waterfalls",
    kinds: ["waterfall"], untyped: ["kegeti-waterfall", "abshir-ata"]},
  {id: "springs", ru: "Горячие источники", en: "Hot springs", kinds: ["hot springs"]},
  {id: "ski", ru: "Горнолыжные базы", en: "Ski resorts",
    kinds: ["ski resort"], untyped: ["chunkurchak-ski-base", "kashka-suu-ski-base"]},
  {id: "bars", ru: "Бары", en: "Bars", kinds: ["bar"]},
  {id: "transport", ru: "Аэропорт и КПП", en: "Airport & borders",
    kinds: ["border crossing"], untyped: ["manas"]},
];

const byKind = new Map(), byId = new Map();
for (const category of categories) {
  for (const kind of category.kinds) byKind.set(kind, category.id);
  for (const id of category.untyped ?? []) byId.set(id, category.id);
}

/** @typedef {Record<string, {kind: {en: string}}>} PlaceDetails */

/**
 * @param {string} id
 * @param {PlaceDetails} [details]
 */
function categoryOf(id, details) {
  if (!details) return guestCategories.get(id);
  const kind = details[id]?.kind?.en.toLowerCase().trim();
  return kind ? byKind.get(kind) : byId.get(id);
}

/**
 * @param {string[]} ids
 * @param {string} category
 * @param {PlaceDetails} [details]
 */
export function filterPlaces(ids, category, details) {
  return category === "all" ? ids : ids.filter(id => categoryOf(id, details) === category);
}

/**
 * A selected filter stays reachable even if a new search brings its count to zero.
 * @param {string[]} ids
 * @param {string} category
 * @param {PlaceDetails} [details]
 */
export function categoryOptions(ids, category, details) {
  const counts = new Map();
  for (const id of ids) {
    const key = categoryOf(id, details);
    if (key) counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return categories.filter(item => item.id === category || counts.has(item.id))
    .map(({id, ru, en}) => ({id, ru, en, count: counts.get(id) ?? 0}));
}
