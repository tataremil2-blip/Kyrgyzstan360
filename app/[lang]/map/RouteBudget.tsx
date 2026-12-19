"use client";

import {useEffect, useRef, useState} from "react";
import {useRouter} from "next/navigation";
import type {BudgetInput, BudgetRoute, Estimate, SavedBudget} from "@/lib/trip-budget/types";
import TripBudget from "./TripBudget";
import "./budget-actions.css";

type Draft = {ids:string[];input:BudgetInput;saved?:SavedBudget};
export type BudgetCache = Record<string,Draft>;
type Props = {
  lang:"ru"|"en"; owner?:string; route:BudgetRoute; name:(id:string)=>string;
  days?:{ids:string[]}[]; source?:SavedBudget; resume?:boolean; login?:string;
  drafts:BudgetCache; remember:(key:string,draft:Draft)=>void;
};
const slot = (route:BudgetRoute)=>route.tour?"tour-"+route.tour:route.guide?"guide-"+route.guide:"custom";

// The programme already determines each overnight. Keep consecutive stays
// together and distinguish separate visits to the same town in a loop.
export function scheduleFor(ids:string[],days?:{ids:string[]}[]):BudgetInput {
  if(!days?.length) {
    if(ids.join()==="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek")
      return {days:8,stopNights:[0,0,1,0,0,1,0,1,1,0,0,0]};
    return {};
  }
  let index=-1;
  const stopNights=ids.map(()=>0);
  days.forEach((day,i)=>{
    day.ids.forEach(id=>{if(ids[index]!==id)index++});
    if(i<days.length-1 && index>=0 && index<ids.length)stopNights[index]++;
  });
  return {days:days.length,stopNights};
}

export default function RouteBudget({lang,owner,route,name,days,source,resume,login,drafts,remember}:Props) {
  const ru=lang==="ru";
  const t=(en:string,ruText:string)=>ru?ruText:en;
  const key=slot(route);
  const router=useRouter();
  const draft=drafts[key];
  const saved=draft ? draft.saved : source && slot(source.route)===key ? source : undefined;
  const initial=draft || saved ? {
    input:draft?.input ?? saved!.snapshot.input, version:saved?.snapshot.version??"",amount:saved?.snapshot.amount??null
  } : {input:scheduleFor(route.ids,days),version:"",amount:null};
  const root=useRef<HTMLDivElement>(null);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState({route:"",message:"",link:""});
  const signature=route.ids.join();
  const {message,link}=notice.route===signature?notice:{message:"",link:""};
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

  if(!owner)return <a className="budget-login" href={"/"+lang+"/my-travel?next="+encodeURIComponent(login+"&tool=budget")}>
    <span>{t("Calculate your trip cost","Рассчитать стоимость поездки")}<small>{t("Free with email sign-in","Бесплатно после входа по почте")}</small></span>
    <span aria-hidden="true">→</span>
  </a>;

  function tell(message:string,link=""){setNotice({route:signature,message,link});}
  function options(input:BudgetInput,estimate:Estimate){
    const guided=input.mode==="guided";
    const amount=guided?estimate.guided:estimate.budget;
    async function act(action:"save"|"copy"|"share"|"rent"|"assist"|"private"|"book"){
      if(busy)return;
      tell("");setBusy(true);
      try {
        const share=action==="share";
        const existing=action!=="copy" && !share && saved?.id;
        const result=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({action:share?"budget-share":"budget-save",owner,route,input,amount,version:estimate.rates.version,
            ...(existing?{id:saved.id,revision:saved.revision}:{})})});
        if(!result.ok){
          tell(result.status===409?t("Changed on another device. Save a copy.","Маршрут изменён на другом устройстве. Сохраните копию."):
            result.status===422?t("30 estimates saved. Remove one in My account.","Сохранено 30 расчётов. Удалите один в кабинете."):
            result.status===412?t("The price changed. Recalculate before saving.","Цена изменилась. Пересчитайте перед сохранением."):
            result.status===401||result.status===403?t("Sign in again.","Войдите снова."):
            t("Could not save. Please try again.","Не удалось сохранить. Попробуйте ещё раз."));
          return;
        }
        const data=await result.json();
        if(share){
          const url=location.origin+"/"+lang+"/map?shared="+data.token;
          try{await navigator.clipboard.writeText(url);tell(t("Link copied.","Ссылка скопирована."),url);}
          catch{tell(t("Copy this link.","Скопируйте ссылку."),url);}
        }else{
          remember(key,{ids:route.ids,input,saved:data});
          if(action==="save" || action==="copy"){
            tell(action==="copy"?t("Editing your new copy.","Теперь вы редактируете копию."):t("Saved to My account.","Сохранено в личном кабинете."));
          }else{
            router.push("/"+lang+"/plan-your-trip?estimate="+data.id+"&intent="+action);
          }
        }
      }catch{tell(t("Connection lost. Please try again.","Проверьте связь и повторите попытку."));}
      finally{setBusy(false);}
    }
    return <div className="budget-actions">
      <div className="budget-manage">
        <button type="button" disabled={busy} onClick={()=>act("save")}>{saved?.id?t("Update","Обновить"):t("Save trip","Сохранить")}</button>
        {saved?.id&&<button type="button" disabled={busy} onClick={()=>act("copy")}>{t("Save a copy","Создать копию")}</button>}
        <button type="button" disabled={busy} onClick={()=>act("share")}>{t("Share","Поделиться")}</button>
      </div>
      {message&&<p role="status">{message} <a href={"/"+lang+"/my-travel#estimates"}>{t("My estimates","Мои расчёты")} →</a></p>}
      {link&&<label>{t("Read-only copy with dates and prices. Sign-in required. Valid for 30 days.","Копия с датами и ценами. Для просмотра нужен вход. Ссылка действует 30 дней.")}
        <input readOnly value={link} onFocus={e=>e.target.select()}/></label>}
      <button className="km-primary" type="button" disabled={busy} onClick={()=>act(guided?"private":"rent")}>
        {guided?t("Request a private tour","Запросить индивидуальный тур"):t("Rent a car","Арендовать автомобиль")} →</button>
      <button className="km-soft" type="button" disabled={busy} onClick={()=>act(guided?"book":"assist")}>
        {guided?t("Book this adventure","Забронировать тур"):t("Request assistance","Попросить помощи")}</button>
      <small>{t("We’ll save this estimate for you to review before sending.","Сохраним расчёт и покажем заявку до отправки.")}</small>
    </div>;
  }

  return <div ref={root} className="route-budget">
    <TripBudget key={key} lang={lang} owner={owner} route={route}
      name={id=>id==="issyk-kul-hot-springs"?t("Ak-Suu area · ","Район Ак-Суу · ")+name(id):name(id)} initial={initial}
      initialIds={draft?.ids??saved?.route.ids} onInput={(trip,input)=>{tell("");remember(key,{ids:trip.ids,input,saved});}}>
      {options}
    </TripBudget>
  </div>;
}
