import {readFile} from 'node:fs/promises';
import {PDFDocument,PDFString,rgb,pushGraphicsState,popGraphicsState,rectangle,clip,endPath} from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import QRCode from 'qrcode';
import catalog from './catalog.json';
import guideRoads from './guide-roads.json';
import {tourRoutes,routePoints as points,dayHeading,tourRoadSegments,almatyCorridorNote,withTransit,type TourRoadSegment} from './tour-routes';
import {guideAdvice} from '../travel/guide-access.mjs';
import placeDetails from '../travel/place-details.json';
import {renderBudget,type TripBudget} from './budget';
const roadByPair:Record<string,number[][]>=guideRoads;

type Lang='en'|'ru' | "it" | "fr";
type GuideDay={ids:string[];ru:string;en:string; it: string; fr: string;links?:{url:string;ru:string;en:string; it: string; fr: string}[]};
export function resolveTrip(input:{lang?:unknown;guide?:unknown;stops?:unknown;tour?:unknown}){
  const lang=input.lang;
  if(lang!=='ru' && lang!=='en' && lang!=='it' && lang !== "fr")return null;
  const tour=tourRoutes.find(r=>r.id===input.tour);
  if(input.tour!==undefined&&(!tour||input.guide!==undefined||input.stops!==undefined))return null;
  const guide=tour?{id:tour.id,...tour.title,days:tour.days.map(d=>({ids:d.ids,
    it:dayHeading(d.title.it)+' — '+d.description.it+' Pernottamento: '+d.overnight.it+'.',
    fr:dayHeading(d.title.fr)+' — '+d.description.fr+' Nuitée · '+d.overnight.fr+'.',
    en:dayHeading(d.title.en)+' — '+d.description.en+' Overnight: '+d.overnight.en+'.',
    ru:dayHeading(d.title.ru)+' — '+d.description.ru+' Ночёвка: '+d.overnight.ru+'.'}))}:catalog.guides.find(g=>g.id===input.guide);
  if(input.guide!==undefined && (!guide || input.stops!==undefined))return null;
  const ids=guide?.days.flatMap(day=>day.ids).filter((id,i,all)=>id!==all[i-1])??input.stops;
  const allowed=tour?points:catalog.points;
  if(!Array.isArray(ids)||!ids.length||ids.length>Object.keys(allowed).length||
    ids.some(id=>typeof id!=='string'||!Object.hasOwn(allowed,id)))return null;
  return {lang:lang as Lang,guide,tour,ids:ids as string[]};
}
type Plan=NonNullable<ReturnType<typeof resolveTrip>>;
const pine=rgb(.08,.35,.31),ink=rgb(.098,.22,.196),soft=rgb(.898,.933,.914),white=rgb(1,1,1),muted=rgb(.286,.4,.376);
const orange=rgb(.714,.36,.125),paper=rgb(.98,.984,.973);
type TravelLeg=TourRoadSegment & {meters?:number;seconds?:number};

// The origin is supplied by the route handler, never by the PDF request body.
// Only the selected catalogue items travel with the file, never a profile or session.
function returnToMap({lang,tour,guide,ids}:Plan,origin?:string){
  if(!origin || !URL.canParse(origin))return '';
  const url=new URL(origin);
  if(url.origin!==origin||!(url.protocol==='https:'||
      (url.protocol==='http:'&&['localhost','127.0.0.1'].includes(url.hostname))))return '';
  const selection=tour?'tour='+tour.id:guide?'guide='+guide.id:'itinerary='+ids.join(',');
  return origin+'/'+lang+'/map?'+selection;
}

