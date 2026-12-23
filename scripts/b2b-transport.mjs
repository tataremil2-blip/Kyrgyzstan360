import { readFileSync } from "node:fs";

// Pin this tool to the isolated Supabase project. No service-role or production credentials.
const endpoint = "https://epyifhlwdhzlpfpnavkg.supabase.co/rest/v1/rpc/";
export async function syncCall(op, entries = []) {
  const token = process.env.B2B_SYNC_TOKEN;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!/^[a-f0-9]{64}$/.test(token || "") || !key?.startsWith("sb_publishable_") ||
      !["seed","sync","summary"].includes(op) || process.env.VERCEL_ENV === "production") throw Error("Preview configuration");
  const response = await fetch(endpoint+"k360_b2b_worker", {
    method:"POST", redirect:"error", signal:AbortSignal.timeout(25000),
    headers: { apikey:key, "x-k360-sync":token, "content-type":"application/json" },
    body:JSON.stringify({op,entries})
  });
  if (!response.ok) {
    const {code} = await response.json().catch(()=>({}));
    throw Error("Preview " + response.status + " " + String(code || "").slice(0,16));
  }
  return response.json();
}
if (import.meta.main) {
  const op=process.argv[2];
  if(op!=="seed" && op!=="summary")throw Error("Use seed or summary");
  const rows=op==="seed"?JSON.parse(readFileSync(process.env.B2B_SEED_FILE || new URL("../../.b2b-seed.json", import.meta.url),"utf8")):[];
  if (op==="seed" && (rows.length!==300 || rows.some(r=>r.messages?.length || !r.id))) throw Error("Check the seed");
  console.log(JSON.stringify(await syncCall(op,rows)));
}
