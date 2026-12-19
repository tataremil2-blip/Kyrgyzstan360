"use client";

import {useEffect,useState} from "react";
import type {BudgetSummary} from "@/lib/trip-budget/types";
import "./budget-library.css";

async function request(owner:string,item?:BudgetSummary){
  const response=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({action:item?"budget-delete":"budget-list",owner,id:item?.id,revision:item?.revision})});
  if(!response.ok)throw Error();
  return response.json();
}

export default function BudgetLibrary({owner,lang}:{owner:string;lang:"en"|"ru"}){
  const [rows,show]=useState<BudgetSummary[]>([]);
  const [error,warn]=useState(false);
  const [attempt,reload]=useState(0);
  const ru=lang==="ru";
  useEffect(()=>{
    let current=true;
    request(owner).then(items=>{if(current){show(items);warn(false)}}).catch(()=>{if(current)warn(true)});
    return ()=>{current=false};
  },[owner,attempt]);
  async function remove(row:BudgetSummary){
    if(!confirm(ru?"Удалить сохранённый расчёт?":"Delete this saved estimate?"))return;
    try{await request(owner,row);show(list=>list.filter(item=>item.id!==row.id));}
    catch{warn(true)}
  }
  if(!error&&!rows.length)return null;
  return <section id="estimates" className="mt-budgets">
    <h2>{ru?"Мои расчёты":"My estimates"}</h2>
    {error&&<p role="alert">{ru?"Не удалось обновить список.":"Couldn’t refresh your list."} <button onClick={()=>reload(n=>n+1)}>{ru?"Повторить":"Retry"}</button></p>}
    {rows.map(row=><div key={row.id}>
      <a href={"/"+lang+"/map?estimate="+row.id}>
        <strong>{row.title[lang]}</strong>
        <span>{row.guided?(ru?"Джип-тур":"Jeep tour"):(ru?"Самостоятельно":"Self-drive")} · {row.travelers}{ru?" чел.":row.travelers===1?" traveller":" travellers"} · {row.start??new Date(row.updated).toLocaleDateString(ru?"ru":"en-GB")} · {" "}
          {row.stale?(ru?"Новые тарифы · Пересчитать":"New rates · Recalculate"):row.guided && row.travelers>10?(ru?"Цена по запросу":"Price on request"):row.amount===null?(ru?"Уточнить стоимость":"Confirm distance"):
            row.amount.toLocaleString(ru?"ru":"en-US",{maximumFractionDigits:2})+" USD"} →</span>
      </a>
      <button type="button" aria-label={(ru?"Удалить ":"Delete ")+row.title[lang]} onClick={()=>remove(row)}>×</button>
    </div>)}
  </section>;
}
