import "server-only";
import {tourPoints, tourVia} from "@/lib/trip-pdf/tour-routes";
import catalog from "@/lib/trip-pdf/catalog.json";
import city from "@/lib/travel/bishkek.json";
import details from "@/lib/travel/place-details.json";
import facts from "@/lib/travel/place-facts.json";

// This object is passed only to an authenticated, authorised workspace.
// Keep roads, raw catalogue and private notes out of the browser bundles.
export const activeCatalog = {
  points:tourPoints, tourOnly:catalog.tourOnly, via:tourVia, guides:catalog.guides, city, details, facts,
};
export type ActiveCatalog = typeof activeCatalog;
