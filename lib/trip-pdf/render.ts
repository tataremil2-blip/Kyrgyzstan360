import {readFile} from 'node:fs/promises';
import {PDFDocument,PDFString,rgb,pushGraphicsState,popGraphicsState,rectangle,clip,endPath} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import QRCode from 'qrcode';
import catalog from './catalog.json';
import guideRoads from './guide-roads.json';
import tourRoutes from './tour-routes.json';
import {dayHeading,tourRoadSegments,almatyCorridorNote,withTransit,type TourRoadSegment} from './tour-routes';
import {guideAdvice} from '../travel/guide-access.mjs';
const roadByPair:Record<string,number[][]>=guideRoads;

type Lang='en'|'ru';
type Point=typeof catalog.points.bishkek;
const points:Record<string,Point>=catalog.points;
export function resolveTrip(input:{lang?:unknown;guide?:unknown;stops?:unknown;tour?:unknown}){
  const lang=input.lang;
  if(lang!=='ru' && lang!=='en')return null;
  const tour=tourRoutes.find(r=>r.id===input.tour);
  if(input.tour!==undefined&&(!tour||input.guide!==undefined||input.stops!==undefined))return null;
  const guide=tour?{id:tour.id,...tour.title,days:tour.days.map(d=>({ids:d.ids,
    en:dayHeading(d.title.en)+' — '+d.description.en+' Overnight: '+d.overnight.en+'.',
    ru:dayHeading(d.title.ru)+' — '+d.description.ru+' Ночёвка: '+d.overnight.ru+'.'}))}:catalog.guides.find(g=>g.id===input.guide);
  if(input.guide!==undefined && (!guide || input.stops!==undefined))return null;
  const ids=guide?.days.flatMap(day=>day.ids).filter((id,i,all)=>id!==all[i-1])??input.stops;
  if(!Array.isArray(ids)||!ids.length||ids.length>Object.keys(points).length||
    ids.some(id=>typeof id!=='string'||!Object.hasOwn(points,id)))return null;
  return {lang:lang as Lang,guide,tour,ids:ids as string[]};
}
type Plan=NonNullable<ReturnType<typeof resolveTrip>>;
const pine=rgb(.08,.35,.31),ink=rgb(.09,.2,.18),soft=rgb(.89,.94,.91),white=rgb(1,1,1),muted=rgb(.27,.39,.36);
type TravelLeg=TourRoadSegment & {meters?:number;seconds?:number};

// Only display end-to-end totals for a complete ordered route. Approaches
// beyond the last mapped road are deliberately excluded from driving time.
export function drivingSummary(lang:Lang,ids:string[],legs?:TravelLeg[]){
  if(!legs?.length || legs.length!==ids.length-1)return '';
  let meters=0,seconds=0,hasDuration=true;
  for(const [i,leg] of legs.entries()){
    if(leg.from!==ids[i]||leg.to!==ids[i+1]||!leg.road||leg.road.length<2||
      !leg.meters||!Number.isFinite(leg.meters)||leg.meters<0)return '';
    meters+=leg.meters;
    if(leg.seconds && leg.seconds>0 && Number.isFinite(leg.seconds))seconds+=leg.seconds;
    else hasDuration=false;
  }
  const en=lang==='en';
  const distance=meters<1000?Math.round(meters)+(en?' m':' м'):
    (meters/1000).toLocaleString(en?'en-US':'ru-RU',{maximumFractionDigits:1})+(en?' km':' км');
  const minutes=Math.round(seconds/60);
  if(!hasDuration||!minutes)return distance;
  const duration=[minutes>=60?Math.floor(minutes/60)+(en?' hr':' ч'):'',
    minutes%60?minutes%60+(en?' min':' мин'):''].filter(Boolean).join(' ');
  return distance+'    /    ≈ '+duration+(en?' without stops':' без остановок');
}

