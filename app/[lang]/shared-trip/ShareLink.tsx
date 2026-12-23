"use client";

import {useId,useRef,useState} from "react";
import {createPortal} from "react-dom";
import type {ViaNight} from "@/lib/trip-budget/types";
import {sharedPath} from "./links.mjs";
import {messengerLinks, shareTargets} from "@/lib/travel/messenger-link.mjs";
import "./share-link.css";

type Props={
  lang:"ru" | "en" | "it" | "fr"; ids:string[]; guide?:string; tour?:string;
  days?:number; km?:number; nights?:number[]; via?:ViaNight[];
};

export default function ShareLink({lang,ids,guide,tour,days,km,nights,via}:Props){
  const ru=lang==="ru";
  const heading=useId();
  const field=useRef<HTMLInputElement>(null);
  const [targets,setTargets]=useState<ReturnType<typeof shareTargets>>();
  const link=targets?.url;
  const [notice,tell]=useState("");

  function open(){
    // Freeze the itinerary on click. Nothing goes to a messenger until a link is chosen.
    const original=sharedPath(lang,ids,{guide,tour,days,km,nights,via});
    tell("");
    setTargets(shareTargets(window.location.origin,lang,original));
  }
  async function copy(){
    if(!link)return;
    try{
      await navigator.clipboard.writeText(link);
      tell(ru?"Ссылка скопирована.":lang === "fr" ? "Lien copié." : lang === "it" ? "Link copiato." : "Link copied.");
    }catch{
      field.current?.focus();
      field.current?.select();
      tell(ru?"Скопируйте выделенную ссылку вручную.":lang === "fr" ? "Copiez le lien sélectionné manuellement." : lang === "it" ? "Copia manualmente il link selezionato." : "Copy the selected link manually.");
    }
  }
  const message=ru?"Посмотрите мой маршрут по Кыргызстану в KyrgyzMap":lang === "fr" ? "Découvrez mon itinéraire au Kirghizistan sur KyrgyzMap" : lang === "it" ? "Guarda il mio itinerario in Kirghizistan su KyrgyzMap" : "See my Kyrgyzstan itinerary in KyrgyzMap";
  const apps=messengerLinks(link ?? "",message);
  async function send() {
    if (!link) return;
    try {
      await navigator.share({url:link});
    } catch (error) {
      if (error instanceof Error && error.name==="AbortError") return;
      tell(ru?"Выберите WhatsApp или Telegram ниже либо скопируйте ссылку.":lang==="fr"?"Choisissez WhatsApp ou Telegram ci-dessous ou copiez le lien.":lang==="it"?"Scegli WhatsApp o Telegram qui sotto oppure copia il link.":"Choose WhatsApp or Telegram below or copy the link.");
    }
  }
  return <>
    <button type="button" className="km-soft k360-share-trigger" aria-haspopup="dialog" onClick={open}>
      {ru?"Поделиться":lang === "fr" ? "Partager" : lang === "it" ? "Condividi" : "Share"}
    </button>
    {link!==undefined&&createPortal(
      <dialog ref={node=>{if(node&&!node.open)node.showModal()}} className="k360-share-dialog"
        aria-labelledby={heading} onClose={()=>setTargets(undefined)}>
        <div className="k360-share-head">
          <h2 id={heading}>{ru?"Поделиться маршрутом":lang === "fr" ? "Partager l’itinéraire" : lang === "it" ? "Condividi itinerario" : "Share itinerary"}</h2>
          <button type="button" onClick={e=>e.currentTarget.closest("dialog")?.close()} aria-label={ru?"Закрыть":lang === "fr" ? "Fermer" : lang === "it" ? "Chiudi" : "Close"}>×</button>
        </div>
        {link?<><p>{ru
          ?"По ссылке гости увидят линию маршрута по дорогам без меток остановок. После входа с полным доступом можно посмотреть ночёвки и сохранить копию поездки. Пробный месяц тоже подходит."
          :lang === "fr" ? "Le lien montre le tracé routier sans les repères des étapes. Une fois connecté avec un accès complet, même pendant le mois gratuit, on peut consulter les nuitées et enregistrer une copie."
          :lang === "it" ? "Chi ha il link vede il percorso stradale senza i segnaposto delle tappe. Chi accede con la mappa completa può vedere i pernottamenti e salvare una copia, anche durante il mese gratuito."
          : "Anyone with the link can see the driving route without stop markers. Once signed in with full map access, they can see overnight stops and save a copy, including during their free month."}</p>
          {targets?.testUrl && <p>{ru?"Для отправки выбрана ссылка основного сайта. Короткая тестовая ссылка доступна только в предпросмотре."
            :lang==="fr"?"Le lien à partager utilise le site public. Le lien court de test est réservé à la prévisualisation."
            :lang==="it"?"Per la condivisione usiamo il sito pubblico. Il link breve di prova è riservato all’anteprima."
            :"Sharing uses the public site. The short test link is for preview users only."}</p>}
          <input ref={field} readOnly value={link} onFocus={e=>e.currentTarget.select()}
            aria-label={ru?"Ссылка на маршрут":lang === "fr" ? "Lien de l’itinéraire" : lang === "it" ? "Link dell’itinerario" : "Itinerary link"}/>
          <button type="button" className="k360-share-copy" onClick={copy}>{ru?"Скопировать ссылку":lang === "fr" ? "Copier le lien" : lang === "it" ? "Copia link" : "Copy link"}</button>
          <p role="status">{notice}</p>
          <div className="k360-share-apps">
            <a href={apps.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            <a href={apps.telegram} target="_blank" rel="noopener noreferrer">Telegram ↗</a>
            {typeof navigator.share==="function" && <button type="button" onClick={send}>
              {ru?"Другие приложения":lang==="fr"?"Autres applications":lang==="it"?"Altre app":"More apps"}
            </button>}
          </div>
          <p>{ru?"Смета и личные данные останутся у вас. Изменение или удаление поездки не отменит ссылку."
            :lang === "fr" ? "Votre budget et vos données personnelles restent privés. Le lien restera actif même si vous modifiez ou supprimez le voyage." : lang === "it" ? "La stima e i tuoi dati personali restano privati. Modificare o eliminare il viaggio non disattiva il link." : "Your estimate and personal details stay private. Editing or deleting the trip won’t revoke the link."}</p>
          <a className="k360-share-preview" href={link} target="_blank" rel="noopener noreferrer">{ru?"Открыть ссылку":lang === "fr" ? "Aperçu du lien" : lang === "it" ? "Anteprima del link" : "Preview link"} ↗</a>
          {targets?.testUrl && <a className="k360-share-preview" href={targets.testUrl} target="_blank" rel="noopener noreferrer">
            {ru?"Проверить короткую ссылку":lang==="fr"?"Tester le lien court":lang==="it"?"Prova il link breve":"Test short link"} ↗</a>}
        </>:<p role="alert">{ru?"Не удалось создать ссылку. Проверьте остановки и ночёвки.":lang === "fr" ? "Création du lien impossible. Vérifiez les étapes et les nuitées." : lang === "it" ? "Impossibile creare il link. Verifica le tappe e i pernottamenti." : "Couldn’t create the link. Check the stops and overnight stays."}</p>}
      </dialog>,document.body)}
  </>;
}
