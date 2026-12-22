import {database} from "@/lib/travel-requests/database";
import {bookFile,digest} from "@/lib/payments/book";

export const dynamic="force-dynamic";
export function GET(request:Request){return serve(request,false);}
export function POST(request:Request){return serve(request,true);}

async function serve(request:Request,download:boolean){
  const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"};
  const expired=()=>new Response("Link unavailable. / Ссылка недоступна. travel@kyrgyzstan360.com",{status:404,headers});
  const token=new URL(request.url).searchParams.get("token");
  if(!token || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(token))return expired();
  try{
    const {data,error}=await database().from("book_delivery").select("book_orders!inner(id,state,mode,asset,lang)").eq("token",token)
      .gt("expires_at",new Date().toISOString()).eq("book_orders.state","paid").maybeSingle();
    if(error||!data)return expired();
    const order=data.book_orders as unknown as {id:string;state:string;mode:string;asset:string;lang:string};
    if(order.state!=="paid")return expired();
    if(order.mode==="test")return new Response("Kyrgyzstan360 TEST · No charge. No commercial guide issued.",{headers});
    if(order.mode!=="live" || order.asset!==digest)return expired();
    if(!download){
      const ru=order.lang==="ru";
      const title=ru?"Скачать гайдбук на английском (PDF)":"Download the English guidebook (PDF)";
      return new Response(`<!doctype html><html lang="${ru?"ru":"en"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kyrgyzstan360</title>
<body><main><h1>Kyrgyzstan360 · 2027</h1><form method="post"><button type="submit">${title}</button></form></main></body></html>`,
        {headers:{...headers,"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":"default-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"}});
    }
    if(request.headers.get("sec-fetch-site")==="cross-site")return expired();
    const file=await bookFile();
    // A request to serve the file, never a claim of completed reading.
    const audit=await database().from("book_orders").update({first_pdf_request_at:new Date().toISOString()})
      .eq("id",order.id).eq("state","paid").is("first_pdf_request_at",null);
    if(audit.error)console.error("Book request timestamp unavailable");
    return new Response(new Uint8Array(file),{headers:{...headers,"Content-Type":"application/pdf",
      "Content-Disposition":'attachment; filename="Kyrgyzstan360-Guidebook-2027-EN.pdf"'}});
  }catch{return new Response(null,{status:503,headers});}
}
