"use client";

import Image from "next/image";
import {useRef} from "react";

const snapshot = "/kyrgyzmap-full.png";

export default function MapSnapshot({lang, count}: {lang:"ru"|"en"|"it" | "fr"; count:number}) {
  const ru = lang === "ru";
  const dialog = useRef<HTMLDialogElement>(null);
  const title = ru ? "Снимок полной карты" : lang === "fr" ? "Aperçu de la carte complète" : lang === "it" ? "Anteprima della mappa completa" : "Full map snapshot";
  const enlarge = ru ? "Открыть в полном размере" : lang === "fr" ? "Agrandir" : lang === "it" ? "Apri a dimensione intera" : "Open full size";
  return <>
    <a href={snapshot} target="_blank" rel="noopener" className="mt-snapshot-link" aria-haspopup="dialog"
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
        event.preventDefault();
        dialog.current.showModal();
      }}>
      {ru ? "Посмотреть снимок полной карты" : lang === "fr" ? "Voir un aperçu de la carte complète" : lang === "it" ? "Vedi un’anteprima della mappa completa" : "View a snapshot of the full map"} <span aria-hidden="true">→</span>
    </a>
    <dialog ref={dialog} className="mt-snapshot" aria-labelledby="mt-snapshot-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <div className="mt-snapshot-head">
          <h2 id="mt-snapshot-title">{title}</h2>
          <button type="button" onClick={()=>dialog.current?.close()} aria-label={ru?"Закрыть":lang === "fr" ? "Fermer" : lang === "it" ? "Chiudi" : "Close"}>×</button>
        </div>
        <a href={snapshot} target="_blank" rel="noopener">
          <Image src={snapshot} unoptimized width={1520} height={870}
            alt={ru ? "KyrgyzMap со всеми метками мест" : lang === "fr" ? "KyrgyzMap avec tous les lieux" : lang === "it" ? "KyrgyzMap con tutti i luoghi segnalati" : "KyrgyzMap with all place markers"} />
          {enlarge} <span aria-hidden="true">↗</span>
        </a>
        <p>{ru ? "В полной версии можно открыть любую из "+count+" меток и добавить место в маршрут."
          : lang === "fr" ? "L’accès complet permet de consulter les " + count + " lieux et de les ajouter à votre itinéraire." : lang === "it" ? "Con l’accesso completo puoi aprire ciascuno dei "+count+" luoghi e aggiungerlo al tuo itinerario." : "With full access, open any of the "+count+" pins and add that place to your route."}</p>
        <a className="mt-snapshot-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors · geoBoundaries</a>
      </div>
    </dialog>
  </>;
}
