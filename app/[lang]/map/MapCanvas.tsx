"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import type {Map as LeafletMap,LatLngTuple,Marker} from "leaflet";
import type {TourRoadSegment} from "@/lib/trip-pdf/tour-routes";
import city from "@/lib/travel/bishkek.json";
import type {Collection} from "./BishkekList";
import extent from "@/lib/travel/kyrgyzmap-area.json";
import "leaflet/dist/leaflet.css";
import {groupPins} from "./pin-groups.mjs";
import {numberedStops,arrangeStops} from "@/lib/travel/route-stops.mjs";
import {useMapViewport} from "./MapSheet";
import "./pin-groups.css";

const bounds=extent.bounds as [LatLngTuple,LatLngTuple];
const inCity=(id:string)=>city.sights.includes(id)||city.bars.includes(id);
type Leaflet=typeof import("leaflet");
type MapState={map:LeafletMap;L:Leaflet};
type Props={suggestions:string[];choosing:boolean;collection:Collection|null;lang:"ru"|"en";ids:string[];segments:TourRoadSegment[];selected:string;onPlace:(id:string)=>void;overview:number};
export default function MapCanvas({points,matches,suggestions,choosing,collection,lang,ids,segments,selected,onPlace,overview}:Props & {matches?:string[];points:Record<string,{lat:number;lng:number;ru:string;en:string}>}){
  useMapViewport();
  const point=useCallback((id:string):LatLngTuple=>[points[id].lat,points[id].lng],[points]);
  const manualView=useRef<{center:LatLngTuple;zoom:number}|null>(null);
  const node=useRef<HTMLDivElement>(null);
  const [instance,ready]=useState<MapState>();
  const [layout,setLayout]=useState(0);
  const autoZoom=useRef<number|undefined>(undefined);
  const [error,failed]=useState(false);
  const ru=lang==="ru";
  useEffect(()=>{
    const host=node.current;
    if(!host)return;
    let disposed=false,map:LeafletMap|undefined,resize:ResizeObserver|undefined;
    async function start(){
      const L=await import("leaflet");
      if(disposed||!host)return;
      const area=L.latLngBounds(bounds);
      const view=L.map(host,{zoomControl:false,zoomSnap:.125,zoomDelta:.75,minZoom:3,maxZoom:18,
        maxBounds:area.pad(.065),maxBoundsViscosity:1,bounceAtZoomLimits:false,scrollWheelZoom:true});
      map=view;
      // The unlocked catalogue is much denser. Keep the full set of pins and
      // scale only their visual footprint, without shrinking the tap targets.
      const scalePins=()=>{
        const size=Math.round(Math.min(23,Math.max(10,10+5*(view.getZoom()-5))));
        view.getContainer().style.setProperty("--pin-size",size+"px");
      };
      view.on("zoomend",scalePins);
      view.attributionControl.setPrefix(false);
      L.control.zoom({position:"topright",zoomInTitle:ru?"Приблизить":"Zoom in",zoomOutTitle:ru?"Отдалить":"Zoom out"}).addTo(view);
      L.control.scale({imperial:false}).addTo(view);
      const frame=()=>{
        const reset=!view.getZoom()||view.getZoom()<=view.getMinZoom()+.01;
        view.invalidateSize({pan:true,animate:false});
        view.setMinZoom(3);
        const min=view.getBoundsZoom(area,false,L.point(30,Math.min(105,host.clientHeight*.46)));
        view.setMinZoom(min);
        if(reset)view.setView(area.getCenter(),min,{animate:false});
      };
      view.fitBounds(area,{padding:[15,Math.min(53,host.clientHeight*.23)],animate:false});
      frame();
      scalePins();
      // Same cut-out and Kazakhstan tint as KyrgyzMap, below routes and markers.
      view.createPane("country-mask").style.zIndex="350";
      const renderer=L.svg({pane:"country-mask",padding:.6});
      const style={renderer,pane:"country-mask",interactive:false,stroke:false,smoothFactor:.35};
      L.polygon(extent.north as LatLngTuple[][],{...style,fillColor:"#72bd87",fillOpacity:.2}).addTo(view);
      const outside:LatLngTuple[]=[[20,45],[20,110],[63,110],[63,45]];
      L.polygon([outside,...extent.area as LatLngTuple[][]],{...style,fillRule:"evenodd",fillColor:"#e5eee9",fillOpacity:1,className:"km-cutout"}).addTo(view);
      const tile=L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{
        noWrap:true,bounds:area,maxZoom:19,referrerPolicy:"strict-origin-when-cross-origin",
        attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap contributors</a> · geoBoundaries'
      }).addTo(view);
      let failures=0;
      tile.on("tileerror",()=>{if(!disposed&&++failures>3)failed(true)});
      tile.on("tileload",()=>{if(!disposed){failures=0;failed(false)}});
      resize=new ResizeObserver(()=>{
        if(disposed||!host.clientHeight||!host.clientWidth)return;
        const manual=autoZoom.current!==undefined&&Math.abs(view.getZoom()-autoZoom.current)>.01;
        frame();
        if(!manual)setLayout(n=>n+1);
      });
      resize.observe(host);
      ready({map:view,L});
    }
    start().catch(()=>{if(!disposed)failed(true)});
    return ()=>{disposed=true;resize?.disconnect();map?.remove()};
  },[ru]);
  useEffect(()=>{
    if(!instance)return;
    const {L,map}=instance;
    const layer=L.featureGroup().addTo(map);
    for(const {road} of matches?[]:segments){
      if(!road)continue;
      const track=road.map(([lng,lat]):LatLngTuple=>[lat,lng]);
      L.polyline(track,{color:"#fff",weight:8,opacity:.94,interactive:false}).addTo(layer);
      L.polyline(track,{color:"#117567",weight:4.5,interactive:false,className:"tour-road-line"}).addTo(layer);
    }
    const places=collection?city[collection]:matches??Object.keys(points);
    const numbered=numberedStops(collection?places:ids);
    const stops=new Set(numbered.map(s=>s.id));
    const options=new Set(suggestions);
    const cityOnly=L.layerGroup();
    const updateCity=()=>{
      if(map.getZoom()>=13)cityOnly.addTo(map);
      else cityOnly.remove();
    };
    function choose(id:string){
      if(choosing&&!selected){
        const {lat,lng}=map.getCenter();
        manualView.current={center:[lat,lng],zoom:map.getZoom()};
      }
      onPlace(id);
    }
    const candidates=new Map<string,Marker>();
    const ordinary=L.layerGroup().addTo(map);
    for(const id of places){
      if(stops.has(id))continue;
      const name=points[id][lang], active=selected===id, suggested=options.has(id);
      const marker=L.marker(point(id),{
        title:name,alt:name,zIndexOffset:active?2000:suggested?800:0,
        icon:L.divIcon({className:"km-pin"+(active?" selected":"")+(suggested?" km-suggested":""),
          iconSize:[26,26],iconAnchor:[13,13],html:"<span></span>"})
      });
      if(active||suggested)marker.addTo(layer);
      else if(!matches&&inCity(id))marker.addTo(cityOnly);
      else candidates.set(id,marker);
      const tip=document.createElement("span");tip.textContent=name;
      marker.bindTooltip(tip,{permanent:active,direction:"top",offset:[0,-12],className:"km-tooltip"});
      marker.on("click",()=>choose(id));
    }
    // Project against the world, not the viewport. Panning moves Leaflet's
    // layers together without changing membership or replacing focused pins.
    const drawPins=()=>{
      updateCity();
      ordinary.clearLayers();
      const zoom=map.getZoom();
      const visits=matches?numbered.filter(stop=>matches.includes(stop.id)):numbered;
      const badges=arrangeStops(visits,id=>map.project(point(id)));
      for(const badge of badges){
        const {id,label,width,dx,dy,numbers}=badge;
        const active=id===selected;
        const text=points[id][lang]+" · "+numbers.join(", ");
        const icon=L.divIcon({
          className:"km-visit"+(collection==="bars"?" km-bar":"")+(active?" selected":""),
          iconSize:[width+8,38],iconAnchor:[width/2+4-dx,19-dy],
          html:(dx||dy?'<i style="width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(-dy,-dx)+'rad)"></i>':"")+"<span>"+label+"</span>"
        });
        const marker=L.marker(point(id),{title:text,alt:text,icon,zIndexOffset:active?2200:1300})
          .addTo(ordinary).on("click",()=>choose(id));
        const tip=document.createElement("span");tip.textContent=text;
        marker.bindTooltip(tip,{permanent:active,direction:"top",offset:[dx,dy-14],className:"km-tooltip"});
        marker.getElement()?.setAttribute("aria-label",text);
      }
      const groups=groupPins([...candidates.keys()],id=>map.project(point(id)),map.getSize().x,zoom,Object.keys(points).length);
      // Leave the numbered stops tappable. Nearby unrelated markers return
      // when zooming in or searching for the next place.
      const reserved=choosing||matches||selected||zoom>=16?[]:badges.map(b=>{
        const p=map.project(point(b.id));
        return {x:p.x+b.dx,y:p.y+b.dy,width:b.width};
      });
      for(const group of groups){
        const area=L.latLngBounds(group.map(point));
        const pos=map.project(area.getCenter());
        const radius=group.length>1?21:13;
        if(reserved.some(b=>Math.abs(b.x-pos.x)<b.width/2+radius&&Math.abs(b.y-pos.y)<17+radius))continue;
        if(group.length===1){
          candidates.get(group[0])?.addTo(ordinary);
          continue;
        }
        const label=lang==="ru"?"Приблизить группу мест ("+group.length+")":"Zoom in on "+group.length+" places";
        const marker=L.marker(area.getCenter(),{
          title:label,keyboard:true,
          icon:L.divIcon({className:"km-pin-group",iconSize:[44,44],iconAnchor:[22,22],
            html:"<span>"+group.length+"</span>"})
        }).addTo(ordinary);
        marker.getElement()?.setAttribute("aria-label",label);
        const zoomIn=()=>{
          const fit=map.getBoundsZoom(area,false,L.point(92,140));
          map.setView(area.getCenter(),Math.min(16,Math.max(zoom+1,Number.isFinite(fit)?fit:zoom+2)),{animate:false});
        };
        marker.on("click",zoomIn).on("keydown",event=>{
          if(event.originalEvent.key!=="Enter"&&event.originalEvent.key!==" ")return;
          L.DomEvent.stop(event.originalEvent);
          zoomIn();
          map.getContainer().focus({preventScroll:true});
        });
      }
    };
    drawPins();
    map.on("zoomend resize",drawPins);
    return ()=>{map.off("zoomend resize",drawPins);ordinary.remove();cityOnly.remove();layer.remove()};
  },[instance,ids,lang,selected,segments,onPlace,collection,suggestions,choosing,point,points,matches]);
  // Resize only automatically fitted views. Keep manual zoom on the free map and selected place.
  const tripLayout=!selected&&(ids.length||collection||matches?.length)?layout:0;
  useEffect(()=>{
    if(!instance)return;
    const {L,map}=instance;
    if(!map.getContainer().clientHeight||!map.getContainer().clientWidth)return;
    map.invalidateSize({pan:true,animate:false});
    autoZoom.current=undefined;
    if(matches?.length){
      const h=map.getSize().y;
      map.fitBounds(matches.map(point),{paddingTopLeft:[32,h<=270?Math.min(76,h*.43):112],
        paddingBottomRight:[76,Math.min(45,h*.2)],maxZoom:matches.every(inCity)?17:11,animate:false});
      autoZoom.current=map.getZoom();
      return;
    }
    if(collection){
      const h=map.getSize().y;
      map.fitBounds(city[collection].map(point),{paddingTopLeft:[40,h<=270?Math.min(76,h*.43):118],
        paddingBottomRight:[80,Math.min(68,h*.2)],animate:false,maxZoom:16});
      autoZoom.current=map.getZoom();
      return;
    }
    if(selected){
      const zoom=inCity(selected)?17:Math.max(map.getZoom(),10);
      map.setView(point(selected),zoom,{animate:false});
      return;
    }
    const verticalPadding=Math.min(53,map.getSize().y*.23);
    if(choosing){
      const previous=manualView.current;
      if(previous)map.setView(previous.center,previous.zoom,{animate:false});
      else map.fitBounds(bounds,{padding:[15,verticalPadding],animate:false});
      return;
    }
    manualView.current=null;
    if(!ids.length){map.fitBounds(bounds,{padding:[15,verticalPadding],animate:false});return}
    const trip=L.latLngBounds(ids.map(point));
    for(const id of suggestions)trip.extend(point(id));
    for(const segment of segments)if(segment.road)for(const [x,y] of segment.road)trip.extend([y,x]);
    const {x:width,y:height}=map.getSize();
    const right=width<520?80:46;
    const top=height<=270?Math.min(78,height*.43):map.getContainer().closest(".km-trip-open")?85:122;
    map.fitBounds(trip,{paddingTopLeft:[36,top],paddingBottomRight:[right,Math.min(48,height*.22)],animate:false,maxZoom:12});
    autoZoom.current=map.getZoom();
  },[instance,ids,segments,selected,overview,tripLayout,collection,suggestions,choosing,point,matches]);
  return <>
    <div className="km-canvas" ref={node} aria-label={ru?"Карта Кыргызстана и юго-востока Казахстана":"Kyrgyzstan and south-eastern Kazakhstan"}/>
    {(!instance||error)&&<div className="km-hint" role="status">{error?(ru?"Не удалось загрузить часть карты. Обновите страницу.":"Some map data could not load. Reload the page."):(ru?"Загружаем карту…":"Loading map…")}</div>}
  </>;
}
