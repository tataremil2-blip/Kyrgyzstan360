"use client";
import {useEffect,useRef,useState,type ReactNode} from 'react';
import type {Map as LeafletMap,FeatureGroup,LatLngTuple} from 'leaflet';
import type {Locale} from '@/lib/i18n';
import {pointCoordinates,tourPoints,tourRoadSegments,type RoadPoint,type TourRoadSegment} from '@/lib/trip-pdf/tour-routes';
import 'leaflet/dist/leaflet.css';

const latLng=([lon,lat]:RoadPoint):LatLngTuple=>[lat,lon];

export default function TourStreetMap({ids,fitIds,lang,fallback,roads,explore}:{explore?:{selected:string;pick:(id:string)=>void};roads?:TourRoadSegment[];ids:string[];fitIds:string[];lang:Locale;fallback:ReactNode}){
  const host=useRef<HTMLDivElement>(null);
  const mapRef=useRef<LeafletMap|null>(null);
  const layersRef=useRef<FeatureGroup|null>(null);
  const leafletRef=useRef<typeof import('leaflet')|null>(null);
  const [ready,setReady]=useState(false);
  const [tileError,setTileError]=useState(false);
  const ru=lang==='ru';
  useEffect(()=>{
    const node=host.current;
    if(!node)return;
    let cancelled=false;
    let observer:IntersectionObserver|undefined;
    let resize:ResizeObserver|undefined;
    async function mount(){
      try{
        const L=await import('leaflet');
        if(cancelled||!node)return;
        leafletRef.current=L;
        const map=L.map(node,{zoomControl:false,scrollWheelZoom:false,minZoom:4,maxZoom:17,attributionControl:true});
        mapRef.current=map;
        map.setView([42,76],7);
        L.control.zoom({zoomInTitle:ru?'Приблизить':'Zoom in',zoomOutTitle:ru?'Отдалить':'Zoom out'}).addTo(map);
        L.control.scale({imperial:false}).addTo(map);
        const tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
          maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a>',
          referrerPolicy:'strict-origin-when-cross-origin',
        }).addTo(map);
        let failed=0;
        tile.on('tileerror',()=>{if(++failed>2&&!cancelled)setTileError(true)});
        tile.on('tileload',()=>{if(!cancelled){failed=0;setTileError(false)}});
        layersRef.current=L.featureGroup().addTo(map);
        if(typeof ResizeObserver!=='undefined'){resize=new ResizeObserver(()=>map.invalidateSize({pan:false}));resize.observe(node)}
        setReady(true);
      }catch{if(!cancelled)setReady(false)}
    }
    if(typeof IntersectionObserver==='undefined')void mount();
    else{
      observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){observer?.disconnect();void mount()}},{rootMargin:'250px'});
      observer.observe(node);
    }
    return ()=>{cancelled=true;observer?.disconnect();resize?.disconnect();mapRef.current?.remove();mapRef.current=null;layersRef.current=null;leafletRef.current=null};
  },[ru]);
  useEffect(()=>{
    const L=leafletRef.current,map=mapRef.current,layers=layersRef.current;
    if(!ready||!L||!map||!layers)return;
    layers.clearLayers();
    if(explore){
      const bounds=L.latLngBounds([]);
      for(const id of ids){
        const pos=latLng(pointCoordinates(id));
        bounds.extend(pos);
        const active=explore.selected===id;
        const name=tourPoints[id][lang];
        const pin=L.marker(pos,{
          title:name,alt:name,zIndexOffset:active?1000:0,
          icon:L.divIcon({className:"mt-dot"+(active?" mt-dot-active":""),iconSize:[24,24],iconAnchor:[12,12]}),
        }).addTo(layers);
        const label=document.createElement('span');
        label.textContent=name;
        pin.bindTooltip(label,{direction:"top",offset:[0,-9],permanent:active});
        pin.on("click",()=>explore.pick(id));
      }
      map.invalidateSize({pan:false});
      if(explore.selected && ids.includes(explore.selected)){
        map.setView(latLng(pointCoordinates(explore.selected)),Math.max(map.getZoom(),11),{animate:false});
      }else if(bounds.isValid())map.fitBounds(bounds,{padding:[26,26],maxZoom:11,animate:false});
      return;
    }
    const segments=roads??tourRoadSegments(ids);
    for(const segment of segments){
      if(segment.road){
        const line=segment.road.map(latLng);
        L.polyline(line,{color:'#fff',weight:8,opacity:.92,interactive:false,className:'tour-road-casing'}).addTo(layers);
        L.polyline(line,{color:'#126c5b',weight:4.5,opacity:1,interactive:false,className:'tour-road-line'}).addTo(layers);
      }
      for(const gap of segment.gaps)L.polyline(gap.map(latLng),{color:'#b65c20',weight:4,dashArray:'6 6',interactive:false,className:'tour-road-gap'}).addTo(layers);
    }
    const seen=new Set<string>();
    ids.forEach((id,i)=>{
      if(seen.has(id))return;
      seen.add(id);
      const name=tourPoints[id][lang];
      const marker=L.marker(latLng(pointCoordinates(id)),{icon:L.divIcon({className:'tour-road-pin',html:'<span>'+String(i+1)+'</span>',iconSize:[27,27],iconAnchor:[13,13]}),title:name,alt:name,keyboard:true}).addTo(layers);
      const tip=document.createElement('span');tip.textContent=name;marker.bindTooltip(tip,{direction:'top',offset:[0,-14]});
    });
    const bounds=fitIds.map(id=>latLng(pointCoordinates(id)));
    for(const segment of roads??tourRoadSegments(fitIds)){
      if(segment.road)for(const point of segment.road)bounds.push(latLng(point));
    }
    map.invalidateSize({pan:false});
    if(bounds.length)map.fitBounds(L.latLngBounds(bounds),{padding:[28,28],maxZoom:12,animate:false});
  },[ready,ids,fitIds,lang,roads,explore]);
  return <div className="tour-map-frame">
    <div className={'tour-map-leaflet'+(ready?' is-ready':'')} ref={host} aria-label={explore?(ru?'Карта всех мест':'Map of places'):ru?'Интерактивная карта маршрута по дорогам':'Interactive map of the road route'} />
    {!ready&&fallback}
    {ready&&tileError&&<p className="tour-map-tile-status" role="status">{ru?'Часть подложки не загрузилась. Маршрут остаётся на карте.':'Some map tiles did not load. The route is still visible.'}</p>}
  </div>;
}
