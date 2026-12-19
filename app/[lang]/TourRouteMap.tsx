import type {Locale} from "@/lib/i18n";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import TourRouteContent from "./TourRouteContent";

export default function TourRouteMap({route,lang}:{route:TourRoute;lang:Locale}){
  const ru=lang==="ru";
  const mapUrl = `/${lang}/map?tour=${encodeURIComponent(route.id)}`;
  return <section className="tour-map-section" id="tour-map">
    <header className="tour-map-heading">
      <div>
        <h2>{ru?"Маршрут на карте":"Tour route on the map"}</h2>
        <p>{ru?"Весь маршрут, остановки и ночёвки по дням.":"The full itinerary, stops and overnight stays, day by day."}</p>
      </div>
      <a className="tour-map-open" href={mapUrl} target="_blank" rel="noreferrer">{ru?"Открыть в KyrgyzMap":"Open in KyrgyzMap"}</a>
    </header>
    <TourRouteContent route={route} lang={lang}/>
  </section>;
}
