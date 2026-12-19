import "server-only";
import {randomBytes} from "node:crypto";
import {Resend} from "resend";
import {guideOffer} from "../payments/guide.mjs";
import {canExplore} from "./access.mjs";
import {change,digest,limit,profilePath,Reject,sandboxEnabled,type identify,type Profile,type Transfer} from "./cloud";
import {previewEnabled} from "./demo.mjs";

type User=NonNullable<Awaited<ReturnType<typeof identify>>>;
type Locale="ru"|"en";
const normalise=(value:unknown)=>{
  if(typeof value!=="string")return "";
  const email=value.trim().toLowerCase();
  return email.length<=254&&/^[-a-z0-9._%+]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email)?email:"";
};
const uidFor=(email:string)=>digest("k360-preview:"+email);
export function isTransferOperator(uid:string){
  const email=normalise(process.env.K360_TRANSFER_OPERATOR_EMAIL);
  return !!email&&uid===uidFor(email);
}

// A review order cannot trigger mail, expose real bank details or be promoted
// to a paid order. The current profile/session store is itself preview-only.
function environment(){
  if(previewEnabled())return "preview";
  if(process.env.VERCEL_ENV==="production"&&process.env.K360_BANK_ENABLED==="1")return "live";
  throw new Reject(503);
}
function checkSession(user:User){
  if(!user?.account?.id||user.account.expires<=Date.now()||sandboxEnabled())throw new Reject(403);
}
function matches(order:Transfer,profile:Profile){
  return order.environment===environment()&&order.owner===profile.id&&order.product===guideOffer.id&&
    order.currency===guideOffer.currency&&order.minor===guideOffer.minor;
}

async function deliver(order:Transfer,email:string,lang:Locale){
  if(order.environment!=="live"||environment()!=="live")throw new Reject(403);
  const bank=(lang==="ru"?process.env.K360_BANK_DETAILS_RU:process.env.K360_BANK_DETAILS_EN)?.trim();
  const key=process.env.TRAVEL_RESEND_KEY,from=process.env.RESEND_FROM_EMAIL;
  const operator=normalise(process.env.K360_TRANSFER_OPERATOR_EMAIL);
  if(!bank||!key||!from||!operator)throw new Reject(503);
  const resend=new Resend(key);
  const ru=lang==="ru";
  const amount=order.minor/100+" "+order.currency;
  const subject=(ru?"KyrgyzMap · Реквизиты для перевода ":"KyrgyzMap · Bank transfer ")+order.id;
  const text=[
    ru?"KyrgyzMap и гайдбук на год":"One year of KyrgyzMap and the guidebook",
    (ru?"Сумма перевода — ":"Transfer amount — ")+amount,
    bank,
    (ru?"Укажите в назначении платежа ":"Use this transfer reference — ")+order.id,
    ru?"После проверки поступления Эмиль откроет доступ. Войдите с этой же почтой.":"Emil will activate access after checking receipt. Sign in with this email address."
  ].join("\n\n");
  const sent=await resend.emails.send({from,to:email,subject,text},{idempotencyKey:"bank-details-"+order.id});
  if(sent.error||!sent.data?.id)throw new Reject(502);
  const notice=await resend.emails.send({from,to:operator,subject:"KyrgyzMap · "+order.id,
    text:[order.id,amount,email,"Проверьте поступление в банке перед подтверждением в кабинете."].join("\n")},
    {idempotencyKey:"bank-review-"+order.id});
  if(notice.error||!notice.data?.id)throw new Reject(502);
}

export async function requestTransfer(user:User,input:unknown,lang:Locale){
  checkSession(user);
  const email=normalise(input);
  if(!email||uidFor(email)!==user.uid)throw new Reject(400);
  const scope=environment();
  if(canExplore(user.account))throw new Reject(409);
  await limit("bank-request:"+user.uid,3600000,5);
  const path=profilePath(user.uid);
  const proposed:Transfer={id:"KM-"+randomBytes(8).toString("hex").toUpperCase(),owner:user.account.id,
    product:guideOffer.id,minor:guideOffer.minor,currency:guideOffer.currency,lang,createdAt:Date.now(),environment:scope};
  const profile=await change<Profile>(path,old=>{
    if(!old||old.id!==user.account.id||canExplore({...old,expires:user.account.expires}))throw new Reject(409);
    if(old.transfer&&!old.transfer.confirmedAt&&matches(old.transfer,old))return old;
    return {...old,transfer:proposed};
  });
  const order=profile.transfer!;
  if(!order.sentAt){
    if(scope==="live")await deliver(order,email,order.lang);
    await change<Profile>(path,old=>{
      if(old?.transfer?.id!==order.id||!matches(old.transfer,old))throw new Reject(409);
      return {...old,transfer:{...old.transfer,sentAt:old.transfer.sentAt??Date.now()}};
    });
  }
  return {reference:order.id,preview:scope==="preview"};
}

export async function confirmTransfer(operator:User,input:unknown,reference:unknown){
  checkSession(operator);
  if(!isTransferOperator(operator.uid))throw new Reject(403);
  const email=normalise(input);
  if(!email||typeof reference!=="string"||!/^KM-[A-F0-9]{16}$/.test(reference))throw new Reject(400);
  const uid=uidFor(email);
  if(uid===operator.uid)throw new Reject(403);
  await limit("bank-approval:"+operator.uid,600000,30);
  await change<Profile>(profilePath(uid),old=>{
    const order=old?.transfer;
    if(!old||!order?.sentAt||order.id!==reference||!matches(order,old))throw new Reject(409);
    if(order.confirmedAt)return old;
    if(canExplore({...old,expires:Infinity})||old.testOrder?.status==="pending")throw new Reject(409);
    const capturedAt=Date.now();
    const sale={id:order.id,owner:old.id,product:order.product,minor:order.minor,currency:order.currency,
      mode:old.mode,status:"captured",capturedAt};
    return {...old,transfer:{...order,confirmedAt:capturedAt},sale};
  });
}
