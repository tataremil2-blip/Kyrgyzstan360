import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { travelSession } from "@/lib/travel/session";
import { previewChallenge } from "@/lib/travel/production";
import { sharedOverview } from "@/lib/travel/shared-overview";
import SharedTrip from "./SharedTrip";
import "../my-travel/travel.css";
import "../map/map.css";
import "./shared-trip.css";

// Only the active map receives the full catalogue. Short links can render
// the public projection immediately, without a second network request.
export default async function Invitation({lang, plan}: {lang:string; plan?:{hash:string;code:string}}) {
  if (!isLocale(lang)) notFound();
  const { enabled, unavailable, active, account } = await travelSession();
  if (!enabled && !unavailable) notFound();
  const mode = unavailable ? "unavailable" : active ? "active" : account ? "expired" : "guest";
  const overview = plan?.hash && !active ? await sharedOverview(plan.hash) : null;
  return <SharedTrip lang={lang} code={plan?.code} overview={overview} mode={mode} previewLogin={previewChallenge()} />;
}
