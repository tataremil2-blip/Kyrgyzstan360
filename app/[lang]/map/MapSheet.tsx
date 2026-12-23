"use client";

import {useEffect, useRef, useState, type PointerEvent, type ReactNode} from "react";
import {watchKeyboardViewport} from "../keyboardViewport";
import "./map-sheet.css";

type Size = "min" | "mid" | "max";
type Props = {
  lang: "ru" | "en" | "it" | "fr";
  label: string;
  className: string;
  children: ReactNode;
  movable?: boolean;
};

export function useMapViewport() {
  useEffect(() => watchKeyboardViewport(document.body,
    ".km input[type=search], .km .trip-budget input, .shared-trip .mt-email input[type=email]", "km"), []);
}

export default function MapSheet({lang, label, className, children, movable=true}: Props) {
  const [size, setSize] = useState<Size>("mid");
  const drag = useRef<{id:number; start:number; side:boolean} | null>(null);
  const moved = useRef(false);
  const ru = lang === "ru";
  const small = size === "min", large = size === "max";
  const restore = ru ? "Вернуть обычный размер" : lang === "fr" ? "Rétablir la taille du volet" : lang === "it" ? "Ripristina dimensioni del pannello" : "Restore panel size";
  const fold = small ? (ru ? "Открыть панель" : lang === "fr" ? "Ouvrir le volet" : lang === "it" ? "Apri pannello" : "Open panel") : (ru ? "Свернуть панель" : lang === "fr" ? "Réduire le volet" : lang === "it" ? "Comprimi pannello" : "Collapse panel");
  const grow = large ? restore : (ru ? "Развернуть панель" : lang === "fr" ? "Agrandir le volet" : lang === "it" ? "Espandi pannello" : "Expand panel");
  function start(e:PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    const side = matchMedia("(orientation:landscape) and (max-height:500px)").matches;
    moved.current = false;
    drag.current = {id:e.pointerId,start:side ? e.clientX : e.clientY,side};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function finish(e:PointerEvent<HTMLButtonElement>) {
    const entry = drag.current;
    if (!entry || entry.id !== e.pointerId) return;
    drag.current = null;
    const distance = (entry.side ? e.clientX : e.clientY) - entry.start;
    if (Math.abs(distance) < 26) return;
    moved.current = true;
    if (distance > 0) setSize(large && distance < 125 ? "mid" : "min");
    else setSize(small && distance > -125 ? "mid" : "max");
  }
  return <aside aria-label={label} className={className} data-sheet={movable?size:undefined}>
    {movable && <div className="km-grip">
      <button type="button" aria-label={fold+" · "+label} aria-expanded={!small} title={fold}
        onPointerDown={start} onPointerUp={finish} onPointerCancel={()=>{drag.current=null}}
        onClick={event=>{
          if (!moved.current || event.detail === 0) setSize(small ? "mid" : "min");
          moved.current = false;
        }}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg>
        <span>{label}</span>
      </button>
      <button type="button" aria-label={grow} title={grow} onClick={()=>setSize(large ? "mid" : "max")}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d={large ? "M3 9h6V3m8 8h-6v6" : "M3 10V3h7m7 7v7h-7"}/></svg>
      </button>
    </div>}
    {children}
  </aside>;
}
