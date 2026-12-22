type Tab = "tours"|"trip";
export const routesTitle = {ru:"Готовые маршруты",en:"Curated routes", it: "Itinerari consigliati", fr: "Itinéraires proposés"};

export function RouteStartHint({lang}:{lang:"ru" | "en" | "it" | "fr"}) {
  return <p>{lang==="ru"
    ? "Укажи точку на карте, с которой ты хочешь начать свой маршрут."
    : lang === "fr" ? "Choisissez votre point de départ sur la carte." : lang === "it" ? "Scegli sulla mappa il punto di partenza del tuo itinerario." : "Choose where you want to start your route on the map."}</p>;
}

export default function MapDock({lang,active,open,count,onAccess}:{
  lang:"ru" | "en" | "it" | "fr";active:string|null;open:(tab:Tab)=>void;count:number;onAccess?:()=>void;
}) {
  const ru=lang==="ru";
  const names={tours:routesTitle[lang],trip:ru?"Мой маршрут":lang === "fr" ? "Mon itinéraire" : lang === "it" ? "Il mio itinerario" : "My route"};
  return <nav className="km-dock route-dock" aria-label={ru?"Планирование поездки":lang === "fr" ? "Préparer mon voyage" : lang === "it" ? "Pianifica il viaggio" : "Plan your trip"}>
    {(["tours","trip"] as const).map(target=><button key={target}
      className={active===target?"km-main":""} aria-pressed={active===target} onClick={()=>open(target)}>
      {names[target]}{target==="trip" && count>0 && <b>{count}</b>}
    </button>)}
    {onAccess && <button className="km-primary" aria-pressed={active==="access"} onClick={onAccess}>
      <span>{ru?"Полная карта":lang === "fr" ? "Carte complète" : lang === "it" ? "Mappa completa" : "Full map"}</span>
    </button>}
  </nav>;
}
