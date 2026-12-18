// Freedom Pay init response is a flat XML document. Reject DTDs, nesting,
// duplicate fields (checked by verify), attributes and ambiguous encodings.
export function initFields(xml) {
  const reject=()=>{throw Error("Invalid init response");};
  if(typeof xml!=="string" || xml.length>65536)reject();
  const doc=xml.trim().replace(/^<\?xml\s+version=["']1\.0["'](?:\s+encoding=["']utf-8["'])?\s*\?>\s*/i,"");
  if(!doc.startsWith("<response>") || !doc.endsWith("</response>"))reject();
  const content=doc.slice(10,-11).trim();
  const field=/<([a-zA-Z0-9_]+)>(?:<!\[CDATA\[([\s\S]*?)\]\]>|([^<]*))<\/\1>\s*/y;
  const fields=[];
  while(field.lastIndex<content.length){
    const m=field.exec(content);
    if(!m)reject();
    const entities={amp:"&",lt:"<",gt:">",apos:"'",quot:'"'};
    if(m[3]?.match(/&(?!amp;|lt;|gt;|apos;|quot;)/))reject();
    fields.push([m[1],m[2]??m[3].replace(/&(amp|lt|gt|apos|quot);/g,(_,key)=>entities[key])]);
  }
  return fields;
}
