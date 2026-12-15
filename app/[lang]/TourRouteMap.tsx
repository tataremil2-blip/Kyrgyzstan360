"use client";
import {useMemo,useState} from 'react';
import type {Locale} from '@/lib/i18n';
import {tourPoints,routeRegions,tourRoadSegments,tourStopIds,pointCoordinates,roadPlanningNote,almatyCorridorNote,type TourRoute} from '@/lib/trip-pdf/tour-routes';
import TourStreetMap from './TourStreetMap';
import './tour-route-map.css';

export default function TourRouteMap({route,lang}:{route:TourRoute;lang:Locale}){
  const ru=lang==='ru';
  const [day,setDay]=useState<number|null>(null);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [zoom,setZoom]=useState(false);
  const full=useMemo(()=>tourStopIds(route),[route]);
  const ids=day===null?full:route.days[day].ids;
  const unique=[...new Set(ids)];
  const fitIds=zoom?ids:full;
  const allPoints=[...fitIds.map(pointCoordinates),...tourRoadSegments(fitIds).flatMap(s=>s.road??[])];
  const lngs=allPoints.map(p=>p[0]),lats=allPoints.map(p=>p[1]);
  const centerX=(Math.min(...lngs)+Math.max(...lngs))/2,centerY=(Math.min(...lats)+Math.max(...lats))/2;
  const aspect=Math.cos(centerY*Math.PI/180);
  const scale=Math.min(640/Math.max((Math.max(...lngs)-Math.min(...lngs))*aspect,.32),330/Math.max(Math.max(...lats)-Math.min(...lats),.25));
  const xy=(lon:number,lat:number)=>[360+(lon-centerX)*aspect*scale,200-(lat-centerY)*scale];
  const path=(points:number[][])=>points.map(([lon,lat],i)=>xy(lon,lat).map(v=>v.toFixed(2)).join(',')).map((p,i)=>(i?'L':'M')+p).join(' ');
  async function download(){
    setBusy(true);setError('');
    try{const res=await fetch('/api/route-pdf',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tour:route.id,lang,action:'download'})});
      if(!res.ok)throw new Error();
      const url=URL.createObjectURL(await res.blob());const a=document.createElement('a');a.href=url;a.download='Kyrgyzstan360-'+route.id+'-'+lang+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);
    }catch{setError(ru?'Не удалось скачать PDF. Попробуйте ещё раз.':'Could not download PDF. Please try again.')}finally{setBusy(false)}
  }
  return <section className="tour-map-section" id="tour-map">
    <header className="tour-map-heading"><div><h2>{ru?'Маршрут на карте':'Tour route on the map'}</h2><p>{ru?'Весь маршрут, остановки и ночёвки по дням.':'The full itinerary, stops and overnight stays, day by day.'}</p></div><a className="tour-map-open" href={"https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site/?lang="+lang+"&tour="+encodeURIComponent(route.id)} target="_blank" rel="noreferrer">{ru?"Открыть в KyrgyzCraft":"Open in KyrgyzCraft"}</a><button className="tour-pdf-download" disabled={busy} onClick={download}>{busy?(ru?'Готовим PDF…':'Preparing PDF…'):(ru?'Скачать маршрут PDF':'Download itinerary PDF')}</button></header>
    {error&&<p role="alert">{error}</p>}
    <div className="tour-map-days" aria-label={ru?'Выбрать день':'Select day'}><button aria-pressed={day===null} onClick={()=>{setDay(null);setZoom(false)}}>{ru?'Весь маршрут':'Full route'}</button>{route.days.map((d,i)=><button key={i} aria-pressed={day===i} onClick={()=>{setDay(i);setZoom(true)}}>{ru?'День':'Day'} {i+1}</button>)}</div>
    <div className="tour-map-grid"><div className="tour-map-canvas">
      <TourStreetMap ids={ids} fitIds={fitIds} lang={lang} fallback={<svg className="tour-route-fallback" viewBox="0 0 720 400" role="img" aria-label={ru?'Карта маршрута по дорогам':'Map of the road route'}>
        <rect width="720" height="400" fill="#e8f1ee"/>
        {routeRegions.map((ring,i)=><path key={i} d={path(ring)+' Z'} fill="#fbfcf8" stroke="#b4c7bb" strokeWidth="1"/>)}
        {tourRoadSegments(ids).map((segment,i)=><g key={i}>{segment.road&&<path d={path(segment.road)} fill="none" stroke="#126c5b" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/>}{segment.gaps.map((g,j)=><path key={j} d={path(g)} fill="none" stroke="#b65c20" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="7 5"/>)}</g>)}
        {unique.map((id)=>{const p=tourPoints[id],[x,y]=xy(p.lng,p.lat);return <g key={id} transform={`translate(${x} ${y})`}><title>{p[lang]}</title><circle r="10" fill="#14594e" stroke="white" strokeWidth="2"/><text y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{ids.indexOf(id)+1}</text></g>})}
      </svg>}/>
      <div className="tour-map-caption"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>{day!==null&&<button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?(ru?'Общий масштаб':'Full extent'):(ru?'Приблизить день':'Zoom to day')}</button>}</div>
      <div className="tour-road-legend"><span className="tour-road-key"><i/>{ru?'Маршрут по дорогам':'Road route'}</span><span className="tour-road-key"><i className="is-gap"/>{ru?'Подъезд / участок без дорожных данных':'Approach / road not mapped'}</span></div><small>{roadPlanningNote[lang]}</small>
    </div><div className="tour-map-stops"><h3>{ru?'Остановки на карте':'Map stops'}</h3><ol>{ids.map((id,i)=><li key={id+"-"+i}><a href={'https://www.google.com/maps/search/?api=1&query='+tourPoints[id].lat+'%2C'+tourPoints[id].lng} target="_blank" rel="noreferrer">{tourPoints[id][lang]}</a></li>)}</ol></div></div>
    <div className="tour-map-program">{(day===null?route.days:route.days.slice(day,day+1)).map((d,i)=><article key={d.title[lang]}><span>{ru?'День':'Day'} {day===null?i+1:day+1}</span><h3>{d.title[lang]}</h3><p>{d.description[lang]}</p><strong>{ru?'Ночёвка':'Overnight'}: {d.overnight[lang]}</strong></article>)}</div>
    {route.id==='ski-weekend-almaty'&&<p className="tour-map-note">{almatyCorridorNote[lang]}</p>}
    {route.notes.map(n=><p className="tour-map-note" key={n.en}>{n[lang]}</p>)}
  </section>
}