// These are suggestions from Emil’s itineraries and the account directory,
// separate from any meals or accommodation included in a tour.
function localTips(ids:string[],lang:Lang){
  const en=lang==='en',has=(...keys:string[])=>keys.some(k=>ids.includes(k));
  const food=has('karakol')?
    (lang === "fr" ? "Goûtez l’achlian-fou dans la vieille ville de Karakol." : lang === "it" ? "Assaggia l’ashlyan-fu nella città vecchia di Karakol." : en?'Try ashlyan-fu in the old town of Karakol.':'В старом Караколе попробуйте ашлян-фу.'):
    has('kochkor')?(lang === "fr" ? "Faites une pause à Kochkor pour déjeuner et visiter les ateliers de feutre." : lang === "it" ? "Fermati a Kochkor per pranzare e visitare i laboratori di feltro." : en?'Stop in Kochkor for lunch and a visit to the felt workshops.':'В Кочкоре можно пообедать и зайти в войлочные мастерские.'):
    has('bokonbaevo')?(lang === "fr" ? "Demandez à votre maison d’hôtes de Bokonbaevo si elle propose le dîner." : lang === "it" ? "Chiedi alla famiglia che ti ospita a Bokonbaevo se puoi cenare da loro." : en?'Ask your guesthouse in Bokonbaevo about dinner.':'Договоритесь об ужине с хозяевами гостевого дома в Боконбаево.'):
    has('bishkek')?(lang === "fr" ? "À Bichkek, visitez le bazar d’Och et dînez en centre-ville." : lang === "it" ? "Visita il bazar di Osh a Bishkek e fermati a cena in centro." : en?'Visit Osh Bazaar in Bishkek and plan dinner in the city centre.':'В Бишкеке загляните на Ошский рынок, а на ужин отправляйтесь в центр.'):
    has('tashrabat')?(lang === "fr" ? "Renseignez-vous sur le dîner au camp de yourtes près de Tach Rabat." : lang === "it" ? "Chiedi se puoi cenare al campo di yurte vicino a Tash Rabat." : en?'Ask about dinner at the yurt camp near Tash Rabat.':'Уточните возможность ужина в юрточном лагере у Таш-Рабата.'):'';
  const stay=has('sonkol')?
    (lang === "fr" ? "À Son-Koul, confirmez votre yourte et le lieu de dépose auprès du camp." : lang === "it" ? "A Song-Kul, conferma con il campo la prenotazione della yurta e il punto di arrivo." : en?'At Song-Kul, confirm your yurt and the drop-off point with the camp.':'На Сон-Куле заранее подтвердите бронь юрты и уточните у лагеря точку высадки.'):
    has('chong-kemin')?(lang === "fr" ? "Renseignez-vous sur les nuitées en yourte à Chon-Kemin." : lang === "it" ? "Informati sui pernottamenti in yurta a Chon-Kemin." : en?'Ask about a yurt stay in Chon-Kemin.':'В Чон-Кемине можно остановиться в юрте.'):
    has('kyzyl-oi')?(lang === "fr" ? "Des maisons d’hôtes vous accueillent pour la nuit à Kyzyl-Oi." : lang === "it" ? "A Kyzyl-Oi puoi passare la notte in una pensione." : en?'Kyzyl-Oi has guesthouses for an overnight stop.':'В Кызыл-Ое можно переночевать в гостевом доме.'):
    has('bokonbaevo')&&has('karakol','kochkor')?(lang === "fr" ? "Pensez aux maisons d’hôtes de Bokonbaevo." : lang === "it" ? "Valuta una pensione a Bokonbaevo." : en?'Consider a guesthouse in Bokonbaevo.':'Для ночлега подойдёт гостевой дом в Боконбаево.'):'';
  const contact=has('altyn-arashan','altyn-arashan-hot-springs','altyn-arashan-river-springs')?
    (lang === "fr" ? "Karakol Tour · 4×4 vers Altyn Arashan · +996 556 421 742" : lang === "it" ? "Karakol Tour · 4×4 per Altyn Arashan · +996 556 421 742" : en?'Karakol Tour · 4×4 to Altyn Arashan · +996 556 421 742':'Karakol Tour · Внедорожник в Алтын-Арашан · +996 556 421 742'):
    has('kyzyl-tuu')?(lang === "fr" ? "Yurt Nomad · Atelier de yourtes à Kyzyl-Tuu · +996 700 411 011" : lang === "it" ? "Yurt Nomad · Laboratorio sulla yurta a Kyzyl-Tuu · +996 700 411 011" : en?'Yurt Nomad · Yurt workshop in Kyzyl-Tuu · +996 700 411 011':'Yurt Nomad · Сборка юрты в Кызыл-Туу · +996 700 411 011'):
    has('bokonbaevo')?(lang === "fr" ? "Solto Holidays · Démonstration à l’aigle à Bokonbaevo · +996 702 116 582" : lang === "it" ? "Solto Holidays · Dimostrazione con l’aquila a Bokonbaevo · +996 702 116 582" : en?'Solto Holidays · Eagle demonstration in Bokonbaevo · +996 702 116 582':'Solto Holidays · Встреча с беркутчи в Боконбаево · +996 702 116 582'):'';
  return [food,stay,contact].filter(Boolean).join(' ');
}

