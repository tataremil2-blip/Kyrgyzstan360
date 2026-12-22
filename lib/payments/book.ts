import { policyVersion } from "@/lib/payments/policy";
import { guidePrice } from "@/lib/payments/guide.mjs";
import { createHash } from "node:crypto";
import { database } from "@/lib/travel-requests/database";
import { merchant } from "./freedompay.mjs";

export const digest="25cf4f7bb7b9c07f80f72fd8497d7ba08171f230bc8c80a1ba93934e8013c3e0";
export const origin="https://www.kyrgyzstan360.com";
export const version="book-2027-v2";
export function config(forResult=false) {
  const env=process.env;
  const mode=env.FREEDOMPAY_MODE;
  const merchantId=env.FREEDOMPAY_MERCHANT_ID, secret=env.FREEDOMPAY_SECRET;
  if(env.VERCEL_ENV!=="production" || env.APP_BASE_URL!==origin || !merchantId || !secret ||
     !/^[1-9]\d+$/.test(merchantId) || secret.trim()!==secret || !secret.trim() ||
     (mode!=="test" && mode!=="live") || (!forResult && mode==="live" && env.GUIDE_SALES_APPROVED!==version)) return null;
  return {merchantId,mode,api:merchant({merchantId,secret,origin,checkoutOrigins:["https://api.freedompay.kg"]},mode)};
}
export function validBook(bytes:Buffer){
  return createHash("sha256").update(bytes).digest("hex")===digest;
}
export async function bookFile(){
  const {data,error}=await database().from("book_assets").select("body").eq("digest",digest).single();
  if(error || !data)throw Error("Book unavailable");
  const file=Buffer.from(data.body,"base64");
  if(!validBook(file))throw Error("Book integrity");
  return file;
}
export async function available(){
  if(config()?.mode!=="live" || !process.env.RESEND_API_KEY || !process.env.TURNSTILE_SECRET_KEY ||
    !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || !process.env.CRON_SECRET ||
    process.env.RESEND_FROM_EMAIL!=="Kyrgyzstan360 <travel@kyrgyzstan360.com>")return false;
  try {await bookFile();return true;}catch{return false;}
}
export function resultStore(){
  const db=database();
  type Saved={id:string;paymentId:string;merchantId:string;mode:string};
  async function record(row:Saved,captured:boolean){
    const {error}=await db.rpc("book_result",{oid:row.id,pid:row.paymentId,mid:row.merchantId,env:row.mode,captured});
    if(error)throw Error("Payment persistence");
  }
  return {
    async lookup(id:string){
      const {data,error}=await db.from("book_orders").select("id,merchant,payment,product,minor,currency,mode").eq("id",id).single();
      if(error||!data) throw Error("Order unavailable");
      return {...data,merchantId:data.merchant,paymentId:data.payment};
    },
    recordCapturedOnce:(r:Saved)=>record(r,true),recordFailure:(r:Saved)=>record(r,false)
  };
}

export async function deliverBooks(oid:string|null){
  const env=process.env;
  const from="Kyrgyzstan360 <travel@kyrgyzstan360.com>";
  if(env.VERCEL_ENV!=="production" || env.RESEND_FROM_EMAIL!==from || !env.RESEND_API_KEY)return;
  const db=database();
  const jobs=await db.rpc("claim_book_mail",{oid});
  if(jobs.error)throw Error("Book queue unavailable");
  for(const job of jobs.data){
    try{
      const {data:r,error}=await db.from("book_orders").select("id,mode,lang,email,state,accepted_policy,accepted_at,book_delivery!inner(token)")
        .eq("id",job.order_id).eq("state","paid").eq("book_delivery.token",job.token).single();
      if(error||!r)continue;
      if(r.mode==="test" && r.email!==env.TRIP_REQUEST_OPERATOR_EMAIL)continue;
      const link=origin+"/api/freedompay/download?token="+job.token;
      const ru=r.lang==="ru";
      const prefix=r.mode==="test"?"[TEST · NO CHARGE] ":"";
      const subject=prefix+(ru?"Ваш путеводитель Kyrgyzstan360":"Your Kyrgyzstan360 guidebook");
      const accepted=r.accepted_policy;
      const confirmation=accepted?.version===policyVersion
        ? [accepted.version,r.accepted_at,accepted.consent,accepted.pdf,accepted.payments,accepted.rights].join("\n")+"\n\n" : "";
      const text=prefix+(ru?"Заказ ":"Order ")+r.id+" · "+guidePrice(ru)+"\n\n"+
        confirmation+(ru?"Скачать PDF на английском языке. Ссылка действует 7 дней с момента выдачи.":"Download the English PDF. This private link expires 7 days after issue.")+
        "\n"+link+"\n\n"+(ru?"Для повторной выдачи напишите нам, указав номер заказа.":"For a replacement link, contact us with your order number.")+"\ntravel@kyrgyzstan360.com";
      const res=await fetch("https://api.resend.com/emails",{method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(9000),
        headers:{"Content-Type":"application/json",Authorization:"Bearer "+env.RESEND_API_KEY,"Idempotency-Key":"book/"+r.id+"/"+job.revision},
        body:JSON.stringify({from,to:[r.email],subject,text})});
      if(!res.ok)throw Error();
      const receipt=(await res.json()).id;
      if(!receipt || (await db.from("book_delivery").update({sent_at:new Date().toISOString(),receipt,due:null}).eq("token",job.token)).error) throw Error();
    }catch{console.error("K360 book delivery failed",job.attempts);}
  }
}
