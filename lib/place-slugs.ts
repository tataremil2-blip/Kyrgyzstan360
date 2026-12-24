// Keep the allowlist independent from the server-only destination copy and media.
export const placeSlugs = [
  "kel-suu", "song-kul", "ala-kul", "altyn-arashan", "tash-rabat",
  "ala-archa", "jeti-oguz", "enilchek", "skazka-canyon", "chon-kemin",
  "bishkek", "burana-tower", "konorchek-canyons", "issyk-kul", "barskoon-waterfalls",
  "karakol", "jyrgalan", "bokonbaevo", "osh", "sulaiman-too", "alay-valley",
  "arslanbob", "sary-chelek", "naryn", "kalmak-ashuu",
] as const;

export type PlaceSlug = (typeof placeSlugs)[number];

export function isPlaceSlug(value: string): value is PlaceSlug {
  return placeSlugs.some(slug => slug === value);
}
