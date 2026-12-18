// Single-buyer Preview only. All payment and entitlement writes share the same
// conditional version as the user's profile. No data is accepted from a return URL.
import {randomBytes} from "node:crypto";
import {Resend} from "resend";
import {change,read,limit,Reject,profilePath,isTestBuyer,testUID,
  type identify,type Profile,type TestOrder,type TestReplay} from "../travel/cloud";
import {guideOffer} from "./guide.mjs";
import {testMerchant} from "./freedompay.mjs";
import {initTestPayment} from "./init-test.mjs";

type User=NonNullable<Awaited<ReturnType<typeof identify>>>;
function settings(user?:User){
  const uid=testUID();
  if(!isTestBuyer(uid))throw new Reject(503);
  if(user&&(user.uid!==uid||user.account.expires<=Date.now()))throw new Reject(403);
  const origin="https://"+process.env.VERCEL_BRANCH_URL;
  const merchantId=process.env.FREEDOM_TEST_MERCHANT_ID!;
  const merchant=testMerchant({origin,merchantId,secret:process.env.FREEDOM_TEST_SECRET,
    checkoutOrigins:["https://api.freedompay.kg"]});
  return {merchantId,merchant,origin,path:profilePath(uid)};
}

// Freedom Pay retries results for two hours. Include both partial rate-limit buckets.
const checkoutWindow=600000,checkoutLimit=8,retryWindow=2*3600000;
const replayLimit=checkoutLimit*(retryWindow/checkoutWindow+1);

function matches(profile:Profile|undefined,id:string,merchantId:string,allowReplay=false){
  const current=profile?.testOrder;
  const order=allowReplay&&current?.id!==id
    ?profile?.testReplays?.find(row=>row.id===id&&row.until>=Date.now()&&
      (row.status==="failed"||row.status==="refunded"))
    :current;
  if(!profile||!order||order.id!==id||order.owner!==profile.id||order.merchantId!==merchantId||
     order.product!==guideOffer.id||order.minor!==guideOffer.minor||order.currency!==guideOffer.currency||
     order.mode!=="test")throw new Reject(409);
  return order;
}

export async function checkout(user:User,lang:"ru"|"en"){
  const {merchant,merchantId,path}=settings(user);
  await limit("checkout:"+user.uid,checkoutWindow,checkoutLimit);
  const quote:TestOrder={mode:"test",id:"k360-"+randomBytes(16).toString("hex"),merchantId,
    product:guideOffer.id,minor:guideOffer.minor,currency:guideOffer.currency,owner:user.account.id,
    status:"pending",createdAt:Date.now(),lang};
  const {testOrder:order}=await change<Profile>(path,profile=>{
    if(!profile||profile.id!==user.account.id)throw new Reject(403);
    const current=profile.testOrder;
    if(!current)return {...profile,testOrder:quote};
    matches(profile,current.id,merchantId);
    // An interrupted init may be retried with the same provider idempotency key.
    // Never discard an unresolved order on a browser redirect or timeout.
    if(current.status==="pending")return profile;
    const {id,owner,mode,product,minor,currency,paymentId,status}=current;
    if((status!=="failed"&&status!=="refunded")||!paymentId)throw new Reject(409);
    // Retire the old attempt atomically with replacement. Keep only the signed
    // result binding, never a callback body, receipt or entitlement.
    const now=Date.now();
    const retired:TestReplay={id,owner,merchantId,mode,product,minor,currency,paymentId,status,until:now+retryWindow};
    const recent=(profile.testReplays??[]).filter(row=>row.until>=now);
    return {...profile,testOrder:quote,testReplays:[retired,...recent].slice(0,replayLimit)};
  });
  if(!order)throw new Reject(409);
  const {paymentId,redirect}=await initTestPayment(merchant,order);
  await change<Profile>(path,profile=>{
    const current=matches(profile,order.id,merchantId);
    if(!profile||current.status!=="pending"||(current.paymentId&&current.paymentId!==paymentId))throw new Reject(409);
    return {...profile,testOrder:{...current,paymentId}};
  });
  return redirect;
}

