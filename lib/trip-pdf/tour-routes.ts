import data from './tour-routes.json';
import catalog from './catalog.json';
import roads from './guide-roads.json';
import type { Locale } from '../i18n';
export type RouteCopy = Record<Locale,string>;
export type TourDay = {title:RouteCopy;description:RouteCopy;ids:string[];overnight:RouteCopy};
export type TourRoute = {id:string;title:RouteCopy;days:TourDay[];notes:RouteCopy[]};
export const tourRoutes:TourRoute[] = data;
export const tourPoints:Record<string,{en:string;ru:string;lat:number;lng:number}> = catalog.points;
export const routeRegions = catalog.regions;
const savedRoads:Record<string,number[][]> = roads;
export function getTourRoute(id:unknown) {return typeof id==='string'?tourRoutes.find(r=>r.id===id):undefined}
export function tourStopIds(route:TourRoute){return route.days.flatMap(d=>d.ids).filter((id,i,all)=>id!==all[i-1])}
export function tourRoad(from:string,to:string,routeId:string){
  // Winter tracks and border approach are intentionally indicative.
  if(routeId!=='individual'&&routeId!=='group') return undefined;
  return savedRoads[from+'/'+to];
}
