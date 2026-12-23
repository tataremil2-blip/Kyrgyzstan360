"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import type {Map as LeafletMap,LatLngTuple} from "leaflet";
import type {TourRoadSegment} from "@/lib/trip-pdf/tour-routes";
import type {ActiveCatalog} from "./active-catalog";
import type {Collection} from "./BishkekList";
import extent from "@/lib/travel/kyrgyzmap-area.json";
import "leaflet/dist/leaflet.css";
import {groupPins,separatePins,splitTownPins} from "./pin-groups.mjs";
import {layoutLockedPins} from "./locked-layout.mjs";
import "./locked-pins.css";
import {numberedStops,arrangeStops} from "@/lib/travel/route-stops.mjs";
import {useMapViewport} from "./MapSheet";
import "./pin-groups.css";

const bounds=extent.bounds as [LatLngTuple,LatLngTuple];
const noSuggestions:string[]=[];
const lockIcon='<svg aria-hidden="true" viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></svg>';
const noCity:ActiveCatalog["city"]={sights:[],bars:[]};
type Leaflet=typeof import("leaflet");
type MapState={map:LeafletMap;L:Leaflet};
type Props={stopOffset?:number;city?:ActiveCatalog["city"];approach?:[number,number][];guest?:boolean;routeOnly:boolean;showOverview?:boolean;suggestions:string[];choosing:boolean;collection:Collection|null;lang:"ru" | "en" | "it" | "fr";ids:string[];segments:(TourRoadSegment & {approximate?:boolean})[];selected:string;preserveView?:boolean;onPlace:(id:string,compact?:boolean)=>void;overview:number};
const leader=(dx:number,dy:number)=>dx||dy?'<i style="width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(-dy,-dx)+'rad)"></i>':"";
const latLng=([lng,lat]:[number,number]):LatLngTuple=>[lat,lng];
export default function MapCanvas({stopOffset=0,city=noCity,approach,guest=false,routeOnly,showOverview=false,points,matches,suggestions:nearby,choosing,collection,lang,ids,segments,selected,preserveView=false,onPlace,overview,lockedPins}:Props & {
  matches?:string[];points:Record<string,{lat:number;lng:number;ru:string;en:string;it:string; fr:string;locked?:boolean}>;
  lockedPins?:[number,number][];
}){
  useMapViewport();
  const hints=guest&&!routeOnly?lockedPins:undefined;
  const inCity=useCallback((id:string)=>city.sights.includes(id)||city.bars.includes(id),[city]);
  // Suggestions in the editing panel should not pull a ready-made trip out of frame.
  const suggestions=routeOnly?noSuggestions:nearby;
  const point=useCallback((id:string):[number,number]=>[points[id].lat,points[id].lng],[points]);
  const manualView=useRef<{ids:string[];overview:number;center:LatLngTuple;zoom:number}|null>(null);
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
      L.control.zoom({position:"topright",zoomInTitle:ru?"Приблизить":lang === "fr" ? "Zoom avant" : lang === "it" ? "Ingrandisci" : "Zoom in",zoomOutTitle:ru?"Отдалить":lang === "fr" ? "Zoom arrière" : lang === "it" ? "Riduci" : "Zoom out"}).addTo(view);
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
  },[lang,ru]);
  useEffect(()=>{
    if(!instance)return;
    const {L,map}=instance;
    const layer=L.featureGroup().addTo(map);
    const approaches=new Map<string,LatLngTuple[]>();
    // Search filters affect the pins, never the route. useTravelRoads only
    // returns validated legs for the current ordered list of stops.
    for(const {road,gaps,approximate} of segments){
      if(!road||road.length<2)continue;
      const track=road.map(latLng);
      L.polyline(track,{color:"#fff",weight:8,opacity:.94,interactive:false}).addTo(layer);
      L.polyline(track,{color:"#117567",weight:4.5,interactive:false,className:"tour-road-line",
        ...(approximate?{dashArray:"5 8"}:{})}).addTo(layer);
      for(const gap of gaps??[]){
        // The next leg may use this same access point in reverse. Two
        // overlapping dash patterns can otherwise look like a solid road.
        if(gap.length===2)approaches.set(gap.map(p=>p.join(",")).sort().join("/"),gap.map(latLng));
      }
    }
    for(const path of approaches.values()){
      L.polyline(path,{color:"#fff",weight:6,opacity:.85,interactive:false}).addTo(layer);
      L.polyline(path,{color:"#b65c20",weight:3.5,dashArray:"4 5",lineCap:"butt",interactive:false,className:"tour-road-gap"}).addTo(layer);
    }
    return ()=>{layer.remove()};
  },[instance,segments]);
  useEffect(()=>{
    if(!instance)return;
    const {L,map}=instance;
    const places=collection?city[collection]:routeOnly?[]:matches??Object.keys(points);
    const visits=numberedStops(collection?places:ids,collection?0:stopOffset);
    // Keep the visit numbers, but place public pins first. Coarse locks may
    // cluster on small screens and must never push a real stop off the map.
    const numbered=visits.filter(({id})=>!points[id].locked);
    const locked=visits.filter(({id})=>points[id].locked);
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
        manualView.current={ids,overview,center:[lat,lng],zoom:map.getZoom()};
      }
      onPlace(id,window.matchMedia("(max-width:760px), (max-height:500px) and (orientation:landscape)").matches);
    }
    const candidates:string[]=[], priority:string[]=[];
    const ordinary=L.layerGroup().addTo(map);
    function pin(id:string,dx=0,dy=0){
      const name=points[id][lang], active=selected===id, suggested=options.has(id);
      const marker=L.marker(point(id),{
        title:name,alt:name,zIndexOffset:active?2000:suggested?800:0,
        icon:L.divIcon({className:"km-pin"+(active?" selected":"")+(suggested?" km-suggested":""),
          iconSize:[26,26],iconAnchor:[13-dx,13-dy],html:leader(dx,dy)+"<span></span>"})
      });
      const tip=document.createElement("span");tip.textContent=name;
      marker.bindTooltip(tip,{permanent:active&&!preserveView,direction:"top",offset:[dx,dy-12],className:"km-tooltip"});
      return marker.on("click",()=>choose(id));
    }
    for(const id of places){
      if(stops.has(id))continue;
      if(id===selected||options.has(id))priority.push(id);
      else if(!guest&&!matches&&inCity(id))pin(id).addTo(cityOnly);
      else candidates.push(id);
    }
    // Project against the world, not the viewport. Panning moves Leaflet's
    // layers together without changing membership or replacing focused pins.
    const drawPins=()=>{
      updateCity();
      ordinary.clearLayers();
      const zoom=map.getZoom();
      const project=(id:string)=>map.project(point(id));
      const badges=arrangeStops(numbered,project);
      for(const badge of badges){
        const {id,label,width,dx,dy,numbers}=badge;
        const active=id===selected;
        const text=points[id][lang]+" · "+numbers.join(", ");
        const icon=L.divIcon({
          className:"km-visit"+(collection==="bars"?" km-bar":"")+(active?" selected":""),
          iconSize:[width+8,38],iconAnchor:[width/2+4-dx,19-dy],
          html:leader(dx,dy)+"<span>"+label+"</span>"
        });
        // Draw offset leaders behind badges at their actual coordinates.
        const zIndexOffset=active?2200:(dx||dy)?1300:1500;
        const marker=L.marker(point(id),{title:text,alt:text,icon,zIndexOffset})
          .addTo(ordinary).on("click",()=>choose(id));
        const tip=document.createElement("span");tip.textContent=text;
        marker.bindTooltip(tip,{permanent:active&&!preserveView,direction:"top",offset:[dx,dy-14],className:"km-tooltip"});
        marker.getElement()?.setAttribute("aria-label",text);
      }
      const {towns,rest}=guest ? {towns:[],rest:candidates} : splitTownPins(candidates,zoom);
      const groups=groupPins(rest,project,map.getSize().x,zoom,Object.keys(points).length,guest);
      // Leave the numbered stops tappable. Nearby unrelated markers return
      // when zooming in or searching for the next place.
      const reserved=badges.map(b=>{
        const p=project(b.id);
        return {x:p.x+b.dx,y:p.y+b.dy,width:b.width+8,height:38};
      });
      const singles:string[]=[];
      if(locked.length){
        const cells=locked.map(({id})=>point(id));
        const counts=new Map(cells.map((cell,i)=>[cell,locked[i].numbers.length]));
        const pins=layoutLockedPins(cells,p=>map.project(p),reserved,Math.min(zoom,9));
        for(const {cell,dx,dy,count} of pins){
          const total=(counts.get(cell)??1)+count-1;
          const token=L.marker(cell,{
            interactive:false,keyboard:false,autoPanOnFocus:false,
            icon:L.divIcon({className:"km-locked-pin shared-lock",iconSize:[26,26],
              iconAnchor:[13-dx,13-dy],html:leader(dx,dy)+lockIcon+(total>1?"<b>"+total+"</b>":"")})
          }).addTo(ordinary);
          token.getElement()?.setAttribute("aria-hidden","true");
        }
      }
      const occupied=reserved.slice();
      for(const group of groups){
        const area=L.latLngBounds(group.map(point));
        const pos=map.project(area.getCenter());
        const radius=group.length>1?21:13;
        if(!guest&&!choosing&&!matches&&!selected&&zoom<16&&reserved.some(b=>Math.abs(b.x-pos.x)<b.width/2+radius&&Math.abs(b.y-pos.y)<17+radius))continue;
        if(group.length===1){
          singles.push(group[0]);
          continue;
        }
        occupied.push({x:pos.x,y:pos.y,width:44,height:44});
        const label=lang==="ru"?"Приблизить группу мест ("+group.length+")":lang === "fr" ? "Agrandir le groupe de " + group.length + " lieux" : lang === "it" ? "Ingrandisci il gruppo di "+group.length+" luoghi" : "Zoom in on "+group.length+" places";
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
      // Reserve non-clustered sights too, so a town still has its own tap
      // target and a leader back to its exact coordinates.
      if(!guest)for(const id of singles){
        const p=project(id);
        occupied.push({x:p.x,y:p.y,width:26,height:26});
        pin(id).addTo(ordinary);
      }
      const targets=guest?[...priority,...singles]:[...priority,...towns];
      for(const {id,dx,dy} of separatePins(targets,project,occupied)){
        pin(id,dx,dy).addTo(ordinary);
        if(hints){
          const p=project(id);
          occupied.push({x:p.x+dx,y:p.y+dy,width:26,height:26});
        }
      }
      if(hints){
        // Decorative only. The guest counter links to the full map.
        for(const {cell,dx,dy,count} of layoutLockedPins(hints,p=>map.project(p),occupied,zoom)){
          const marker=L.marker(cell,{
            interactive:false, keyboard:false, autoPanOnFocus:false, zIndexOffset:-10000,
            icon:L.divIcon({className:"km-locked-pin",iconSize:[24,24],iconAnchor:[12-dx,12-dy],
              html:lockIcon+(count>1?"<b>"+count+"</b>":"")})
          }).addTo(ordinary);
          marker.getElement()?.setAttribute("aria-hidden","true");
        }
      }
    };
    drawPins();
    map.on("zoomend resize",drawPins);
    return ()=>{map.off("zoomend resize",drawPins);ordinary.remove();cityOnly.remove()};
  },[instance,ids,stopOffset,lang,selected,preserveView,onPlace,collection,suggestions,choosing,point,points,matches,guest,routeOnly,overview,city,inCity,hints]);
  // Resize only automatically fitted views. Keep manual zoom on the free map and selected place.
  const tripLayout=!selected&&(ids.length||collection||matches?.length)?layout:0;
  useEffect(()=>{
    if(!instance)return;
    const {L,map}=instance;
    if(!map.getContainer().clientHeight||!map.getContainer().clientWidth)return;
    map.invalidateSize({pan:true,animate:false});
    autoZoom.current=undefined;
    // A quick pin selection must not zoom to the place or refit on delayed road data.
    if(preserveView)return;
    const canvas=map.getContainer();
    const {x:width,y:height}=map.getSize();
    const frame=canvas.getBoundingClientRect();
    const dock=canvas.closest(".km")?.querySelector(".km-dock")?.getBoundingClientRect();
    // A dock outside the canvas already reserves space in the page layout.
    const overlap=dock&&dock.height&&dock.right>frame.left&&dock.left<frame.right
      ?Math.max(0,frame.bottom-dock.top):0;
    const bottom=Math.min(height*.4,Math.max(Math.min(48,height*.22),overlap+24));
    if(matches?.length){
      const h=map.getSize().y;
      map.fitBounds(matches.map(point),{paddingTopLeft:[32,h<=270?Math.min(76,h*.43):112],
        paddingBottomRight:[76,bottom],maxZoom:matches.every(inCity)?17:11,animate:false});
      autoZoom.current=map.getZoom();
      return;
    }
    if(collection){
      const h=map.getSize().y;
      map.fitBounds(city[collection].map(point),{paddingTopLeft:[40,h<=270?Math.min(76,h*.43):118],
        paddingBottomRight:[80,Math.max(bottom,Math.min(68,h*.2))],animate:false,maxZoom:16});
      autoZoom.current=map.getZoom();
      return;
    }
    if(selected){
      const zoom=inCity(selected)?17:Math.max(map.getZoom(),10);
      map.setView(point(selected),zoom,{animate:false});
      return;
    }
    // Restore a manual pan only on closing a place without adding it.
    // A changed route (including a direct stops URL) must fit its new legs.
    const previous=manualView.current;
    if(choosing&&previous?.ids===ids&&previous.overview===overview){
      map.setView(previous.center,previous.zoom,{animate:false});
      return;
    }
    manualView.current=null;
    if(showOverview||!ids.length||(choosing&&ids.length===1&&!suggestions.length)){
      const verticalPadding=Math.min(53,height*.23);
      map.setMaxBounds(L.latLngBounds(bounds).pad(.065));
      map.fitBounds(bounds,{paddingTopLeft:[15,verticalPadding],paddingBottomRight:[15,Math.max(bottom,verticalPadding)],animate:false});
      return;
    }
    const trip=L.latLngBounds(ids.map(point));
    for(const segment of segments)if(segment.road)for(const [x,y] of segment.road)trip.extend([y,x]);
    const invitation=!!canvas.closest(".shared-stage");
    const right=invitation?68:width<520?80:46;
    const top=invitation?Math.min(82,height*.27):height<=270?Math.min(78,height*.43):canvas.closest(".km-trip-open")?85:136;
    const options=L.latLngBounds([...suggestions.map(point),trip.getNorthEast(),trip.getSouthWest()]);
    const padding=L.point(36+right,top+bottom);
    // A distant suggestion must not shrink a short drive into a pair of
    // overlapping pins. All three alternatives remain available in the sheet.
    const showOptions=ids.length===1||height>=210&&map.getBoundsZoom(options,false,padding)>=map.getBoundsZoom(trip,false,padding)-1;
    // Leaflet clamps fitBounds near the country border even when this puts a
    // northern stop under the toolbar. Allow just the fitted frame as well.
    map.setMaxBounds(L.latLngBounds([]));
    const frameBounds=approach?L.latLngBounds(approach.map(latLng)):showOptions?options:trip;
    map.fitBounds(frameBounds,{paddingTopLeft:[36,top],paddingBottomRight:[right,invitation?Math.min(84,height*.3):bottom],animate:false,
      maxZoom:invitation&&ids.every(id=>points[id].locked)?9:approach?18:12});
    map.setMaxBounds(L.latLngBounds(bounds).pad(.065).extend(map.getBounds()));
    autoZoom.current=map.getZoom();
  },[instance,ids,segments,selected,preserveView,overview,showOverview,tripLayout,collection,suggestions,choosing,point,points,matches,approach,city,inCity]);
  return <>
    <div className="km-canvas" ref={node} aria-label={ru?"Карта Кыргызстана и юго-востока Казахстана":lang === "fr" ? "Kirghizistan et sud-est du Kazakhstan" : lang === "it" ? "Kirghizistan e Kazakistan sudorientale" : "Kyrgyzstan and south-eastern Kazakhstan"}/>
    {(!instance||error)&&<div className="km-hint" role="status">{error?(ru?"Не удалось загрузить часть карты. Обновите страницу.":lang === "fr" ? "Certaines données de la carte n’ont pas pu être chargées. Actualisez la page." : lang === "it" ? "Impossibile caricare alcuni dati della mappa. Ricarica la pagina." : "Some map data could not load. Reload the page."):(ru?"Загружаем карту…":lang === "fr" ? "Chargement de la carte…" : lang === "it" ? "Caricamento della mappa…" : "Loading map…")}</div>}
  </>;
}
