import { type NextRequest, NextResponse } from "next/server";
import { Reject, sessionName } from "@/lib/travel/cloud";
import { rateAdministrator, saveRates } from "@/lib/trip-budget/rates";

const headers = { "Cache-Control": "private, no-store" };
const deny = (status: number) => new Response(null, { status, headers });

export async function POST(request: NextRequest) {
  if (process.env.VERCEL_ENV !== "preview") return deny(404);
  if (request.headers.get("origin") !== request.nextUrl.origin || request.headers.has("next-action")) return deny(403);
  if (request.headers.get("content-type") !== "application/json") return deny(415);
  const size = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size < 1 || size > 256_000) return deny(413);
  try {
    const actor = await rateAdministrator(request.cookies.get(sessionName)?.value);
    if (!actor) return deny(403);
    const draft = await request.json().catch(() => null);
    const saved = await saveRates(actor, draft);
    return NextResponse.json(saved, { headers });
  } catch (error) {
    return deny(error instanceof Reject ? error.status : 503);
  }
}
