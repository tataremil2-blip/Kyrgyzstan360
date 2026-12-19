import {digitalTerms} from "../lib/payments/policy.mjs";
import * as routeStops from "../lib/travel/route-stops.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as jsx from "react/jsx-runtime";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";

// Local component fixtures only. No provider, browser, credentials or cloud.
const source=new URL("../app/[lang]/",import.meta.url);
const files=["my-travel/page.tsx","my-travel/MapSnapshot.tsx","payment/[result]/page.tsx","payment/checkout-state.ts","payment/Checkout.tsx","travel-metrics.ts"];
const code=Object.fromEntries(files.map(file=>[file,ts.transpileModule(readFileSync(new URL(file,source),"utf8"),{
  fileName:file,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
}).outputText]));
const claim={ok:true,status:"captured",mode:"test",replayed:false};
const owner="private-owner";
const orderId="k360-"+"0123456789abcdef".repeat(2);
function fixture(status,settings={}){
  const {lang="en",sandbox=true,enabled=true,testBuyer=true,mode="test",active=status==="captured",guest=false}=settings;
  const account=guest?null:{id:owner,mode,route:{ids:[]},stars:[],saved:[],trash:[],
    sale:status?{id:orderId,status,owner:settings.other?"someone-else":owner}:undefined};
  const session={account,enabled,active,testBuyer,rateOperator:settings.rateOperator};
  const metrics=[],requests=[],storage=new Map();
  const sessionStorage={setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)};
  const window=Object.assign(new EventTarget(),{
    localStorage:{getItem:()=>settings.consent??"accepted"},
    performance:{getEntriesByType:()=>[{type:settings.navigation??"navigate"}]}
  });
  window.addEventListener("k360:travel-preview",({detail})=>metrics.push(detail));
  const fetch=async(path,options)=>{requests.push({path,options});return settings.reply??Response.json(claim)};
  const anchor={href:"/en/map"};
  const dependencies={
    "@/lib/travel/route-stops.mjs":routeStops,
    "@/lib/payments/policy.mjs":{digitalTerms},
    react:{useEffect:()=>{},useRef:()=>({current:null})},"react/jsx-runtime":jsx,
    "next/navigation":{notFound(){throw Error("404")},redirect(path){throw Error("redirect "+path)}},
    "@/lib/travel/cloud":{sandboxEnabled:()=>sandbox},
    "@/lib/travel/session":{travelSession:async()=>session},
    "@/lib/travel/access.mjs":{accessUntil:()=>0},
    "@/lib/travel/map-intent":{accountPath:()=>"/ru/my-travel",accountIntent:next=>next??"",selectionTitle:()=>""},
    "@/lib/trip-pdf/catalog.json":{points:{}},
    "../guide-book/product":{guideBookProduct:{price:"1300 KGS",priceRu:"1300 сом",usd:"14.99 USD"}},
    "./BankTransferForm":({operator})=>operator?"bank-review":"bank-request",
    "./browser-preferences":{cookieConsentKey:"consent"}
  };
  function load(file){
    const result={};
    new Function("exports","require","window","sessionStorage","fetch",code[file])(
      result,key=>dependencies[key]??(()=>null),window,sessionStorage,fetch);
    return result;
  }
  dependencies["../travel-metrics"]=load("travel-metrics.ts");
  dependencies["./MapSnapshot"]=load("my-travel/MapSnapshot.tsx");
  const state=load("payment/checkout-state.ts");
  dependencies["../checkout-state"]=dependencies["../payment/checkout-state"]=state;
  const ui=load("payment/Checkout.tsx");
  // Use React's server renderer for forms and links. A marker proves exactly
  // when pages would mount the client receipt, without running effects.
  dependencies["../Checkout"]=dependencies["../payment/Checkout"]={...ui,PaymentReceipt:()=>"receipt-mounted"};
  const render=async(file,result)=>renderToStaticMarkup(await load(file).default({
    params:Promise.resolve({lang,result}),searchParams:Promise.resolve({status:"captured",id:"fake-id",next:settings.next})
  }));
  function effects(){
    dependencies.react.useRef=value=>({current:value===null?anchor:value});
    dependencies.react.useEffect=effect=>{effect();effect()};
  }
  return {ui,storage,anchor,effects,metrics,requests,sessionStorage,
    account:()=>render("my-travel/page.tsx"),
    result:path=>render("payment/[result]/page.tsx",path),
    receipt:async()=>{effects();ui.PaymentReceipt({lang});await new Promise(resolve=>setImmediate(resolve))}
  };
}