// Only display end-to-end totals for a complete ordered route. Approaches
// beyond the last mapped road are deliberately excluded from driving time.
export function drivingSummary(lang:Lang,ids:string[],legs?:TravelLeg[]){
  if(!legs?.length || legs.length!==ids.length-1)return '';
  let meters=0,seconds=0,hasDuration=true;
  for(const [i,leg] of legs.entries()){
    if(leg.from!==ids[i]||leg.to!==ids[i+1]||!leg.road||leg.road.length<2||
      leg.meters===undefined||!Number.isFinite(leg.meters)||leg.meters<0)return '';
    if(leg.meters===0){
      const [lng,lat]=leg.road[0];
      if(leg.seconds!==0 || leg.road.some(p=>p[0]!==lng||p[1]!==lat))return '';
      continue;
    }
    meters+=leg.meters;
    if(leg.seconds && leg.seconds>0 && Number.isFinite(leg.seconds))seconds+=leg.seconds;
    else hasDuration=false;
  }
  const en=lang==='en';
  const distance=meters<1000?Math.round(meters)+(lang === "fr" ? " m" : lang === "it" ? " m" : en?' m':' м'):
    (meters/1000).toLocaleString(lang,{maximumFractionDigits:1})+(lang==='ru'?' км':' km');
  const minutes=Math.round(seconds/60);
  if(!hasDuration||!minutes)return distance;
  const duration=[minutes>=60?Math.floor(minutes/60)+(lang === "fr" ? " h" : lang==='it'?' h':en?' hr':' ч'):'',
    minutes%60?minutes%60+(lang==='ru'?' мин':' min'):''].filter(Boolean).join(' ');
  return distance+'    /    ≈ '+duration+(lang === "fr" ? " sans arrêt" : lang === "it" ? " senza soste" : en?' without stops':' без остановок');
}

