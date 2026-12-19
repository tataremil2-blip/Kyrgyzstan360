import type {ActiveCatalog} from "./active-catalog";

export type Collection=keyof ActiveCatalog["city"];
export const collectionTitle={
  sights:{ru:"Интересные места в Бишкеке",en:"Places to visit in Bishkek"},
  bars:{ru:"Бары в Бишкеке",en:"Bars in Bishkek"},
};
export function collectionOf(id:string,city:ActiveCatalog["city"]):Collection|null{
  return city.sights.includes(id)?"sights":city.bars.includes(id)?"bars":null;
}
type Props={catalog:ActiveCatalog;group:Collection;lang:"ru"|"en";choose:(id:string)=>void;switchTo:(group:Collection)=>void};
export default function BishkekList({catalog,group,lang,choose,switchTo}:Props){
  const {city,details,points:tourPoints}=catalog;
  const other=group==="bars"?"sights":"bars";
  return <div className="km-city-list">
    {city[group].map((id,i)=><button key={id} className="km-city-row" onClick={()=>choose(id)}>
      <span className="km-number" aria-hidden="true">{i+1}</span>
      <span>{tourPoints[id][lang]}<small>{details[id as keyof typeof details].pin[lang]}</small></span>
    </button>)}
    <button className="km-soft" onClick={()=>switchTo(other)}>{collectionTitle[other][lang]}</button>
    <button className="km-city-home" onClick={()=>choose("bishkek")}>{lang==="ru"?"К карточке Бишкека":"Back to Bishkek"}</button>
  </div>
}
