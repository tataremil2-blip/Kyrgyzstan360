import {type NextRequest, NextResponse} from "next/server";
import {guestStops, publicTourStops} from "@/lib/travel/map-intent";
import {travelRoads} from "@/lib/travel/roads";

export const runtime = "nodejs";
const headers = {"Cache-Control": "private, no-store"};
const deny = (status:number) => new Response(null, {status, headers});

// Only connect guest pins, or an exact published tour/day. The browser
// cannot provide coordinates, private itineraries or a routing URL.
export async function POST(req:NextRequest) {
  if (req.headers.has("next-action") || req.headers.get("origin") !== req.nextUrl.origin) return deny(403);
  if (req.headers.get("content-type") !== "application/json") return deny(415);
  const size = Number(req.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size <= 0 || size > 10000) return deny(413);
  const body = await req.json().catch(() => null);
  if (!body || (body.lang !== "ru" && body.lang !== "en" && body.lang !== "it" && body.lang !== "fr")) return deny(400);
  let ids:string[] | undefined;
  if (body.action === "guest-roads" && guestStops(body.stops) &&
      Object.keys(body).every(k => ["action", "lang", "stops"].includes(k))) {
    ids = body.stops;
  } else if (body.action === "tour-roads" &&
      Object.keys(body).every(k => ["action", "lang", "tour", "day"].includes(k))) {
    ids = publicTourStops(body.tour, body.day);
  }
  if (!ids) return deny(400);
  return NextResponse.json({segments:await travelRoads(ids)}, {headers});
}
