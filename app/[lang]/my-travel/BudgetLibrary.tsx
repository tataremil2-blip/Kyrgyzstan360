"use client";

import {useState} from "react";
import {assigned} from "@/lib/trip-budget/engine";
import {readLocalTrips,writeLocalTrips,type LocalEstimate} from "./local-trips";
import ShareLink from "../shared-trip/ShareLink";
import "./budget-library.css";

export default function BudgetLibrary({owner,lang,rows}:{owner:string;lang:"en"|"ru";rows:LocalEstimate[]}){
  const [error,warn]=useState(false);
  const ru=lang==="ru";
  function remove(row:LocalEstimate){
    if(!confirm(ru?"Удалить сохранённый расчёт из этого браузера?":"Delete this estimate from this browser?"))return;
    const data=readLocalTrips(owner);
    if(!data)return warn(true);
    const index=data.estimates.findIndex(item=>item.id===row.id&&item.revision===row.revision);
    if(index===-1)return warn(true);
    data.estimates.splice(index,1);
    warn(!writeLocalTrips(owner,data));
  }
  if(!rows.length)return null;
  return <section id="estimates" className="mt-budgets">
    <h2>{ru?"Мои расчёты":"My estimates"}</h2>
    <p>{ru?"Суммы на момент сохранения. Откройте расчёт на карте, чтобы проверить актуальные тарифы и скачать PDF.":"Amounts reflect the saved estimate. Open it on the map to check current rates and download a PDF."}</p>
    {error&&<p role="alert">{ru?"Не удалось удалить расчёт. Проверьте доступ к данным сайта и обновите страницу.":"Couldn’t delete this estimate. Check site storage and reload the page."}</p>}
    {rows.map(row=>{
      const {amount,input}=row.snapshot;
      const guided=input.mode==="guided";
      const days=input.daysByNights&&!input.autoNights?Math.max(1,assigned(input)):
        input.start&&input.end?(Date.parse(input.end)-Date.parse(input.start))/86_400_000+1:input.days;
      return <div key={row.id}>
        <a href={"/"+lang+"/map?estimate="+row.id}>
          <strong>{row.title[lang]}</strong>
          <span>{guided?(ru?"Джип-тур":"Jeep tour"):(ru?"Самостоятельно":"Self-drive")} · {row.travelers}{ru?" чел.":row.travelers===1?" traveller":" travellers"} · {input.start||new Date(row.updated).toLocaleDateString(ru?"ru":"en-GB")} · {" "}
            {guided&&row.travelers>10?(ru?"Цена по запросу":"Price on request"):amount===null?(ru?"Уточнить стоимость":"Confirm distance"):
              amount.toLocaleString(ru?"ru":"en-US",{maximumFractionDigits:2})+" USD"} →</span>
        </a>
        <ShareLink lang={lang} ids={row.route.ids} guide={row.route.guide} tour={row.route.tour}
          days={days} nights={input.autoNights?undefined:input.stopNights}
          via={input.autoNights?undefined:input.viaNights}/>
        <button type="button" aria-label={(ru?"Удалить ":"Delete ")+row.title[lang]} onClick={()=>remove(row)}>×</button>
      </div>;
    })}
  </section>;
}
