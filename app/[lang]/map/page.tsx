import {notFound, redirect} from "next/navigation";
import {roadOptions} from "@/lib/travel/roads";
import {travelSession} from "@/lib/travel/session";
import {accessUntil} from "@/lib/travel/access.mjs";
import emil from "@/lib/travel/emil.json";
import {guestPoints,guestPreset,tourPins,guides,mapIntent,selection,selectionTitle} from "@/lib/travel/map-intent";
import {tourPoints,getTourRoute,tourVia} from "@/lib/trip-pdf/tour-routes";
import {guideBookProduct} from "../guide-book/product";
import GuestMap from "./GuestMap";
import TravelMetrics from "../TravelMetrics";
import summaries from "@/lib/travel/place-summaries.json";
import placeDetails from "@/lib/travel/place-details.json";
import intros from "@/lib/travel/map-intros.json";
import photos from "@/lib/travel/place-photos.json";
import type {PreviewData} from "./PlaceGallery";
import Workspace from "../my-travel/Workspace";
import Directory from "../my-travel/Directory";
import "../my-travel/travel.css";
import "./map.css";

export const metadata={title:"KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false}};

// Only send the active catalogue and the requested language to the browser.
function placePreviews(points:object,lang:"ru"|"en"):Record<string,PreviewData>{
  const files:Record<number,string[]>=photos.files;
  return Object.fromEntries(Object.keys(points).map(key=>{
    const id=key as keyof typeof intros;
    const series=photos.places[id];
    return [id,{...series,intro:intros[id][lang],kind:placeDetails[id].kind[lang],
      files:Object.fromEntries(series.ids.map(pid=>[pid,files[pid]]))}];
  }));
}

export default async function MapPage({params,searchParams}:PageProps<"/[lang]/map">){
  const {lang}=await params;
  if(lang!=="ru"&&lang!=="en")notFound();
  const {enabled,active,account}=await travelSession();
  if(!enabled)redirect("https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/?lang="+lang);
  const query=await searchParams;
  const destination=selection(query);
  if(!active||!account)return <>{!account&&<TravelMetrics lang={lang}/>}<GuestMap lang={lang} points={guestPoints} tourPins={tourPins} tourVia={tourVia} total={Object.keys(tourPoints).length}
    options={roadOptions(guestPoints)} previews={placePreviews(guestPoints,lang)}
    price={lang==="ru"?guideBookProduct.priceRu:guideBookProduct.price}
    title={selectionTitle(destination,lang)} destination={destination} signedIn={!!account}/></>;
  const index=typeof query.saved==="string"&&/^\d+$/.test(query.saved)?Number(query.saved):-1;
  const saved=index>=0?account.saved[index]:account.saved.find(r=>r.key===query.saved);
  const author=guides.find(g=>g.id===query.guide);
  const tour=getTourRoute(query.tour);
  const preset=destination.startsWith("preset=")?guestPreset(query.preset):undefined;
  const fromGuest=preset?{ids:preset.ids,preset:preset.id}:destination.startsWith("itinerary=")?{ids:destination.slice(10).split(",")}:
    typeof query.stops==="string"&&mapIntent("stops="+query.stops)?{ids:query.stops.split(",")}:null;
  const route=author?{guide:author.id,ids:author.days.flatMap(d=>d.ids).filter((id,i,a)=>a[i-1]!==id)}:fromGuest??saved??account.route;
  const tool=fromGuest && !author && !tour && fromGuest.ids.length > 1 &&
    (query.tool==="budget" || query.tool==="pdf") ? query.tool : undefined;
  const initialView=destination==="view=tours"?"tours":query.view==="sights"||query.view==="bars"?query.view:
    author||fromGuest||saved||query.view==="trip"?"trip":null;
  const descriptions=Object.fromEntries(Object.entries(summaries).map(([id,copy])=>[id,copy[lang]]));
  return <Workspace key={account.id} initialPlace={typeof query.place==="string"&&Object.hasOwn(summaries,query.place)?query.place:""} lang={lang} emil={emil} descriptions={descriptions} initialView={initialView} directory={<Directory lang={lang}/>}
    options={roadOptions(tourPoints)} previews={placePreviews(tourPoints,lang)}
    initialTour={tour?.id||""} initialTool={tool} initialData={{route,saved:account.saved,stars:account.stars,owner:account.id,
      revision:account.revision,until:Math.min(account.expires,accessUntil(account.sale))}}/>;
}
