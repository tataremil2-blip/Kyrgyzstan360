import "server-only";
import {guestPoints, guides} from "./map-intent";
import {lockedCell} from "./locked-pins";
import {sharedRoute} from "./shared-plan.mjs";
import {travelRoads} from "./roads";
import {routePoints, tourPoints, tourRoutes, tourStopIds, type RoadPoint, type TourRoadSegment} from "../trip-pdf/tour-routes";

type PreviewPoint = (typeof routePoints)[string] & {locked?:boolean};
export type SharedOverview = {
  ids:string[];
  points:Record<string, PreviewPoint>;
  segments:(TourRoadSegment & {approximate?:boolean})[];
};

const places = Object.keys(routePoints);

// Project on the server. Neither an unpublished name, a visit's sleeping
// arrangements nor the road to a private entrance belongs in the response.
export async function sharedOverview(hash:string):Promise<SharedOverview|null> {
  const trip = sharedRoute(hash, places, guides, tourRoutes);
  if (!trip || (!trip.tour && trip.ids.some(id => !Object.hasOwn(tourPoints, id)))) return null;
  if (trip.tour || trip.guide) {
    const programme = trip.tour ? tourRoutes.find(t => t.id===trip.tour) : guides.find(g => g.id===trip.guide);
    if (!programme || tourStopIds(programme).join() !== trip.ids.join()) return null;
  }

  const points:SharedOverview["points"] = {};
  const ids = trip.ids.map(id => {
    const p = routePoints[id];
    if (Object.hasOwn(guestPoints,id)) {
      const {lat,lng,ru,en,it,fr} = p;
      points[id] = {lat,lng,ru,en,it,fr};
      return id;
    }
    // Collocate nearby private stops in the same coarse cell as guest pins.
    const [lat,lng] = lockedCell(p);
    const alias = "cell:"+lat+","+lng;
    points[alias] = {lat,lng,ru:"",en:"",it:"",fr:"",locked:true};
    return alias;
  });
  const at = (key:string):RoadPoint => [points[key].lng,points[key].lat];
  const segments = await Promise.all(ids.slice(1).map(async (to,i) => {
    const from = ids[i];
    if (!points[from].locked && !points[to].locked) {
      // Only already measured public legs. A preview never calls a router.
      const [segment] = await travelRoads([from,to],false);
      if (segment?.road && segment.road.length>1) {
        const {road,gaps} = segment;
        const stride = Math.ceil(road.length/250);
        return {from,to,gaps,road:road.filter((_,n)=>n%stride===0 || n===road.length-1)};
      }
    }
    return {from,to,gaps:[],approximate:true,road:[at(from),at(to)]};
  }));
  return {ids,points,segments};
}
