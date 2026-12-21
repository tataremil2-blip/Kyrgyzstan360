import {readFile} from "node:fs/promises";
import path from "node:path";

export const dynamic="force-static";
export function generateStaticParams(){return [{asset:"leaflet.js"},{asset:"leaflet.css"}]}
export async function GET(_:Request,{params}:RouteContext<"/km/[asset]">){
  const {asset}=await params;
  if(asset!=="leaflet.css"&&asset!=="leaflet.js")return new Response(null,{status:404});
  const root=path.join(process.cwd(),"node_modules","leaflet");
  const source=await readFile(path.join(root,"dist",asset),"utf8");
  const license=await readFile(path.join(root,"LICENSE"),"utf8");
  return new Response("/*"+license+"*/\n"+source,{headers:{"Content-Type":asset.endsWith("js")?"text/javascript":"text/css"}});
}
