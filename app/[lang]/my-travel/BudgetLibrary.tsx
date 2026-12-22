"use client";

import {useState} from "react";
import {assigned} from "@/lib/trip-budget/engine";
import {readLocalTrips,writeLocalTrips,type LocalEstimate} from "./local-trips";
import ShareLink from "../shared-trip/ShareLink";
import "./budget-library.css";

export default function BudgetLibrary({owner,lang,rows}:{owner:string;lang:"ru" | "en" | "it" | "fr";rows:LocalEstimate[]}){
  const [error,warn]=useState(false);
  const ru=lang==="ru";
  function remove(row:LocalEstimate){
    if(!confirm(ru?"Удалить сохранённый расчёт из этого браузера?":lang === "fr" ? "Supprimer ce budget de ce navigateur ?" : lang === "it" ? "Vuoi eliminare questa stima dal browser?" : "Delete this estimate from this browser?"))return;
    const data=readLocalTrips(owner);
    if(!data)return warn(true);
    const index=data.estimates.findIndex(item=>item.id===row.id&&item.revision===row.revision);
    if(index===-1)return warn(true);
    data.estimates.splice(index,1);
    warn(!writeLocalTrips(owner,data));
  }
  if(!rows.length)return null;
  return <section id="estimates" className="mt-budgets">
    <h2>{ru?"Мои расчёты":lang === "fr" ? "Mes budgets" : lang === "it" ? "Le mie stime" : "My estimates"}</h2>
    <p>{ru?"Суммы на момент сохранения. Откройте расчёт на карте, чтобы проверить актуальные тарифы и скачать PDF.":lang === "fr" ? "Les montants correspondent au budget enregistré. Ouvrez-le sur la carte pour vérifier les tarifs actuels et télécharger le PDF." : lang === "it" ? "Gli importi corrispondono alla stima salvata. Aprila sulla mappa per verificare le tariffe aggiornate e scaricare il PDF." : "Amounts reflect the saved estimate. Open it on the map to check current rates and download a PDF."}</p>
    {error&&<p role="alert">{ru?"Не удалось удалить расчёт. Проверьте доступ к данным сайта и обновите страницу.":lang === "fr" ? "Suppression impossible. Vérifiez le stockage du site et actualisez la page." : lang === "it" ? "Impossibile eliminare la stima. Controlla lo spazio disponibile per il sito e ricarica la pagina." : "Couldn’t delete this estimate. Check site storage and reload the page."}</p>}
    {rows.map(row=>{
      const {amount,input}=row.snapshot;
      const guided=input.mode==="guided";
      const days=input.daysByNights&&!input.autoNights?Math.max(1,assigned(input)):
        input.start&&input.end?(Date.parse(input.end)-Date.parse(input.start))/86_400_000+1:input.days;
      return <div key={row.id}>
        <a href={"/"+lang+"/map?estimate="+row.id}>
          <strong>{(row.title[lang] ?? row.title.en)}</strong>
          <span>{guided?(ru?"Джип-тур":lang === "fr" ? "Circuit en 4×4" : lang === "it" ? "Tour in fuoristrada" : "Jeep tour"):(ru?"Самостоятельно":lang === "fr" ? "En autonomie" : lang === "it" ? "In autonomia" : "Self-drive")} · {row.travelers}{ru?" чел.":lang === "fr" ? row.travelers===1 ? " voyageur" : " voyageurs" : lang === "it" ? row.travelers===1?" viaggiatore":" viaggiatori" : row.travelers===1?" traveller":" travellers"} · {input.start||new Date(row.updated).toLocaleDateString(ru ? "ru" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-GB")} · {" "}
            {guided&&row.travelers>10?(ru?"Цена по запросу":lang === "fr" ? "Prix sur demande" : lang === "it" ? "Prezzo su richiesta" : "Price on request"):amount===null?(ru?"Уточнить стоимость":lang === "fr" ? "Distance à confirmer" : lang === "it" ? "Conferma distanza" : "Confirm distance"):
              amount.toLocaleString(ru ? "ru" : lang === "fr" ? "fr-FR" : lang === "it" ? "it-IT" : "en-US",{maximumFractionDigits:2})+" USD"} →</span>
        </a>
        <ShareLink lang={lang} ids={row.route.ids} guide={row.route.guide} tour={row.route.tour}
          days={days} nights={input.autoNights?undefined:input.stopNights}
          via={input.autoNights?undefined:input.viaNights}/>
        <button type="button" aria-label={(ru?"Удалить ":lang === "fr" ? "Supprimer " : lang === "it" ? "Elimina " : "Delete ")+(row.title[lang] ?? row.title.en)} onClick={()=>remove(row)}>×</button>
      </div>;
    })}
  </section>;
}
