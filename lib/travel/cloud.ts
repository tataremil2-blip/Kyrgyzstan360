import "server-only";
import {del,get,put,list,BlobPreconditionFailedError} from "@vercel/blob";
import {getVercelOidcToken} from "@vercel/oidc";
import {createHash,createHmac,randomBytes} from "node:crypto";
import {Resend} from "resend";
import {isolatedMapQA,accountsEnabled,accountStore,loginMailKey,normaliseEmail,operatorEmail,previewChallenge,previewRecipients,trustedOrigin} from "./production";
import {plannerMode} from "./access.mjs";
import {accountPath} from "./map-intent";
import {day,grantEnd,sealPayload,openPayload,openAddress,reminderPath,sealAddress,type MapGrant,type Reminder} from "./trial";
import {deflateRawSync,inflateRawSync} from "node:zlib";
import {sharedSummary} from "./shared-plan.mjs";
import {compactPlan,expandPlan} from "./compact-plan.mjs";
import {routeParamLimit} from "./route-stops.mjs";
import type {ContactEvent} from "../contacts/registry";

export const sessionName=plannerMode()==="preview"?"__Host-k360_preview_account":"__Host-k360_account";
export const lifetime=30*86400;
const digest=(s:string)=>createHash("sha256").update(s).digest("hex");

// This pseudonymous ID ties the access grant to the same local browser library.
// It is never a login token.
// Derive a separate key so IDs cannot be correlated with lead rate limits.
function keyedDigest(namespace:"identity"|"limits"|"trial-mail"|"invitation"|"crm-outbox",value:string){
  const secret=process.env.TRIP_REQUEST_RATE_LIMIT_SECRET;
  if(!secret||!accountsEnabled())throw new Reject(503);
  const key=createHmac("sha256",secret).update("kyrgyzstan360:"+(isolatedMapQA()?"qa20-607ba28":plannerMode())+":planner:"+namespace+":v1").digest();
  return createHmac("sha256",key).update(value).digest("hex");
}
const uidFor=(email:string)=>keyedDigest("identity",email);
export function isAccountOperator(uid:string){
  const email=operatorEmail();
  return accountsEnabled() && !!email && uid===uidFor(email);
}
type Entry<T>={value:T,etag:string};
export class Reject extends Error{constructor(public status:number){super("Request declined")}}
const token=()=>randomBytes(32).toString("hex");
const valid=(s:unknown):s is string=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
async function storage(){
  const storeId=accountStore();
  if(!accountsEnabled()||!storeId)throw new Reject(503);
  // Explicit credentials prevent an ambient read/write token from selecting
  // a different store if this deployment lacks production OIDC permissions.
  const oidcToken=await getVercelOidcToken().catch(()=>"");
  if(!oidcToken?.trim())throw new Reject(503);
  return {access:"private" as const,storeId,oidcToken};
}
// No profiles, trip data, budget snapshots or payment details in server storage.
const root=()=>isolatedMapQA()?"preview-accounts/pr20-607ba28-20261225/":plannerMode()==="preview"?"preview-accounts/v1/":"accounts/v1/";
function storagePath(path:string){
  if(path!=="trip-rates/active.json" &&
      !/^(?:links|sessions|map-years|map-stars|map-premium|crm-outbox)\/[a-f0-9]{64}\.json$/.test(path) &&
      !/^trial-mail\/\d{4}-\d{2}-\d{2}\/\d{13}-[a-f0-9]{64}\.json$/.test(path) &&
      !/^limits\/[a-f0-9]{64}\/\d+\.json$/.test(path))throw new Reject(400);
  return root()+path;
}
export async function read<T>(path:string):Promise<Entry<T>|null>{
  const result=await get(storagePath(path),{...await storage(),useCache:false});
  if(!result)return null;
  if(result.statusCode!==200)throw new Reject(503);
  return {value:await new Response(result.stream).json(),etag:result.blob.etag};
}
async function write(path:string,value:unknown,etag?:string,days?:number){
  await put(storagePath(path),JSON.stringify(value),{...await storage(),addRandomSuffix:false,
    ...(path.startsWith("crm-outbox/") && {abortSignal:AbortSignal.timeout(2500)}),
    contentType:"application/json",allowOverwrite:!!etag,ifMatch:etag,ttlDays:days});
}
export async function change<T>(path:string,fn:(old?:T)=>T,days?:number){
  for(let i=0;i<4;i++){
    const prev=await read<T>(path);
    const value=fn(prev?.value);
    try{await write(path,value,prev?.etag,days);return value;}
    catch(e){if(!(e instanceof BlobPreconditionFailedError)&&!(e instanceof Error&&/already exists/i.test(e.message)))throw e}
  }
  throw new Reject(409);
}
export async function limit(id:string,window:number,max:number){
  await change<number>("limits/"+keyedDigest("limits",id)+"/"+Math.floor(Date.now()/window)+".json",(n=0)=>{
    if(n>=max)throw new Reject(429);
    return n+1;
  },1);
}
// Only count old grants. The store has no address book, and neither reminder
// envelopes nor pending sign-in links are a source for historical imports.
async function* storedIds(folder:"map-years"|"crm-outbox"){
  const prefix=root()+folder+"/";
  let cursor:string|undefined;
  do{
    const page=await list({...await storage(),prefix,cursor,limit:250});
    for(const {pathname} of page.blobs){
      const id=pathname.slice(prefix.length,-5);
      if(valid(id)&&pathname===prefix+id+".json")yield id;
    }
    cursor=page.hasMore?page.cursor:undefined;
  }while(cursor);
}
export async function historicalMapCount(){
  let count=0;
  for await(const id of storedIds("map-years"))if(id)count++;
  return count;
}

