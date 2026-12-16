import {NextRequest,NextResponse} from "next/server";
import {canExplore, demoCookie, encodeDemo, previewEnabled, readDemo, simulate} from "@/lib/travel/demo.mjs";
import {renderTrip,resolveTrip} from "@/lib/trip-pdf/render";

export const runtime="nodejs";
export const maxDuration=30;
const headers={"Cache-Control":"private, no-store"};
const deny=(status:number)=>new Response(null,{status,headers});
export async function POST(req:NextRequest){
  if(!previewEnabled()) return deny(404);
  if(req.headers.get("origin")!==req.nextUrl.origin || req.headers.has("next-action")) return deny(403);
  const size=Number(req.headers.get("content-length"));
  if(!size || size>4096) return deny(413);
  const account=readDemo(req.cookies.get(demoCookie)?.value);
  if(req.headers.get("content-type")==="application/json"){
    if(!canExplore(account)) return deny(403);
    const body=await req.json().catch(()=>null);
    if(!body || body.action!=="download" || body.tour!==undefined || body.email!==undefined ||
      (body.stops!==undefined && (!Array.isArray(body.stops)||body.stops.length>24))) return deny(400);
    const plan=resolveTrip(body);
    if(!plan) return deny(400);
    const pdf=await renderTrip(plan);
    return new Response(new Uint8Array(pdf),{headers:{...headers,"Content-Type":"application/pdf",
      "Content-Disposition":'attachment; filename="KyrgyzMap-demo.pdf"'}});
  }
  if(!req.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return deny(415);
  const form=await req.formData();
  const locale=form.get("lang")==="ru"?"ru":"en";
  let next;
  try{next=simulate(account,form.get("action"));}catch{return deny(409)}
  const res=NextResponse.redirect(new URL("/"+locale+"/my-travel",req.url),303);
  res.headers.set("Cache-Control","private, no-store");
  res.cookies.set(demoCookie,next?encodeDemo(next):"",{httpOnly:true,secure:process.env.VERCEL_ENV==="preview",
    path:"/",sameSite:"lax",maxAge:next?Math.max(1,Math.floor((next.expires-Date.now())/1000)):0});
  return res;
}
