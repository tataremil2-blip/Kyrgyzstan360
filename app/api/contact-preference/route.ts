import {contactsEnabled} from "@/lib/contacts/registry";
import {travelSession} from "@/lib/travel/session";
import {trustedOrigin} from "@/lib/travel/production";
import {limit, Reject} from "@/lib/travel/cloud";
import {database} from "@/lib/travel-requests/database";

export const runtime = "nodejs";
const headers = {"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"};
const deny = (status:number) => new Response(null,{status,headers});
const states = new Set(["unknown","unavailable","blocked","subscribed","unsubscribed"]);

export async function POST(request:Request) {
  const origin = new URL(request.url).origin;
  if (!contactsEnabled() || !trustedOrigin(origin)) return deny(404);
  if (request.headers.get("origin")!==origin || request.headers.has("next-action")) return deny(403);
  if (request.headers.get("content-type")?.split(";")[0]!=="application/json") return deny(415);
  const length=Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(length) || length<1 || length>128) return deny(413);
  const body=await request.json().catch(()=>null);
  if (!body || Object.keys(body).length!==1 || !["read","subscribe","unsubscribe"].includes(body.action)) return deny(400);
  try {
    const {account,unavailable}=await travelSession();
    if (unavailable) return deny(503);
    if (!account) return deny(401);
    if (body.action!=="read") await limit("newsletter:"+account.id,600000,12);
    const {data,error}=await database().rpc("crm_contact_preference",{
      p_user_id:account.id, p_action:body.action,
    }).abortSignal(AbortSignal.timeout(4500));
    if (error || !states.has(data?.status)) return deny(503);
    return Response.json({status:data.status},{headers});
  } catch (error) { return deny(error instanceof Reject && error.status===429 ? 429 : 503); }
}
