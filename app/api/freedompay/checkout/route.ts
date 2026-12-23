import {createHash} from "node:crypto";
import {isIP} from "node:net";
import {NextResponse} from "next/server";
import {database} from "@/lib/travel-requests/database";
import {requireStaff} from "@/lib/admin/auth";
import {available,config,digest,origin,version} from "@/lib/payments/book";
import {guideOffer} from "@/lib/payments/guide.mjs";
import {initFields} from "@/lib/payments/xml.mjs";
import {validEmail,validateLead} from "@/lib/email-leads/validation";

export const maxDuration=45;
export async function POST(request:Request){
  const m=config();
  const fail=(status=400)=>NextResponse.json({ok:false},{status,headers:{"Cache-Control":"no-store"}});
  if(!m || request.headers.get("origin")!==origin || new URL(request.url).origin!==origin)return fail(404);
  if(!request.headers.get("content-type")?.startsWith("application/json") || Number(request.headers.get("content-length")||Infinity)>10000)return fail();
  if(m.mode==="test")await requireStaff();
  else if(!await available())return fail(503);
  const db=database();
  let created="";
  try{
    const body=await request.json();
    const email=String(body.email||"").trim().toLowerCase(),lang=body.lang;
    const ip=request.headers.get("x-vercel-forwarded-for")?.trim()||"";
    if(!isIP(ip)||!validEmail(email)||!["en","ru"].includes(lang)||body.accept!==true ||
      !/^[0-9a-f-]{36}$/.test(body.key) || (m.mode==="test" && email!==process.env.TRIP_REQUEST_OPERATOR_EMAIL))return fail();
    if(m.mode==="live"){
      if(typeof body.token!=="string" || !body.token || body.token.length>2048)return fail();
      const challenge=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",redirect:"error",cache:"no-store",
        body:new URLSearchParams({secret:process.env.TURNSTILE_SECRET_KEY!,response:body.token,remoteip:ip}),signal:AbortSignal.timeout(6000)});
      const result=await challenge.json();
      if(!challenge.ok || !result.success || result.hostname!==new URL(origin).hostname || result.action!=="book_checkout")return fail();
    }
    const id="k360-"+createHash("sha256").update([body.key,email,m.mode,m.merchantId].join(":")).digest("hex").slice(0,32);
    const campaign=Object.fromEntries(validateLead({kind:"waitlist",email,utm:body.utm}).data.campaign.map(p=>p.split("=")));
    if (process.env.K360_CONTACTS_ENABLED==="1" && body.analytics===true) {
      try {
        const {contactsEnabled,contactAttribution}=await import("@/lib/contacts/registry");
        if(contactsEnabled()) Object.assign(campaign,contactAttribution(request,"/"+lang+"/guide-book",body.utm,body.referrer),{analytics:true});
      } catch { /* A measurement failure must not interrupt checkout. */ }
    }
    const inserted=await db.from("book_orders").insert({id,email,lang,campaign,mode:m.mode,merchant:m.merchantId,terms_version:version,
      asset:m.mode==="live"?digest:null,product:guideOffer.id,currency:guideOffer.currency,minor:guideOffer.minor});
    if(inserted.error)return fail(inserted.error.code==="23505"?409:503);
    created=id;
    const init=m.api.prepare({id,product:guideOffer.id,currency:guideOffer.currency,minor:guideOffer.minor,lang},ip);
    const payload=new FormData();
    for(const [name,value] of Object.entries(init.fields))payload.set(name,String(value));
    const res=await fetch(init.url,{method:"POST",body:payload,redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000)});
    if(!res.ok)throw Error();
    const {paymentId,redirect}=m.api.readInit(initFields(await res.text()));
    const saved=await db.from("book_orders").update({payment:paymentId,state:"pending"}).eq("id",id).eq("state","creating").select("id").single();
    if(saved.error||!saved.data)throw Error();
    const response=NextResponse.json({redirect},{headers:{"Cache-Control":"no-store"}});
    response.cookies.set("__Host-k360-order",id,{secure:true,httpOnly:true,path:"/",sameSite:"lax",maxAge:86400});
    return response;
  }catch{
    if(created)await db.from("book_orders").update({state:"uncertain"}).eq("id",created).eq("state","creating");
    return fail(503);
  }
}
