"use client";
import {trackPublicEvent} from '../analytics';
import {useParams} from 'next/navigation';
import {useState,useSyncExternalStore} from 'react';
import Turnstile from '../plan-your-trip/Turnstile';
import './pdf.css';

function subscribeHash(listener:()=>void){
  window.addEventListener("hashchange",listener);
  return ()=>window.removeEventListener("hashchange",listener);
}

export default function TripPdf(){
  const current = useParams().lang, ru = current === 'ru', lang = current === "fr" ? 'fr' : current === 'it' ? 'it' : ru ? 'ru' : 'en';
  const hash=useSyncExternalStore(subscribeHash,()=>location.hash,()=>"");
  const query=new URLSearchParams(hash.slice(1));
  const guide=query.get('guide'),ids=query.get('stops'),tour=query.get('tour');
  const plan=tour?{tour}:guide?{guide}:ids?{stops:ids.split(',')}:null;
  const [email,setEmail]=useState(''),[token,setToken]=useState(''),[reset,setReset]=useState(0);
  const [busy,setBusy]=useState(false),[message,setMessage]=useState('');
  const missingPlan=lang === "fr" ? "Ouvrez cette page de votre voyage sur la carte." : lang === "it" ? "Apri questa pagina dal tuo itinerario sulla mappa." : ru?'Откройте эту страницу из маршрута на карте.':'Open this page from your trip on the map.';
  async function exportPlan(action:'download'|'send'){
    setBusy(true);setMessage('');
    try{
      const res=await fetch('/api/route-pdf',{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...plan,lang,action,...(action==='send'?{email:email.trim(),token}:{})})});
      if(!res.ok)throw Error();
      if(action==='download'){
        const url=URL.createObjectURL(await res.blob());
        const a=document.createElement('a');a.href=url;a.download='KyrgyzMap.pdf';a.click();trackPublicEvent("route_pdf_download",lang);
        setTimeout(()=>URL.revokeObjectURL(url),60000);
      }else {trackPublicEvent("route_pdf_email",lang);setMessage(lang === "fr" ? "Messages en attente. Vérifiez votre boîte de réception." : lang === "it" ? "E-mail in coda. Controlla la tua casella di posta." : ru?'Письмо принято к отправке. Проверьте почту.':'Email queued. Check your inbox.');}
    }catch{
      setMessage(action==='send'?(lang === "fr" ? "Courriel non disponible. Téléchargez le PDF à la place." : lang === "it" ? "Invio via email non disponibile. Puoi scaricare il PDF." : ru?'Письмо не отправлено. Скачайте PDF на устройство.':'Email unavailable. Download the PDF instead.'):(lang === "fr" ? "Impossible de créer le PDF. Réouvre ton voyage." : lang === "it" ? "Non riesco a creare il PDF. Riapri l’itinerario e riprova." : ru?'Не удалось создать PDF. Откройте маршрут заново.':'Could not create PDF. Reopen your trip.'));
    }finally{setBusy(false);if(action==='send'){setToken('');setReset(n=>n+1)}}
  }
  return <main className="route-pdf">
    <strong>KyrgyzMap · Kyrgyzstan360</strong>
    <h1>{lang === "fr" ? "Itinéraire en PDF" : lang === "it" ? "Itinerario in PDF" : ru?'Маршрут в PDF':'Trip PDF'}</h1>
    <p>{lang === "fr" ? "Une carte, s’arrête et GPS dans un seul fichier. Appuyez sur un arrêt dans la liste ou numérisez son code QR pour ouvrir Google Maps." : lang === "it" ? "Mappa, tappe e coordinate GPS in un unico file. Tocca una tappa o scansiona il codice QR per aprire Google Maps." : ru?'Карта, остановки и GPS в одном файле. Нажмите на точку в списке или отсканируйте QR-код, чтобы открыть Google Карты.':'A map, stops and GPS in one file. Tap a stop in the list or scan its QR code to open Google Maps.'}</p>
    {plan&&<><button disabled={busy} onClick={()=>exportPlan('download')}>{lang === "fr" ? "Télécharger le PDF" : lang === "it" ? "Scarica PDF" : ru?'Скачать PDF':'Download PDF'}</button>
    <form onSubmit={e=>{e.preventDefault();if(token&&!busy)void exportPlan('send')}}>
      <label>{lang === "fr" ? "Envoyez-moi une copie" : lang === "it" ? "Inviami una copia" : ru?'Получить на почту':'Email me a copy'}<input type="email" autoComplete="email" required maxLength={254} placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></label>
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?<Turnstile action="trip_pdf" locale={lang} reset={reset} onToken={setToken}/>:<small>{lang === "fr" ? "Le courrier électronique n’est pas encore connecté. Téléchargez le PDF sur votre appareil." : lang === "it" ? "L’invio via email non è ancora disponibile. Scarica il PDF sul tuo dispositivo." : ru?'Отправка писем пока не подключена. PDF можно скачать на устройство.':'Email is not connected yet. Download the PDF to your device.'}</small>}
      <button disabled={busy||!token}>{lang === "fr" ? "Envoyer le PDF" : lang === "it" ? "Invia il PDF" : ru?'Отправить PDF':'Send PDF'}</button>
    </form></>}
    <p role="status">{busy?(lang === "fr" ? "Préparez votre voyage..." : lang === "it" ? "Preparazione dell’itinerario…" : ru?'Готовим маршрут…':'Preparing your trip…'):plan?message:missingPlan}</p>
  </main>
}