// Each pending CRM write has an unrelated, random object name. Bind its
// sealed contents to that exact path and environment. No login keys,
// reminders, itineraries or request bodies belong in this queue.
const contactPath=(id:string)=>"crm-outbox/"+id+".json";
export function pendingContactIds(){return storedIds("crm-outbox")}
export async function storePendingContact(event:ContactEvent){
  const id=token(),path=contactPath(id);
  const sealed=sealPayload(Buffer.from(JSON.stringify(event)),keyedDigest("crm-outbox",id),storagePath(path));
  await write(path,{sealed});
  return id;
}
export async function readPendingContact(id:string):Promise<ContactEvent|null>{
  const path=contactPath(id);
  const entry=await read<{sealed:string}>(path);
  if(!entry)return null;
  return JSON.parse(openPayload(entry.value.sealed,keyedDigest("crm-outbox",id),storagePath(path)).toString("utf8"));
}
export async function removePendingContact(id:string){
  await del(storagePath(contactPath(id)),await storage());
}
type Login={uid:string,until:number,used:boolean,sealed?:string,locale?:"ru"|"en"|"it"|"fr"};
type Session={uid:string,expires:number,mapAccessUntil?:number};
const sessionPath=(key:string)=>"sessions/"+digest(key)+".json";
const ticketPath=(key:string)=>"links/"+digest(key)+".json";

// Keep the original path so the shorter offer never resets a previous grant.
async function mapGrant(uid:string,verifiedAt:number,legacy=false) {
  if(!Number.isSafeInteger(verifiedAt)||verifiedAt<=0||verifiedAt>Date.now())throw new Reject(503);
  const path="map-years/"+uid+".json";
  const existing=await read<MapGrant>(path);
  // Conditional creation + conflict retry keeps concurrent links from renewing access.
  const first:MapGrant=legacy?{firstVerifiedAt:verifiedAt}:{firstVerifiedAt:verifiedAt,term:"month"};
  const grant=existing?existing.value:await change<MapGrant>(path,old=>old===undefined?first:old);
  try{return {until:grantEnd(grant),monthly:grant.term==="month",firstVerifiedAt:grant.firstVerifiedAt,created:grant===first}}
  catch{throw new Reject(503)}
}

// Bind the encrypted snapshot to one login ticket. Its only copy outside
// the browsers travels in the email fragment, never in a Blob record.
const inviteScope="shared-trip:v1";
function sealInvitation(hash:string,key:string){
  // Keep the same sealed envelope and support emails issued before this change.
  const compact=compactPlan(hash);
  const snapshot=deflateRawSync(compact ? "r1:"+compact : hash);
  return sealPayload(snapshot,keyedDigest("invitation",key),inviteScope);
}

// Called only after confirmLink has consumed the matching ticket. A clipped
// mail link must not prevent sign-in or turn into an arbitrary redirect.
export function openInvitation(key:unknown,invite:unknown){
  if(!valid(key)||typeof invite!=="string"||invite.length>3500||!/^[A-Za-z0-9_-]+$/.test(invite))return;
  try{
    const snapshot=openPayload(invite,keyedDigest("invitation",key),inviteScope);
    const payload=inflateRawSync(snapshot,{maxOutputLength:routeParamLimit}).toString("utf8");
    const hash=payload.startsWith("r1:")?expandPlan(payload.slice(3)):payload;
    if(sharedSummary(hash))return hash;
  }catch{return undefined;}
}

