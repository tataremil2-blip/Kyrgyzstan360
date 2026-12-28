import EmilContact from "./EmilContact";
import type {ReactNode} from "react";
import type {Locale} from "@/lib/i18n";
import {tourStopIds,tourRoadSegments,routePoints,routeRegions,roadPlanningNote,almatyCorridorNote,type TourRoute} from "@/lib/trip-pdf/tour-routes";
import TourRouteContent from "./TourRouteContent";

export default function TourRouteMap({route,lang,dayMedia}:{route:TourRoute;lang:Locale;dayMedia?:ReactNode[]}){
  const ru=lang==="ru";
  // Keep the full catalogue out of public JavaScript. Only this published
  // programme and the legs needed to switch between its days go to Leaflet.
  const ids=tourStopIds(route);
  const points=Object.fromEntries(ids.map(id=>[id,routePoints[id]]));
  const mapUrl = `/${lang}/map?tour=${encodeURIComponent(route.id)}`;
  return <><section className="tour-map-section" id="tour-map">
    <header className="tour-map-heading">
      <div>
        <h2>{lang === "fr" ? "Itinéraire sur la carte" : lang === "it" ? "Itinerario sulla mappa" : ru?"Маршрут на карте":"Tour route on the map"}</h2>
        <p>{lang === "fr" ? "L’itinéraire complet, les arrêts et les nuitées, jour après jour." : lang === "it" ? "Scopri le tappe e i pernottamenti giorno per giorno." : ru?"Весь маршрут, остановки и ночёвки по дням.":"The full itinerary, stops and overnight stays, day by day."}</p>
      </div>
      <a className="tour-map-open" href={mapUrl} target="_blank" rel="noreferrer">{lang === "fr" ? "Ouvrir KyrgyzMap" : lang === "it" ? "Apri in KyrgyzMap" : ru?"Открыть в KyrgyzMap":"Open in KyrgyzMap"}</a>
    </header>
    <TourRouteContent route={route} lang={lang} dayMedia={dayMedia} tourPoints={points} routeRegions={routeRegions}
      segments={tourRoadSegments(ids)} planningNote={roadPlanningNote[lang]} corridorNote={almatyCorridorNote[lang]}/>
  </section>
    <EmilContact lang={lang} placement="tour" subject={route.title[lang]} />
  </>;
}
