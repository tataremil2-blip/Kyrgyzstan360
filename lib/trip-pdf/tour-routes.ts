import {transitStops} from "./tour-program.mjs";
import data from './tour-routes.json';
import catalog from './catalog.json';
import roads from './commercial-roads.json';
import type { Locale } from '../i18n';
export type RouteCopy = Record<Locale,string>;
export type TourDay = {title:RouteCopy;description:RouteCopy;ids:string[];overnight:RouteCopy;guidanceVia?:string[];booking?:string;km?:number};
export type TourRoute = {id:string;title:RouteCopy;days:TourDay[];notes:RouteCopy[]};
export const tourRoutes:TourRoute[] = data;
export const tourPoints:Record<string,{en:string; it: string; fr: string;ru:string;lat:number;lng:number}> = catalog.points;
// Programme waypoints have GPS coordinates but no editable place cards.
export const routePoints:typeof tourPoints = {...tourPoints,...catalog.tourOnly};
export const routeRegions = catalog.regions;
export {dayHeading, tourStopIds} from "./tour-program.mjs";
export type RoadPoint = [number,number]; // longitude, latitude
type RoadRecord={coords:number[][];meters:number;source:string|string[];via:string[]};
const savedRoads:Record<string,RoadRecord> = roads.legs;
// Add transit passes only to the guidance. Leave actual stops, driving requests
// and GPS links unchanged, including the return trip over a reversed road.
export const tourVia = Object.fromEntries(Object.entries(savedRoads)
  .filter(([,leg])=>leg.via.length).map(([key,leg])=>[key,leg.via]));
export function withTransit(ids:string[]){
  return transitStops(ids,tourVia);
}
export function getTourRoute(id:unknown) {return typeof id==='string'?tourRoutes.find(r=>r.id===id):undefined}
export function pointCoordinates(id:string):RoadPoint {const p=routePoints[id];return [p.lng,p.lat]}
export function tourRoad(from:string,to:string):RoadPoint[]|undefined{
  const direct=savedRoads[from+'/'+to];
  const reverse=savedRoads[to+'/'+from];
  const coords=direct?.coords??reverse?.coords.slice().reverse();
  return coords?.map(([lng,lat])=>[lng,lat]);
}
function gapMeters([lng,lat]:RoadPoint,[lng2,lat2]:RoadPoint){
  const r=Math.PI/180;
  const a=Math.sin((lat2-lat)*r/2)**2+Math.cos(lat*r)*Math.cos(lat2*r)*Math.sin((lng2-lng)*r/2)**2;
  return 12742000*Math.asin(Math.min(1,Math.sqrt(a)));
}
export type TourRoadSegment={from:string;to:string;road?:RoadPoint[];gaps:RoadPoint[][]};
export function tourRoadSegments(ids:string[]):TourRoadSegment[]{
  return ids.slice(1).map((to,i)=>{
    const from=ids[i],a=pointCoordinates(from),b=pointCoordinates(to),road=tourRoad(from,to);
    if(!road||road.length<2)return {from,to,gaps:[[a,b]]};
    const gaps:RoadPoint[][]=[];
    if(gapMeters(a,road[0])>50)gaps.push([a,road[0]]);
    if(gapMeters(road.at(-1)!,b)>50)gaps.push([road.at(-1)!,b]);
    return {from,to,road,gaps};
  });
}
export const roadPlanningNote:RouteCopy={en:'Road geometry is for trip planning, not turn-by-turn navigation. Seasonal access and border crossings must be confirmed before departure.', it: "La geometria stradale è per la pianificazione del viaggio, non la navigazione a turni. Prima della partenza, è necessario confermare l'accesso stagionale e i passaggi di frontiera.", fr: "Le tracé routier sert à préparer le voyage. Il ne fournit pas de guidage GPS. Avant de partir, vérifiez les accès saisonniers et les passages de frontière.",ru:'Геометрия дорог предназначена для планирования, а не навигации. Состояние дорог, сезонный проезд и работу КПП уточняем перед выездом.'};
export const almatyCorridorNote:RouteCopy={en:'The map shows the Kegen–Karkyra corridor; the actual border crossing is confirmed before departure.', it: "La mappa mostra il corridoio Kegen-Karkyra; il passaggio effettivo di confine viene confermato prima della partenza.", fr: "La carte indique le passage par Kegen–Karkyra. Le poste-frontière sera confirmé avant le départ.",ru:'На карте показан маршрут через Кеген — Каркыра. Фактический погранпереход уточняем перед выездом.'};
