const xml = value => String(value).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, "")
  .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
  .replaceAll('"',"&quot;").replaceAll("'","&apos;");
const header = '<?xml version="1.0" encoding="UTF-8"?>';

export function kml(places) {
  return header + '<kml xmlns="http://www.opengis.net/kml/2.2"><Document>' +
    places.map(p => '<Placemark><name>'+xml(p.name)+'</name><description>'+
      xml([p.kind,p.description,p.url].join("\n"))+'</description>'+
      '<ExtendedData><Data name="category"><value>'+xml(p.kind)+'</value></Data></ExtendedData>'+
      '<Point><coordinates>'+p.lng+','+p.lat+'</coordinates></Point></Placemark>').join("")+
    '</Document></kml>';
}

/** @param {Array<{name:string,lat:number,lng:number,description:string,kind:string}>} places
 * @param {Array<{from:string,to:string,road?:number[][],gaps:number[][][]}>} legs */
export function gpx(places, legs=[], ru=false, italian=false, french=false) {
  const lang = french ? "fr" : italian ? "it" : "en";
  const warning=ru?"Не проверено / бездорожье, возможны разрывы":lang === "fr" ? "Tronçon non vérifié ou hors piste, tracé potentiellement discontinu" : lang === "it" ? "Tratto non verificato o fuoristrada, possibili interruzioni" : "Unverified / off-road, gaps possible";
  const missing=legs.filter(s=>!s.road || s.road.length<2 || s.gaps.length)
    .map(s=>s.from+" → "+s.to);
  const note=missing.length?"<metadata><desc>"+xml(warning+": "+missing.join(", "))+"</desc></metadata>":"";
  // One track per road. Never let an importer join two disconnected corridors.
  return header+'<gpx version="1.1" creator="KyrgyzMap" xmlns="http://www.topografix.com/GPX/1/1">'+note+
    places.map((p,i)=>'<wpt lat="'+p.lat+'" lon="'+p.lng+'"><name>'+xml((i+1)+". "+p.name)+
      '</name><desc>'+xml(p.description)+'</desc><type>'+xml(p.kind)+'</type></wpt>').join("")+
    legs.map((s,i)=>s.road?.length>=2?'<trk><name>'+xml((i+1)+". "+places[i].name+" → "+places[i+1].name)+
      '</name><desc>'+xml(warning+" · © OpenStreetMap contributors https://www.openstreetmap.org/copyright")+'</desc><trkseg>'+s.road.map(([x,y])=>'<trkpt lat="'+y+'" lon="'+x+'"/>').join("")+
      '</trkseg></trk>':"").join("")+'</gpx>';
}
