"use client";
import {useParams} from 'next/navigation';
import {useEffect,useState} from 'react';
export default function LockedPdf(){
  const ru=useParams().lang==='ru',lang=ru?'ru':'en';
  const [tour,setTour]=useState('');
  useEffect(()=>{const value=new URLSearchParams(location.hash.slice(1)).get('tour');if(value&&/^[a-z0-9-]{1,90}$/.test(value))setTour(value)},[]);
  const query=new URLSearchParams({lang,feature:'pdf'});if(tour)query.set('tour',tour);
  return <main className="route-pdf"><strong>KyrgyzMap · Kyrgyzstan360</strong><h1>{ru?'Маршрут в PDF':'Trip PDF'}</h1><p>{ru?'Скачивание PDF доступно в полной версии KyrgyzMap за 1 300 KGS (≈ $14.99). Пока можно отправить заявку на доступ.':'PDF export is a KyrgyzMap Full Access feature (1 300 KGS (≈ $14.99)). You can currently request access.'}</p><a className="route-pdf-upgrade" href={'https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/premium?'+query}><span aria-hidden="true">🔒 </span>{ru?'Получить полный доступ':'Get Full Access'}</a></main>;
}
