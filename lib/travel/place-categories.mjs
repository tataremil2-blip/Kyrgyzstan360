// Keep the guest view independent of the full catalogue. The caller supplies
// the IDs already allowed by access, text search and favourites, in that order.
// KyrgyzCraft publicMapPlaces at FREE_OVERVIEW_ZOOM = 7 (50 km), 2026-12-17.
// This is the guest allowlist regardless of zoom, viewport or language.
export const guestOverview = /** @type {const} */ ([
  ["bishkek", "towns"], ["alaarcha", "mountains"], ["burana", "culture"],
  ["issyk", "lakes"], ["karakol", "towns"], ["sonkol", "lakes"],
  ["naryn", "towns"], ["tashrabat", "culture"], ["kel-suu", "lakes"],
  ["kochkor", "towns"], ["altyn-arashan", "mountains"], ["ala-too-resort", "ski"],
  ["jyrgalan", "towns"], ["seven-bulls", "mountains"], ["cholpon-ata", "towns"],
  ["sarychelek", "lakes"], ["osh", "towns"], ["chong-kemin", "mountains"],
  ["chunkurchak-ski-base", "ski"], ["kashka-suu-ski-base", "ski"],
  ["too-ashuu-pass", "passes"], ["kojomkul", "towns"], ["kyzyl-oi", "towns"],
  ["sulaiman-too", "culture"], ["sary-mogol", "towns"], ["sary-tash", "towns"],
  ["taldyk-pass", "passes"], ["arslanbob", "towns"], ["kan-i-gut", "culture"],
  ["manas-ordo", "culture"], ["33-parrots-pass", "passes"], ["kalmak-ashuu-pass", "passes"],
  ["mels-pass", "passes"], ["tosor-pass", "passes"], ["almaty", "towns"],
  ["charyn-canyon", "mountains"], ["kegen-border", "transport"],
  // Extra stops for guests continuing from Almaty.
  ["kaindy", "lakes"], ["korday-border", "transport"],
  ["chon-ak-suu-gorge", "mountains"],
  ["bokonbaevo", "towns"], ["eagle-hunting", "culture"],
  ["kazarman", "towns"], ["toktogul-viewpoint", "mountains"], ["toktogul-camp", "camping"],
]);
const guestCategories = new Map(guestOverview);

// The English kind is the same in all interface languages. For older cards
// with no kind, use the corresponding description in place-summaries.json.
const categories = [
  {id: "lakes", ru: "Озёра", en: "Lakes", it: "Laghi", fr: "Lacs",
    kinds: ["lake", "alpine lake", "lake and nature reserve"]},
  {id: "mountains", ru: "Горы и природа", en: "Mountains & nature", it: "Montagne e natura", fr: "Montagnes et nature",
    kinds: ["mountains and nature", "national park", "canyon", "canyons", "viewpoint", "mountain valley",
      "rock formation", "rock formations", "gorge", "valley", "glacier", "mine tunnel", "ethno-resort"],
    untyped: ["ratsek-hut", "konorchek-access", "lenin-peak-panorama", "padysha-ata-yurt-camp"]},
  {id: "towns", ru: "Города и сёла", en: "Towns & villages", it: "Città e villaggi", fr: "Villes et villages",
    kinds: ["city", "mountain gateway", "mountain village", "mountain town", "mountain settlement", "village", "town"],
    untyped: ["sary-mogol", "sary-tash", "daroot-korgon", "arslanbob"]},
  {id: "culture", ru: "История и культура", en: "History & culture", it: "Storia e cultura", fr: "Histoire et culture",
    kinds: ["eagle hunting demonstration", "history", "historic fortress", "historic site", "cultural centre", "sacred site",
      "museum and shop", "square", "market", "museum"],
    untyped: ["sulaiman-too", "saimaluu-tash-access", "padysha-ata-mausoleum", "kan-i-gut", "manas-ordo", "manas-gumbez"]},
  {id: "passes", ru: "Перевалы", en: "Passes", it: "Passi", fr: "Cols",
    kinds: ["pass", "mountain pass"], untyped: ["too-ashuu-pass", "taldyk-pass"]},
  {id: "waterfalls", ru: "Водопады", en: "Waterfalls", it: "Cascate", fr: "Cascades",
    kinds: ["waterfall"], untyped: ["kegeti-waterfall", "abshir-ata"]},
  {id: "springs", ru: "Горячие источники", en: "Hot springs", it: "Sorgenti termali", fr: "Sources chaudes", kinds: ["hot springs"]},
  {id: "ski", ru: "Горнолыжные базы", en: "Ski resorts", it: "Stazioni sciistiche", fr: "Stations de ski",
    kinds: ["ski resort"], untyped: ["chunkurchak-ski-base", "kashka-suu-ski-base"]},
  {id: "camping", ru: "Кемпинг", en: "Camping", it: "Campeggio", fr: "Camping", kinds: ["campsite"]},
  {id: "bars", ru: "Бары", en: "Bars", it: "Bar", fr: "Bars", kinds: ["bar"]},
  {id: "transport", ru: "Аэропорт и КПП", en: "Airport & borders", it: "Aeroporti e frontiere", fr: "Aéroport et frontières",
    kinds: ["border crossing", "border post"], untyped: ["manas"]},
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
    .map(({id, ru, en, it, fr}) => ({id, ru, en, it, fr, count: counts.get(id) ?? 0}));
}
