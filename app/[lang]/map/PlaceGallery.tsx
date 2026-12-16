"use client";

import {useRef,useState} from "react";
import catalog from "@/lib/travel/place-photos.json";

type Series = {ids:number[];direct:number;area?:string[];more?:string};
const places:Record<string,Series>=catalog.places;
const files:Record<string,string[]>=catalog.files;
const cdn="https://upload.wikimedia.org/wikipedia/commons/";
const queries:Record<string,string>={
  "kegen-border":"КПП Кеген Каркара Казахстан",
  "33-parrots-viewpoint":"перевал 33 попугая Сон-Куль Кыргызстан",
  "issyk-kul-hot-springs":"горячие источники Ак-Суу Каракол Кыргызстан",
  "altyn-arashan-hot-springs":"Алтын-Арашан термальные источники",
  "enilchek-hot-adit":"Энильчек горячая штольня Кыргызстан",
  "kochkor-felt-museum":"Kochkor felt museum Kyrgyzstan"
};

function photo(id:number,width:number){
  const [title,hash,artist,license,licenseUrl,originalWidth]=files[id];
  const file=encodeURIComponent(title.replaceAll(" ","_"));
  const path=hash[0]+"/"+hash+"/"+file;
  const original=cdn+path;
  return {artist,license,licenseUrl,original,
    src:Number(originalWidth)<=width?original:cdn+"thumb/"+path+"/"+width+"px-"+file,
    source:"https://commons.wikimedia.org/wiki/File:"+file};
}

export default function PlaceGallery({id,name,lang}:{id:string;name:string;lang:"en"|"ru"}){
  const series=places[id];
  const ru=lang==="ru";
  const [index,select]=useState(0);
  const [opened,expand]=useState(false);
  const [failed,skip]=useState<number[]>([]);
  const dialog=useRef<HTMLDialogElement>(null);
  const start=useRef<[number,number]|null>(null);
  if(!series)return null;
  const ids=series.ids.filter(pid=>!failed.includes(pid));
  const count=ids.length;
  const search=series.more||"https://www.google.com/search?tbm=isch&q="+encodeURIComponent(queries[id]||name);
  const linkTitle=id.endsWith("-bar")?(ru?"Фото бара":"Bar photos"):
    series.more?(ru?"Посмотреть место":"View place"):(ru?"Найти фото":"Find photos");
  const external=<a className="kg-more" target="_blank" rel="noopener noreferrer" href={search}>
    {linkTitle} · {name} ↗</a>;
  if(!count)return external;
  const at=index%count;
  const pid=ids[at];
  const area=series.ids.indexOf(pid)>=series.direct&&series.area?.[ru?0:1];
  const title=area||name;
  const shot=photo(pid,opened?1280:960);
  const position=(at+1)+" / "+count;
  const move=(d:number)=>select((at+d+count)%count);
  const arrows=count>1&&[-1,1].map(d=><button key={d} type="button" className={"kg-arrow "+(d===1?"kg-next":"kg-prev")}
    aria-label={d===1?(ru?"Следующее фото":"Next photo"):(ru?"Предыдущее фото":"Previous photo")} onClick={()=>move(d)}>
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
  const frame=<img key={shot.src} src={shot.src} alt={title+" · "+position} decoding="async" referrerPolicy="no-referrer"
    onLoad={e=>{e.currentTarget.dataset.loaded="true"}}
    onError={e=>{
      if(!e.currentTarget.dataset.retry&&shot.src!==shot.original){
        e.currentTarget.dataset.retry="true";e.currentTarget.src=shot.original;return;
      }
      skip(existing=>[...existing,pid]);
    }}/>;
  return <div className="kg-gallery">
    <div className="kg-cover" {...swipe}>
      <button type="button" className="kg-open" aria-label={(ru?"Открыть галерею · ":"Open gallery · ")+title}
        onClick={()=>{expand(true);dialog.current?.showModal()}}>
        {!opened&&frame}
        <span className="kg-count"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m4 17 5-5 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1"/></svg>{position}</span>
        {area&&<span className="kg-region">{area}</span>}
      </button>
      {!opened&&arrows}
    </div>
    {(!series.direct||series.more)&&external}
    <dialog className="kg-light" ref={dialog} aria-label={name} onClose={()=>expand(false)}
      onKeyDown={e=>{
        e.stopPropagation();
        if(e.key==="ArrowRight")move(1);
        if(e.key==="ArrowLeft")move(-1);
      }}>
      <div className="kg-top"><strong>{name}</strong><span aria-live="polite">{position}</span>
        <button type="button" aria-label={ru?"Закрыть галерею":"Close gallery"} onClick={()=>dialog.current?.close()}>×</button>
      </div>
      {opened&&<div className="kg-view" {...swipe}>
        {frame}
        <img key={pid} className="kg-placeholder" alt="" referrerPolicy="no-referrer"
          src={photo(pid,250).src} onError={e=>e.currentTarget.hidden=true}/>
        {arrows}
      </div>}
      <div className="kg-credit">
        {area&&<strong>{ru?"В регионе · ":"In the region · "}{area}</strong>}
        <a href={shot.source} target="_blank" rel="noopener noreferrer">{shot.artist} · Wikimedia Commons ↗</a>
        {" · "}{shot.licenseUrl?<a href={shot.licenseUrl} target="_blank" rel="noopener noreferrer">{shot.license}</a>:shot.license}
      </div>
      <div className="kg-strip">
        {opened&&ids.map((i,n)=><button type="button" key={i} aria-label={(ru?"Фото ":"Photo ")+(n+1)} aria-current={i===pid} onClick={()=>select(n)}>
          <img src={photo(i,250).src} referrerPolicy="no-referrer" alt="" loading="lazy" onError={e=>e.currentTarget.hidden=true}/>
          <span>{n+1}</span>
        </button>)}
      </div>
    </dialog>
  </div>
}
