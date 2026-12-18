import {database} from "@/lib/travel-requests/database";
import {bookFile,digest} from "@/lib/payments/book";

export const dynamic="force-dynamic";
export async function GET(request:Request){
  const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer","X-Content-Type-Options":"nosniff"};
  const expired=()=>new Response("Link unavailable. / Ссылка недоступна. travel@kyrgyzstan360.com",{status:404,headers});
  const token=new URL(request.url).searchParams.get("token");
  if(!token || !/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(token))return expired();
  try{
    const {data,error}=await database().from("book_delivery").select("book_orders!inner(state,mode,asset)").eq("token",token)
      .gt("expires_at",new Date().toISOString()).eq("book_orders.state","paid").maybeSingle();
    if(error||!data)return expired();
    const order=data.book_orders as unknown as {state:string;mode:string;asset:string};
    if(order.state!=="paid")return expired();
    if(order.mode==="test")return new Response("Kyrgyzstan360 TEST · No charge. No commercial guide issued.",{headers});
    if(order.mode!=="live" || order.asset!==digest)return expired();
    return new Response(new Uint8Array(await bookFile()),{headers:{...headers,"Content-Type":"application/pdf",
      "Content-Disposition":'attachment; filename="Kyrgyzstan360-Guidebook-2027-EN.pdf"'}});
  }catch{return new Response(null,{status:503,headers});}
}
