import {pack,current,enqueue,pending,removePack,request} from "/km/store.mjs";
const el=id=>document.getElementById(id);
const section=document.querySelector("section");
const lang=location.pathname.startsWith("/ru/")?"ru":location.pathname.startsWith("/fr/")?"fr":location.pathname.startsWith("/it/")?"it":"en";
const t=(en,ru, it, fr)=>lang === "ru" ? ru : lang === "fr" ? fr : lang === "it" ? it : en;
document.documentElement.lang=lang;
function hide(){
  section.hidden=true;
  section.replaceChildren();
  el("status").textContent=t("Connect and reopen the map to verify access or download a map.","Подключитесь к сети и откройте карту для проверки доступа или загрузки.", "Connettiti e riapri la mappa per verificare l’accesso o scaricarla.", "Connectez-vous à Internet et rouvrez la carte pour vérifier votre accès ou télécharger une carte.");
}
async function start(){
  const data=await pack();
  if(!data)return hide();
  const {atlas,places,trips,owner,until}=data;
  const check=()=>{if(current()!==owner||Date.now()>=until){hide();if(current()===owner)void removePack()}};
  addEventListener("storage",e=>{if(e.key==="km:active"||e.key==="km:removed")hide()});
  addEventListener("pageshow",check);
  document.addEventListener("visibilitychange",check);
  setInterval(check,5000);
  const reconnect=async()=>{
    try{
      await request(owner,lang,{action:"check"});
      location.replace("/"+lang+"/map");
    }catch{if(current()!==owner||navigator.onLine)hide()}
  };
  addEventListener("online",reconnect);
  addEventListener("pageshow",e=>{if(e.persisted&&navigator.onLine)void reconnect()});
  if(navigator.onLine){await reconnect();if(navigator.onLine)return hide()}
  if(owner!==current()||until<=Date.now())return hide();
  section.hidden=false;
  el("status").textContent=t("Offline until ","Без сети до ", "Offline fino al ", "Hors ligne jusqu’au ")+new Date(until).toLocaleString(lang);
  el("note").textContent=t("Overview only. Gaps and off-road sections are unverified. New routes need internet.","Обзорная карта. Разрывы и бездорожье не проверены. Для новых маршрутов нужна сеть.", "Mappa generale. Interruzioni e tratti fuoristrada non verificati. Per i nuovi itinerari serve internet.", "Vue d’ensemble uniquement. Les tronçons manquants et hors piste sont à vérifier. Le calcul de nouveaux trajets nécessite Internet.");
  el("delete").textContent=t("Delete map","Удалить карту", "Elimina mappa", "Supprimer la carte");
  el("delete").onclick=async()=>{await removePack();hide()};
  const L=window.L;
  const map=L.map("map",{minZoom:4,maxZoom:12}).fitBounds([[39,69],[43.3,80.4]]);
  L.geoJSON(atlas,{attribution:'Natural Earth · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>',interactive:false,
    style:f=>({color:({country:"#64896e",roads:"#c18044"})[f.properties.kind]||"#4088ac",weight:1.5,fillOpacity:.28}),
    pointToLayer:(f,ll)=>L.circleMarker(ll,{radius:2,color:"#193832"}).bindTooltip(f.properties.name||"",{permanent:true})
  }).addTo(map);
  const pins=L.layerGroup().addTo(map),lines=L.layerGroup().addTo(map);
  const list=el("places"),selector=el("trips");
  selector.add(new Option(t("All places","Все места", "Tutti i luoghi", "Tous les lieux"),""));
  const byId=new Map(places.map(p=>[p.id,p]));
  trips.forEach(({ids,incomplete},i)=>selector.add(new Option((i+1)+". "+ids.map(id=>byId.get(id)?.name).join(" → ")+(incomplete?" ⚠":""),i)));
  const stars=new Set(data.stars);
  for(const [id,on] of Object.entries(pending(owner)))if(on)stars.add(id);else stars.delete(id);
  let favorites=false;
  function select(id,focus=true){
    const p=byId.get(id);
    list.value=id;
    el("star").hidden=!p;
    el("star").textContent=stars.has(id)?"★ −":"☆ +";
    document.querySelector("article").textContent=p?[p.name,p.kind,p.lat+", "+p.lng,p.description].join("\n"):"";
    if(p&&focus)map.setView([p.lat,p.lng],10);
  }
  function draw(id){
    el("filter").textContent=favorites?t("Show all","Показать все", "Mostra tutto", "Tout afficher"):t("★ Favorites","★ Избранное", "★ Preferiti", "★ Favoris");
    pins.clearLayers();lines.clearLayers();list.replaceChildren();
    const trip=trips[parseInt(selector.value)];
    for(const road of trip?.roads||[])if(road)L.polyline(road.map(([x,y])=>[y,x]),{color:"#14594e"}).addTo(lines);
    const shown=(trip?trip.ids.map(i=>byId.get(i)):places).filter(p=>p&&(!favorites||stars.has(p.id)));
    for(const p of shown){
      list.add(new Option(p.name,p.id));
      L.circleMarker([p.lat,p.lng],{radius:6,color:stars.has(p.id)?"#bd5309":"#14594e",fillOpacity:.85})
        .on("click",()=>select(p.id)).addTo(pins);
    }
    if(shown.length)map.fitBounds(shown.map(p=>[p.lat,p.lng]),{maxZoom:10});
    select(shown.find(p=>p.id===id)?.id||shown[0]?.id,false);
  }
  selector.onchange=()=>draw();
  list.onchange=()=>select(list.value);
  el("filter").onclick=()=>{favorites=!favorites;draw()};
  el("star").onclick=()=>{
    const id=list.value;
    if(!id||until<=Date.now()||current()!==owner)return hide();
    enqueue(owner,id,!stars.has(id));
    if(stars.has(id))stars.delete(id);else stars.add(id);
    draw(id);
  };
  draw();
}
start().catch(hide);
