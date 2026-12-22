import {stopLimit} from "@/lib/travel/route-stops.mjs";
import "./place-quick.css";

// Stay on the current part of the map after a quick add or dismissal.
export type PlaceMode = "details" | "quick" | "browse";

export type Insertion = {between:number; append:()=>void};

export function AddOnWay({lang,add,insertion}:{lang:"ru" | "en" | "it"; add:()=>void; insertion:Insertion}) {
  const {between,append} = insertion;
  const ru = lang === "ru";
  return <div className="km-on-way">
    <button type="button" className="km-primary" onClick={add}>
      {ru?"Добавить по пути":lang === "it" ? "Aggiungi lungo il percorso" : "Add on the way"}
      <span>{ru?"Между точками ":lang === "it" ? "Tra le tappe " : "Between stops "}{between}{ru?" и ":lang === "it" ? " e " : " and "}{between+1}</span>
    </button>
    <button type="button" className="km-soft" onClick={append}>{ru?"В конец":lang === "it" ? "Alla fine" : "At end"}</button>
  </div>;
}

type Props = {
  insertion?: Insertion;
  lang: "ru" | "en" | "it";
  name: string;
  count: number;
  last: boolean;
  add: () => void;
  explore: () => void;
  close: () => void;
};

export default function PlaceQuick({lang, name, count, last, add, explore, close, insertion}: Props) {
  const ru = lang === "ru";
  const full = count >= stopLimit;
  const action = last ? (ru ? "✓ В маршруте" : lang === "it" ? "✓ Nell’itinerario" : "✓ In your route")
    : full ? (ru ? "Лимит остановок · " : lang === "it" ? "Limite di tappe · " : "Stop limit · ") + stopLimit
    : ru ? "Добавить в маршрут" : lang === "it" ? "Aggiungi all’itinerario" : "Add to route";
  return <section className="km-quick" aria-label={name}>
    <button type="button" className="km-quick-name" onClick={explore}>
      <span aria-live="polite">{name}</span>
    </button>
    <button type="button" className="km-close" aria-label={ru ? "Закрыть" : lang === "it" ? "Chiudi" : "Close"} onClick={close}>×</button>
    {insertion && !last && !full ? <AddOnWay lang={lang} add={add} insertion={insertion}/> :
      <button type="button" className="km-primary" disabled={last || full} onClick={add}>{action}</button>}
    <button type="button" className="km-soft" onClick={explore}>{ru ? "Изучить" : lang === "it" ? "Esplora" : "Explore"}</button>
  </section>;
}
