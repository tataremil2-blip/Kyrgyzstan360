import {notFound} from "next/navigation";
import {previewEnabled} from "@/lib/travel/demo.mjs";
import catalog from "@/lib/trip-pdf/catalog.json";
import SharedTrip from "./SharedTrip";
import "../my-travel/travel.css";
import "./shared-trip.css";

export const metadata = {
  title: "KyrgyzMap · Kyrgyzstan360",
  robots: {index:false, follow:false},
  referrer: "no-referrer",
};

export default async function SharedTripPage({params}:{params:Promise<{lang:string}>}) {
  const {lang} = await params;
  if (!previewEnabled() || (lang!=="ru" && lang!=="en")) notFound();
  // Project just the display names here. No session, GPS data, paid notes or
  // personal trip lookup is needed to open a shared itinerary.
  const labels = Object.fromEntries(Object.entries(catalog.points).map(([id,point])=>[id,point[lang]]));
  return <SharedTrip lang={lang} labels={labels}/>;
}
