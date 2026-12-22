"use client";
import {useMemo,useState,type ReactNode} from 'react';
import type {Locale} from '@/lib/i18n';
import {dayHeading,tourStopIds} from '@/lib/trip-pdf/tour-program.mjs';
import type {RoadPoint,TourRoute,TourRoadSegment} from '@/lib/trip-pdf/tour-routes';
import TourStreetMap from './TourStreetMap';
import './tour-route-map.css';

type Props={
  route:TourRoute; lang:Locale; segments:TourRoadSegment[]; dayMedia?:ReactNode[];
  tourPoints:Record<string, {lat:number;lng:number;ru:string;en:string; fr: string; it: string}>;
  routeRegions:number[][][]; planningNote:string; corridorNote:string;
};
export default function TourRouteContent({route,lang,tourPoints,segments,routeRegions,planningNote,corridorNote,dayMedia}:Props){
  const ru=lang==='ru';
  const [day,setDay]=useState<number|null>(null);
  const [zoom,setZoom]=useState(false);
  const full=useMemo(()=>tourStopIds(route),[route]);
  const ids=day===null?full:route.days[day].ids;
  const unique=[...new Set(ids)];
  const fitIds=zoom?ids:full;
  const roads=useMemo(()=>day===null ? segments : ids.slice(1).map((to,i)=>
    segments.find(segment=>segment.from===ids[i]&&segment.to===to)!
  ),[day,ids,segments]);
  const fitRoads=zoom?roads:segments;
  const pointCoordinates=(id:string):RoadPoint=>[tourPoints[id].lng,tourPoints[id].lat];
  const allPoints=[...fitIds.map(pointCoordinates),...fitRoads.flatMap(s=>s.road??[])];
  const lngs=allPoints.map(p=>p[0]),lats=allPoints.map(p=>p[1]);
  const centerX=(Math.min(...lngs)+Math.max(...lngs))/2,centerY=(Math.min(...lats)+Math.max(...lats))/2;
  const aspect=Math.cos(centerY*Math.PI/180);
  const scale=Math.min(640/Math.max((Math.max(...lngs)-Math.min(...lngs))*aspect,.32),330/Math.max(Math.max(...lats)-Math.min(...lats),.25));
  const xy=(lon:number,lat:number)=>[360+(lon-centerX)*aspect*scale,200-(lat-centerY)*scale];
  const path=(points:number[][])=>points.map(([lon,lat])=>xy(lon,lat).map(v=>v.toFixed(2)).join(',')).map((p,i)=>(i?'L':'M')+p).join(' ');
  return <>
    <div className="tour-map-days" aria-label={lang === "fr" ? "Sélectionner un jour" : lang === "it" ? "Seleziona un giorno" : ru?'Выбрать день':'Select day'}><button aria-pressed={day===null} onClick={()=>{setDay(null);setZoom(false)}}>{lang === "fr" ? "Tout le circuit" : lang === "it" ? "Itinerario completo" : ru?'Весь маршрут':'Full route'}</button>{route.days.map((d,i)=><button key={i} aria-pressed={day===i} onClick={()=>{setDay(i);setZoom(true)}}>{lang === "fr" ? "Jour" : lang === "it" ? "Giorno" : ru?'День':'Day'} {i+1}</button>)}</div>
    <div className="tour-map-grid"><div className="tour-map-canvas">
      <TourStreetMap points={tourPoints} roads={roads} fitRoads={fitRoads} ids={ids} fitIds={fitIds} lang={lang} fallback={<svg className="tour-route-fallback" viewBox="0 0 720 400" role="img" aria-label={lang === "fr" ? "Carte de l’itinéraire routier" : lang === "it" ? "Mappa dell’itinerario" : ru?'Карта маршрута по дорогам':'Map of the road route'}>
        <rect width="720" height="400" fill="#e8f1ee"/>
        {routeRegions.map((ring,i)=><path key={i} d={path(ring)+' Z'} fill="#fbfcf8" stroke="#b4c7bb" strokeWidth="1"/>)}
        {roads.map((segment,i)=><g key={i}>{segment.road&&<path d={path(segment.road)} fill="none" stroke="#126c5b" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round"/>}{segment.gaps.map((g,j)=><path key={j} d={path(g)} fill="none" stroke="#b65c20" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="7 5"/>)}</g>)}
        {unique.map((id)=>{const p=tourPoints[id],[x,y]=xy(p.lng,p.lat);return <g key={id} transform={`translate(${x} ${y})`}><title>{p[lang]}</title><circle r="10" fill="#14594e" stroke="white" strokeWidth="2"/><text y="4" textAnchor="middle" fill="white" fontSize="11" fontWeight="700">{ids.indexOf(id)+1}</text></g>})}
      </svg>}/>
      <div className="tour-map-caption"><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>{day!==null&&<button aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?(lang === "fr" ? "Vue d’ensemble" : lang === "it" ? "Vista d’insieme" : ru?'Общий масштаб':'Full extent'):(lang === "fr" ? "Zoom sur l’étape" : lang === "it" ? "Ingrandisci la tappa" : ru?'Приблизить день':'Zoom to day')}</button>}</div>
      <div className="tour-road-legend"><span className="tour-road-key"><i/>{lang === "fr" ? "Route" : lang === "it" ? "Percorso su strada" : ru?'Маршрут по дорогам':'Road route'}</span><span className="tour-road-key"><i className="is-gap"/>{lang === "fr" ? "Approche / route non tracée" : lang === "it" ? "Tratto di accesso o strada non mappata" : ru?'Подъезд / участок без дорожных данных':'Approach / road not mapped'}</span></div><small>{planningNote}</small>
    </div><div className="tour-map-stops"><h3>{lang === "fr" ? "Étapes du circuit" : lang === "it" ? "Tappe sulla mappa" : ru?'Остановки на карте':'Map stops'}</h3><ol>{ids.map((id,i)=><li key={id+"-"+i}><a href={'https://www.google.com/maps/search/?api=1&query='+tourPoints[id].lat+'%2C'+tourPoints[id].lng} target="_blank" rel="noreferrer">{tourPoints[id][lang]}</a></li>)}</ol></div></div>
    <div className="tour-map-program" id={dayMedia ? "itinerary" : undefined}>{(day===null?route.days:route.days.slice(day,day+1)).map((d,i)=><article key={d.title[lang]}>
      {dayMedia?.[day ?? i]}
      <span>{lang === "fr" ? "Jour" : lang === "it" ? "Giorno" : ru?'День':'Day'} {day===null?i+1:day+1}{d.km ? ' · ≈ '+d.km+(ru?' км':' km') : ''}</span>
      <h3>{dayHeading(d.title[lang])}</h3>
      <p>{d.description[lang]}</p>
      {d.booking ? <a className="tour-stay" href={d.booking} rel="noopener noreferrer" target="_blank">
        {d.overnight[lang]} · Booking.com ↗
      </a> : <strong>{d.km ? '' : lang === "fr" ? "Nuit " : lang === "it" ? "Pernottamento · " : ru?'Ночёвка · ':'Overnight · '}{d.overnight[lang]}</strong>}
    </article>)}</div>
    {route.id==='ski-weekend-almaty'&&<p className="tour-map-note">{corridorNote}</p>}
    {route.notes.map(n=><p className="tour-map-note" key={n.en}>{n[lang]}</p>)}
  </>
}