test("Only the assigned account sees the rate editor link, independently of purchases",async()=>{
  for(const lang of ["ru","en"]){
    const link='/admin/trip-rates?lang='+lang;
    assert.ok((await fixture(undefined,{lang,rateOperator:true}).account()).includes(link));
    assert.ok(!(await fixture("captured",{lang}).account()).includes(link));
    assert.ok(!(await fixture(undefined,{lang,guest:true}).account()).includes(link));
  }
});

test("Free itinerary sign-in returns to the expedition without checkout, guide upgrade waits for purchase",async()=>{
  for(const lang of ["en","ru"])for(const [key,slug] of [["expedition","25-days-central-asia"],["kg12","12-days-kyrgyzstan"]]){
    const program="/"+lang+"/journeys/"+slug+"#expedition-download";
    const destination={message:"redirect "+program};
    const pdf=key+"=pdf",guide=key+"=guide";
    await assert.rejects(fixture(undefined,{lang,next:pdf}).account(),destination);
    await assert.rejects(fixture("captured",{lang,next:pdf}).account(),destination);
    await assert.rejects(fixture("captured",{lang,next:guide}).account(),destination);
    const upgrade=await fixture(undefined,{lang,next:guide}).account();
    assert.match(upgrade,/freedompay\/init/);
    assert.ok(upgrade.includes('href="'+program+'"'));
    const guest=await fixture(undefined,{lang,guest:true,next:pdf}).account();
    assert.ok(guest.includes('href="'+program+'"'));
    assert.doesNotMatch(guest,/freedompay\/init/);
    if(key==="kg12"){
      assert.match(guest,lang==="ru"?/12 дней по Кыргызстану/:/12 days in Kyrgyzstan/);
      assert.match(guest,lang==="ru"?/советы Эмиля на каждый день.+PDF/:/tips for each day.+PDF/);
      assert.match(upgrade,lang==="ru"?/остановиться на ночь/:/overnight stays/);
      assert.doesNotMatch(guest+upgrade,/25-days-central-asia/);
    }else assert.match(guest,/25 days|25 дней/);
  }
});

test("Demo uses verified transfer requests, production has no return pages and unknown paths are closed",async()=>{
  const demo=fixture(undefined,{sandbox:false,mode:"demo"});
  const account=await demo.account();
  assert.match(account,/bank-request/);
  assert.doesNotMatch(account,/value="(pay|fail)"|bank-review/);
  const guest=await fixture(undefined,{sandbox:false,lang:"ru",guest:true,next:"preset=issyk-north"}).account();
  assert.match(guest,/Карта и гайдбук/);
  assert.match(guest,/1300 сом \(14\.99 USD\)/);
  assert.doesNotMatch(guest,/bank-request|bank-review/);
  assert.match(guest,/рассчитывайте стоимость поездки/);
  assert.match(account,/estimate trip costs/);
  for(const html of [account,guest]){
    assert.match(html,/href="\/kyrgyzmap-full\.png"/);
    assert.doesNotMatch(html,/href="\/(ru|en)\/map[?"]/);
  }
  const free=await fixture(undefined,{sandbox:false,guest:true,next:"kg12=pdf"}).account();
  assert.doesNotMatch(free,/14\.99 USD|bank-request|bank-review|kyrgyzmap-full/);
  assert.doesNotMatch(account,/freedompay\/init/);
  for(const route of ["pending","failed"]){
    assert.match(await demo.result(route),/Freedom Pay testing is off/);
    await assert.rejects(fixture(undefined,{enabled:false,sandbox:false}).result(route),/404/);
  }
  await assert.rejects(demo.result("success"),/404/);
});

test("Only eligible signed-in test buyers can initiate checkout, with language and no price or ID fields",async()=>{
  for(const lang of ["en","ru"]){
    for(const status of [undefined,"failed","refunded"]){
      const page=await fixture(status,{lang}).account();
      assert.ok(page.includes(digitalTerms[lang]));
      assert.ok(page.includes("/"+lang+"/terms#guidebook") && page.includes("/"+lang+"/privacy"));
      assert.match(page,new RegExp('action="/api/freedompay/init" method="post"><input type="hidden" name="lang" value="'+lang+'"/><button'));
      assert.doesNotMatch(page,/private-owner|fake-id|value="(pay|fail)"|receipt-mounted/);
    }
    for(const options of [{guest:true},{testBuyer:false},{mode:"demo"}]){
      const f=fixture(undefined,{lang,...options});
      assert.doesNotMatch(await f.account(),/freedompay\/init|value="(pay|fail)"|receipt-mounted/);
      assert.doesNotMatch(await f.result("pending"),/receipt-mounted|href="\/(en|ru)\/map"/);
    }
  }
});

