type Tab = "places"|"tours"|"trip";

export default function MapDock({lang,active,open,count}:{
  lang:"ru"|"en";active:string|null;open:(tab:Tab)=>void;count:number;
}) {
  const ru=lang==="ru";
  const names=ru
    ? {places:"Поиск",tours:"Готовые маршруты",trip:"Мой маршрут"}
    : {places:"Search",tours:"Ready-made routes",trip:"My route"};
  return <nav className="km-dock route-dock" aria-label={ru?"Планирование поездки":"Plan your trip"}>
    {(["places","tours","trip"] as const).map(target=><button key={target}
      className={active===target?"km-main":""} aria-pressed={active===target} onClick={()=>open(target)}>
      {names[target]}{target==="trip" && count>0 && <b>{count}</b>}
    </button>)}
  </nav>;
}
