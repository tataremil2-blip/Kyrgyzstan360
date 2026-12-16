import catalog from "../trip-pdf/catalog.json";
import city from "./bishkek.json";

// Preserve the guest KyrgyzMap driving branches, especially at the two border crossings.
// Other stops are ranked by geographic proximity, not estimated driving time.
const branches:Record<string,string[]>={
  almaty:["korday-border","charyn-canyon","lower-kolsai"],
  "korday-border":["bishkek","alaarcha","burana"],
  "charyn-canyon":["lower-kolsai","kaindy","kegen-border"],
  "lower-kolsai":["kaindy","kegen-border","charyn-canyon"],
  kaindy:["lower-kolsai","kegen-border","charyn-canyon"],
  "kegen-border":["karakol","jyrgalan","issyk-kul-hot-springs"],
  manas:["burana","too-ashuu-pass","chong-kemin"],
  bishkek:["burana","too-ashuu-pass","chong-kemin"],
  burana:["chong-kemin","kegeti-gorge","kegeti-waterfall"],
  "too-ashuu-pass":["manas-ordo","sarychelek","arslanbob"],
  "manas-ordo":["sarychelek","arslanbob"],
  "chong-kemin":["konorchek-access","cholpon-ata","kochkor"],
  sarychelek:["arslanbob","padysha-ata-mausoleum"],
  karakol:["seven-bulls","altyn-arashan","jyrgalan"],
  naryn:["salkyn-tor","at-bashy","eki-naryn"],
  "kel-suu":["naryn","at-bashy","tashrabat"],
};
const skip=["manas","ratsek-hut","enilchek-hot-adit","kuturma-pass","kol-tor-kegeti","song-kol-waterfall"];
const inTown=[...city.sights,...city.bars];
const kazakhstan=["almaty","charyn-canyon","kaindy","lower-kolsai","korday-border","kegen-border"];
const points:Record<string,{lat:number;lng:number}>=catalog.points;

export function nextStops(ids:readonly string[]):string[]{
  const last=ids.at(-1);
  if(!last||!Object.hasOwn(points,last)||ids.length>=24)return [];
  const origin=points[last];
  const excluded=new Set([...ids,...skip]);
  const picks=(branches[last]??[]).filter(id=>Object.hasOwn(points,id)&&!excluded.has(id));
  if(picks.length===3)return picks;
  const scale=Math.cos(origin.lat*Math.PI/180);
  const proximity=(id:string)=>Math.hypot(points[id].lat-origin.lat,(points[id].lng-origin.lng)*scale);
  const nearby=Object.keys(points).filter(id=>!excluded.has(id)&&!picks.includes(id)
    &&(!inTown.includes(id)||inTown.includes(last))
    &&(!kazakhstan.includes(id)||kazakhstan.includes(last)));
  nearby.sort((a,b)=>proximity(a)-proximity(b));
  return [...picks,...nearby].slice(0,3);
}