test("Server order wins over return paths and query. Pending, refunded, expired and other owners never unlock",async()=>{
  for(const lang of ["en","ru"]){
    for(const path of ["pending","failed"]){
      for(const [status,options] of [["pending"],["failed"],["refunded"],["captured",{active:false}],["captured",{other:true,active:false}]]){
        const f=fixture(status,{lang,...options});
        const html=await f.result(path);
        assert.match(html,new RegExp('href="/'+lang+'/payment/'+path+'"'));
        assert.doesNotMatch(html,/receipt-mounted|href="\/(en|ru)\/map"|fake-id|private-owner/);
        if(status==="captured")assert.doesNotMatch(await f.account(),/freedompay\/init|receipt-mounted/);
        if(status==="pending"){
          const account=await f.account();
          assert.match(account,/Resume test checkout|Продолжить тестовую оплату/);
          assert.doesNotMatch(account,/receipt-mounted|value="(pay|fail)"/);
        }
      }
      const paid=fixture("captured",{lang});
      for(const html of [await paid.result(path),await paid.account()]){
        assert.match(html,/receipt-mounted/);
        assert.match(html,new RegExp('href="/'+lang+'/map"'));
        assert.doesNotMatch(html,/freedompay\/init|fake-id|private-owner/);
      }
    }
  }
});

test("Only the confirmed buyer sees the full merchant order reference in their account",async()=>{
  for(const lang of ["en","ru"]){
    const paid=fixture("captured",{lang});
    assert.ok((await paid.account()).includes(orderId));
    assert.ok(!(await paid.result("pending")).includes(orderId));
    for(const options of [{other:true,active:false},{testBuyer:false},{sandbox:false,mode:"demo"},{active:false}]){
      assert.ok(!(await fixture("captured",{lang,...options}).account()).includes(orderId));
    }
  }
});

test("Only a consented fresh capture produces a local metric. No IDs, query or provider fields leave the client",async()=>{
  for(const options of [{consent:"rejected"},{navigation:"reload"},{navigation:"back_forward"}]){
    const f=fixture("captured",options);
    await f.receipt();
    assert.deepEqual(f.requests,[]);
    assert.deepEqual(f.metrics,[]);
  }
  for(const reply of [Response.json({...claim,replayed:true}),new Response("error",{status:500}),new Response("malformed")]){
    const f=fixture("captured",{reply});
    await f.receipt();
    assert.deepEqual(f.metrics,[]);
  }
  const revoked={};
  const pending=fixture("captured",revoked);
  const result=pending.receipt();
  revoked.consent="rejected";
  await result;
  assert.deepEqual(pending.metrics,[]);
  const f=fixture("captured");
  await f.receipt();
  assert.equal(f.requests.length,1);
  const [{path,options}]=f.requests;
  assert.equal(path,"/api/freedompay/receipt");
  assert.equal(options.method,"POST");
  assert.equal(options.referrerPolicy,"no-referrer");
  assert.deepEqual(JSON.parse(options.body),{consent:true});
  assert.deepEqual(f.metrics,[{event:"map_purchase_confirmed",language:"en"}]);
});

test("Tab-local map and itinerary choices resume via server validation once, never across users or after sign-out",()=>{
  for(const scenario of ["normal","preset","expedition","kg12","other","logout","unsafe","expired","no-storage"]){
    const {ui,storage,effects,anchor,sessionStorage}=fixture("captured");
    effects();
    const expedition=scenario==="expedition"||scenario==="kg12";
    const next=scenario==="unsafe"?"https://example.invalid":scenario==="preset"?"preset=issyk-north":expedition?scenario+"=guide":"place=burana";
    if(scenario==="no-storage")sessionStorage.setItem=()=>{throw Error("denied")};
    ui.CheckoutForm({lang:"en",owner,next,price:"1300 KGS"}).props.onSubmit();
    if(scenario==="logout")ui.SignOut({lang:"en"}).props.onSubmit();
    if(scenario==="expired")storage.set([...storage.keys()][0],JSON.stringify({owner,next,until:1}));
    ui.PaidMapLink({lang:"en",owner:scenario==="other"?"different":owner});
    const restored=scenario==="normal"||scenario==="preset"||expedition;
    if(expedition)assert.match(anchor.textContent,/Back to the expedition/);
    assert.equal(anchor.href,restored?"/en/my-travel?next="+encodeURIComponent(next):"/en/map");
    assert.equal(storage.size,0);
  }
});
