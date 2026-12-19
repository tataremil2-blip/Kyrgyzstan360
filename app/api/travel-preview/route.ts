import {NextRequest,NextResponse} from "next/server";
import {previewEnabled,canExplore} from "@/lib/travel/demo.mjs";
import {sessionName,lifetime,identify,logout,confirmLink,requestLink,update,Reject} from "@/lib/travel/cloud";
import emil from "@/lib/travel/emil.json";
import {travelRoads} from "@/lib/travel/roads";
import {renderTrip,resolveTrip} from "@/lib/trip-pdf/render";
import {accountPath,guestStops,publicTourStops,stopLimit} from "@/lib/travel/map-intent";
import {previewBook,bookSize} from "@/lib/travel/book";
import {expeditionMaterials} from "@/lib/travel/expedition-materials";
import {renderExpedition} from "@/lib/trip-pdf/expedition";
import {confirmTransfer,requestTransfer} from "@/lib/travel/transfers";

export const runtime="nodejs";
export const maxDuration=30;
const headers={"Cache-Control":"private, no-store"};
const deny=(status:number)=>new Response(null,{status,headers});
const ok=()=>NextResponse.json({ok:true},{headers});
export async function POST(req:NextRequest){
  if(!previewEnabled())return deny(404);
  const origin=req.nextUrl.origin;
  if(req.headers.get("origin")!==origin || req.headers.has("next-action"))return deny(403);
  const size=Number(req.headers.get("content-length"));
  const key=req.cookies.get(sessionName)?.value;
  if(req.headers.get("content-type")==="application/pdf"){
    if(size!==bookSize)return deny(413);
    try{
      const user=await identify(key);
      if(!user)return deny(401);
      await previewBook(user,new Uint8Array(await req.arrayBuffer()));
      return ok();
    }catch(e){return deny(e instanceof Reject?e.status:503)}
  }
  if(!size||size>10000)return deny(413);
  const json=req.headers.get("content-type")==="application/json";
  if(!json&&!req.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return deny(415);
  try{
    const body=json?await req.json().catch(()=>null):Object.fromEntries(await req.formData());
    if(!body||typeof body.action!=="string")return deny(400);
    const {action}=body;
    const lang=body.lang==="ru"?"ru":"en";
    const redirect=()=>NextResponse.redirect(new URL(accountPath(lang,action==="logout"?"":body.next),origin),{status:303,headers});
    const options={httpOnly:true,secure:process.env.VERCEL_ENV==="preview",path:"/",sameSite:"lax" as const};
    if(action==="logout"){
      await logout(key);
      const res=redirect();res.cookies.set(sessionName,"",{...options,maxAge:0});return res;
    }
    if(json&&action==="request"){
      if(process.env.VERCEL_ENV==="preview"&&![process.env.VERCEL_URL,process.env.VERCEL_BRANCH_URL].includes(req.nextUrl.host))return deny(403);
      const ip=req.headers.get("x-vercel-forwarded-for")?.split(",")[0]||"local";
      await requestLink(body.email,ip,origin,lang==="ru",body.next);
      return ok();
    }
    if(json&&action==="confirm"){
      const session=await confirmLink(body.key);
      const res=ok();res.cookies.set(sessionName,session,{...options,maxAge:lifetime});return res;
    }
    // Commercial previews accept only a published programme and day. The
    // caller cannot supply custom stops, premium routes or coordinates.
    if(action==="tour-roads"){
      if(!json||Object.keys(body).some(k=>!["action","lang","tour","day"].includes(k)))return deny(400);
      const ids=publicTourStops(body.tour,body.day);
      if(!ids)return deny(400);
      return NextResponse.json({segments:await travelRoads(ids)},{headers});
    }
    // A guest can only connect public pins. No account reads, draft writes,
    // guide resolution, arbitrary coordinates or PDF access on this path.
    if(action==="guest-roads"){
      if(!json||Object.keys(body).some(k=>!["action","lang","stops"].includes(k))||!guestStops(body.stops))return deny(400);
      const segments=await travelRoads(body.stops);
      return NextResponse.json({segments},{headers});
    }
    const user=await identify(key);
    if(action==="expedition" || action==="expedition-pdf"){
      const journey=body.journey===undefined?"25-days-central-asia":body.journey;
      if(!json || (body.lang!=="ru" && body.lang!=="en") ||
         (journey!=="12-days-kyrgyzstan" && journey!=="25-days-central-asia") ||
         Object.keys(body).some(k=>k!=="action" && k!=="lang" && k!=="journey"))return deny(400);
      const materials=expeditionMaterials(user,lang,journey);
      if(action==="expedition")return NextResponse.json(materials,{headers});
      const {tier,notes}=materials;
      if(tier==="guest")return deny(401);
      const file=await renderExpedition(lang,notes,journey);
      const filename=journey==="12-days-kyrgyzstan"?"Kyrgyzstan-12":"Central-Asia-25";
      return new Response(new Uint8Array(file),{headers:{...headers,"Content-Type":"application/pdf",
        "X-Content-Type-Options":"nosniff","X-Expedition-Tier":tier,
        "Content-Disposition":'attachment; filename="Kyrgyzstan360-'+filename+'-'+lang+'.pdf"'}});
    }
    if(!user)return deny(401);
    if(typeof action==="string"&&action.startsWith("budget")){
      if(!json||body.owner!==user.account.id)return deny(403);
      const {budgetAction}=await import("@/lib/trip-budget/service");
      return NextResponse.json(await budgetAction(user.account.id,canExplore(user.account),body),{headers});
    }
    if(action==="transfer-request"||action==="transfer-approve"){
      if(!json||!["ru","en"].includes(body.lang)||Object.keys(body).some(k=>
        !["action","email","lang",...(action==="transfer-approve"?["reference"]:[])].includes(k)))return deny(400);
      if(action==="transfer-approve"){
        await confirmTransfer(user,body.email,body.reference);
        return ok();
      }
      return NextResponse.json(await requestTransfer(user,body.email,lang),{headers});
    }
    if(action==="book"&&json){
      const bytes=await previewBook(user);
      return new Response(bytes,{headers:{...headers,"Content-Type":"application/pdf","X-Content-Type-Options":"nosniff",
        "Content-Disposition":'attachment; filename="Kyrgyzstan360-Guidebook-2027-EN.pdf"'}});
    }
    if(action==="session"&&json)return body.owner===user.account.id&&canExplore(user.account)?ok():deny(403);
    if(action==="download"||action==="roads"){
      if(!canExplore(user.account))return deny(403);
      if(body.budget!==undefined){
        if(action!=="download")return deny(400);
        if(body.owner!==user.account.id)return deny(403);
      }
      if(!json||body.email!==undefined||(body.tour!==undefined&&(body.guide!==undefined||body.stops!==undefined))||
        (body.stops!==undefined&&(!Array.isArray(body.stops)||body.stops.length>stopLimit)))return deny(400);
      const author=emil.find(g=>g.id===body.guide);
      if(author&&body.stops!==undefined)return deny(400);
      const plan=resolveTrip(author?{lang:body.lang,stops:author.days.flatMap(d=>d.ids).filter((id,i,all)=>id!==all[i-1])}:body);
      if(plan&&author)plan.guide=author;
      if(!plan)return deny(400);
      const segments=await travelRoads(plan.ids);
      if(action==="roads")return NextResponse.json({segments},{headers});
      const mapOrigin=process.env.VERCEL_ENV==="preview"?
        (process.env.VERCEL_BRANCH_URL?"https://"+process.env.VERCEL_BRANCH_URL:
        req.nextUrl.host===process.env.VERCEL_URL?origin:undefined):origin;
      const budget=body.budget===undefined ? undefined :
        await (await import("@/lib/trip-budget/service")).pdfEstimate(plan.ids,segments,body.budget);
      const pdf=await renderTrip(plan,segments,mapOrigin,budget);
      return new Response(new Uint8Array(pdf),{headers:{...headers,"Content-Type":"application/pdf",
        "X-Content-Type-Options":"nosniff","Content-Disposition":'attachment; filename="KyrgyzMap.pdf"'}});
    }
    // Public preview accounts never self-approve access. The old fixture stays local.
    if(action==="pay"||action==="fail")return deny(403);
    if(!json)return deny(400);
    if(action==="refund")return deny(400);
    if(json&&body.owner!==user.account.id)return deny(403);
    const profile=await update(user,body);
    return json?NextResponse.json({stars:profile.stars,saved:profile.saved,trash:profile.trash??[],revision:profile.revision??0},{headers}):redirect();
  }catch(e){
    if(e instanceof Reject)return deny(e.status);
    console.warn("Travel request failed",e instanceof Error?e.name:"error");
    return deny(503);
  }
}