async function sendConfirmation(order:TestOrder){
  if(process.env.FREEDOM_TEST_SEND_RECEIPT!=="1"||order.receiptSent||order.status!=="captured")return;
  const {path,origin,merchantId}=settings();
  const from=process.env.RESEND_FROM_EMAIL,key=process.env.TRAVEL_RESEND_KEY;
  if(!from||!key)throw new Reject(503);
  // Keep automatic retries inside the provider's idempotency window.
  if(!order.capturedAt||Date.now()-order.capturedAt>=23*3600000)return;
  const ru=order.lang==="ru";
  const {error}=await new Resend(key).emails.send({from,to:process.env.FREEDOM_TEST_EMAIL!.trim(),
    subject:ru?"KyrgyzMap · тестовая покупка подтверждена":"KyrgyzMap · test purchase confirmed",
    text:(ru?"Тестовый платёж подтверждён. Деньги не списаны. Открыть карту и гайдбук в кабинете":"Test payment confirmed. No money was charged. Access your map and guidebook here")+
      "\n\n"+origin+"/"+order.lang+"/my-travel#order"},{idempotencyKey:"travel-preview-"+order.id});
  if(error)throw new Reject(503);
  await change<Profile>(path,profile=>{
    const current=matches(profile,order.id,merchantId);
    if(!profile||current.status!=="captured")throw new Reject(409);
    return {...profile,testOrder:{...current,receiptSent:true}};
  });
}

export async function acceptResult(entries:Iterable<[string,FormDataEntryValue]>){
  const {merchant,merchantId,path}=settings();
  type ResultOrder=TestOrder|TestReplay;
  function pending(order:ResultOrder,status:"failed"|"captured"):order is TestOrder&{status:"pending"}{
    if(order.status==="pending")return true;
    if(order.status===status||(order.status==="refunded"&&status==="captured"))return false;
    throw new Reject(409);
  }
  async function transition(saved:ResultOrder,status:"failed"|"captured"){
    // An original capture can be acknowledged after refund, never delivered again.
    if(!pending(saved,status)&&saved.status!=="captured")return;
    const {testOrder}=await change<Profile>(path,profile=>{
      const current=matches(profile,saved.id,merchantId,true);
      if(!profile||current.paymentId!==saved.paymentId||current.owner!==saved.owner)throw new Reject(409);
      // Recheck after any concurrent result, refund or checkout replacement.
      if(!pending(current,status))return profile;
      return {...profile,testOrder:{...current,status,...(status==="captured"?{capturedAt:Date.now()}:{})}};
    });
    if(status==="captured"&&testOrder?.id===saved.id)await sendConfirmation(testOrder);
  }
  return merchant.result(entries,{
    lookup:async(id:string)=>matches((await read<Profile>(path))?.value,id,merchantId,true),
    recordCapturedOnce:(order:ResultOrder)=>transition(order,"captured"),
    recordFailed:(order:ResultOrder)=>transition(order,"failed"),
  });
}

// Only the authenticated consented owner can claim a test metric, once, even
// across tabs. No identifying information is returned to the metrics listener.
export async function claimReceipt(user:User){
  const {merchantId,path}=settings(user);
  let replayed=true;
  await change<Profile>(path,profile=>{
    const current=matches(profile,user.account.sale?.id??"",merchantId);
    if(!profile||profile.id!==user.account.id||current.status!=="captured"||!current.paymentId||
       !current.capturedAt||Date.now()-current.capturedAt>=24*3600000)throw new Reject(403);
    replayed=!!current.metricClaimed;
    return replayed?profile:{...profile,testOrder:{...current,metricClaimed:true}};
  });
  return {ok:true,mode:"test",status:"captured",replayed};
}