export async function requestLink(input:unknown,ip:string,origin:string,locale:"ru"|"en"|"it" | "fr"|boolean,next?:unknown,flow?:unknown,invitation?:unknown){
  const lang=locale===true||locale==="ru"?"ru":locale === "fr" ? "fr" : locale==="it"?"it":"en";
  const ru=lang==="ru";
  if(!accountsEnabled())throw new Reject(503);
  if(!trustedOrigin(origin))throw new Reject(403);
  const email=normaliseEmail(input);
  if(!email)throw new Reject(400);
  if(isolatedMapQA()&&!previewRecipients().includes(email))throw new Reject(403);
  const selection=typeof next==="string"&&/^(tour|preset|view)=/.test(next)?next:"";
  if(invitation!==undefined && (selection||typeof invitation!=="string"||!sharedSummary(invitation)))throw new Reject(400);
  const apiKey=loginMailKey(),from=process.env.RESEND_FROM_EMAIL;
  if(!apiKey||!from)throw new Reject(503);
  const uid=uidFor(email);
  await limit("ip:"+ip,600000,10);
  const testerOnly=plannerMode()==="preview" && ["feature/kyrgyzmap-premium-offline","feature/crm-contact-registry"]
    .includes(process.env.VERCEL_GIT_COMMIT_REF??"");
  if((previewChallenge()||testerOnly)&&!previewRecipients().includes(email))throw new Reject(403);
  // Do not reveal whether another browser has recently asked for a link.
  try{
    await limit("email:"+uid,60000,1);
    await limit("hour:"+uid,3600000,5);
  }catch(error){
    if(error instanceof Reject&&error.status===429)return;
    throw error;
  }
  const key=token();
  await write(ticketPath(key),{uid,locale:lang,until:Date.now()+900000,used:false,sealed:sealAddress(email,key,uid)},undefined,1);
  // Private drafts still use only the local flow. Only an explicit share
  // link can supply an invitation, independent of the recipient's storage.
  const flowRef=!selection&&typeof flow==="string"&&/^[a-f0-9]{32}$/.test(flow)?"&flow="+flow:"";
  const inviteRef=invitation?"&invite="+sealInvitation(invitation,key):"";
  const link=origin+accountPath(lang,selection)+"#login="+key+flowRef+inviteRef;
  const htmlLink=link.replaceAll("&","&amp;");
  const subject=ru?"Вход в Kyrgyzstan360":lang === "fr" ? "Connexion à Kyrgyzstan360" : lang === "it" ? "Accedi a Kyrgyzstan360" : "Sign in to Kyrgyzstan360";
  const action=invitation?(ru?"Открыть маршрут":lang === "fr" ? "Ouvrir l’itinéraire" : lang === "it" ? "Apri itinerario" : "Open itinerary"):(ru?"Открыть кабинет":lang === "fr" ? "Ouvrir mon compte" : lang === "it" ? "Apri il mio account" : "Open my account");
  const intro=invitation?{
    ru:"Вы запросили вход в KyrgyzMap, чтобы посмотреть маршрут. Откройте ссылку и нажмите «Подтвердить вход».",
    en:"You requested a sign-in link to view a trip in KyrgyzMap. Open the link and select “Confirm sign-in”.",
    it:"Hai richiesto di accedere a KyrgyzMap per vedere un itinerario. Apri il link e seleziona «Conferma accesso».",
    fr:"Vous avez demandé à consulter un itinéraire dans KyrgyzMap. Ouvrez le lien et sélectionnez « Confirmer la connexion ».",
  }[lang]:{
    ru:"Вы запросили вход в личный кабинет Kyrgyzstan360. Откройте ссылку и нажмите «Подтвердить вход».",
    en:"You requested access to your Kyrgyzstan360 account. Open the link and select “Confirm sign-in”.",
    it:"Hai richiesto di accedere al tuo account Kyrgyzstan360. Apri il link e seleziona «Conferma accesso».",
    fr:"Vous avez demandé à accéder à votre compte Kyrgyzstan360. Ouvrez le lien et sélectionnez « Confirmer la connexion ».",
  }[lang];
  const help=invitation?{
    ru:"Если после входа открылся только кабинет, откройте исходную ссылку на маршрут из переписки в этом же браузере.",
    en:"If you only see your account after signing in, open the original trip link from the chat in the same browser.",
    it:"Se dopo l’accesso vedi solo il tuo account, apri il link originale dell’itinerario dalla chat nello stesso browser.",
    fr:"Si seul votre compte s’affiche après la connexion, ouvrez le lien initial de la conversation dans ce même navigateur.",
  }[lang]:"";
  const note={
    ru:"Ссылка действует один раз в течение 15 минут. Не пересылайте её. Если вы не запрашивали вход, просто удалите письмо.",
    en:"This link works once for 15 minutes. Do not forward it. If you didn’t request it, you can delete this email.",
    it:"Il link è monouso e vale 15 minuti. Non inoltrarlo. Se non hai richiesto l’accesso, elimina questa email.",
    fr:"Le lien est valable une seule fois pendant 15 minutes. Ne le transférez pas. Si vous n’êtes pas à l’origine de cette demande, supprimez ce message.",
  }[lang];
  const text=[intro,help,note,action,link].filter(Boolean).join("\n\n");
  const html='<div style="font:16px/1.5 Arial,sans-serif;color:#193832"><p>'+intro+'</p>'+
    '<p><a style="color:#14594e;font-weight:bold" href="'+htmlLink+'">'+action+'</a></p>'+
    (help?'<p>'+help+'</p>':'')+'<p>'+note+'</p></div>';
  const {data,error}=await new Resend(apiKey).emails.send({from,to:email,subject,text,html});
  if(error||!data?.id)throw new Reject(502);
  return {email,locale:lang,kind:"signup_requested",source:"kyrgyzmap",
    event_key:"map:request:"+token(),occurred_at:new Date(Date.now()).toISOString()} satisfies ContactEvent;
}
export async function confirmLink(key:unknown,reminder?:"ru" | "en" | "it" | "fr",onLogin?:(event:ContactEvent)=>void){
  if(!valid(key))throw new Reject(400);
  let sealed:string|undefined;
  let locale:Login["locale"];
  const {uid}=await change<Login>(ticketPath(key),old=>{
    if(!old||old.used||!valid(old.uid)||!Number.isSafeInteger(old.until)||old.until<=Date.now())throw new Reject(410);
    sealed=old.sealed;
    locale=old.locale;
    return {uid:old.uid,until:old.until,used:true};
  },1);
  if(isolatedMapQA()){
    const expires=previewPremiumEnd(uid);
    if(!expires || !accountsEnabled())throw new Reject(403);
    const session=token();
    // Only this single verified tester. No trial, receipt, reminder or contact write.
    await write(sessionPath(session),{uid,expires,mapAccessUntil:1},undefined,1);
    return session;
  }
  const {until:mapAccessUntil,monthly,firstVerifiedAt,created}=await mapGrant(uid,Date.now());
  const session=token();
  await write(sessionPath(session),{uid,expires:Date.now()+lifetime*1000,mapAccessUntil},undefined,30);
  if(onLogin&&sealed){
    try{
      const email=openAddress(sealed,key,uid);
      if(uidFor(email)!==uid)throw new Reject(400);
      onLogin({email,locale,kind:created?"signup_verified":"login",source:"kyrgyzmap",user_id:uid,
        event_key:"map:login:"+token(),occurred_at:new Date(Date.now()).toISOString(),
        verified_at:new Date(firstVerifiedAt).toISOString(),premium_until:new Date(mapAccessUntil).toISOString(),
        premium_status:mapAccessUntil>Date.now()?"trial":"expired"});
    }catch{console.warn("Map sign-in contact unavailable")}
  }
  if(monthly && mapAccessUntil>Date.now() && sealed && (reminder==="ru"||reminder==="en"||reminder==="it"||reminder==="fr")){
    // A queue outage must never break login. No trip or address in logs.
    try{
      const email=openAddress(sealed,key,uid);
      if(uidFor(email)!==uid)throw new Reject(400);
      const path=reminderPath(uid,mapAccessUntil);
      const job:Reminder={state:"pending",lang:reminder,consentAt:Date.now(),consentVersion:1,
        sealed:sealAddress(email,keyedDigest("trial-mail",uid),path)};
      await change<Reminder>(path,old=>old?.state==="pending"?old:job,Math.ceil((mapAccessUntil-Date.now())/day)+1);
    }catch{console.warn("Map reminder could not be scheduled")}
  }
  return session;
}
export async function reminderPending(uid:string,due:number){
  return (await read<Reminder>(reminderPath(uid,due)))?.value.state==="pending";
}
export async function cancelReminder(uid:string,due:number){
  await change<Reminder>(reminderPath(uid,due),old=>{
    if(!old||old.state!=="pending"||(old.leaseUntil??0)>Date.now())throw new Reject(409);
    return {state:"cancelled"};
  },1);
}

