import {after} from "next/server";
import {config,deliverBooks,resultStore} from "@/lib/payments/book";

export const maxDuration=60;
export async function POST(request:Request){
  // Keep processing signed callbacks for existing orders while new sales are paused.
  const merchant=config(true);
  if(!merchant)return new Response(null,{status:404});
  const type=request.headers.get("content-type")?.split(";")[0].trim();
  const size=Number(request.headers.get("content-length"));
  if(!size || size>65536 || !["application/x-www-form-urlencoded","multipart/form-data"].includes(type||""))
    return new Response(null,{status:400});
  try{
    const body=await request.formData();
    const xml=await merchant.api.result(body.entries(),resultStore());
    const id=body.get("pg_order_id");
    if(typeof id==="string" && body.get("pg_result")==="1")after(()=>deliverBooks(id));
    return new Response('<?xml version="1.0" encoding="utf-8"?>'+xml,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"no-store"}});
  }catch{return new Response(null,{status:503});}
}
