import { type NextRequest, NextResponse } from "next/server";
import { sharedOverview } from "@/lib/travel/shared-overview";
import { routeParamLimit } from "@/lib/travel/route-stops.mjs";

const headers = {"Cache-Control":"private, no-store"};
const deny = (status:number) => new Response(null,{status,headers});

// Old links keep their fragment out of URLs, logs and referrers.
export async function POST(request:NextRequest) {
  if (request.headers.has("next-action") || request.headers.get("origin")!==request.nextUrl.origin) return deny(403);
  if (request.headers.get("content-type")!=="text/plain;charset=UTF-8") return deny(415);
  const size = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size<=0 || size>routeParamLimit) return deny(413);
  const hash = await request.text();
  const overview = await sharedOverview(hash);
  return overview ? NextResponse.json(overview,{headers}) : deny(400);
}
