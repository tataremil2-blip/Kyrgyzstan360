"use client";
import {trackPublicEvent} from '../analytics';
import {useParams} from 'next/navigation';
import {useEffect,useState} from 'react';
import Turnstile from '../plan-your-trip/Turnstile';
import './pdf.css';

export default function TripPdf(){
  const ru=useParams().lang==='ru',lang=ru?'ru':'en';
  const [plan,setPlan]=useState<{guide:string}|{stops:string[]}|{tour:string}>();
  const [email,setEmail]=useState(''),[token,setToken]=useState(''),[reset,setReset]=useState(0);
  const [busy,setBusy]=useState(false),[message,setMessage]=useState('');
  useEffect(()=>{
    const query=new URLSearchParams(location.hash.slice(1));
    const guide=query.get('guide'),ids=query.get('stops'),tour=query.get('tour');
    if(tour)setPlan({tour});
    else if(guide)setPlan({guide});
    else if(ids)setPlan({stops:ids.split(',')});
    else setMessage(ru?'Откройте эту страницу из маршрута на карте.':'Open this page from your trip on the map.');
  },[ru]);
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
      }else {trackPublicEvent("route_pdf_email",lang);setMessage(ru?'Письмо принято к отправке. Проверьте почту.':'Email queued. Check your inbox.');}
    }catch{
      setMessage(action==='send'?(ru?'Письмо не отправлено. Скачайте PDF на устройство.':'Email unavailable. Download the PDF instead.'):(ru?'Не удалось создать PDF. Откройте маршрут заново.':'Could not create PDF. Reopen your trip.'));
    }finally{setBusy(false);if(action==='send'){setToken('');setReset(n=>n+1)}}
  }
  return <main className="route-pdf">
    <strong>KyrgyzMap · Kyrgyzstan360</strong>
    <h1>{ru?'Маршрут в PDF':'Trip PDF'}</h1>
    <p>{ru?'Карта, остановки и GPS в одном файле. Нажмите на точку в списке или отсканируйте QR-код, чтобы открыть Google Карты.':'A map, stops and GPS in one file. Tap a stop in the list or scan its QR code to open Google Maps.'}</p>
    {plan&&<><button disabled={busy} onClick={()=>exportPlan('download')}>{ru?'Скачать PDF':'Download PDF'}</button>
    <form onSubmit={e=>{e.preventDefault();if(token&&!busy)void exportPlan('send')}}>
      <label>{ru?'Получить на почту':'Email me a copy'}<input type="email" autoComplete="email" required maxLength={254} placeholder="name@example.com" value={email} onChange={e=>setEmail(e.target.value)}/></label>
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?<Turnstile action="trip_pdf" locale={lang} reset={reset} onToken={setToken}/>:<small>{ru?'Отправка писем пока не подключена. PDF можно скачать на устройство.':'Email is not connected yet. Download the PDF to your device.'}</small>}
      <button disabled={busy||!token}>{ru?'Отправить PDF':'Send PDF'}</button>
    </form></>}
    <p role="status">{busy?(ru?'Готовим маршрут…':'Preparing your trip…'):message}</p>
  </main>
}
