import "server-only";
import {get,put,BlobPreconditionFailedError} from "@vercel/blob";
import {getVercelOidcToken} from "@vercel/oidc";
import {createHash,createHmac,randomBytes} from "node:crypto";
import {Resend} from "resend";
import {accountsEnabled,accountStore,loginMailKey,normaliseEmail,operatorEmail,previewChallenge,previewRecipients,trustedOrigin} from "./production";
import {plannerMode} from "./access.mjs";
import {accountPath} from "./map-intent";

export const sessionName=plannerMode()==="preview"?"__Host-k360_preview_account":"__Host-k360_account";
export const lifetime=30*86400;
const digest=(s:string)=>createHash("sha256").update(s).digest("hex");

// This pseudonymous ID ties the annual grant to the same local browser library.
// It is never a login token.
// Derive a separate key so IDs cannot be correlated with lead rate limits.
function keyedDigest(namespace:"identity"|"limits",value:string){
  const secret=process.env.TRIP_REQUEST_RATE_LIMIT_SECRET;
  if(!secret||!accountsEnabled())throw new Reject(503);
  const key=createHmac("sha256",secret).update("kyrgyzstan360:"+plannerMode()+":planner:"+namespace+":v1").digest();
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
// No profiles, trip data, budget snapshots or favourites in server storage.
function storagePath(path:string){
  if(path!=="trip-rates/active.json" &&
      !/^(?:links|sessions|map-years)\/[a-f0-9]{64}\.json$/.test(path) &&
      !/^limits\/[a-f0-9]{64}\/\d+\.json$/.test(path))throw new Reject(400);
  return (plannerMode()==="preview"?"preview-accounts/v1/":"accounts/v1/")+path;
}
export async function read<T>(path:string):Promise<Entry<T>|null>{
  const result=await get(storagePath(path),{...await storage(),useCache:false});
  if(!result)return null;
  if(result.statusCode!==200)throw new Reject(503);
  return {value:await new Response(result.stream).json(),etag:result.blob.etag};
}
async function write(path:string,value:unknown,etag?:string,days?:number){
  await put(storagePath(path),JSON.stringify(value),{...await storage(),addRandomSuffix:false,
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
type Login={uid:string,until:number,used:boolean};
type Session={uid:string,expires:number,mapAccessUntil?:number};
const sessionPath=(key:string)=>"sessions/"+digest(key)+".json";
const ticketPath=(key:string)=>"links/"+digest(key)+".json";

// This one small record must outlive expired sessions and the free year.
// Removing it after a year would grant a fresh year on the next sign-in.
type MapYear={firstVerifiedAt:number};
async function mapYear(uid:string,verifiedAt:number) {
  if(!Number.isSafeInteger(verifiedAt)||verifiedAt<=0||verifiedAt>Date.now())throw new Reject(503);
  const path="map-years/"+uid+".json";
  const existing=await read<MapYear>(path);
  // Conditional creation + conflict retry keeps concurrent links from renewing access.
  const grant=existing?existing.value:await change<MapYear>(path,old=>old===undefined?{firstVerifiedAt:verifiedAt}:old);
  if(!Number.isSafeInteger(grant?.firstVerifiedAt)||grant.firstVerifiedAt<=0||grant.firstVerifiedAt>Date.now())throw new Reject(503);
  const end=new Date(grant.firstVerifiedAt);
  const month=end.getUTCMonth();
  end.setUTCFullYear(end.getUTCFullYear()+1);
  // A 29 February anniversary falls on the last day of February.
  if(end.getUTCMonth()!==month)end.setUTCDate(0);
  return end.getTime();
}

export async function requestLink(input:unknown,ip:string,origin:string,ru:boolean,next?:unknown,flow?:unknown){
  if(!accountsEnabled())throw new Reject(503);
  if(!trustedOrigin(origin))throw new Reject(403);
  const email=normaliseEmail(input);
  if(!email)throw new Reject(400);
  const apiKey=loginMailKey(),from=process.env.RESEND_FROM_EMAIL;
  if(!apiKey||!from)throw new Reject(503);
  const uid=uidFor(email);
  await limit("ip:"+ip,600000,10);
  if(previewChallenge()&&!previewRecipients().includes(email))throw new Reject(403);
  // Do not reveal whether another browser has recently asked for a link.
  try{
    await limit("email:"+uid,60000,1);
    await limit("hour:"+uid,3600000,5);
  }catch(error){
    if(error instanceof Reject&&error.status===429)return;
    throw error;
  }
  const key=token();
  await write(ticketPath(key),{uid,until:Date.now()+900000,used:false},undefined,1);
  // Custom routes live only in this browser. The fragment can reference a
  // local pending intent, but email and Blob never receive its stops or cost.
  const selection=typeof next==="string"&&/^(tour|preset|view)=/.test(next)?next:"";
  const flowRef=!selection&&typeof flow==="string"&&/^[a-f0-9]{32}$/.test(flow)?"&flow="+flow:"";
  const link=origin+accountPath(ru?"ru":"en",selection)+"#login="+key+flowRef;
  const htmlLink=link.replaceAll("&","&amp;");
  const subject=ru?"Вход в Kyrgyzstan360":"Sign in to Kyrgyzstan360";
  const text=ru?"Откройте ссылку и подтвердите вход. Ссылка действует один раз в течение 15 минут. Если вы не запрашивали вход, проигнорируйте письмо.":"Open this link and confirm sign-in. The link works once within 15 minutes. If you didn't request this, ignore the email.";
  const {data,error}=await new Resend(apiKey).emails.send({from,to:email,subject,text:text+"\n\n"+link,
    html:'<div style="font:16px/1.6 Arial;color:#193832"><h2>'+subject+'</h2><p>'+text+'</p><a style="display:inline-block;padding:12px 18px;background:#14594e;color:white;border-radius:12px" href="'+htmlLink+'">'+(ru?"Открыть кабинет":"Open my account")+'</a></div>'});
  if(error||!data?.id)throw new Reject(502);
}
export async function confirmLink(key:unknown){
  if(!valid(key))throw new Reject(400);
  const {uid}=await change<Login>(ticketPath(key),old=>{
    if(!old||old.used||!valid(old.uid)||!Number.isSafeInteger(old.until)||old.until<=Date.now())throw new Reject(410);
    return {...old,used:true};
  },1);
  const mapAccessUntil=await mapYear(uid,Date.now());
  const session=token();
  await write(sessionPath(session),{uid,expires:Date.now()+lifetime*1000,mapAccessUntil},undefined,30);
  return session;
}
export async function logout(key?:string){
  if(!valid(key))return;
  await change<Session>(sessionPath(key),old=>{
    if(!old||old.expires<=Date.now())throw new Reject(410);
    return {uid:"",expires:0};
  },1).catch(error=>{if(!(error instanceof Reject&&error.status===410))throw error});

}
export async function identify(key?:string){
  if(!valid(key)||!accountsEnabled())return null;
  const s=(await read<Session>(sessionPath(key)))?.value;
  if(!s||!Number.isSafeInteger(s.expires)||s.expires<=Date.now()||!valid(s.uid))return null;
  // Existing verified sessions predate the annual offer. Their 30-day expiry
  // gives us the original session start without retaining any email address.
  const mapAccessUntil=s.mapAccessUntil===undefined?await mapYear(s.uid,s.expires-lifetime*1000):s.mapAccessUntil;
  if(!Number.isSafeInteger(mapAccessUntil)||mapAccessUntil<=0)throw new Reject(503);
  return {uid:s.uid,account:{id:s.uid,mode:plannerMode(),expires:Math.min(s.expires,mapAccessUntil),mapAccessUntil,
    freeAccess:mapAccessUntil>Date.now(),operator:isAccountOperator(s.uid),
    route:{ids:[] as string[]},revision:0,stars:[] as string[],saved:[],trash:[]}};
}
