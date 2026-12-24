import type { MetadataRoute } from "next";
import { canonical, publicUrls } from "@/lib/seo";
import { locales } from "@/lib/i18n";
import { travelGuides } from "@/lib/travel-guides";
import { placeSlugs } from "@/lib/place-slugs";

// Use the date of a substantive page edit. A rebuild alone must never refresh these dates.
const lastEdit = new Map<string, string>([
  ...locales.flatMap(lang => ["/places", ...placeSlugs.map(slug => "/places/" + slug)]
    .map(path => [canonical(lang, path), "2026-12-24"] as const)),
  ...locales.flatMap(lang => [
    "", "/tours", "/tours/group", "/winter-freeride", "/tours/enilchek-winter-expedition",
  ].map(path => [canonical(lang, path), "2026-12-24"] as const)),
  [canonical("ru", "/rent"), "2026-12-24"],
  [canonical("ru", "/experiences/skiing-freeride"), "2026-12-24"],
  ...locales.map(lang => [canonical(lang, "/guides"), "2026-12-23"] as const),
  ...(["en", "fr", "it"] as const).flatMap(lang => [
    "/experiences/skiing-freeride", "/tours/kel-suu-winter-expedition",
    "/journeys/freeride-in-jyrgalan", "/journeys/winter-adventures-kyrgyzstan",
    "/guides/karakol-jyrgalan-skiing", "/tours/ski-weekend-bishkek", "/tours/ski-weekend-almaty",
  ].map(path => [canonical(lang, path), "2026-12-23"] as const)),
  [canonical("en", "/tours/individual"), "2026-12-22"],
  [canonical("en", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("fr", "/tours/individual"), "2026-12-22"],
  [canonical("fr", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("it", "/tours/individual"), "2026-12-22"],
  [canonical("it", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("en", "/rent"), "2026-12-22"],
  [canonical("fr", "/rent"), "2026-12-22"],
  [canonical("it", "/rent"), "2026-12-22"],
  [canonical("en", "/kyrgyzmap"), "2026-12-22"],
  [canonical("fr", "/kyrgyzmap"), "2026-12-22"],
  [canonical("it", "/kyrgyzmap"), "2026-12-22"],
  [canonical("en", "/guide-book"), "2026-12-23"],
  [canonical("fr", "/guide-book"), "2026-12-23"],
  [canonical("it", "/guide-book"), "2026-12-23"],
  [canonical("en", "/road-trip-planner"), "2026-12-23"],
  [canonical("fr", "/road-trip-planner"), "2026-12-23"],
  [canonical("it", "/road-trip-planner"), "2026-12-23"],
  [canonical("en", "/trip-calculator"), "2026-12-23"],
  [canonical("fr", "/trip-calculator"), "2026-12-23"],
  [canonical("it", "/trip-calculator"), "2026-12-23"],
  [canonical("en", "/journeys/12-days-kyrgyzstan"), "2026-12-23"],
  [canonical("en", "/journeys/25-days-central-asia"), "2026-12-23"],
  [canonical("en", "/tours/osh-to-bishkek"), "2026-12-23"],
  [canonical("en", "/tours/central-asia-25-days"), "2026-12-23"],
  ...(["fr", "it"] as const).flatMap(lang => [
    "/journeys/12-days-kyrgyzstan", "/journeys/25-days-central-asia",
    "/tours/osh-to-bishkek", "/tours/central-asia-25-days",
    "/guides/central-asia-itinerary", "/guides/kel-suu-kok-kiya", "/guides/altyn-arashan-from-karakol",
  ].map(path => [canonical(lang, path), "2026-12-23"] as const)),
]);

// Some local editions have a newer edit than the date shared by all translations.
for (const guide of travelGuides) {
  for (const lang of locales) {
    const url = canonical(lang, "/guides/" + guide.slug);
    if (guide.updated > (lastEdit.get(url) ?? "")) lastEdit.set(url, guide.updated);
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  return publicUrls().map(page => {
    const lastModified = lastEdit.get(page.url);
    return lastModified ? { ...page, lastModified } : page;
  });
}
