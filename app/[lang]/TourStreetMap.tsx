"use client";
import {useEffect,useRef,useState,type ReactNode} from 'react';
import type {Map as LeafletMap,FeatureGroup,LatLngTuple} from 'leaflet';
import type {Locale} from '@/lib/i18n';
import type {RoadPoint,TourRoadSegment} from '@/lib/trip-pdf/tour-routes';
import {arrangeStops,numberedStops} from '@/lib/travel/route-stops.mjs';
import 'leaflet/dist/leaflet.css';

const latLng=([lon,lat]:RoadPoint):LatLngTuple=>[lat,lon];

type MapProps = {
  points: Record<string, {lat:number; lng:number; ru:string; en:string; fr: string; it: string}>;
  ids: string[];
  fitIds: string[];
  lang: Locale;
  fallback: ReactNode;
  roads: (TourRoadSegment & {surface?:"walk"|"track"})[];
  fitRoads?: TourRoadSegment[];
  explore?: {selected:string; pick:(id:string)=>void};
  overviewLabels?: Record<string, string>;
  spreadPins?: boolean;
  detour?: {lat:number; lng:number; title:string; href:string};
};

export default function TourStreetMap({ids,fitIds,lang,fallback,roads,fitRoads=roads,explore,points,overviewLabels,spreadPins,detour}:MapProps){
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
        const map=L.map(node,{zoomControl:false,scrollWheelZoom:false,minZoom:3,zoomSnap:0.25,maxZoom:17,attributionControl:true});
        mapRef.current=map;
        map.attributionControl.setPrefix(false);
        L.control.zoom({position:'topright',zoomInTitle:lang === "fr" ? "Zoom dans" : lang === "it" ? "Ingrandisci" : ru?'Приблизить':'Zoom in',zoomOutTitle:lang === "fr" ? "Zoom arrière" : lang === "it" ? "Riduci" : ru?'Отдалить':'Zoom out'}).addTo(map);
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
  },[ru,lang]);
  useEffect(()=>{
    const L=leafletRef.current,map=mapRef.current,layers=layersRef.current;
    if(!ready||!L||!map||!layers)return;
    layers.clearLayers();
    const position=(id:string):LatLngTuple=>[points[id].lat,points[id].lng];
    if(explore){
      const bounds=L.latLngBounds([]);
      for(const id of ids){
        const pos=position(id);
        bounds.extend(pos);
        const active=explore.selected===id;
        const name=points[id][lang];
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
        map.setView(position(explore.selected),Math.max(map.getZoom(),11),{animate:false});
      }else if(bounds.isValid())map.fitBounds(bounds,{padding:[26,26],maxZoom:11,animate:false});
      return;
    }
    for(const segment of roads){
      if(segment.road){
        const line=segment.road.map(latLng);
        L.polyline(line,{color:'#fff',weight:8,opacity:.92,interactive:false,className:'tour-road-casing'}).addTo(layers);
        L.polyline(line,{color:'#126c5b',weight:4.5,opacity:1,interactive:false,className:'tour-road-line'}).addTo(layers);
      }
      const walk=segment.surface==="walk",track=segment.surface==="track";
      for(const gap of segment.gaps)L.polyline(gap.map(latLng),{
        color:walk?'#193832':track?'#8d542f':'#b65c20',weight:4,dashArray:walk?'1 7':track?'10 6':'6 6',
        interactive:false,className:'tour-road-gap'
      }).addTo(layers);
    }
    const bounds=fitIds.map(id=>position(id));
    // Optional side trips do not change stop numbers or the scheduled road line.
    if(detour){
      const pos:LatLngTuple=[detour.lat,detour.lng];
      bounds.push(pos);
      const icon=L.divIcon({className:'exp-detour-pin',iconSize:[22,22],iconAnchor:[11,11]});
      const marker=L.marker(pos,{icon,title:detour.title,alt:detour.title}).addTo(layers);
      const link=document.createElement('a');
      link.href=detour.href;
      link.target='_blank';
      link.rel='noopener noreferrer';
      link.textContent=detour.title+' ↗';
      marker.bindPopup(link);
    }
    for(const segment of fitRoads){
      if(segment.road)for(const point of segment.road)bounds.push(latLng(point));
      for(const gap of segment.gaps)for(const point of gap)bounds.push(latLng(point));
    }
    if(!bounds.length)return;
    const frame=()=>{
      map.invalidateSize({pan:false});
      map.fitBounds(L.latLngBounds(bounds),{paddingTopLeft:[26,46],paddingBottomRight:[spreadPins?58:26,40],maxZoom:13,animate:false});
    };
    frame();
    const pins=L.layerGroup().addTo(layers);
    const stops=numberedStops(ids);
    const drawPins=()=>{
      pins.clearLayers();
      // Spread close stops sideways, leaving the top and bottom clear for controls.
      const badges=spreadPins?arrangeStops(stops,id=>{
        const p=map.project(position(id));
        return {x:p.y,y:p.x};
      }):stops.map(stop=>({...stop,dx:0,dy:0}));
      for(const {id,numbers,dx,dy} of badges){
        const name=points[id][lang];
        const caption=overviewLabels?.[id];
        const line=dx||dy?'<i style="width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(-dx,-dy)+'rad)"></i>':'';
        const icon=overviewLabels
          ? L.divIcon({className:caption?'exp-pin exp-pin-label':'exp-pin',iconSize:[12,12],iconAnchor:[6,6]})
          : L.divIcon({className:'tour-road-pin',html:line+'<span>'+numbers[0]+'</span>',iconSize:[27,27],iconAnchor:[13-dy,13-dx]});
        const marker=L.marker(position(id),{icon,title:name,alt:name,keyboard:true,zIndexOffset:caption?500:0}).addTo(pins);
        const tip=document.createElement('span');
        tip.textContent=caption||name;
        marker.bindTooltip(tip,{direction:'top',offset:[dy,overviewLabels?-6:dx-14],permanent:!!caption});
      }
    };
    drawPins();
    if(spreadPins)map.on("zoomend",drawPins);
    map.on("resize",frame);
    return ()=>{map.off("resize",frame);map.off("zoomend",drawPins)};
  },[ready,ids,fitIds,lang,roads,fitRoads,explore,points,overviewLabels,spreadPins,detour]);
  return <div className="tour-map-frame">
    {/* Keep className stable so React preserves Leaflet's container and touch classes. */}
    <div className="tour-map-leaflet" data-ready={ready} ref={host} aria-label={explore?(lang === "fr" ? "Carte des lieux" : lang === "it" ? "Mappa dei luoghi" : ru?'Карта всех мест':'Map of places'):lang === "fr" ? "Carte interactive de l’itinéraire routier" : lang === "it" ? "Mappa interattiva dell’itinerario" : ru?'Интерактивная карта маршрута по дорогам':'Interactive map of the road route'} />
    {!ready&&fallback}
    {ready&&tileError&&<p className="tour-map-tile-status" role="status">{lang === "fr" ? "Certaines tuiles de carte ne se sont pas chargées. La route est encore visible." : lang === "it" ? "Alcune parti della mappa non sono state caricate. Il percorso resta visibile." : ru?'Часть подложки не загрузилась. Маршрут остаётся на карте.':'Some map tiles did not load. The route is still visible.'}</p>}
  </div>;
}
