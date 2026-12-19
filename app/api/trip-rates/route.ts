import { type NextRequest, NextResponse } from "next/server";
import { Reject, sessionName } from "@/lib/travel/cloud";
import { accountsEnabled, trustedOrigin } from "@/lib/travel/production";
import { saveRates } from "@/lib/trip-budget/rates";

const headers = { "Cache-Control": "private, no-store" };
const deny = (status: number) => new Response(null, { status, headers });

export async function POST(request: NextRequest) {
  const origin = request.nextUrl.origin;
  if (!accountsEnabled() || !trustedOrigin(origin)) return deny(404);
  if (request.headers.get("origin") !== origin || request.headers.has("next-action")) return deny(403);
  if (request.headers.get("content-type") !== "application/json") return deny(415);
  const size = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(size) || size < 1 || size > 256_000) return deny(413);
  try {
    const session = request.cookies.get(sessionName)?.value;
    const draft = await request.json().catch(() => null);
    return NextResponse.json(await saveRates(session, draft), {headers});
  } catch (error) {
    return deny(error instanceof Reject ? error.status : 503);
  }
}
