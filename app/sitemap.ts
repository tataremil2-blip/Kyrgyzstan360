import type { MetadataRoute } from "next";
import { canonical, publicUrls } from "@/lib/seo";

// Use the date of a substantive page edit. A rebuild alone must never refresh these dates.
const lastEdit = new Map([
  ...(["en", "ru", "fr", "it"] as const).flatMap(lang => [
    "/guides", "/guides/kyrgyzstan-motorcycle-rental", "/guides/kyrgyzstan-4x4-gpx", "/guides/ala-kul-trek-karakol",
    "/guides/kyrgyzstan-summer-2027", "/guides/issyk-kul-family-holiday", "/guides/song-kul-yurt-packing-list",
    "/guides/kyrgyzstan-14-day-itinerary", "/guides/kyrgyzstan-may-or-september", "/guides/kyrgyzstan-nomadic-life",
    "/guides/kyrgyzstan-travel-safety", "/guides/kyrgyzstan-travel-tips", "/guides/kyrgyzstan-self-drive-or-guided",
  ].map(path => [canonical(lang, path), "2026-12-23"] as const)),
  ...(["en", "fr", "it"] as const).flatMap(lang => [
    "/experiences/skiing-freeride", "/winter-freeride",
    "/tours/enilchek-winter-expedition", "/tours/kel-suu-winter-expedition",
    "/journeys/freeride-in-jyrgalan", "/journeys/winter-adventures-kyrgyzstan",
    "/guides/karakol-jyrgalan-skiing", "/tours/ski-weekend-bishkek", "/tours/ski-weekend-almaty",
  ].map(path => [canonical(lang, path), "2026-12-23"] as const)),
  [canonical("en", "/tours/individual"), "2026-12-22"],
  [canonical("en", "/tours/group"), "2026-12-22"],
  [canonical("en", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("en", "/tours"), "2026-12-22"],
  [canonical("fr", "/tours/individual"), "2026-12-22"],
  [canonical("fr", "/tours/group"), "2026-12-22"],
  [canonical("fr", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("fr", "/tours"), "2026-12-22"],
  [canonical("it", "/tours/individual"), "2026-12-22"],
  [canonical("it", "/tours/group"), "2026-12-22"],
  [canonical("it", "/experiences/4x4-expeditions"), "2026-12-22"],
  [canonical("it", "/tours"), "2026-12-22"],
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

export default function sitemap(): MetadataRoute.Sitemap {
  return publicUrls().map(page => {
    const lastModified = lastEdit.get(page.url);
    return lastModified ? { ...page, lastModified } : page;
  });
}
