import {useEffect, useRef} from "react";
import type {Map as LeafletMap} from "leaflet";
import "./locked-pins.css";

export const lockIcon = '<svg aria-hidden="true" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>';

// One shared invitation for the whole layer. It does not receive a place,
// a coordinates lookup, or a handler that could modify the guest's route.
export default function LockedTip({map, href, ru}:{map:LeafletMap; href:string; ru:boolean}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tip = ref.current!;
    const canvas = map.getContainer();
    const link = tip.querySelector("a")!;
    const controller = new AbortController();
    const {signal} = controller;
    let active: HTMLElement | null = null;
    let timer: number;
    function hide() {
      window.clearTimeout(timer);
      active?.setAttribute("aria-expanded","false");
      active = null;
      tip.hidden = true;
    }
    function dismiss() {
      const source = active;
      if (tip.contains(document.activeElement)) source?.focus({preventScroll:true});
      hide();
    }
    function show(marker: HTMLElement) {
      hide();
      active = marker;
      marker.setAttribute("aria-expanded","true");
      tip.querySelector("strong")!.textContent = marker.getAttribute("aria-label");
      tip.hidden = false;
      const frame = canvas.getBoundingClientRect();
      const rect = marker.getBoundingClientRect();
      const x = rect.left - frame.left + rect.width / 2;
      const y = rect.top - frame.top;
      // Clamp against the visible map, including small phones with a sheet.
      const left = Math.min(x - tip.offsetWidth / 2, frame.width - tip.offsetWidth - 8);
      const top = y >= tip.offsetHeight + 12 ? y - tip.offsetHeight - 4 : y + rect.height + 4;
      tip.style.left = Math.max(8,left) + "px";
      tip.style.top = Math.max(8,Math.min(top,frame.height - tip.offsetHeight - 8)) + "px";
    }
    function leave() {
      if (active === document.activeElement || tip.contains(document.activeElement)) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(hide, 240);
    }
    function pin(event: Event) {
      return event.target instanceof Element ? event.target.closest<HTMLElement>(".km-locked-pin") : null;
    }
    canvas.addEventListener("pointerover", e => {
      const marker = pin(e);
      if (marker && e.pointerType === "mouse" && !tip.contains(document.activeElement)) show(marker);
    }, {signal});
    canvas.addEventListener("pointerout", e => {
      if (e.pointerType === "mouse" && pin(e) === active) leave();
    }, {signal});
    canvas.addEventListener("click", e => {
      const marker = pin(e);
      if (marker) show(marker);
    }, {signal});
    canvas.addEventListener("focusin", e => {
      const marker = pin(e);
      if (marker) show(marker);
    }, {signal});
    function outside(e: Event) {
      if (active && !pin(e) && !tip.contains(e.target as Node)) hide();
    }
    tip.addEventListener("pointerenter", () => window.clearTimeout(timer), {signal});
    tip.addEventListener("pointerleave", leave, {signal});
    tip.querySelector("button")!.addEventListener("click", dismiss, {signal});
    document.addEventListener("pointerdown", outside, {signal, capture:true});
    document.addEventListener("focusin", outside, {signal});
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && active) dismiss();
      const marker = pin(e);
      if (marker && (e.key === "Enter" || e.key === " " || (e.key === "Tab" && !e.shiftKey && active))) {
        e.preventDefault();
        show(marker);
        link.focus({preventScroll:true});
      }
    }, {signal, capture:true});
    map.on("movestart resize",hide);
    return () => {
      controller.abort();
      map.off("movestart resize",hide);
      hide();
    };
  }, [map, href]);

  return <div ref={ref} className="km-locked-tip" role="dialog" aria-labelledby="km-lock-title" hidden>
    <strong id="km-lock-title"/>
    <p>{ru ? "Расположение примерное. Войдите по почте, чтобы узнать, что здесь, и добавить остановки в маршрут."
      : "Approximate location. Sign in by email to see what’s here and add stops to your route."}</p>
    <a href={href}>{ru ? "Открыть бесплатно на год" : "Unlock a free year"} →</a>
    <button type="button" aria-label={ru ? "Закрыть" : "Close"}>×</button>
  </div>;
}
