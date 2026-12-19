import {guideBookProduct} from "../guide-book/product";

type Tab = "tours"|"trip";
export const routesTitle = {ru:"Готовые маршруты",en:"Curated routes"};

export function RouteStartHint({lang}:{lang:"ru"|"en"}) {
  return <p>{lang==="ru"
    ? "Укажи точку на карте, с которой ты хочешь начать свой маршрут."
    : "Choose where you want to start your route on the map."}</p>;
}

export default function MapDock({lang,active,open,count,onPurchase}:{
  lang:"ru"|"en";active:string|null;open:(tab:Tab)=>void;count:number;onPurchase?:()=>void;
}) {
  const ru=lang==="ru";
  const names={tours:routesTitle[lang],trip:ru?"Мой маршрут":"My route"};
  return <nav className="km-dock route-dock" aria-label={ru?"Планирование поездки":"Plan your trip"}>
    {(["tours","trip"] as const).map(target=><button key={target}
      className={active===target?"km-main":""} aria-pressed={active===target} onClick={()=>open(target)}>
      {names[target]}{target==="trip" && count>0 && <b>{count}</b>}
    </button>)}
    {onPurchase && <button className="km-primary" aria-pressed={active==="access"} onClick={onPurchase}>
      <span>{ru?"Купить полную версию":"Buy full access"}</span>
      <small>{ru?guideBookProduct.priceRu:guideBookProduct.price} ({guideBookProduct.usd})</small>
    </button>}
  </nav>;
}
