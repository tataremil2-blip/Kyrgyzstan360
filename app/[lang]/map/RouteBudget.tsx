"use client";

import {useEffect, useRef, useState} from "react";
import {useRouter} from "next/navigation";
import type {BudgetInput, BudgetRoute, Estimate, EstimateSnapshot, SavedBudget, StayDay} from "@/lib/trip-budget/types";
import {tourBudgetDefaults} from "@/lib/trip-budget/schedule";
import TripBudget from "./TripBudget";
import {readLocalTrips,writeLocalTrips,localTripId,type LocalEstimate} from "../my-travel/local-trips";
import "./budget-actions.css";

type Draft = {ids:string[];input:BudgetInput;saved?:SavedBudget};
export type BudgetCache = Record<string,Draft>;
type Props = {
  lang:"ru"|"en"; owner:string; route:BudgetRoute; name:(id:string,locale:"ru"|"en")=>string;
  days?:StayDay[]; source?:SavedBudget; resume?:boolean;
  drafts:BudgetCache; remember:(key:string,draft:Draft)=>void;
  busy:boolean;download:(snapshot:EstimateSnapshot)=>Promise<void>;
  onExport?:(snapshot:EstimateSnapshot|null|undefined)=>void;
};
const slot = (route:BudgetRoute)=>route.tour?"tour-"+route.tour:route.guide?"guide-"+route.guide:"custom";

export default function RouteBudget({lang,owner,route,name,days,source,resume,drafts,remember,onExport,busy,download}:Props) {
  const ru=lang==="ru";
  const t=(en:string,ruText:string)=>ru?ruText:en;
  const key=slot(route);
  const router=useRouter();
  const draft=drafts[key];
  const saved=draft ? draft.saved : source && slot(source.route)===key ? source : undefined;
  const initial=draft || saved ? {
    input:draft?.input ?? saved!.snapshot.input, version:saved?.snapshot.version??"",amount:saved?.snapshot.amount??null
  } : {input:days?.length?tourBudgetDefaults(route.tour,route.ids,days):{},version:"",amount:null};
  const root=useRef<HTMLDivElement>(null);
  const [notice,setNotice]=useState({route:"",message:""});
  const signature=route.ids.join();
  const message=notice.route===signature?notice.message:"";
  // The map sheet unmounts when a marker is inspected. Retain programme
  // defaults even if the traveller hasn't edited any fields yet.
  useEffect(()=>{
    if(owner && !draft && (saved || initial.input.days))
      remember(key,{ids:saved?.route.ids??route.ids,input:initial.input,saved});
  },[owner,draft,saved,key,route.ids,initial.input,remember]);
  useEffect(()=>{
    if(!resume)return;
    const panel=root.current?.querySelector<HTMLDetailsElement>(".km-budget");
    if(panel){panel.open=true;panel.closest(".trip-budget")?.scrollIntoView({block:"nearest"});}
  },[resume]);

  function tell(message:string){setNotice({route:signature,message});}
  function options(input:BudgetInput,estimate:Estimate){
    const guided=input.mode==="guided";
    const onRequest=guided && estimate.guidedCars===null;
    const amount=guided?estimate.guided:estimate.budget;
    const snapshot={input,amount,version:estimate.rates.version};
    function act(action:"save"|"copy"|"rent"|"assist"|"private"|"book"){
      if(busy)return;
      if(action!=="save" && action!=="copy"){
        const request=action==="rent"?t("Car rental for my route","Аренда автомобиля для моего маршрута"):
          action==="assist"?t("Help planning a self-drive trip","Помощь с самостоятельной поездкой"):
          t("Guided 4×4 tour","Джип-тур с гидом");
        router.push("/"+lang+"/plan-your-trip?trip="+encodeURIComponent(request));
        return;
      }
      const storageError=t("Could not save in this browser. Download a PDF or allow site storage.",
        "Браузер не сохранил расчёт. Скачайте PDF или разрешите хранение данных сайта.");
      const local=readLocalTrips(owner);
      if(!local)return tell(storageError);
      const existing=action==="save"&&saved;
      if(existing&&local.estimates.find(e=>e.id===existing.id)?.revision!==existing.revision){
        return tell(t("The estimate changed in another tab. Save a copy.","Смета изменилась в другой вкладке. Сохраните копию."));
      }
      if(!existing&&local.estimates.length>=30){
        return tell(t("30 estimates saved. Remove one in My account.","Сохранено 30 расчётов. Удалите один в кабинете."));
      }
      const title=(locale:"ru"|"en")=>{
        const ids=route.ids;
        return (ids.length>3?[ids[0],ids[Math.floor(ids.length/2)],ids[ids.length-1]]:ids)
          .map(id=>name(id,locale)).join(" → ");
      };
      const data:LocalEstimate={
        id:existing?existing.id:localTripId(),revision:existing?existing.revision+1:1,updated:Date.now(),
        title:{ru:title("ru"),en:title("en")},travelers:estimate.travelers,route,snapshot,
      };
      local.estimates=[data,...local.estimates.filter(e=>e.id!==data.id)];
      if(!writeLocalTrips(owner,local))return tell(storageError);
      remember(key,{ids:route.ids,input,saved:data});
      tell(t("Estimate saved in this browser.","Расчёт сохранён в этом браузере."));
    }
    return <div className="budget-actions" data-request={onRequest || undefined}>
      <div className="budget-manage">
        <button type="button" disabled={busy} onClick={()=>act("save")}>{saved?.id?t("Update","Обновить"):t("Save trip","Сохранить")}</button>
        {saved?.id&&<button type="button" disabled={busy} onClick={()=>act("copy")}>{t("Save a copy","Создать копию")}</button>}
        <button type="button" disabled={busy} onClick={()=>void download(snapshot)}>{busy?t("Preparing…","Готовим…"):amount===null?t("PDF with available costs","PDF с неполной сметой"):t("PDF with costs","PDF со сметой")}</button>
      </div>
      {message&&<p role="status">{message} <a href={"/"+lang+"/my-travel#estimates"}>{t("My estimates","Мои расчёты")} →</a></p>}
      <button className="km-primary" type="button" disabled={busy} onClick={()=>act(guided?"private":"rent")}>
        {onRequest?t("Request a jeep tour quote","Запросить стоимость джип-тура"):
          guided?t("Request a private jeep tour","Запросить индивидуальный джип-тур"):t("Rent a car","Арендовать автомобиль")} →</button>
      {!onRequest && <button className="km-soft" type="button" disabled={busy} onClick={()=>act(guided?"book":"assist")}>
        {guided?t("Book this adventure","Забронировать тур"):t("Request assistance","Попросить помощи")}</button>}
      <small>{t("Estimates are saved only in this browser. The inquiry form receives only the service type.","Сметы сохраняются только в этом браузере. В заявку перенесём только тип услуги.")}</small>
    </div>;
  }

  return <div ref={root} className="route-budget">
    <TripBudget key={key} lang={lang} owner={owner} route={route} onExport={onExport} programme={days}
      name={(id,locale=lang)=>id==="issyk-kul-hot-springs"?(locale==="ru"?"Район Ак-Суу · ":"Ak-Suu area · ")+name(id,locale):name(id,locale)} initial={initial}
      initialIds={draft?.ids??saved?.route.ids} onInput={(trip,input)=>{tell("");remember(key,{ids:trip.ids,input,saved});}}>
      {options}
    </TripBudget>
  </div>;
}
