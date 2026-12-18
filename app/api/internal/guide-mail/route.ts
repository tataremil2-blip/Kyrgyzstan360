import {deliverBooks} from "@/lib/payments/book";
import { timingSafeEqual } from "node:crypto";
import { deliverGuide } from "@/lib/email-leads/guide";
export const maxDuration=180;
export const dynamic="force-dynamic";
export async function GET(request:Request) {
  const secret=process.env.CRON_SECRET;
  const token=Buffer.from(request.headers.get("authorization")||"");
  const expected=Buffer.from("Bearer "+secret);
  if(!secret || process.env.VERCEL_ENV!=="production" || token.length!==expected.length || !timingSafeEqual(token,expected))
    return new Response(null,{status:401});
  try {
    const [processed]=await Promise.all([deliverGuide(null),deliverBooks(null)]);
    console.info("K360 guide queue ok",processed);
    return Response.json({processed});
  } catch { console.error("K360 guide queue unavailable"); return new Response(null,{status:503}); }
}
