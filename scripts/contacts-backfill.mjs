// Server environment only. No positional credentials or emails and no provider error output.
import {createClient} from "@supabase/supabase-js";

const env=process.env;
const prodRef="hrbibxosracivpvgzkyo";
const fields=["records","unique_contacts","duplicates","tests","unverified","without_consent","applied"];
async function run(){
  const args=process.argv.slice(2);
  if(args.length>1 || (args.length && !["--dry-run","--apply"].includes(args[0])))throw Error();
  const apply=args[0]==="--apply";
  const ref=env.K360_CONTACTS_PROJECT_REF;
  const prod=ref===prodRef;
  const key=env.SUPABASE_SECRET_KEY?.trim();
  if(!ref || !/^[a-z]{20}$/.test(ref) || env.NEXT_PUBLIC_SUPABASE_URL!=="https://"+ref+".supabase.co" ||
     !key || env.K360_CONTACTS_ENABLED!=="1" ||
     (prod ? env.VERCEL_ENV!=="production" || env.APP_BASE_URL!=="https://www.kyrgyzstan360.com" :
       env.VERCEL_ENV!=="preview")) throw Error();
  if(apply && (env.K360_CONTACT_IMPORT_APPROVED_REF!==ref || !env.K360_CONTACT_BACKUP_ID?.trim())) throw Error();
  const tests=[env.K360_CONTACT_TEST_EMAILS,env.K360_ACCOUNT_OPERATOR_EMAIL,env.TRIP_REQUEST_OPERATOR_EMAIL,
    env.K360_PREVIEW_LOGIN_EMAILS].join(",").toLowerCase().split(/[,;\s]+/).filter(Boolean);
  const db=createClient(env.NEXT_PUBLIC_SUPABASE_URL,key,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await db.rpc("crm_contact_backfill",{p_apply:apply,p_test_emails:[...new Set(tests)]})
    .abortSignal(AbortSignal.timeout(60000));
  if(error || !data || !fields.every(field=>Number.isSafeInteger(data[field]) && data[field]>=0) ||
     (!apply && data.applied!==0))throw Error();
  console.log(JSON.stringify({mode:apply?"apply":"dry-run",...Object.fromEntries(fields.map(field=>[field,data[field]]))}));
}
run().catch(()=>{
  console.error("Contact import stopped. Verify environment, migration and approval settings before retrying.");
  process.exitCode=1;
});
