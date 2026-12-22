import {notFound} from "next/navigation";
import {travelSession} from "@/lib/travel/session";
import {previewChallenge} from "@/lib/travel/production";
import SharedTrip from "./SharedTrip";
import "../my-travel/travel.css";
import "./shared-trip.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "KyrgyzMap · Kyrgyzstan360",
  robots: {index:false, follow:false},
  referrer: "no-referrer",
};

export default async function SharedTripPage({params}:{params:Promise<{lang:string}>}) {
  const {lang} = await params;
  if (lang!=="ru" && lang!=="en" && lang !== "it" && lang !== "fr") notFound();
  const {enabled,unavailable,active,account}=await travelSession();
  if(!enabled&&!unavailable)notFound();
  const mode=unavailable?"unavailable":active?"active":account?"expired":"guest";
  return <SharedTrip lang={lang} mode={mode} previewLogin={previewChallenge()}/>;
}
