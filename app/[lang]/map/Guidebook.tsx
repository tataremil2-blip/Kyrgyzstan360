import {useEffect,useRef,useState,type ReactNode} from "react";
import type {ActiveCatalog} from "./active-catalog";

type Guide=ActiveCatalog["guides"][number];
type Props={
  lang:"ru"|"en";published:Guide[];emil:Guide[];current?:string;onClose:()=>void;
  select:(guide:Guide)=>void;pdf:(id:string)=>ReactNode;message:string;
};
export default function Guidebook({lang,published,emil,current,onClose,select,pdf,message}:Props){
  const modal=useRef<HTMLDialogElement>(null);
  const [id,pick]=useState(current||published[0].id);
  const guide=[...published,...emil].find(g=>g.id===id)??published[0];
  const t=(en:string,ru:string)=>lang==="ru"?ru:en;
  const duration=new Intl.NumberFormat(lang,{style:"unit",unit:"day",unitDisplay:"long"});
  useEffect(()=>{
    const node=modal.current!;
    node.showModal();
    return ()=>node.close();
  },[]);
  return <dialog className="km-book" ref={modal} aria-labelledby="km-book-title"
    onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose()}}>
    <div className="km-head">
      <h2 id="km-book-title">{t("Guidebook routes","Маршруты из гайдбука")}</h2>
      <button aria-label={t("Close routes","Закрыть маршруты")} onClick={onClose}>×</button>
    </div>
    <div className="km-pages">
      <label htmlFor="km-route">{t("Choose a route","Выберите маршрут")}</label>
      <select id="km-route" value={guide.id} onChange={e=>pick(e.target.value)}>
        {[published,emil].map((group,i)=><optgroup key={i} label={i?t("Emil’s routes","Маршруты Эмиля"):t("Guidebook 2027","Гайдбук 2027")}>
          {group.map(g=><option key={g.id} value={g.id}>{duration.format(g.days.length)} · {g[lang]}</option>)}
        </optgroup>)}
      </select>
      <p>{t("The route follows mapped roads. Check seasonal access and road conditions before you travel.","Маршрут проходит по дорогам. Перед поездкой уточните состояние дорог и сезонных перевалов.")}</p>
      <button className="km-primary" onClick={()=>select(guide)}>{t("Show on map","Показать на карте")}</button>
      {pdf(guide.id)}
      {message&&<p role="alert">{message}</p>}
      <ol aria-label={t("Day by day","План по дням")}>
        {guide.days.map((day,i)=><li key={i}>{day[lang]}</li>)}
      </ol>
    </div>
  </dialog>
}