export async function* dueReminders(now:number){
  // Look up just two UTC days. Future addresses and trip data never enter the worker.
  for(const date of [now-day,now]){
    const prefix=root()+"trial-mail/"+new Date(date).toISOString().slice(0,10)+"/";
    let cursor:string|undefined;
    do{
      const page=await list({...await storage(),prefix,cursor,limit:250});
      for(const {pathname} of page.blobs){
        if(!pathname.startsWith(prefix))continue;
        const match=/^(\d{13})-([a-f0-9]{64})\.json$/.exec(pathname.slice(prefix.length));
        if(match && Number(match[1])<=now)yield {due:Number(match[1]),uid:match[2]};
      }
      cursor=page.hasMore?page.cursor:undefined;
    }while(cursor);
  }
}
export async function reminderRecipient(uid:string,due:number,job:Extract<Reminder,{state:"pending"}>){
  const grant=(await read<MapGrant>("map-years/"+uid+".json"))?.value;
  if(grant?.term!=="month" || grantEnd(grant)!==due || due>Date.now() || job.consentVersion!==1 ||
     !Number.isSafeInteger(job.consentAt) || job.consentAt<grant.firstVerifiedAt || job.consentAt>=due)return null;
  const email=openAddress(job.sealed,keyedDigest("trial-mail",uid),reminderPath(uid,due));
  return normaliseEmail(email)===email&&uidFor(email)===uid?email:null;
}
export async function logout(key?:string){
  if(!valid(key))return;
  await change<Session>(sessionPath(key),old=>{
    if(!old||old.expires<=Date.now())throw new Reject(410);
    return {uid:"",expires:0};
  },1).catch(error=>{if(!(error instanceof Reject&&error.status===410))throw error});

}
// Temporary access for one verified tester on the integrated Preview only.
// This never creates a paid record or changes the normal trial or login expiry.
function previewPremiumEnd(uid:string) {
  if(plannerMode()!=="preview"||(!isolatedMapQA()&&process.env.VERCEL_GIT_COMMIT_REF!=="codex/travel-space-preview"))return 0;
  const email=normaliseEmail(process.env.K360_PREVIEW_PREMIUM_EMAIL);
  const end=process.env.K360_PREVIEW_PREMIUM_UNTIL;
  if(!email||!end||!previewRecipients().includes(email)||uidFor(email)!==uid)return 0;
  const until=Date.parse(end);
  return until>Date.now() && new Date(until).toISOString()===end ? until : 0;
}