export async function renderTrip({lang,guide,tour,ids}:Plan,travel?:TravelLeg[]){
  const en=lang==='en',title=guide?.[lang]??(en?'My trip':'Мой маршрут');
  const pdf=await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font=await pdf.embedFont(await readFile(process.cwd()+'/lib/trip-pdf/k360-inter.ttf'),{subset:false});
  pdf.setTitle(title);pdf.setAuthor('Kyrgyzstan360');
  let page=pdf.addPage([595,842]);
  const width=(s:string,size:number)=>font.widthOfTextAtSize(s,size);
  function text(s:string,x:number,y:number,size=12,color=ink){
    page.drawText(s,{x,y,size,font,color});
  }
  function link(uri:string,x:number,y:number,w:number,h:number){
    page.node.addAnnot(pdf.context.register(pdf.context.obj({
      Type:'Annot',Subtype:'Link',Rect:[x,y,x+w,y+h],Border:[0,0,0],
      A:{S:'URI',Type:'Action',URI:PDFString.of(uri)}
    })));
  }
  function heading(s:string){
    text('KyrgyzMap   /   Kyrgyzstan360',34,797,13,pine);
    text(s,34,748,Math.min(26,525/width(s,1)));
  }
  page.drawRectangle({x:0,y:832,width:595,height:10,color:pine});
  heading(title);
  let summary=ids.slice(0,4).map(id=>points[id][lang]).join('  →  ');
  if(ids.length>4)summary+='  …';
  text(summary,34,88,Math.min(14,526/width(summary,1)),pine);
  const stats=[(en?'Stops · ':'Остановки · ')+ids.length,guide?(en?'Days · ':'Дни · ')+guide.days.length:'',
    drivingSummary(lang,ids,travel)].filter(Boolean).join('    /    ');
  text(stats,34,716,Math.min(14,526/width(stats,1)),pine);
  page.drawRectangle({x:26,y:375,width:543,height:311,color:soft});
  const commercial=travel??(tour?tourRoadSegments(ids):null);
  const fitPoints=ids.map(id=>[points[id].lng,points[id].lat]).concat(commercial?.flatMap(segment=>segment.road??[])??[]);
  const lngs=fitPoints.map(p=>p[0]),lats=fitPoints.map(p=>p[1]);
  const min=(values:number[])=>values.reduce((a,b)=>Math.min(a,b));
  const max=(values:number[])=>values.reduce((a,b)=>Math.max(a,b));
  const cx=(max(lngs)+min(lngs))/2,cy=(max(lats)+min(lats))/2;
  const aspect=Math.cos(cy*Math.PI/180);
  const scale=Math.min(475/Math.max((max(lngs)-min(lngs))*aspect,.15),250/Math.max(max(lats)-min(lats),.15));
  function xy([lon,lat]:number[]){return commercial?{x:297.5+(lon-cx)*aspect*scale,y:530+(lat-cy)*scale}:{x:40+(lon-69.15)*46.3,y:394+(lat-39.15)*58}}
  page.pushOperators(pushGraphicsState(),rectangle(26,375,543,311),clip(),endPath());
  for(const ring of catalog.regions){
    page.drawSvgPath(ring.map((pair,i)=>{const p=xy(pair);return (i?'L':'M')+p.x+' '+(-p.y)}).join(' ')+' Z',
      {x:0,y:0,color:white,borderColor:rgb(.64,.77,.71),borderWidth:.7});
  }
  const pins=ids.map(id=>xy([points[id].lng,points[id].lat]));
  const used=new Set<string>();
  let roads=false;
  const gapColor=rgb(.71,.36,.13);
  if(commercial){
    for(const segment of commercial){
      const key=segment.from+'/'+segment.to;
      if(used.has(key))continue;
      used.add(key);
      if(travel && segment.road){
        roads=true;
        const path:string[]=[];
        let last:{x:number;y:number}|undefined;
        for(const pair of segment.road){
          const pos=xy(pair);
          if(last && Math.hypot(pos.x-last.x,pos.y-last.y)<.25 && pair!==segment.road.at(-1))continue;
          path.push((last?'L':'M')+pos.x.toFixed(2)+' '+(-pos.y).toFixed(2));
          last=pos;
        }
        page.drawSvgPath(path.join(' '),{x:0,y:0,borderColor:pine,borderWidth:1.8});
      }else if(segment.road){roads=true;const road=segment.road;road.slice(1).forEach((pair,j)=>page.drawLine({start:xy(road[j]),end:xy(pair),color:pine,thickness:1.8}));}
      for(const gap of segment.gaps)page.drawLine({start:xy(gap[0]),end:xy(gap[1]),color:gapColor,thickness:1.4,dashArray:[4,3]});
    }
  }else pins.forEach((end,i)=>{
    const key=ids[i-1]+'/'+ids[i];
    if(used.has(key))return;
    used.add(key);
    const road=(!i||ids[i-1]==='bishkek')&&ids[i]==='too-ashuu-pass'?catalog.roads[0]:
      key==='too-ashuu-pass/sarychelek'?catalog.roads[1]:
      key==='almaty/korday-border'?catalog.roads[2]:key==='korday-border/bishkek'?catalog.roads[3]:roadByPair[key];
    if(road){
      roads=true;
      road.slice(1).forEach((pair,j)=>page.drawLine({start:xy(road[j]),end:xy(pair),color:pine,thickness:1.7}));
    }else if(i)page.drawLine({start:pins[i-1],end,color:pine,thickness:1.4,dashArray:[4,3]});
  });
  page.pushOperators(popGraphicsState());
  const labels:{x:number;y:number;name:string}[]=[];
  pins.forEach((p,i)=>{
    if(ids.indexOf(ids[i])!==i)return;
    let q=p;
    for(let k=0;k<180;k++){
      const r=3*Math.sqrt(k);
      q={x:p.x+r*Math.cos(k*2.4),y:p.y+r*Math.sin(k*2.4)};
      if(q.x>35&&q.x<560&&q.y>387&&q.y<676&&labels.every(a=>Math.hypot(a.x-q.x,a.y-q.y)>17))break;
    }
    labels.push({...q,name:points[ids[i]][lang]});
    page.drawLine({start:p,end:q,thickness:.8,color:muted});
    page.drawCircle({...p,size:2,color:pine});
    page.drawCircle({...q,size:8.3,color:pine,borderColor:white,borderWidth:1});
    const n=String(i+1);text(n,q.x-width(n,8)/2,q.y-3,8,white);
  });
  // Label sparse maps directly. Leave dense clusters numbered, with their
  // full names in the GPS list, instead of obscuring adjoining markers.
  const captions:{left:number;right:number;y:number}[]=[];
  const paths=commercial?.flatMap(s=>s.road?.map(xy)??[])??[];
  for(const {x,y,name} of labels){
    const w=width(name,10)+10;
    for(const left of [x+12,x-12-w]){
      const right=left+w;
      if(left<32||right>563||labels.some(p=>Math.abs(y-p.y)<18&&p.x>left-10&&p.x<right+10)||
        paths.some(p=>Math.abs(y-p.y)<9&&p.x>left-1&&p.x<right+1)||
        captions.some(p=>Math.abs(y-p.y)<18&&p.right>left-3&&p.left<right+3))continue;
      captions.push({left,right,y});
      page.drawRectangle({x:left,y:y-8,width:w,height:16,color:white,opacity:.85});
      text(name,left+5,y-3,10,ink);
      break;
    }
  }
  text('© OpenStreetMap contributors  /  ODbL',34,354,9,muted);
  link('https://www.openstreetmap.org/copyright',34,350,200,15);
  text(en?'Reading the map':'Как читать карту',34,301,19,pine);
  const border=ids.some(id=>id.endsWith('-border'));
  const incomplete=travel?.some(s=>!s.road);
  const notes=en?[
    travel?'Numbers mark first visits. Lines end at mapped road access.':commercial?'Numbers refer to the first visit. Orange dashes show unmapped approaches.':'Numbers refer to the first visit. Dashes show stop order, not driving directions.',
    ...(incomplete?['Some sections could not be routed and are left blank.']:[]),
    ...(roads?['Solid line: calculated road sections (OSRM / OpenStreetMap).']:[]),
    'Each stop has GPS coordinates and a QR code. Scan it or tap Google Maps.',
    ...(border?['Check crossing hours and allow extra time for border formalities.']:[]),
    'Check local access and seasonal road conditions before you travel.'
  ]:[
    travel?'Номер — первый визит. Линия заканчивается у ближайшего подъезда.':commercial?'Номер — первое посещение. Оранжевый пунктир — ненанесённые подъезды.':'Номер на карте — первое посещение. Пунктир показывает порядок остановок.',
    ...(incomplete?['Для части пути дорога не найдена. Эти участки пропущены.']:[]),
    ...(roads?['Сплошная линия — рассчитанные участки дорог (OSRM / OpenStreetMap).']:[]),
    'У каждой точки есть GPS и QR-код. Сканируйте код или нажмите Google Maps.',
    ...(border?['Уточните режим работы КПП и заложите время на прохождение границы.']:[]),
    'Перед выездом уточните доступность мест и сезонные ограничения на дорогах.'
  ];
  notes.forEach((s,i)=>text(s,34,266-i*26,11,muted));
  let y=0;
  if(guide){
    guide.days.forEach((d,i)=>{
      const lines:string[]=[];
      for(const word of d[lang].split(' ')){
        if(!lines.length||width(lines.at(-1)+' '+word,11)>443)lines.push(word);
        else lines[lines.length-1]+=' '+word;
      }
      if(y<75+lines.length*16){page=pdf.addPage([595,842]);heading(en?'Day by day':'План по дням');y=704}
      text((en?'Day ':'День ')+(i+1),34,y,11,pine);
      lines.forEach((s,j)=>text(s,111,y-j*16,11));
      y-=lines.length*16+22;
    });
  }
  const noteBlock=(copy:string, label?:string)=>{
    const lines:string[]=[];
    for(const word of copy.split(' ')){
      if(!lines.length||width(lines.at(-1)+' '+word,11)>525)lines.push(word);
      else lines[lines.length-1]+=' '+word;
    }
    if(y<75+lines.length*16+(label?21:0)){
      page=pdf.addPage([595,842]);heading(en?'Important information':'Важная информация');y=704;
    }
    if(label){text(label,34,y,13,pine);y-=21}
    lines.forEach((line,j)=>text(line,34,y-j*16,11,muted));
    y-=lines.length*16+20;
  };
  if(tour){
    if(tour.id==='ski-weekend-almaty'&&!travel)noteBlock(almatyCorridorNote[lang]);
    for(const note of tour.notes)noteBlock(note[lang]);
  }
  // Only the travel-map export supplies road legs. Preserve public PDF exports.
  if(travel){
    for(const note of guideAdvice(withTransit(ids))){
      noteBlock(note.text[lang].join(' '),note.place[lang]);
    }
  }
  const gpsTitle=en?'Stops & GPS':'Остановки и GPS';
  const sharePage=y>=ids.length*110+100;
  if(sharePage){
    text(gpsTitle,34,y-16,19,pine);
    y-=40;
  }
  for(const [i,id] of ids.entries()){
    if(!sharePage&&i%6===0){page=pdf.addPage([595,842]);heading(gpsTitle);y=715}
    const p=points[id],url='https://www.google.com/maps/search/?api=1&query='+p.lat+'%2C'+p.lng;
    const qr=await pdf.embedPng(await QRCode.toBuffer(url,{margin:4,scale:5,errorCorrectionLevel:'M'}));
    page.drawRectangle({x:30,y:y-105,width:535,height:102,color:soft});
    page.drawImage(qr,{x:465,y:y-100,width:92,height:92});
    const name=(i+1)+'   '+p[lang];
    text(name,46,y-31,Math.min(15,405/width(name,1)));
    text(p.lat+', '+p.lng,46,y-55,11,muted);
    text('Google Maps  →',46,y-83,12,pine);
    link(url,32,y-105,531,102);y-=110;
  }
  pdf.getPages().forEach((p,i)=>{page=p;text('Kyrgyzstan360   /   KyrgyzMap',34,23,9,muted);text((i+1)+' / '+pdf.getPageCount(),512,23,9,muted)});
  return pdf.save();
}
