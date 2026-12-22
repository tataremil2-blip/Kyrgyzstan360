import {type NextRequest} from "next/server";
import {travelSession} from "@/lib/travel/session";
import {change,read,limit,Reject} from "@/lib/travel/cloud";
import {trustedOrigin} from "@/lib/travel/production";
import {travelRoads} from "@/lib/travel/roads";
import {routePoints,tourPoints,getTourRoute,tourStopIds} from "@/lib/trip-pdf/tour-routes";
import {stopLimit} from "@/lib/travel/route-stops.mjs";
import {gpx,kml} from "@/lib/travel/export.mjs";
import atlas from "@/lib/travel/atlas.json";
import details from "@/lib/travel/place-details.json";
import summaries from "@/lib/travel/place-summaries.json";
import facts from "@/lib/travel/place-facts.json";

const headers={"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
const deny=(status:number)=>new Response(null,{status,headers});
const json=(data:unknown)=>Response.json(data,{headers});
const known=(id:unknown):id is string=>typeof id==="string"&&Object.hasOwn(tourPoints,id);
const valid=(ids:unknown):ids is string[]=>Array.isArray(ids)&&ids.length<=stopLimit&&ids.every(known);

export async function POST(req:NextRequest){
  try{
    const {account,active,unavailable}=await travelSession();
    if(unavailable)return deny(503);
    if(!account)return deny(401);
    const until=Math.min(account.expires,account.premiumUntil);
    if(!active||!Number.isSafeInteger(until)||until<=Date.now())return deny(403);
    const {origin}=req.nextUrl;
    if(!trustedOrigin(origin)||req.headers.get("origin")!==origin||req.headers.has("next-action"))return deny(403);
    if(req.headers.get("content-type")!=="application/json")return deny(415);
    const size=Number(req.headers.get("content-length"));
    if(!Number.isSafeInteger(size)||size<1||size>100000)return deny(413);
    const input=await req.json().catch(()=>null);
    if(input?.owner!==account.id)return deny(403);
    const {action,lang}=input;
    if(lang!=="ru"&&lang!=="en" && lang !== "it" && lang !== "fr")return deny(400);
    const locale:"ru" | "en" | "it" | "fr"=lang;
    if(action==="check")return json({until});
    const path="map-stars/"+account.id+".json";
    if(action==="sync"){
      const {edits}=input;
      if(!edits||typeof edits!=="object"||Array.isArray(edits)||
        !Object.entries(edits).every(([id,v])=>known(id)&&typeof v==="boolean"))return deny(400);
      if(!Object.keys(edits).length)return json({stars:(await read<string[]>(path))?.value??[],until});
      await limit("map-stars:"+account.id,60000,60);
      const stars=await change<string[]>(path,(old=[])=>{
        const set=new Set(old.filter(known));
        for(const id of Object.keys(edits))if(edits[id])set.add(id);else set.delete(id);
        return [...set];
      });
      return json({stars,until});
    }
    function place(id:string){
      const p=routePoints[id],key=id as keyof typeof details;
      return {id,name:p[locale],lat:p.lat,lng:p.lng,kind:details[key]?.kind[locale]??"",
        description:[summaries[key]?.[locale],facts[id as keyof typeof facts]?.[locale]].filter(Boolean).join("\n"),
        url:origin+"/"+locale+"/map?place="+encodeURIComponent(id)};
    }
    const all=Object.keys(tourPoints);
    await limit("map-export:"+account.id,60000,20);
    if(action==="pack"||action==="size"){
      const routes:unknown=input.routes;
      if(!Array.isArray(routes)||routes.length>32||!routes.every(valid))return deny(400);
      const trips=[];
      let vertices=0;
      for(const ids of routes){
        const legs=await travelRoads(ids,false);
        vertices+=legs.reduce((n,leg)=>n+(leg.road?.length??0),0);
        if(vertices>210000)return deny(413);
        trips.push({ids,roads:legs.map(l=>l.road??null),incomplete:legs.some(l=>!l.road||l.gaps.length)});
      }
      const data=JSON.stringify({atlas,places:all.map(place),trips,lang,owner:account.id,until});
      const bytes=Buffer.byteLength(data);
      if(bytes>4200000)return deny(413);
      return action==="size"?json({bytes}):new Response(data,{headers:{...headers,"Content-Type":"application/json","X-Pack-Bytes":String(bytes)}});
    }
    if(action!=="kml"&&action!=="gpx")return deny(400);
    let ids=all;
    if(input.scope==="favorites")ids=((await read<string[]>(path))?.value??[]).filter(known);
    else if(input.scope==="trip"&&action==="gpx"){
      if(input.tour){
        const tour=getTourRoute(input.tour);
        if(!tour||!Number.isInteger(input.day)||input.day< -1||input.day>=tour.days.length)return deny(400);
        ids=input.day<0?tourStopIds(tour):tour.days[input.day].ids;
      }else if(valid(input.ids))ids=input.ids;
      else return deny(400);
    }else if(input.scope!=="all")return deny(400);
    if(!ids.length)return deny(400);
    const places=ids.map(place);
    const legs=input.scope==="trip"?await travelRoads(ids,false):[];
    const file=action==="kml"?kml(places):gpx(places,legs,lang==="ru",lang==="it",lang==="fr");
    return new Response(file,{headers:{...headers,
      "Content-Type":action==="kml"?"application/vnd.google-earth.kml+xml":"application/gpx+xml",
      "Content-Disposition":'attachment; filename="KyrgyzMap-'+input.scope+'.'+action+'"'}});
  }catch(e){return deny(e instanceof Reject?e.status:503)}
}
