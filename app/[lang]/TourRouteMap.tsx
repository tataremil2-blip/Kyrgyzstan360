import type {Locale} from "@/lib/i18n";
import {previewEnabled} from "@/lib/travel/demo.mjs";
import type {TourRoute} from "@/lib/trip-pdf/tour-routes";
import TourRouteContent from "./TourRouteContent";

export default function TourRouteMap({route,lang}:{route:TourRoute;lang:Locale}){
  const ru=lang==="ru";
  const preview=previewEnabled();
  const mapUrl=preview
    ? "/"+lang+"/map?tour="+encodeURIComponent(route.id)
    : "https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/?lang="+lang+"&tour="+encodeURIComponent(route.id);
  const pdfUrl=preview ? mapUrl
    : "https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/premium?"+new URLSearchParams({lang,feature:"pdf",tour:route.id});
  return <section className="tour-map-section" id="tour-map">
    <header className="tour-map-heading">
      <div>
        <h2>{ru?"Маршрут на карте":"Tour route on the map"}</h2>
        <p>{ru?"Весь маршрут, остановки и ночёвки по дням.":"The full itinerary, stops and overnight stays, day by day."}</p>
      </div>
      <a className="tour-map-open" href={mapUrl} target="_blank" rel="noreferrer">{ru?"Открыть в KyrgyzMap":"Open in KyrgyzMap"}</a>
      <a className="tour-pdf-download" href={pdfUrl}
        aria-label={preview?undefined:ru?"Скачать маршрут PDF — полный доступ за 1 300 KGS (≈ $14.99)":"Download itinerary PDF — Full Access 1 300 KGS (≈ $14.99)"}>
        {!preview&&<span className="tour-pdf-lock" aria-hidden="true">🔒</span>}
        <span>{preview?(ru?"Открыть маршрут для экспорта в PDF":"Open route for PDF export"):(ru?"Скачать маршрут PDF":"Download itinerary PDF")}</span>
      </a>
    </header>
    <TourRouteContent route={route} lang={lang}/>
  </section>;
}
