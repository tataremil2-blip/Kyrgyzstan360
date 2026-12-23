import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { travelSession } from "@/lib/travel/session";
import { previewChallenge } from "@/lib/travel/production";
import SharedTrip from "./SharedTrip";
import "../my-travel/travel.css";
import "./shared-trip.css";

// All entry points use the same account and subscription checks. Only the
// full map resolves the stop references after sign-in.
export default async function Invitation({lang, plan}: {lang:string; plan?:{hash:string;code:string}}) {
  if (!isLocale(lang)) notFound();
  const { enabled, unavailable, active, account } = await travelSession();
  if (!enabled && !unavailable) notFound();
  const mode = unavailable ? "unavailable" : active ? "active" : account ? "expired" : "guest";
  return <SharedTrip lang={lang} plan={plan} mode={mode} previewLogin={previewChallenge()} />;
}
