"use client";

import {useEffect,useRef,useState,type ReactNode} from "react";

export type PreviewData = {
  kind:string; group?:string; intro:string; ids:number[]; files:Record<number,string[]>; direct:number;
  originals?:string[]; area?:string[]; more?:string; local?:boolean;
};
type Props = {id:string; name:string; lang:"ru" | "en" | "it" | "fr"; series:PreviewData};
const cdn="https://upload.wikimedia.org/wikipedia/commons/";
const queries:Record<string,string>={
  "33-parrots-viewpoint":"перевал 33 попугая Сон-Куль Кыргызстан",
  "enilchek-hot-adit":"Энильчек горячая штольня Кыргызстан",
  "kochkor-felt-museum":"Kochkor felt museum Kyrgyzstan"
};

function photo(series:PreviewData,id:number|string){
  if(typeof id==="string")return {preview:id,large:id,artist:"Kyrgyzstan360",source:"",license:"",licenseUrl:""};
  const [title,hash,artist,license,licenseUrl,originalWidth]=series.files[id];
  const file=encodeURIComponent(title.replaceAll(" ","_"));
  const path=hash[0]+"/"+hash+"/"+file;
  const original=cdn+path;
  // Covers and filmstrips are served locally. Only request a larger Commons
  // image for the open slide, so a slow CDN never leaves an empty gallery.
  const preview="/map-photos/"+id+".jpg";
  const large=Number(originalWidth)<=1280?original:cdn+"thumb/"+path+"/1280px-"+file;
  return {artist,license,licenseUrl,preview,large:series.local?preview:large,
    source:"https://commons.wikimedia.org/wiki/File:"+file};
}

export default function PlacePreview({favourite,...props}:Props & {favourite?:ReactNode}){
  return <>
    {props.series.kind&&<small>{props.series.kind}</small>}
    <div className="km-name"><h3>{props.name}</h3>{favourite}</div>
    <div className="km-preview">
      <PlaceGallery key={props.id} {...props}/>
      <p>{props.series.intro}</p>
    </div>
  </>;
}

