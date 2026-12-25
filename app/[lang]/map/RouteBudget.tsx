"use client";
import {mapAction} from "../map/measurement";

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
  lang:"ru" | "en" | "it" | "fr"; owner:string; route:BudgetRoute; name:(id:string,locale:"ru" | "en" | "it" | "fr")=>string;
  roadKm?:number; days?:StayDay[]; source?:SavedBudget; resume?:boolean; bookTitle?:string;
  drafts:BudgetCache; remember:(key:string,draft:Draft)=>void;
  busy:boolean;download:(snapshot:EstimateSnapshot)=>Promise<void>;
  onExport?:(snapshot:EstimateSnapshot|null|undefined,estimate?:Estimate)=>void;
};
const slot = (route:BudgetRoute)=>route.tour?"tour-"+route.tour:route.guide?"guide-"+route.guide:"custom";

export default function RouteBudget({lang,owner,route,name,roadKm,days,source,resume,bookTitle,drafts,remember,onExport,busy,download}:Props) {
  const t=(en:string,ruText:string, it: string, fr: string)=>lang === "ru" ? ruText : lang === "fr" ? fr : lang === "it" ? it : en;
  const key=slot(route);
  const router=useRouter();
  const draft=drafts[key];
  const saved=draft ? draft.saved : source && slot(source.route)===key ? source : undefined;
  const initial=draft || saved ? {
    input:draft?.input ?? saved!.snapshot.input, version:saved?.snapshot.version??"",amount:saved?.snapshot.amount??null
  } : {input:days?.length?tourBudgetDefaults(route.tour,route.ids,days,!!bookTitle):{},version:"",amount:null};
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
        const request=action==="rent"?t("Car rental for my route","Аренда автомобиля для моего маршрута", "Noleggio auto per il mio itinerario", "Louer une voiture pour mon itinéraire"):
          action==="assist"?t("Help planning a self-drive trip","Помощь с самостоятельной поездкой", "Aiuto per pianificare un viaggio in autonomia", "Préparer un voyage en autonomie avec notre aide"):
          t("Guided 4×4 tour","Джип-тур с гидом", "Tour in 4×4 con guida", "Circuit en 4×4 avec guide");
        const query=bookTitle && route.guide && guided
          ? new URLSearchParams({bookRoute:route.guide,travelers:String(estimate.travelers)})
          : new URLSearchParams({trip:bookTitle?request+" · "+bookTitle:request});
        mapAction("map_request_click");
        router.push("/"+lang+"/plan-your-trip?"+query);
        return;
      }
      const storageError=t("Could not save in this browser. Download a PDF or allow site storage.",
        "Браузер не сохранил расчёт. Скачайте PDF или разрешите хранение данных сайта.", "Impossibile salvare in questo browser. Scarica un PDF o consenti al sito di salvare dati.", "Enregistrement impossible dans ce navigateur. Téléchargez le PDF ou autorisez le stockage des données du site.");
      const local=readLocalTrips(owner);
      if(!local)return tell(storageError);
      const existing=action==="save"&&saved;
      if(existing&&local.estimates.find(e=>e.id===existing.id)?.revision!==existing.revision){
        return tell(t("The estimate changed in another tab. Save a copy.","Смета изменилась в другой вкладке. Сохраните копию.", "La stima è cambiata in un’altra scheda. Salvane una copia.", "Le budget a été modifié dans un autre onglet. Enregistrez une copie."));
      }
      if(!existing&&local.estimates.length>=30){
        return tell(t("30 estimates saved. Remove one in My account.","Сохранено 30 расчётов. Удалите один в кабинете.", "Hai salvato 30 stime. Eliminane una da «Il mio account».", "Vous avez enregistré 30 budgets. Supprimez-en un dans Mon compte."));
      }
      const title=(locale:"ru" | "en" | "it" | "fr")=>{
        const ids=route.ids;
        return (ids.length>3?[ids[0],ids[Math.floor(ids.length/2)],ids[ids.length-1]]:ids)
          .map(id=>name(id,locale)).join(" → ");
      };
      const data:LocalEstimate={
        id:existing?existing.id:localTripId(),revision:existing?existing.revision+1:1,updated:Date.now(),
        title:{ru:title("ru"),en:title("en"),it:title("it"), fr: title("fr")},travelers:estimate.travelers,route,snapshot,
      };
      local.estimates=[data,...local.estimates.filter(e=>e.id!==data.id)];
      if(!writeLocalTrips(owner,local))return tell(storageError);
      mapAction("map_budget_saved",{count:route.ids.length});
      remember(key,{ids:route.ids,input,saved:data});
      tell(t("Estimate saved in this browser.","Расчёт сохранён в этом браузере.", "Stima salvata in questo browser.", "Budget enregistré dans ce navigateur."));
    }
    return <div className="budget-actions" data-request={onRequest || undefined}>
      <div className="budget-manage">
        <button type="button" disabled={busy} onClick={()=>act("save")}>{saved?.id?t("Update","Обновить", "Aggiorna", "Mettre à jour"):t("Save trip","Сохранить", "Salva viaggio", "Enregistrer le voyage")}</button>
        {saved?.id&&<button type="button" disabled={busy} onClick={()=>act("copy")}>{t("Save a copy","Создать копию", "Salva una copia", "Enregistrer une copie")}</button>}
        <button type="button" disabled={busy} onClick={()=>void download(snapshot)}>{busy?t("Preparing…","Готовим…", "Preparazione…", "Préparation…"):amount===null?t("PDF with available costs","PDF с неполной сметой", "PDF con i costi disponibili", "PDF avec les coûts disponibles"):t("PDF with costs","PDF со сметой", "PDF con i costi", "PDF avec budget")}</button>
      </div>
      {message&&<p role="status">{message} <a href={"/"+lang+"/my-travel#estimates"}>{t("My estimates","Мои расчёты", "Le mie stime", "Mes budgets")} →</a></p>}
      <button className="km-primary" type="button" disabled={busy} onClick={()=>act(guided?"private":"rent")}>
        {onRequest?t("Request a jeep tour quote","Запросить стоимость джип-тура", "Chiedi un preventivo per un tour in fuoristrada", "Demander un devis pour un circuit en 4×4"):
          guided?t("Request a private jeep tour","Запросить индивидуальный джип-тур", "Richiedi un tour privato in fuoristrada", "Demander un circuit privé en 4×4"):t("Rent a car","Арендовать автомобиль", "Noleggia un’auto", "Louer une voiture")} →</button>
      {!onRequest && <button className="km-soft" type="button" disabled={busy} onClick={()=>act(guided?"book":"assist")}>
        {guided?t("Book this adventure","Забронировать тур", "Prenota questa avventura", "Réserver cette aventure"):t("Request assistance","Попросить помощи", "Richiedi assistenza", "Demander de l’aide")}</button>}
      <small>{bookTitle?t("Your estimate stays on this device. The request includes the route name.","Смета остаётся на устройстве. В заявку попадёт название маршрута.", "La stima rimane su questo dispositivo. La richiesta include il nome dell’itinerario.", "Votre budget reste sur cet appareil. La demande comprend le nom de l’itinéraire."):t("Estimates are saved only in this browser. The inquiry form receives only the service type.","Сметы сохраняются только в этом браузере. В заявку перенесём только тип услуги.", "Le stime si salvano solo in questo browser. Il modulo riceve solo il tipo di servizio.", "Vos budgets sont enregistrés uniquement dans ce navigateur. Seul le type de service est transmis au formulaire.")}</small>
    </div>;
  }

  return <div ref={root} className="route-budget">
    <TripBudget roadKm={roadKm} compareModes={!!bookTitle} key={key} lang={lang} owner={owner} route={route} onExport={onExport} programme={days}
      name={(id,locale=lang)=>id==="issyk-kul-hot-springs"?(locale==="ru"?"Район Ак-Суу · ":"Ak-Suu area · ")+name(id,locale):name(id,locale)} initial={initial}
      initialIds={draft?.ids??saved?.route.ids} onInput={(trip,input)=>{tell("");remember(key,{ids:trip.ids,input,saved});}}>
      {(input,estimate)=><>
        {bookTitle&&<p className="km-guide-fare">{t(
          "Compare a rental 4×4 after the deposit refund with a guided jeep tour. Adjust lodging and meals below. Check hotel rates, taxis, buses and activities separately.",
          "Сравните аренду 4×4 после возврата залога и джип-тур с гидом. Жильё и питание можно настроить. Цены конкретных отелей, такси, автобуса и экскурсий уточняйте отдельно.", "Confronta il costo del noleggio di un 4×4, al netto della cauzione, con un tour in fuoristrada con guida. Personalizza alloggi e pasti qui sotto. Verifica a parte le tariffe di hotel, taxi, autobus e attività.", "Comparez la location d’un 4×4 après restitution de la caution et le circuit avec guide. Ajustez les frais d’hébergement et de repas ci-dessous. Vérifiez séparément les prix des hôtels, des taxis, des bus et des activités."
        )}</p>}
        {options(input,estimate)}
      </>}
    </TripBudget>
  </div>;
}
