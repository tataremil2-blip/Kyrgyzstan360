import {createHash} from 'node:crypto';
import {isIP} from 'node:net';
import {checkRateLimit} from '@vercel/firewall';
import {hasPaidPdfAccess} from '@/lib/trip-pdf/access';
import {renderTrip,resolveTrip} from '@/lib/trip-pdf/render';

export const runtime='nodejs';
export const maxDuration=30;
const error=(status:number)=>Response.json({ok:false},{status});
export async function POST(req:Request){
  if(!hasPaidPdfAccess(req.headers))return Response.json({ok:false,code:'FULL_ACCESS_REQUIRED'},{status:403,headers:{'Cache-Control':'no-store'}});
  const origin=new URL(req.url);
  const local=process.env.NODE_ENV==='development' && req.headers.get('origin')==='http://127.0.0.1:3277' && origin.hostname==='localhost';
  if((!local && req.headers.get('origin')!==origin.origin)||req.headers.get('content-type')!=='application/json')return error(403);
  const length=Number(req.headers.get('content-length'));
  if(!length||length>12000)return error(413);
  const body=await req.json().catch(()=>null);
  const plan=body&&resolveTrip(body);
  if(!plan)return error(400);
  if(body.action==='download'){
    const file=await renderTrip(plan);
    return new Response(new Uint8Array(file),{headers:{'Content-Type':'application/pdf','Content-Disposition':'attachment; filename="KyrgyzMap.pdf"','Cache-Control':'no-store'}});
  }
  if(body.action!=='send'||typeof body.email!=='string'||body.email.length>254||
    !/^[a-z\d._%+-]+@[a-z\d.-]+\.[a-z]{2,}$/i.test(body.email))return error(400);
  const {TURNSTILE_SECRET_KEY:secret,RESEND_API_KEY:key,RESEND_FROM_EMAIL:from,APP_BASE_URL}=process.env;
  if(!secret||!key||!from||!APP_BASE_URL||origin.origin!==new URL(APP_BASE_URL).origin||process.env.VERCEL_ENV!=='production')return error(503);
  const ip=req.headers.get('x-vercel-forwarded-for')?.trim();
  if(!ip||!isIP(ip)||typeof body.token!=='string'||!body.token||body.token.length>2048)return error(403);
  const hash=(value:string)=>createHash('sha256').update(value).digest('hex');
  try{
    const headers=new Headers({host:origin.host,'x-real-ip':ip,'x-forwarded-for':ip});
    for(const value of [ip,body.email.toLowerCase()]){
      const limit=await checkRateLimit('k360-email-leads',{headers,rateLimitKey:hash('pdf:'+value),timeout:2500});
      if(limit.rateLimited||limit.error)return error(429);
    }
    const response=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',body:new URLSearchParams({secret,response:body.token,remoteip:ip}),signal:AbortSignal.timeout(6000)
    });
    const check=await response.json();
    if(!response.ok||!check.success||check.action!=='trip_pdf'||check.hostname!==origin.hostname)return error(403);
    const ru=plan.lang==='ru';
    const file=await renderTrip(plan);
    const sent=await fetch('https://api.resend.com/emails',{method:'POST',redirect:'error',signal:AbortSignal.timeout(9000),
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Idempotency-Key':hash(JSON.stringify([body.email,plan,Math.floor(Date.now()/300000)]))},
      body:JSON.stringify({from,to:[body.email],subject:plan.lang==="fr"?"Votre itinéraire au Kirghizistan":plan.lang==="it"?"Il tuo itinerario in Kirghizistan":ru?'Ваш маршрут по Кыргызстану':'Your Kyrgyzstan itinerary',
        text:plan.lang==="fr"?"Votre itinéraire est en pièce jointe, avec la carte, les coordonnées GPS et les codes QR pour ouvrir les étapes dans Google Maps.":plan.lang==="it"?"In allegato trovi il tuo itinerario con mappa, coordinate GPS e codici QR per Google Maps.":ru?'В приложении — ваш маршрут с картой, координатами и QR-кодами для Google Карт.':'Your itinerary with a map, GPS coordinates and Google Maps QR codes is attached.',
        attachments:[{filename:'KyrgyzMap.pdf',content:Buffer.from(file).toString('base64')}]})});
    if(!sent.ok||!(await sent.json()).id)return error(502);
    return Response.json({ok:true});
  }catch{return error(503)}
}

