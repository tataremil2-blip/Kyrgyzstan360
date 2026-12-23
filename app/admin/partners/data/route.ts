import { partnerOwner, partnersPreview } from "@/lib/b2b/access";
import { validEdit } from "@/lib/b2b/model";

const headers={"Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow"};
const failure=(status:number)=>Response.json({ok:false},{status,headers});

async function handle(request: Request, write:boolean) {
  if (!partnersPreview()) return failure(404);
  const origin = request.headers.get("origin");
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      ((write || origin) && origin !== new URL(request.url).origin)) return failure(403);
  let entry:unknown = {};
  if(write) {
    if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return failure(415);
    if (Number(request.headers.get("content-length")) > 16384) return failure(413);
    entry = await request.json().catch(()=>null);
    if(!validEdit(entry)) return failure(400);
  }
  try {
    const client = await partnerOwner();
    if(!client) return failure(401);
    const {data,error} = await client.rpc("k360_b2b_owner",{op:write?"edit":"list",entry});
    if(error || !data) return failure(error?.code==="42501"?403:503);
    if(data.conflict) return failure(409);
    return Response.json(data,{headers});
  } catch { return failure(503); }
}
export function GET(request:Request) { return handle(request,false); }
export function POST(request:Request) { return handle(request,true); }
