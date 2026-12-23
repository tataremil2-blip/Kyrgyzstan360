import "server-only";
import {guides} from "./map-intent";
import {sharedRoute} from "./shared-plan.mjs";
import {travelRoads} from "./roads";
import {routePoints, tourPoints, tourRoutes, tourStopIds, type RoadPoint} from "../trip-pdf/tour-routes";

export type SharedOverview = {roads:RoadPoint[][]; incomplete:boolean};

const places = Object.keys(routePoints);

// Keep every road bend on normal trips. For very long journeys progressively
// thin dense stretches while preserving both ends and breaks in the network.
function limitSize(paths:RoadPoint[][]) {
  const budget=60000;
  for(let step=.0002;paths.reduce((total,line)=>total+line.length,0)>budget;step*=2) {
    paths=paths.map(line=>{
      let last=line[0];
      return line.filter(([x,y],index)=>{
        if(index===0||index===line.length-1)return true;
        if(Math.abs(x-last[0])<step && Math.abs(y-last[1])<step)return false;
        last=line[index];
        return true;
      });
    });
  }
  return paths;
}

// The shared view contains vehicle tracks only. Do not send catalogue entries,
// leg boundaries, walking connectors from car parks, or overnight assignments.
export async function sharedOverview(hash:string):Promise<SharedOverview|null> {
  const trip = sharedRoute(hash, places, guides, tourRoutes);
  if (!trip || (!trip.tour && trip.ids.some(id => !Object.hasOwn(tourPoints, id)))) return null;
  if (trip.tour || trip.guide) {
    const programme = trip.tour ? tourRoutes.find(t => t.id===trip.tour) : guides.find(g => g.id===trip.guide);
    if (!programme || tourStopIds(programme).join() !== trip.ids.join()) return null;
  }

  const paths:RoadPoint[][]=[];
  let line:RoadPoint[]=[];
  let previous:RoadPoint|undefined;
  let incomplete=false;
  for(const {road} of await travelRoads(trip.ids,false)){
    if(!road?.length){
      previous=undefined;
      incomplete=true;
      continue;
    }
    // A drive may arrive and leave from different access roads. Do not draw
    // a straight line across the intervening terrain.
    if(!previous || Math.hypot((road[0][0]-previous[0])*.75,road[0][1]-previous[1])*111200>3){
      line=[];
      paths.push(line);
    }
    for(const [lng,lat] of road){
      const x=Math.round(lng*10000)/10000, y=Math.round(lat*10000)/10000;
      const last=line.at(-1);
      if(!last||last[0]!==x||last[1]!==y)line.push([x,y]);
    }
    previous=road.at(-1);
  }
  return {roads:limitSize(paths.filter(path=>path.length>1)),incomplete};
}
