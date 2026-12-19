import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import {createHash,randomBytes,randomUUID} from "node:crypto";
import {Resend} from "resend";
import {previewEnabled, canExplore} from "./demo.mjs";
import emil from "./emil.json";
import catalog from "@/lib/trip-pdf/catalog.json";
import {accountPath,stopLimit} from "./map-intent";

export const sessionName="k360_preview_session";
export const lifetime=30*86400;
export const digest=(s:string)=>createHash("sha256").update(s).digest("hex");
type Trip={ids:string[],guide?:string,key?:string,name?:string};
export type TestOrder={
  mode:"test",id:string,owner:string,merchantId:string,paymentId?:string,
  product:string,minor:number,currency:string,lang:"en"|"ru",createdAt:number,
  status:"pending"|"captured"|"failed"|"refunded",capturedAt?:number,
  receiptSent?:boolean,metricClaimed?:boolean
};
export type TestReplay=Pick<TestOrder,"id"|"owner"|"merchantId"|"mode"|"product"|"minor"|"currency">&{
  paymentId:string,status:"failed"|"refunded",until:number
};
export type Transfer={
  id:string,owner:string,product:string,minor:number,currency:string,
  lang:"en"|"ru",environment:"preview"|"live",createdAt:number,sentAt?:number,confirmedAt?:number
};
export type Profile={id:string, mode:"demo",sale?:{id:string,owner:string,status:string},transfer?:Transfer,testOrder?:TestOrder,testReplays?:TestReplay[],route:Trip,revision?:number,saved:Trip[],trash?:Trip[],stars:string[]};
export const sandboxEnabled=()=>process.env.VERCEL_ENV==="preview"&&process.env.FREEDOM_TEST_ENABLED==="1";
export const testUID=()=>digest("k360-preview:"+(process.env.FREEDOM_TEST_EMAIL??"").trim().toLowerCase());
export function isTestBuyer(uid:string){
  return !!(sandboxEnabled()&&uid===testUID()&&/^[^\s@,]+@[^\s@,]+\.[a-z]+$/i.test(process.env.FREEDOM_TEST_EMAIL??"")&&
    /^[1-9]\d*$/.test(process.env.FREEDOM_TEST_MERCHANT_ID??"")&&process.env.FREEDOM_TEST_SECRET?.trim()&&process.env.VERCEL_BRANCH_URL);
}
// A demo grant and a bank test order are independent. Never expose merchant,
// payment or delivery metadata to the map or overwrite an existing demo sale.
function sessionProfile(profile:Profile,uid:string,expires:number){
  const {testOrder,id,mode,sale:demoSale,route,revision,saved,trash,stars}=profile;
  const transfer=profile.transfer;
  const bankReference=transfer?.owner===id && transfer.sentAt && !transfer.confirmedAt ? transfer.id : undefined;
  const base={id,mode,sale:demoSale,route,revision,saved,trash,stars,bankReference};
  if(!sandboxEnabled())return {...base,expires};
  const order=isTestBuyer(uid)&&testOrder?.merchantId===process.env.FREEDOM_TEST_MERCHANT_ID&&
    testOrder?.owner===base.id&&testOrder.mode==="test"?testOrder:undefined;
  const sale=order&&{id:order.id,owner:order.owner,status:order.status,mode:order.mode,product:order.product,
    capturedAt:order.capturedAt,minor:order.minor,currency:order.currency};
  return {...base,expires,mode:"test" as const,sale};
}
const sameTrip=(a:Trip,b:Trip)=>a.guide===b.guide&&a.ids.join()===b.ids.join();
function library<T extends Pick<Profile,"id"|"saved"|"trash"|"revision">>(profile:T){
  // Existing versions did not have stable IDs. Hydrate without writing on reads.
  const keyed=(r:Trip)=>r.key?r:{...r,key:digest(profile.id+":"+JSON.stringify(r)).slice(0,32)};
  return {...profile,revision:profile.revision??0,saved:profile.saved.map(keyed),trash:(profile.trash??[]).map(keyed)};
}
type Entry<T>={value:T,etag:string};
export class Reject extends Error{constructor(public status:number){super("Request declined")}}
const token=()=>randomBytes(32).toString("hex");
const valid=(s:unknown):s is string=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
const storage=()=>{
  const storeId=process.env.TRAVEL_STORE_ID;
  if(!previewEnabled()||!storeId)throw new Reject(503);
  return {access:"private" as const,storeId};
};
export async function read<T>(path:string):Promise<Entry<T>|null>{
  const result=await get(path,{...storage(),useCache:false});
  if(!result)return null;
  if(result.statusCode!==200)throw new Reject(503);
  return {value:await new Response(result.stream).json(),etag:result.blob.etag};
}
async function write(path:string,value:unknown,etag?:string,days?:number){
  await put(path,JSON.stringify(value),{...storage(),addRandomSuffix:false,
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
  await change<number>("limits/"+digest(id)+"/"+Math.floor(Date.now()/window)+".json",(n=0)=>{
    if(n>=max)throw new Reject(429);
    return n+1;
  },1);
}
type Login={uid:string,until:number,used:boolean};
type Session={uid:string,expires:number};
export const profilePath=(uid:string)=>"profiles/"+uid+".json";
const sessionPath=(key:string)=>"sessions/"+digest(key)+".json";
const ticketPath=(key:string)=>"links/"+digest(key)+".json";

export async function requestLink(input:unknown,ip:string,origin:string,ru:boolean,next?:unknown){
  if(typeof input!=="string")throw new Reject(400);
  const email=input.trim().toLowerCase();
  if(email.length>254||!/^[-a-z0-9._%+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email))throw new Reject(400);
  const apiKey=process.env.TRAVEL_RESEND_KEY,from=process.env.RESEND_FROM_EMAIL;
  if(!apiKey||!from)throw new Reject(503);
  const uid=digest("k360-preview:"+email);
  await limit("ip:"+ip,600000,10);
  await limit("email:"+uid,60000,1);
  await limit("hour:"+uid,3600000,5);
  const key=token();
  await write(ticketPath(key),{uid,until:Date.now()+900000,used:false},undefined,1);
  const link=origin+accountPath(ru?"ru":"en",next)+"#login="+key;
  const subject=ru?"Вход в Kyrgyzstan360":"Sign in to Kyrgyzstan360";
  const text=ru?"Откройте ссылку и подтвердите вход. Ссылка действует один раз в течение 15 минут. Если вы не запрашивали вход, проигнорируйте письмо.":"Open this link and confirm sign-in. The link works once within 15 minutes. If you didn't request this, ignore the email.";
  const {error}=await new Resend(apiKey).emails.send({from,to:email,subject,text:text+"\n\n"+link,
    html:'<div style="font:16px/1.6 Arial;color:#193832"><h2>'+subject+'</h2><p>'+text+'</p><a style="display:inline-block;padding:12px 18px;background:#14594e;color:white;border-radius:12px" href="'+link+'">'+(ru?"Открыть кабинет":"Open my account")+'</a></div>'});
  if(error){console.warn("Travel mail",error.name);throw new Reject(502)}
}
export async function confirmLink(key:unknown){
  if(!valid(key))throw new Reject(400);
  const {uid}=await change<Login>(ticketPath(key),old=>{
    if(!old||old.used||old.until<=Date.now())throw new Reject(410);
    return {...old,used:true};
  },1);
  if(!await read<Profile>(profilePath(uid))){
    await change<Profile>(profilePath(uid),old=>old??{id:randomUUID(),mode:"demo",saved:[],stars:[],route:{ids:["bishkek","burana","issyk","karakol"]}});
  }
  const session=token();
  await write(sessionPath(session),{uid,expires:Date.now()+lifetime*1000},undefined,30);
  return session;
}
export async function logout(key?:string){
  if(valid(key))await change<Session>(sessionPath(key),()=>({uid:"",expires:0}),1);
}
export async function identify(key?:string){
  if(!valid(key)||!previewEnabled())return null;
  const s=(await read<Session>(sessionPath(key)))?.value;
  if(!s||s.expires<=Date.now()||!valid(s.uid))return null;
  const profile=(await read<Profile>(profilePath(s.uid)))?.value;
  if(!profile)throw new Reject(503);
  return {uid:s.uid,account:{...library(sessionProfile(profile,s.uid,s.expires)),expires:s.expires}};
}
const point=(id:unknown):id is string=>typeof id==="string"&&Object.hasOwn(catalog.points,id);
function trip(v:Trip):Trip{
  if(v?.guide){
    const g=[...emil,...catalog.guides].find(g=>g.id===v.guide);
    if(!g)throw new Reject(400);
    return {guide:g.id,ids:g.days.flatMap(d=>d.ids).filter((id,i,a)=>id!==a[i-1])};
  }
  if(!Array.isArray(v?.ids)||v.ids.length>stopLimit||!v.ids.every(point)||v.ids.some((id,i)=>id===v.ids[i-1]))throw new Reject(400);
  return {ids:v.ids};
}
type Identity=NonNullable<Awaited<ReturnType<typeof identify>>>;
function tripName(value:unknown){
  if(typeof value!=="string"||value.length>60||Array.from(value).some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127))throw new Reject(400);
  return value.trim();
}
export async function update(user:Identity,body:{action:string,route?:Trip,id?:string,selected?:boolean,revision?:number,name?:string}){
  const {action}=body;
  return change<Profile>(profilePath(user.uid),old=>{
    if(!old||old.id!==user.account.id)throw new Reject(401);
    const current=sessionProfile(old,user.uid,user.account.expires);
    if(current.expires<=Date.now())throw new Reject(401);
    if(action==="pay"||action==="fail")throw new Reject(403);
    if(action==="refund")throw new Reject(400);
    if(!canExplore(current))throw new Reject(403);
    if(action==="star"&&point(body.id)&&typeof body.selected==="boolean"){
      const stars=old.stars.filter(id=>id!==body.id);
      if(body.selected)stars.push(body.id);
      return {...old,stars};
    }
    if(!body.route)throw new Reject(400);
    const route=trip(body.route);
    const {revision,saved,trash}=library(old);
    if(action==="draft"){
      if(sameTrip(route,old.route))return old; // response lost on the way back
      if(body.revision!==revision)throw new Reject(409);
      return {...old,route,revision:revision+1};
    }
    if(!route.ids.length)throw new Reject(400);
    if(action==="save"){
      if(saved.some(r=>sameTrip(r,route)))return {...old,saved,trash};
      const name=tripName(body.name??"");
      saved.unshift({...route,key:randomUUID().replaceAll("-",""),...(name?{name}:{})});
      return {...old,saved,trash};
    }
    const key=body.route.key;
    const source=action==="restore"?trash:saved;
    const item=source.find(r=>r.key===key);
    if(!item||!sameTrip(item,route)||item.name!==body.route.name)throw new Reject(409);
    source.splice(source.indexOf(item),1);
    if(action==="rename"){
      const name=tripName(body.name);
      saved.unshift({...item,name:name||undefined});
    }else if(action==="remove"){
      trash.unshift(item);
      trash.length=Math.min(trash.length,10);
    }else if(action==="restore"){
      if(saved.some(r=>sameTrip(r,item)))throw new Reject(409);
      saved.unshift(item);
    }else throw new Reject(400);
    return {...old,saved,trash};
  });
}
