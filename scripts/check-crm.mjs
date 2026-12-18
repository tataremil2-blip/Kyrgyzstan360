// Production readiness. No customer rows, chat messages or credential values in logs.
import {createClient} from "@supabase/supabase-js";

const env = process.env;
async function checkStorage() {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const key = env.SUPABASE_SECRET_KEY?.trim()
    .replace(/^SUPABASE_SECRET_KEY\s*=\s*/, "")
    .replace(/^(?:Bearer\s+|apikey:\s*)/i, "")
    .replace(/(?:\\[rn])+$/g, "")
    .replace(/^["'`“”‘’]|["'`“”‘’]$/gu, "")
    .replace(/[\s\u200B-\u200D\uFEFF]/gu, "");
  if (url !== "https://hrbibxosracivpvgzkyo.supabase.co" || !key) return "configuration";
  if (!/^sb_secret_[A-Za-z0-9_-]+$/.test(key) && !/^eyJ[\w.-]+$/.test(key)) return key.startsWith("sb_secret_") ? "invalid_characters" : "missing_secret_prefix";
  const db = createClient(url, key, {auth:{persistSession:false,autoRefreshToken:false}});
  const response = await db.from("travel_requests").select("id").limit(0).abortSignal(AbortSignal.timeout(7000));
  return response.status;
}
async function checkBot() {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chat_id = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chat_id) return "configuration";
  const res = await fetch("https://api.telegram.org/bot"+token+"/getChat",{
    method:"POST",redirect:"error",signal:AbortSignal.timeout(6000),
    headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id})
  });
  return res.status;
}
if(env.VERCEL_ENV==="production" && env.APP_BASE_URL==="https://www.kyrgyzstan360.com"){
  const checks = await Promise.all([checkStorage().catch(()=>"transport"),checkBot().catch(()=>"transport")]);
  console.info("K360 readiness / CRM",checks[0],"/ Telegram",checks[1]);
}
