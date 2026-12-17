import city from "./bishkek.json";

type Places=Record<string,{lat:number;lng:number}>;
const inTown=new Set([...city.sights,...city.bars]);
const rad=Math.PI/180;

// Across the mountains, the closest pins to Almaty can require a major detour.
// Use the guide's choices first, with Kegen as the first alternative.
const fromAlmaty=["charyn-canyon","kaindy","korday-border","kegen-border"];

// Use only the caller's visible catalogue, including for a signed-out guest.
export function nextStops(ids:readonly string[], points:Places):string[]{
  const last=ids.at(-1);
  if(!last||!Object.hasOwn(points,last)||ids.length>=24)return [];
  const origin=points[last];
  const excluded=new Set(ids);
  const preferred=last==="almaty"
    ? fromAlmaty.filter(id=>Object.hasOwn(points,id)&&!excluded.has(id)).slice(0,3)
    : [];
  if(preferred.length===3)return preferred;
  for(const id of preferred)excluded.add(id);
  const proximity=(id:string)=>{
    const point=points[id];
    return Math.sin((point.lat-origin.lat)*rad/2)**2+
      Math.cos(origin.lat*rad)*Math.cos(point.lat*rad)*Math.sin((point.lng-origin.lng)*rad/2)**2;
  };
  const nearby=Object.keys(points).filter(id=>!excluded.has(id)&&(!inTown.has(id)||inTown.has(last)))
    .sort((a,b)=>proximity(a)-proximity(b)||a.localeCompare(b));
  return preferred.concat(nearby.slice(0,3-preferred.length));
}
