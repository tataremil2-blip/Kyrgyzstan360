import {stopLimit} from "@/lib/travel/route-stops.mjs";
import "./place-quick.css";

// Stay on the current part of the map after a quick add or dismissal.
export type PlaceMode = "details" | "quick" | "browse";

type Props = {
  lang: "ru" | "en";
  name: string;
  count: number;
  last: boolean;
  add: () => void;
  explore: () => void;
  close: () => void;
};

export default function PlaceQuick({lang, name, count, last, add, explore, close}: Props) {
  const ru = lang === "ru";
  const full = count >= stopLimit;
  const action = last ? (ru ? "✓ В маршруте" : "✓ In your route")
    : full ? (ru ? "Лимит остановок · " : "Stop limit · ") + stopLimit
    : ru ? "Добавить в маршрут" : "Add to route";
  return <section className="km-quick" aria-label={name}>
    <button type="button" className="km-quick-name" onClick={explore}>
      <span aria-live="polite">{name}</span>
    </button>
    <button type="button" className="km-close" aria-label={ru ? "Закрыть" : "Close"} onClick={close}>×</button>
    <button type="button" className="km-primary" disabled={last || full} onClick={add}>{action}</button>
    <button type="button" className="km-soft" onClick={explore}>{ru ? "Изучить" : "Explore"}</button>
  </section>;
}
