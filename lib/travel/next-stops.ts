import city from "./bishkek.json";

type Places=Record<string,{lat:number;lng:number}>;
const inTown=new Set([...city.sights,...city.bars]);
const rad=Math.PI/180;

// Compare great-circle distances from the last stop. These are suggestions
// based on the pins, never substitutes for the routed driving totals.
// Use only the caller's visible catalogue, including for a signed-out guest.
export function nextStops(ids:readonly string[], points:Places):string[]{
  const last=ids.at(-1);
  if(!last||!Object.hasOwn(points,last)||ids.length>=24)return [];
  const origin=points[last];
  const excluded=new Set(ids);
  const proximity=(id:string)=>{
    const point=points[id];
    return Math.sin((point.lat-origin.lat)*rad/2)**2+
      Math.cos(origin.lat*rad)*Math.cos(point.lat*rad)*Math.sin((point.lng-origin.lng)*rad/2)**2;
  };
  return Object.keys(points).filter(id=>!excluded.has(id)&&(!inTown.has(id)||inTown.has(last)))
    .sort((a,b)=>proximity(a)-proximity(b)||a.localeCompare(b)).slice(0,3);
}
