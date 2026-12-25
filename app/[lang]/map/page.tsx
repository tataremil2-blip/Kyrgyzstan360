import {notFound, redirect} from "next/navigation";
import {roadTable} from "@/lib/travel/roads";
import {travelSession} from "@/lib/travel/session";
import {lockedPins} from "@/lib/travel/locked-pins";
import {activeCatalog} from "./active-catalog";
import emil from "@/lib/travel/emil.json";
import {accountPath,guestPoints,guestPreset,tourPins,guides,mapIntent,selection} from "@/lib/travel/map-intent";
import {tourPoints,getTourRoute,tourVia} from "@/lib/trip-pdf/tour-routes";
import GuestMap from "./GuestMap";
import summaries from "@/lib/travel/place-summaries.json";
import placeDetails from "@/lib/travel/place-details.json";
import intros from "@/lib/travel/map-intros.json";
import photos from "@/lib/travel/place-photos.json";
import type {PreviewData} from "./PlaceGallery";
import LocalWorkspace from "../my-travel/LocalWorkspace";
import Directory from "../my-travel/Directory";
import "../my-travel/travel.css";
import "./map.css";

export const dynamic = "force-dynamic";
export async function generateMetadata({params}:PageProps<"/[lang]/map">){
  const {lang}=await params;
  return {title:"KyrgyzMap · Kyrgyzstan360",robots:{index:false,follow:false},
    manifest:"/km/"+(lang==="ru"?"ru":lang === "fr" ? "fr" : lang==="it"?"it":"en")+".webmanifest",icons:{apple:"/km/icon192.png"}};
}

// Collapse the existing catalogue taxonomy before crossing the client boundary.
function group(kind:string){
  if(/town|settlement|village|city/i.test(kind))return "settlement";
  if(/histor|cultur|sacred|museum|square|demonstration/i.test(kind))return "culture";
  if(/resort|bar|market|camp|border/i.test(kind))return "services";
  if(/mountain|lake|waterfall|park|pass|canyon|valley|viewpoint|rock|gorge|glacier|spring/i.test(kind))return "nature";
  return "other";
}

// Only send the active catalogue and the requested language to the browser.
function placePreviews(points:object,lang:"ru" | "en" | "it" | "fr"):Record<string,PreviewData>{
  const files:Record<number,string[]>=photos.files;
  return Object.fromEntries(Object.keys(points).map(key=>{
    const id=key as keyof typeof intros;
    const series=photos.places[id];
    return [id,{...series,group:group(placeDetails[id].kind.en),intro:intros[id][lang],kind:placeDetails[id].kind[lang],
      files:Object.fromEntries(series.ids.map(pid=>[pid,files[pid]]))}];
  }));
}

export default async function MapPage({params,searchParams}:PageProps<"/[lang]/map">){
  const {lang}=await params;
  if(lang!=="ru"&&lang!=="en" && lang !== "it" && lang !== "fr")notFound();
  const {enabled,active,account}=await travelSession();
  const query=await searchParams;
  const destination=selection(query);
  const savedKey=typeof query.saved==="string"&&/^(?:[0-9]{1,6}|[a-f0-9]{32})$/.test(query.saved)?query.saved:undefined;
  const estimateKey=typeof query.estimate==="string"&&/^[a-f0-9]{32}$/.test(query.estimate)?query.estimate:undefined;
  if(enabled&&!account&&(savedKey||estimateKey)){
    redirect(accountPath(lang,estimateKey?"estimate="+estimateKey:"saved="+savedKey));
  }
  if(!enabled || !active || !account){
    // selection() validated the guide ID. Carry only that ID through sign-in.
    const openPlace=typeof query.place==="string" && Object.hasOwn(guestPoints,query.place);
    const publicSelection=destination.startsWith("guide=")?destination:selection({tour:query.tour,preset:query.preset,stops:query.stops,
      place:openPlace?query.place:undefined,view:query.view==="trip"||query.view==="tours"?query.view:undefined});
    return <GuestMap lang={lang} points={guestPoints} lockedPins={lockedPins} tourPins={tourPins} tourVia={tourVia}
      options={roadTable(guestPoints)} previews={placePreviews(guestPoints,lang)}
      destination={publicSelection} enabled={enabled} signedIn={!!account}
      showAccess={!!(query.saved||query.guide||query.itinerary||(query.place&&!openPlace))}/>;
  }
  const author=guides.find(g=>g.id===query.guide);
  const preview=author && query.view==="tours"?author:undefined;
  const tour=getTourRoute(query.tour);
  const preset=destination.startsWith("preset=")?guestPreset(query.preset):undefined;
  const fromGuest=preset?{ids:preset.ids,preset:preset.id}:destination.startsWith("itinerary=")?{ids:destination.slice(10).split(",")}:
    typeof query.stops==="string"&&mapIntent("stops="+query.stops)?{ids:query.stops.split(",")}:null;
  const route=preview?undefined:author?{guide:author.id,ids:author.days.flatMap(d=>d.ids).filter((id,i,a)=>a[i-1]!==id)}:fromGuest??undefined;
  const tool=fromGuest && !author && !tour && fromGuest.ids.length > 1 &&
    (query.tool==="budget" || query.tool==="pdf") ? query.tool : undefined;
  const initialView=destination==="view=tours"?"tours":query.view==="sights"||query.view==="bars"?query.view:
    author||fromGuest||query.view==="trip"?"trip":null;
  const descriptions=Object.fromEntries(Object.entries(summaries).map(([id,copy])=>[id,copy[lang]]));
  return <LocalWorkspace key={[account.id,estimateKey,savedKey,destination].join(":")} owner={account.id} premiumUntil={Math.min(account.expires,account.premiumUntil)} until={account.expires}
    savedKey={savedKey} estimateKey={estimateKey} requested={route} catalog={activeCatalog} initialPlace={typeof query.place==="string"&&Object.hasOwn(summaries,query.place)?query.place:""} lang={lang} emil={emil} descriptions={descriptions} initialView={initialView} directory={<Directory lang={lang}/>}
    options={roadTable(tourPoints)} previews={placePreviews(tourPoints,lang)}
    initialTour={preview?.id||tour?.id||""} initialTool={tour&&query.tool==="budget"?"budget":tool}/>;
}
