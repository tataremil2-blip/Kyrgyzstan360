// Route pins use slugs. Towns between pins use GeoNames IDs. In particular,
// the village of Kaindy and the lake of the same name are in different countries.
const kazakhstan = new Set([
  "almaty", "charyn-canyon", "lower-kolsai", "kaindy", "kegen-border", "korday-border",
  "1517002", "1518455", "1519230", "1519490", "1519747", "1522818", "1523444", "1524243",
  "1525595", "1526384", "1526712", "1537997", "1539930", "8219992", "10310668", "11026616",
  "11491389", "11507831",
]);

// Prefer the overnight area over a landmark, pass or point of interest.
const areas = new Map<string, string>([
  ["kyzyl-oi", "Kyzyloy"], ["1527715", "Kyzyloy"],
  ["alaarcha", "Ala-Archa National Park"], ["supara-chunkurchak", "Chunkurchak"],
  ["chong-kemin", "Chon-Kemin"], ["sonkol", "Song-Kul Lake"], ["kel-suu", "Kok-Kiya, Kel-Suu"],
  ["kok-kiya", "Kok-Kiya, Kel-Suu"], ["semenovka-gorge", "Semenovka"],
  ["tashrabat", "Tash Rabat"], ["kadji-sai", "Kaji-Say"], ["1528241", "Kaji-Say"],
  ["issyk", "Issyk-Kul Lake"], ["issyk-kul-hot-springs", "Ak-Suu"],
  ["ala-too", "Bishkek"], ["osh-bazaar", "Bishkek"], ["frunze-museum", "Bishkek"],
  ["history-museum", "Bishkek"], ["riad-bar", "Bishkek"], ["no-name-bar", "Bishkek"],
  ["obshchestvo-bar", "Bishkek"], ["sulaiman-too", "Osh"], ["karakol-ski-base", "Karakol"],
  ["chon-ak-suu-gorge", "Grigorievka"],
  ["cholpon-ata-petroglyphs", "Cholpon-Ata"], ["ruh-ordo", "Cholpon-Ata"],
  ["kochkor-felt-museum", "Kochkor"], ["barskoon-waterfall", "Barskoon"],
  ["toktogul-viewpoint", "Toktogul"], ["toktogul-camp", "Toktogul"],
  ["kegen-border", "Kegen"], ["korday-border", "Korday"],
]);

// Use the same search in both locales. Never send a route, trip dates or account data.
export function bookingSearch(key: string, englishName: string) {
  const place = areas.get(key) ?? englishName;
  const country = kazakhstan.has(key) ? "Kazakhstan" : "Kyrgyzstan";
  return "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(place + ", " + country);
}
