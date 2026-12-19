"use client";

import Image from "next/image";
import {useRef} from "react";

const snapshot = "/kyrgyzmap-full.png";

export default function MapSnapshot({ru, count}: {ru:boolean; count:number}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = ru ? "Снимок полной карты" : "Full map snapshot";
  const enlarge = ru ? "Открыть в полном размере" : "Open full size";
  return <>
    <a href={snapshot} target="_blank" rel="noopener" className="mt-snapshot-link" aria-haspopup="dialog"
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        dialog.current.showModal();
      }}>
      {ru ? "Посмотреть снимок полной карты" : "View a snapshot of the full map"} <span aria-hidden="true">→</span>
    </a>
    <dialog ref={dialog} className="mt-snapshot" aria-labelledby="mt-snapshot-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <div className="mt-snapshot-head">
          <h2 id="mt-snapshot-title">{title}</h2>
          <button type="button" onClick={()=>dialog.current?.close()} aria-label={ru?"Закрыть":"Close"}>×</button>
        </div>
        <a href={snapshot} target="_blank" rel="noopener">
          <Image src={snapshot} unoptimized width={1520} height={870}
            alt={ru ? "KyrgyzMap со всеми метками мест" : "KyrgyzMap with all place markers"} />
          {enlarge} <span aria-hidden="true">↗</span>
        </a>
        <p>{ru ? "В полной версии можно открыть любую из "+count+" меток и добавить место в маршрут."
          : "With full access, open any of the "+count+" pins and add that place to your route."}</p>
        <a className="mt-snapshot-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors · geoBoundaries</a>
      </div>
    </dialog>
  </>;
}
