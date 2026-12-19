import {notFound} from "next/navigation";
import {travelSession} from "@/lib/travel/session";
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
  if (lang!=="ru" && lang!=="en") notFound();
  const {enabled,active}=await travelSession();
  if(!enabled)notFound();
  if(!active){
    const ru=lang==="ru";
    return <main className="mt shared-trip"><section className="mt-title">
      <h1>{ru?"Маршрут поездки":"Shared itinerary"}</h1>
      <p>{ru?"Для просмотра нужен доступ к полной карте. Откройте кабинет в новой вкладке, затем обновите эту страницу.":"This itinerary requires full map access. Open your account in a new tab, then refresh this page."}</p>
      <a className="mt-link" href={"/"+lang+"/my-travel"} target="_blank" rel="noopener noreferrer">{ru?"Открыть кабинет":"Open my account"} ↗</a>
    </section></main>;
  }
  // Only a member can receive the complete set of labels for the URL fragment.
  const labels = Object.fromEntries(Object.entries(catalog.points).map(([id,point])=>[id,point[lang]]));
  return <SharedTrip lang={lang} labels={labels}/>;
}
