"use client";

import {useId,useRef,useState} from "react";
import {createPortal} from "react-dom";
import type {ViaNight} from "@/lib/trip-budget/types";
import {sharedPath} from "./links.mjs";
import "./share-link.css";

type Props={
  lang:"ru"|"en"; ids:string[]; guide?:string; tour?:string;
  days?:number; km?:number; nights?:number[]; via?:ViaNight[];
};

export default function ShareLink({lang,ids,guide,tour,days,km,nights,via}:Props){
  const ru=lang==="ru";
  const heading=useId();
  const field=useRef<HTMLInputElement>(null);
  const [link,setLink]=useState<string>();
  const [notice,tell]=useState("");

  function open(){
    // Freeze the itinerary on click. Nothing goes to a messenger until a link is chosen.
    const path=sharedPath(lang,ids,{guide,tour,days,km,nights,via});
    tell("");
    setLink(path?window.location.origin+path:"");
  }
  async function copy(){
    if(!link)return;
    try{
      await navigator.clipboard.writeText(link);
      tell(ru?"Ссылка скопирована.":"Link copied.");
    }catch{
      field.current?.focus();
      field.current?.select();
      tell(ru?"Скопируйте выделенную ссылку вручную.":"Copy the selected link manually.");
    }
  }
  const message=ru?"Посмотрите мой маршрут по Кыргызстану в KyrgyzMap":"See my Kyrgyzstan itinerary in KyrgyzMap";
  return <>
    <button type="button" className="km-soft k360-share-trigger" aria-haspopup="dialog" onClick={open}>
      {ru?"Поделиться":"Share"}
    </button>
    {link!==undefined&&createPortal(
      <dialog ref={node=>{if(node&&!node.open)node.showModal()}} className="k360-share-dialog"
        aria-labelledby={heading} onClose={()=>setLink(undefined)}>
        <div className="k360-share-head">
          <h2 id={heading}>{ru?"Поделиться маршрутом":"Share itinerary"}</h2>
          <button type="button" onClick={e=>e.currentTarget.closest("dialog")?.close()} aria-label={ru?"Закрыть":"Close"}>×</button>
        </div>
        {link?<><p>{ru
          ?"Любой, у кого есть ссылка и полный доступ к карте, может открыть и сохранить копию маршрута. Пробный месяц тоже подходит."
          :"Anyone with the link and full map access can open and save a copy, including during their free month."}</p>
          <input ref={field} readOnly value={link} onFocus={e=>e.currentTarget.select()}
            aria-label={ru?"Ссылка на маршрут":"Itinerary link"}/>
          <button type="button" className="k360-share-copy" onClick={copy}>{ru?"Скопировать ссылку":"Copy link"}</button>
          <p role="status">{notice}</p>
          <div className="k360-share-apps">
            <a href={"https://wa.me/?text="+encodeURIComponent(message+"\n"+link)} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href={"https://t.me/share/url?url="+encodeURIComponent(link)+"&text="+encodeURIComponent(message)} target="_blank" rel="noopener noreferrer">Telegram ↗</a>
          </div>
          <p>{ru?"Смета и личные данные останутся у вас. Изменение или удаление поездки не отменит ссылку."
            :"Your estimate and personal details stay private. Editing or deleting the trip won’t revoke the link."}</p>
          <a className="k360-share-preview" href={link} target="_blank" rel="noopener noreferrer">{ru?"Открыть ссылку":"Preview link"} ↗</a>
        </>:<p role="alert">{ru?"Не удалось создать ссылку. Проверьте остановки и ночёвки.":"Couldn’t create the link. Check the stops and overnight stays."}</p>}
      </dialog>,document.body)}
  </>;
}
