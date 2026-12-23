import {timingSafeEqual} from "node:crypto";
import {deliverReminders} from "@/lib/travel/deliver-reminders";
import {drainContactOutbox} from "@/lib/travel/contact-outbox";

export const maxDuration=180;
export const dynamic="force-dynamic";
export async function GET(request:Request){
  const secret=process.env.CRON_SECRET;
  const auth=Buffer.from(request.headers.get("authorization")??"");
  const expected=Buffer.from("Bearer "+secret);
  if(!secret||process.env.VERCEL_ENV!=="production"||auth.length!==expected.length||!timingSafeEqual(auth,expected))
    return new Response(null,{status:401});
  try{
    const [result,contacts]=await Promise.all([deliverReminders(),drainContactOutbox()]);
    return Response.json({...result,contacts},{status:result.failed||contacts.failed?503:200,headers:{"Cache-Control":"no-store"}});
  }catch{return new Response(null,{status:503})}
}