function PlaceGallery({id,name,lang,series}:Props){
  const ru=lang==="ru";
  const [index,select]=useState(0);
  const [opened,expand]=useState(false);
  const [failed,skip]=useState<(number|string)[]>([]);
  const dialog=useRef<HTMLDialogElement>(null);
  const start=useRef<[number,number]|null>(null);
  useEffect(()=>{
    if(opened)dialog.current?.querySelector('.kg-strip [aria-current="true"]')
      ?.scrollIntoView({block:"nearest",inline:"nearest"});
  },[opened,index]);
  const ids=[...(series.originals??[]),...series.ids].filter(pid=>!failed.includes(pid));
  const count=ids.length;
  const search=series.more||"https://www.google.com/search?tbm=isch&q="+encodeURIComponent(queries[id]||name);
  const linkTitle=id.endsWith("-bar")?(ru?"Фото бара":lang === "fr" ? "Photos du bar" : lang === "it" ? "Foto del bar" : "Bar photos"):
    series.more?(ru?"Посмотреть место":lang === "fr" ? "Voir le lieu" : lang === "it" ? "Esplora il luogo" : "View place"):(ru?"Найти фото":lang === "fr" ? "Rechercher des photos" : lang === "it" ? "Cerca foto" : "Find photos");
  const external=<a className="kg-more" target="_blank" rel="noopener noreferrer" href={search}>
    {linkTitle} · {name} ↗</a>;
  if(!count)return external;
  const at=index%count;
  const pid=ids[at];
  const area=typeof pid==="number"&&series.ids.indexOf(pid)>=series.direct&&series.area?.[ru?0:1];
  const title=area?(ru?"В регионе · ":lang === "fr" ? "Dans la région · " : lang === "it" ? "Nella regione · " : "In the region · ")+area:name;
  const shot=photo(series,pid);
  const position=(at+1)+" / "+count;
  const move=(d:number)=>select((at+d+count)%count);
  const arrows=count>1&&[-1,1].map(d=><button key={d} type="button" className={"kg-arrow "+(d===1?"kg-next":"kg-prev")}
    aria-label={d===1?(ru?"Следующее фото":lang === "fr" ? "Photo suivante" : lang === "it" ? "Foto successiva" : "Next photo"):(ru?"Предыдущее фото":lang === "fr" ? "Photo précédente" : lang === "it" ? "Foto precedente" : "Previous photo")} onClick={()=>move(d)}>
    <svg aria-hidden="true" viewBox="0 0 24 24"><path d={d===1?"m9 5 7 7-7 7":"m15 5-7 7 7 7"}/></svg>
  </button>);
  const swipe={
    onTouchStart:(e:React.TouchEvent)=>{const t=e.touches[0];start.current=e.touches.length===1?[t.clientX,t.clientY]:null},
    onTouchEnd:(e:React.TouchEvent)=>{
      const t=e.changedTouches[0],s=start.current;start.current=null;
      if(!s)return;
      const dx=t.clientX-s[0];
      if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-s[1]))move(dx<0?1:-1);
    }
  };
  const frame=<img key={pid} src={opened?shot.large:shot.preview} alt={title+" · "+position} decoding="async" referrerPolicy="no-referrer"
    onLoad={e=>{e.currentTarget.dataset.loaded="true"}}
    onError={e=>{
      if(opened&&!e.currentTarget.dataset.retry&&shot.large!==shot.preview){
        e.currentTarget.dataset.retry="true";e.currentTarget.src=shot.preview;return;
      }
      skip(existing=>[...existing,pid]);
    }}/>;
  return <div className="kg-gallery">
    <div className="kg-cover" {...swipe}>
      <button type="button" className="kg-open" aria-label={(ru?"Открыть галерею · ":lang === "fr" ? "Ouvrir la galerie · " : lang === "it" ? "Apri galleria · " : "Open gallery · ")+title}
        onClick={()=>{expand(true);dialog.current?.showModal()}}>
        {!opened&&frame}
        <span className="kg-count"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1"/></svg>{position}</span>
        {area&&<span className="kg-region">{title}</span>}
      </button>
      {!opened&&arrows}
    </div>
    {((!series.direct&&!series.originals?.length)||series.more)&&external}
    <dialog className="kg-light" ref={dialog} aria-label={name} onClose={()=>expand(false)}
      onKeyDown={e=>{
        e.stopPropagation();
        if(e.key==="ArrowRight")move(1);
        if(e.key==="ArrowLeft")move(-1);
      }}>
      <div className="kg-top"><strong>{name}</strong><span aria-live="polite">{position}</span>
        <button type="button" aria-label={ru?"Закрыть галерею":lang === "fr" ? "Fermer la galerie" : lang === "it" ? "Chiudi galleria" : "Close gallery"} onClick={()=>dialog.current?.close()}>×</button>
      </div>
      {opened&&<div className="kg-view" {...swipe}>
        {frame}
        {shot.large!==shot.preview&&<img key={"preview-"+pid} className="kg-placeholder" alt="" referrerPolicy="no-referrer"
          src={shot.preview} onError={e=>e.currentTarget.hidden=true}/>}
        {arrows}
      </div>}
      <div className="kg-credit">
        {area&&<strong>{title}</strong>}
        {shot.source?<><a href={shot.source} target="_blank" rel="noopener noreferrer">{shot.artist} · Wikimedia Commons ↗</a>
        {" · "}{shot.licenseUrl?<a href={shot.licenseUrl} target="_blank" rel="noopener noreferrer">{shot.license}</a>:shot.license}</>:<span>© {shot.artist}</span>}
      </div>
      <div className="kg-strip">
        {opened&&ids.map((i,n)=><button type="button" key={i} aria-label={(ru?"Фото ":lang === "fr" ? "Photo " : lang === "it" ? "Foto " : "Photo ")+(n+1)} aria-current={i===pid} onClick={()=>select(n)}>
          <img src={photo(series,i).preview} referrerPolicy="no-referrer" alt="" loading="lazy" onError={e=>e.currentTarget.hidden=true}/>
          <span>{n+1}</span>
        </button>)}
      </div>
    </dialog>
  </div>
}