export async function renderTrip(plan:Plan,travel?:TravelLeg[],mapOrigin?:string,budget?:TripBudget){
  const {lang,guide,tour,ids}=plan;
  const en=lang==='en',title=guide?.[lang]??(lang === "fr" ? "Mon voyage" : lang === "it" ? "Il mio itinerario" : en?'My trip':'Мой маршрут');
  const back=returnToMap(plan,mapOrigin);
  const pdf=await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font=await pdf.embedFont(await readFile(process.cwd()+'/lib/trip-pdf/k360-inter.ttf'),{subset:false});
  pdf.setTitle('KyrgyzMap · '+title);pdf.setAuthor('Kyrgyzstan360');pdf.setLanguage(lang);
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
  function wrap(s:string,size:number,space:number){
    const lines:string[]=[];
    for(const word of s.trim().split(/\s+/)){
      if(!lines.length||width(lines.at(-1)+' '+word,size)>space)lines.push(word);
      else lines[lines.length-1]+=' '+word;
    }
    return lines;
  }
  function heading(s:string){
    page=pdf.addPage([595,842]);
    page.drawRectangle({x:34,y:784,width:527,height:1,color:soft});
    text('KyrgyzMap',34,797,13,pine);
    const size=Math.min(10,410/width(title,1));
    text(title,561-width(title,size),797,size,muted);
    text(s,34,746,26);
    return page;
  }
  const winter=/ski-weekend|winter/.test(tour?.id??'')||['emil-snow','emil-ice'].includes(guide?.id??'')||
    ids.some(id=>id.endsWith('-ski-base'));
  const photo=await pdf.embedJpg(await readFile(process.cwd()+(winter?
    '/public/winter/expedition/winter-lake-walk.jpg':'/public/journeys/12-days/son-kul-lake.jpeg')));
  const height=595*photo.height/photo.width;
  page.pushOperators(pushGraphicsState(),rectangle(0,650,595,192),clip(),endPath());
  page.drawImage(photo,{x:0,y:752-height*(winter ? .47 : .66),width:595,height});
  page.pushOperators(popGraphicsState());
  page.drawRectangle({x:0,y:625,width:595,height:38,color:ink});
  text('KyrgyzMap',34,638,15,white);
  const category=budget?(lang === "fr" ? "ITINÉRAIRE ET BUDGET" : lang === "it" ? "ITINERARIO E COSTI" : en?'ITINERARY & COSTS':'МАРШРУТ И СМЕТА'):(lang === "fr" ? "ITINÉRAIRE DU VOYAGE" : lang === "it" ? "ITINERARIO" : en?'TRIP ITINERARY':'МАРШРУТ ПОЕЗДКИ');
  text(category,561-width(category,10),639,10,white);
  let titleSize=28;
  while(wrap(title,titleSize,527).length>2 && titleSize>18)titleSize--;
  const titleLines=wrap(title,titleSize,527);
  titleLines.forEach((s,i)=>text(s,34,585-i*32,titleSize));
  if(titleLines.length===1){
    const summary=ids.slice(0,3).map(id=>points[id][lang]).join('  →  ')+(ids.length>3?'  …':'');
    text(summary,34,554,Math.min(14,527/width(summary,1)),pine);
  }
  const stats=[(lang === "fr" ? "Étapes · " : lang === "it" ? "Tappe · " : en?'Stops · ':'Остановки · ')+ids.length,guide?(lang === "fr" ? "Jours · " : lang === "it" ? "Giorni · " : en?'Days · ':'Дни · ')+guide.days.length:'',
    drivingSummary(lang,ids,travel)].filter(Boolean).join('    /    ');
  text(stats,34,523,Math.min(13,527/width(stats,1)),muted);
  page.drawRectangle({x:34,y:245,width:527,height:257,color:rgb(.8,.886,.864)});
  const commercial=travel??(tour?tourRoadSegments(ids):null);
  const fitPoints=ids.map(id=>[points[id].lng,points[id].lat]).concat(commercial?.flatMap(segment=>segment.road??[])??[]);
  const lngs=fitPoints.map(p=>p[0]),lats=fitPoints.map(p=>p[1]);
  const min=(values:number[])=>values.reduce((a,b)=>Math.min(a,b));
  const max=(values:number[])=>values.reduce((a,b)=>Math.max(a,b));
  const cx=(max(lngs)+min(lngs))/2,cy=(max(lats)+min(lats))/2;
  const aspect=Math.cos(cy*Math.PI/180);
  const scale=Math.min(455/Math.max((max(lngs)-min(lngs))*aspect,.15),201/Math.max(max(lats)-min(lats),.15));
  function xy([lon,lat]:number[]){return {x:297.5+(lon-cx)*aspect*scale,y:373.5+(lat-cy)*scale}}
  page.pushOperators(pushGraphicsState(),rectangle(34,245,527,257),clip(),endPath());
  for(const ring of catalog.regions){
    page.drawSvgPath(ring.map((pair,i)=>{const p=xy(pair);return (i?'L':'M')+p.x+' '+(-p.y)}).join(' ')+' Z',
      {x:0,y:0,color:rgb(.956,.972,.944),borderColor:rgb(.64,.77,.71),borderWidth:.7});
  }
  const pins=ids.map(id=>xy([points[id].lng,points[id].lat]));
  const used=new Set<string>();
  let roads=false;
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
      for(const gap of segment.gaps)page.drawLine({start:xy(gap[0]),end:xy(gap[1]),color:orange,thickness:1.4,dashArray:[4,3]});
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
  const labels:{x:number;y:number;name:string;number:string}[]=[];
  pins.forEach((p,i)=>{
    if(ids.indexOf(ids[i])!==i)return;
    let q=p;
    // A dense itinerary can fill the old 40-point search radius. Expand
    // until a free marker fits, keeping its actual position on the road.
    for(let k=0;k<4096;k++){
      const r=3*Math.sqrt(k);
      q={x:p.x+r*Math.cos(k*2.4),y:p.y+r*Math.sin(k*2.4)};
      if(q.x>44&&q.x<551&&q.y>256&&q.y<491&&labels.every(a=>Math.hypot(a.x-q.x,a.y-q.y)>17))break;
    }
    labels.push({...q,name:points[ids[i]][lang],number:String(i+1)});
    page.drawLine({start:p,end:q,thickness:.8,color:muted});
    page.drawCircle({...p,size:2,color:pine});
  });
  // Draw the numbers above all the leaders, including those of later stops.
  for(const {x,y,number} of labels){
    page.drawCircle({x,y,size:8.3,color:pine,borderColor:white,borderWidth:1});
    text(number,x-width(number,8)/2,y-3,8,white);
  }
  // Label sparse maps directly. Leave dense clusters numbered, with their
  // full names in the GPS list, instead of obscuring adjoining markers.
  const captions:{left:number;right:number;y:number}[]=[];
  const paths=commercial?.flatMap(s=>s.road?.map(xy)??[])??[];
  for(const {x,y,name} of labels){
    const w=width(name,10)+10;
    for(const left of [x+12,x-12-w]){
      const right=left+w;
      if(left<38||right>557||labels.some(p=>Math.abs(y-p.y)<18&&p.x>left-10&&p.x<right+10)||
        paths.some(p=>Math.abs(y-p.y)<9&&p.x>left-1&&p.x<right+1)||
        captions.some(p=>Math.abs(y-p.y)<18&&p.right>left-3&&p.left<right+3))continue;
      captions.push({left,right,y});
      page.drawRectangle({x:left,y:y-8,width:w,height:16,color:white,opacity:.85});
      text(name,left+5,y-3,10,ink);
      break;
    }
  }
  text('© OpenStreetMap contributors  /  ODbL',34,229,9,muted);
  link('https://www.openstreetmap.org/copyright',34,225,200,15);
  if(roads){
    const legend=lang === "fr" ? "Routes · OSRM" : lang === "it" ? "Strade · OSRM" : en?'Roads · OSRM':'Дороги · OSRM';
    text(legend,561-width(legend,9),229,9,muted);
  }
  const incomplete=travel?.some(s=>!s.road);
  const missingRoad=commercial?.some(s=>s.gaps.length);
  const threeDays=!!guide && !tour && guide.days.length===3 && catalog.guides.some(g=>g.id===guide.id);
  const notes=[
    commercial?(lang === "fr" ? "Les numéros indiquent la première visite. Les tracés s’arrêtent à l’accès routier cartographié le plus proche." : lang === "it" ? "I numeri indicano la prima visita. Le linee terminano all’accesso stradale più vicino." : en?'Numbers mark first visits. Lines end at the nearest mapped road access.':'Номер отмечает первый визит. Линия дороги заканчивается у ближайшего подъезда.'):
      (lang === "fr" ? "Les numéros indiquent la première visite. Les pointillés montrent uniquement l’ordre des étapes." : lang === "it" ? "I numeri indicano la prima visita. Il tratteggio mostra solo l’ordine delle tappe." : en?'Numbers mark first visits. Dashes show stop order only.':'Номер отмечает первый визит. Пунктир показывает порядок остановок.'),
    ...(incomplete?[lang === "fr" ? "Les tronçons sans route connue restent vides." : lang === "it" ? "Gli intervalli vuoti indicano tratti senza una strada nota." : en?'Sections with no known road are left blank.':'Если дорогу определить не удалось, на карте оставлен разрыв.']:[]),
    ...(missingRoad?[lang === "fr" ? "Les pointillés orange signalent des accès à vérifier." : lang === "it" ? "Il tratteggio arancione indica accessi da verificare." : en?'Orange dashes mark unverified approaches.':'Оранжевый пунктир отмечает неподтверждённые подъезды.']:[]),
    lang === "fr" ? "Les coordonnées GPS sont disponibles hors ligne. Touchez une étape ou scannez son code QR pour ouvrir Google Maps." : lang === "it" ? "Le coordinate GPS sono disponibili offline. Tocca una tappa o scansiona il codice QR per aprire Google Maps." : en?'GPS coordinates are available offline. Tap a stop or scan its QR code to open Google Maps.':
      'Координаты доступны без сети. Нажмите на точку списка или сканируйте QR-код для Google Maps.',
    threeDays && budget ? (lang === "fr" ? "Estimation en voiture avec hébergement standard. Vérifiez séparément les tarifs des hôtels, des taxis et des suppléments." : lang === "it" ? "Il preventivo prevede auto e alloggi di categoria standard. Verifica a parte le tariffe degli hotel, i taxi e gli extra." : en?'Car estimate with standard lodging. Check specific hotel prices, taxi fares and extras separately.':
      'Смета для поездки на машине. Цены отелей, такси и дополнительных услуг уточняйте отдельно.') :
    guide?.id==='capital-foothills' && budget
      ? (lang === "fr" ? "Jour 2 en bus · 330 KGS par adulte, entrée comprise. Le budget détaillé concerne le trajet en voiture." : lang === "it" ? "Giorno 2 in autobus · 330 KGS per adulto, ingresso incluso. Il preventivo dettagliato si riferisce al viaggio in auto." : en?'Day 2 by bus · 330 KGS per adult with admission. The detailed estimate covers the car option.':
        'День 2 на автобусе · 330 сомов за взрослого со входом в парк. Подробная смета — для поездки на машине.')
      : (lang === "fr" ? "Vérifiez les accès et l’état des routes avant le départ." : lang === "it" ? "Prima di partire verifica le condizioni delle strade e degli accessi." : en?'Confirm local access and road conditions before departure.':'Перед выездом уточните состояние дорог и сезонные ограничения.'),
  ];
  text(lang === "fr" ? "Utiliser cet itinéraire" : lang === "it" ? "Come usare l’itinerario" : en?'Using this itinerary':'Как пользоваться маршрутом',34,195,17,pine);
  notes.forEach((s,i)=>text(s,34,170-i*17,Math.min(11,527/width(s,1)),muted));
  if(back){
    page.drawRectangle({x:34,y:53,width:229,height:43,color:orange});
    const backLabel=lang === "fr" ? "Ouvrir dans KyrgyzMap  →" : lang === "it" ? "Apri il percorso in KyrgyzMap  →" : en?'Open route in KyrgyzMap  →':'К маршруту в KyrgyzMap  →';
    text(backLabel,148.5-width(backLabel,13)/2,70,13,white);
    link(back,34,53,229,43);
  }
  const contactX=back?296:34;
  text(lang === "fr" ? "Questions sur le voyage · Emil Zakirov" : lang === "it" ? "Informazioni sul viaggio · Emil Zakirov" : en?'Travel questions · Emil Zakirov':'Вопросы о поездке · Эмиль Закиров',contactX,81,11,muted);
  text('WhatsApp   +996 557 444 225',contactX,61,13,pine);
  link('https://wa.me/996557444225',contactX,53,239,40);
  if(budget)renderBudget({font,heading,link,ink,pine,soft,muted,white,paper},budget,lang,ids,tour?.days??guide?.days);
  let y=0;
  if(guide){
    guide.days.forEach((d:GuideDay,i)=>{
      const day=tour?.days[i];
      const label=day?dayHeading(day.title[lang]):d.ids.map(id=>points[id][lang]).join(' → ');
      // A rest or permit day can have a description but no new GPS marker.
      const headingLines=label?wrap(label,13,446):[];
      const lines=(day?day.description[lang]:d[lang]).split('\n\n').flatMap((p,j)=>
        [...(j?['']:[]),...wrap(p,11.5,446)]);
      const resources=d.links??[];
      let left=114,row=0;
      const links=resources.map(source=>{
        const label=source[lang]+' ↗', w=width(label,10.5);
        if(left+w>560){row++;left=114}
        const item={x:left,row,w,label,url:source.url};
        left+=w+18;
        return item;
      });
      const linkHeight=links.length?(row+1)*20+5:0;
      const overnight=day?.overnight[lang];
      const block=headingLines.length*18+lines.length*16+(overnight?22:0)+linkHeight;
      if(y<53+block){heading(lang === "fr" ? "Jour par jour" : lang === "it" ? "Programma giorno per giorno" : en?'Day by day':'План по дням');y=706}
      text((lang === "fr" ? "Jour " : lang === "it" ? "Giorno " : en?'Day ':'День ')+(i+1),34,y,12,orange);
      if(day?.km)text('≈ '+day.km+(lang==='ru'?' км':' km'),34,y-18,10,muted);
      headingLines.forEach((s,j)=>text(s,114,y-j*18,13,pine));
      if(headingLines.length)y-=headingLines.length*18+4;
      lines.forEach((s,j)=>text(s,114,y-j*16,11.5));
      y-=lines.length*16;
      for(const item of links){
        const baseline=y-item.row*20-4;
        text(item.label,item.x,baseline,10.5,pine);
        link(item.url,item.x,baseline-4,item.w,16);
      }
      y-=linkHeight;
      if(overnight){
        const summary=day.overnight.en==='No overnight stay'||day.overnight.en.startsWith('Evening arrival')||
          day.overnight.en.startsWith('Finish in ');
        const night=summary?overnight:(lang === "fr" ? "Nuitée · " : lang === "it" ? "Pernottamento · " : en?'Overnight · ':'Ночёвка · ')+overnight;
        let space=446;
        if(day.booking?.startsWith('https://www.booking.com/')){
          const label=lang === "fr" ? "Hébergements sur Booking.com ↗" : lang === "it" ? "Cerca un alloggio su Booking.com ↗" : en?'Find stays on Booking.com ↗':'Жильё на Booking.com ↗';
          const w=width(label,11);
          space-=w+14;
          text(label,560-w,y-5,11,pine);
          link(day.booking,558-w,y-10,w+4,18);
        }
        text(night,114,y-5,Math.min(11,space/width(night,1)),muted);y-=22;
      }
      page.drawRectangle({x:34,y:y-4,width:527,height:1,color:soft});y-=27;
    });
  }
  const noteBlock=(copy:string, label?:string)=>{
    const lines=wrap(copy,11.5,526);
    if(y<55+lines.length*16+(label?21:0)){
      heading(lang === "fr" ? "Notes de voyage" : lang === "it" ? "Note di viaggio" : en?'Travel notes':'К поездке');y=706;
    }
    if(label){text(label,34,y,13,pine);y-=21}
    lines.forEach((line,j)=>text(line,34,y-j*16,11.5,muted));
    y-=lines.length*16+20;
  };
  if(tour){
    if(tour.id==='ski-weekend-almaty'&&!travel)noteBlock(almatyCorridorNote[lang]);
    for(const note of tour.notes)noteBlock(note[lang]);
  }
  // Only the entitled travel-map export receives the directory recommendations.
  if(travel){
    const tips=threeDays||guide?.id==='capital-foothills'?'':localTips(ids,lang);
    if(tips)noteBlock(tips,lang === "fr" ? "Idées en chemin" : lang === "it" ? "Idee lungo il percorso" : en?'Ideas along the way':'По пути');
    for(const note of guideAdvice(withTransit(ids))){
      noteBlock(note.text[lang].join(' '),note.place[lang]);
    }
  }
  const gpsTitle=lang === "fr" ? "Étapes et GPS" : lang === "it" ? "Tappe e coordinate GPS" : en?'Stops & GPS':'Остановки и GPS';
  const pinsById:Record<string,{pin:{ru:string;en:string; it: string; fr: string}}>=placeDetails;
  const sharePage=y>=Math.min(2,ids.length)*110+100;
  if(sharePage){
    text(gpsTitle,34,y-13,18,pine);
    y-=32;
  }else y=0;
  const qrCache=new Map<string,Awaited<ReturnType<typeof pdf.embedPng>>>();
  for(const [i,id] of ids.entries()){
    if(y<155){heading(gpsTitle);y=714}
    const p=points[id],url='https://www.google.com/maps/search/?api=1&query='+p.lat+'%2C'+p.lng;
    if(!qrCache.has(id)){
      qrCache.set(id,await pdf.embedPng(await QRCode.toBuffer(url,{margin:4,scale:4,errorCorrectionLevel:'M'})));
    }
    page.drawRectangle({x:34,y:y-102,width:527,height:102,color:paper,borderColor:soft,borderWidth:1});
    page.drawImage(qrCache.get(id)!,{x:464,y:y-97,width:92,height:92});
    const n=String(i+1);
    page.drawCircle({x:58,y:y-24,size:13,color:pine});
    text(n,58-width(n,10)/2,y-27.5,10,white);
    text(p[lang],82,y-29,Math.min(15,368/width(p[lang],1)));
    const pin=travel?pinsById[id]?.pin[lang]:'';
    const lines=pin?wrap(pin,10,370):[];
    const showPin=lines.length>0&&lines.length<=2&&pin!==p[lang];
    if(showPin)lines.forEach((s,j)=>text(s,82,y-47-j*13,10,muted));
    const coords=p.lat.toFixed(6)+', '+p.lng.toFixed(6);
    text(coords,82,y-(showPin?84:59),11,muted);
    text('Google Maps  →',335,y-84,12,pine);
    link(url,34,y-102,527,102);y-=110;
  }
  pdf.getPages().forEach((p,i)=>{
    page=p;
    text('Kyrgyzstan360   /   KyrgyzMap',34,23,9,muted);
    const count=(i+1)+' / '+pdf.getPageCount();
    text(count,561-width(count,9),23,9,muted);
  });
  return pdf.save();
}
