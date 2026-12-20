import "server-only";
import {Resend} from "resend";
import {plannerMode} from "./access.mjs";
import {accountsEnabled,loginMailKey} from "./production";
import {change,dueReminders,read,Reject,reminderRecipient} from "./cloud";
import {mapReminder} from "./map-reminder";
import {reminderPath,type Reminder} from "./trial";

// Stay inside the provider's 24-hour idempotency window, including a retry
// after a successful send followed by a failed storage write.
const retryWindow=23*3600_000;
async function deliver(uid:string,due:number,mailer:Resend,from:string) {
  const path=reminderPath(uid,due);
  const previous=(await read<Reminder>(path))?.value;
  if(previous?.state!=="pending"||due>Date.now()||(previous.leaseUntil??0)>Date.now())return false;
  const leaseUntil=Date.now()+180_000;
  const job=await change<Reminder>(path,old=>{
    if(old?.state!=="pending"||(old.leaseUntil??0)>Date.now())throw new Reject(409);
    return {...old,leaseUntil};
  },1);
  if(job.state!=="pending")return false;
  const to=await reminderRecipient(uid,due,job);
  const send=!!to&&Date.now()<due+retryWindow;
  if(to && send){
    const mail=mapReminder(job.lang,process.env.K360_MAP_BUNDLE_READY==="1");
    const result=await mailer.emails.send({from,to,...mail},{idempotencyKey:"map-trial/"+uid+"/"+due});
    if(result.error||!result.data?.id)throw Error("Reminder delivery failed");
  }
  // Drop the address immediately. A short-lived receipt prevents duplicate runs.
  await change<Reminder>(path,old=>{
    if(old?.state!=="pending"||old.leaseUntil!==leaseUntil)throw new Reject(409);
    return {state:send?"sent":"expired"};
  },1);
  return send;
}

export async function deliverReminders(){
  const key=loginMailKey();
  const from=process.env.RESEND_FROM_EMAIL;
  if(plannerMode()!=="production"||!accountsEnabled()||!key||!from)throw new Reject(503);
  const mailer=new Resend(key);
  let sent=0,failed=0;
  for await(const {uid,due} of dueReminders(Date.now())){
    try{if(await deliver(uid,due,mailer,from))sent++}
    catch(error){if(!(error instanceof Reject&&error.status===409))failed++}
  }
  return {sent,failed};
}
