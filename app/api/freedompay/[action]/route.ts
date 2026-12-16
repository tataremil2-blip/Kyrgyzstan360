import {NextRequest,NextResponse} from "next/server";
import {sessionName,identify,sandboxEnabled,isTestBuyer,Reject} from "@/lib/travel/cloud";
import {checkout,acceptResult,claimReceipt} from "@/lib/payments/sandbox";

export const runtime="nodejs";
const headers={"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"};
const deny=(status:number)=>new Response(null,{status,headers});

export async function POST(req:NextRequest,ctx:{params:Promise<{action:string}>}){
  if(!sandboxEnabled()||req.headers.has("next-action")||!process.env.VERCEL_BRANCH_URL||
      req.nextUrl.origin!=="https://"+process.env.VERCEL_BRANCH_URL)return deny(404);
  const {action}=await ctx.params;
  const type=req.headers.get("content-type")?.split(";")[0];
  const size=Number(req.headers.get("content-length"));
  if(!Number.isSafeInteger(size)||size<1||size>32768)return deny(413);
  try{
    if(action==="result"){
      if(type!=="application/x-www-form-urlencoded"&&type!=="multipart/form-data")return deny(415);
      // Machine callback. Authentication is the signed test result, never a cookie.
      const ack=await acceptResult((await req.formData()).entries());
      return new Response(ack,{headers:{...headers,"Content-Type":"application/xml; charset=utf-8"}});
    }
    if(req.headers.get("origin")!==req.nextUrl.origin)return deny(403);
    const user=await identify(req.cookies.get(sessionName)?.value);
    if(!user||!isTestBuyer(user.uid))return deny(403);
    if(action==="receipt"&&type==="application/json"){
      const body=await req.json();
      if(body?.consent!==true)return deny(400);
      return NextResponse.json(await claimReceipt(user),{headers});
    }
    if(action==="init"&&type==="application/x-www-form-urlencoded"){
      const lang=(await req.formData()).get("lang")==="ru"?"ru":"en";
      const fallback=new URL("/"+lang+"/payment/failed",req.nextUrl.origin);
      const target=await checkout(user,lang).catch(()=>fallback);
      return NextResponse.redirect(target,{status:303,headers});
    }
    return deny(400);
  }catch(e){
    return deny(e instanceof Reject?e.status:action==="result"?503:400);
  }
}