// A paid year must be verified independently. A free trial or a tester
// override is never a receipt. Preserve elapsed terms for CRM history.
export async function paidMapEnd(uid:string){
  type Grant={owner:string;product:string;status:string;start:number;until:number};
  const grant=(await read<Grant>("map-premium/"+uid+".json"))?.value;
  return grant?.owner===uid && grant.product==="kyrgyzmap-annual" && grant.status==="paid" &&
    Number.isSafeInteger(grant.start)&&grant.start>0&&grant.start<=Date.now()&&Number.isSafeInteger(grant.until)&&
    grant.until===grantEnd({firstVerifiedAt:grant.start})?grant.until:0;
}

export async function identify(key?:string){
  if(!valid(key)||!accountsEnabled())return null;
  const s=(await read<Session>(sessionPath(key)))?.value;
  if(!s||!Number.isSafeInteger(s.expires)||s.expires<=Date.now()||!valid(s.uid))return null;
  // Existing verified sessions predate the annual offer. Their 30-day expiry
  // gives us the original session start without retaining any email address.
  const mapAccessUntil=s.mapAccessUntil===undefined?(await mapGrant(s.uid,s.expires-lifetime*1000,true)).until:s.mapAccessUntil;
  if(!Number.isSafeInteger(mapAccessUntil)||mapAccessUntil<=0)throw new Reject(503);
  if(isolatedMapQA()&&(!accountsEnabled()||!previewPremiumEnd(s.uid)))return null;
  const paidEnd=isolatedMapQA()?0:await paidMapEnd(s.uid).catch(()=>0);
  const paidUntil=paidEnd>Date.now()?paidEnd:0;
  // Each grant unlocks the same tools. Overlapping grants never add time to
  // each other and the original trial end stays intact for reminders.
  const previewUntil=previewPremiumEnd(s.uid);
  const freeAccess=mapAccessUntil>Date.now();
  const premiumUntil=Math.max(freeAccess?mapAccessUntil:0,paidUntil,previewUntil);
  const previewPremium=previewUntil>Math.max(mapAccessUntil,paidUntil);
  return {uid:s.uid,account:{id:s.uid,previewPremium,mode:plannerMode(),expires:Math.min(s.expires,premiumUntil||mapAccessUntil),mapAccessUntil,premiumUntil,
    freeAccess,operator:isAccountOperator(s.uid),
    route:{ids:[] as string[]},revision:0,stars:[] as string[],saved:[],trash:[]}};
}
