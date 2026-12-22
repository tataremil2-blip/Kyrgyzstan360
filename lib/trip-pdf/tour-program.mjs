// Shared by the public tour map and the PDF renderer without loading the full catalogue.
// The map and PDF already render the day number beside the title.
/** @param {string} title */
export function dayHeading(title) {
  return title.replace(/^(?:Day|День|Giorno|Jour)\s+\d+\s*[.·:—–-]\s*/iu, "") || title;
}

/** @param {{days: {ids:string[]}[]}} route */
export function tourStopIds(route){return route.days.flatMap(d=>d.ids).filter((id,i,all)=>id!==all[i-1])}

/** @param {string[]} ids @param {Record<string,string[]>} via */
export function transitStops(ids,via){
  return ids.flatMap((id,i)=>{
    if(!i)return [id];
    const from=ids[i-1];
    const through=via[from+'/'+id]??via[id+'/'+from]?.slice().reverse()??[];
    return [...through,id];
  });
}
