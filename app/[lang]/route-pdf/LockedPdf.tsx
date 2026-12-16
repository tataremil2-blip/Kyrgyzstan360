"use client";
import {useParams} from 'next/navigation';
import {useSyncExternalStore} from 'react';

function subscribeHash(notify:()=>void){
  window.addEventListener('hashchange',notify);
  return ()=>window.removeEventListener('hashchange',notify);
}
function readTour(){
  const value=new URLSearchParams(location.hash.slice(1)).get('tour');
  return value&&/^[a-z0-9-]{1,90}$/.test(value)?value:'';
}

export default function LockedPdf({preview}:{preview:boolean}){
  const ru=useParams().lang==='ru',lang=ru?'ru':'en';
  const tour=useSyncExternalStore(subscribeHash,readTour,()=>'');
  const query=new URLSearchParams({lang,feature:'pdf'});
  if(tour)query.set('tour',tour);
  const href=preview ? '/'+lang+'/map?'+(tour?'tour='+tour:'view=trip')
    : 'https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/premium?'+query;
  return <main className="route-pdf">
    <strong>KyrgyzMap · Kyrgyzstan360</strong>
    <h1>{ru?'Маршрут в PDF':'Trip PDF'}</h1>
    <p>{preview
      ? (ru?'Чтобы скачать PDF, откройте маршрут в KyrgyzMap. Для экспорта нужен полный доступ.':'Open your route in KyrgyzMap to download a PDF. Export requires Full Access.')
      : (ru?'Скачивание PDF доступно в полной версии KyrgyzMap за 1 300 KGS (≈ $14.99). Пока можно отправить заявку на доступ.':'PDF export is a KyrgyzMap Full Access feature (1 300 KGS (≈ $14.99)). You can currently request access.')}</p>
    <a className="route-pdf-upgrade" href={href}>
      {!preview&&<span aria-hidden="true">🔒 </span>}
      {preview?(ru?'Открыть в KyrgyzMap':'Open in KyrgyzMap'):(ru?'Получить полный доступ':'Get Full Access')}
    </a>
  </main>;
}
