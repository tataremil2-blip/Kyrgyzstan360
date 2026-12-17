import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as jsx from "react/jsx-runtime";
import ts from "typescript";

const source=new URL("../app/[lang]/",import.meta.url);
const files=["browser-preferences.ts","travel-metrics.ts","TravelMetrics.tsx","my-travel/EmailLogin.tsx","map/page.tsx"];
const modules=Object.fromEntries(files.map(file=>[file,ts.transpileModule(readFileSync(new URL(file,source),"utf8"),{
  fileName:file,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
}).outputText]));

const claim={ok:true,mode:"test",status:"captured",replayed:false};
function fixture({choice="accepted",navigation="navigate",visible=true}={}){
  const events=[],network=[],tags=[],redirects=[];
  const document=Object.assign(new EventTarget(),{visibilityState:visible?"visible":"hidden"});
  const window=Object.assign(new EventTarget(),{
    localStorage:{getItem:key=>key===prefs.cookieConsentKey?choice:null},
    performance:{getEntriesByType:()=>[{type:navigation}]},
    location:new URL("https://preview.example/ru/my-travel?name=private&order=abc"),
    dataLayer:[],gtag:(...args)=>tags.push(args)
  });
  window.addEventListener("k360:travel-preview",({detail})=>events.push(detail));
  const dependencies={"react/jsx-runtime":jsx};
  const scope={window,document,location:{...window.location,pathname:"/ru/my-travel",search:"",replace:url=>redirects.push(url)},
    history:{replaceState(){}},fetch:async(path,opts)=>{network.push({path,action:JSON.parse(opts.body).action});return scope.reply},
    FormData:class{get(){return "private@example.invalid"}}};
  function load(file){
    const out={};
    new Function("exports","require",...Object.keys(scope),modules[file])(out,key=>dependencies[key]??{},...Object.values(scope));
    return out;
  }
  const prefs=dependencies["./browser-preferences"]=load("browser-preferences.ts");
  const metrics=dependencies["./travel-metrics"]=dependencies["../travel-metrics"]=load("travel-metrics.ts");
  let cleanup;
  dependencies.react={
    useEffect:effect=>{cleanup=effect()},
    useState:init=>[typeof init==="function"?init():init,()=>{}],
    useSyncExternalStore:(_,read)=>read()
  };
  const TravelMetrics=load("TravelMetrics.tsx").default;
  const EmailLogin=load("my-travel/EmailLogin.tsx").default;
  const login=async(reply,confirm=true)=>{
    scope.reply=reply;
    window.location.hash=confirm?"#login=private-test-link":"";
    const form=EmailLogin({ru:true,next:"place=burana"});
    await form.props.onSubmit({preventDefault(){},currentTarget:{}});
  };
  const consent=value=>{
    choice=value;
    window.dispatchEvent(new Event(prefs.cookieConsentEvent));
  };
  const noExternal=()=>{
    assert.deepEqual(window.dataLayer,[]);
    assert.deepEqual(tags,[]);
    assert.ok(network.every(r=>r.path==="/api/travel-preview"&&["request","confirm"].includes(r.action)));
  };
  return {metrics,events,window,document,TravelMetrics,dependencies,load,login,network,noExternal,redirects,consent,
    mount:()=>TravelMetrics({lang:"en"}),unmount:()=>cleanup?.()};
}

test("A guest view requires visibility and analytics consent, even with a second mount and a consent change",()=>{
  const f=fixture({choice:null,visible:false});
  f.mount();
  f.consent("rejected");
  assert.equal(f.metrics.hasTravelConsent(),false);
  f.consent("accepted-attribution");
  assert.equal(f.metrics.hasTravelConsent(),true);
  assert.deepEqual(f.events,[]);
  f.document.visibilityState="visible";
  f.document.dispatchEvent(new Event("visibilitychange"));
  f.consent("accepted");
  f.unmount();f.mount();f.unmount();
  assert.deepEqual(f.events,[{event:"map_viewed",language:"en"}]);
  f.noExternal();
});

test("Reload, back/forward and invalid or unreadable consent emit nothing",async()=>{
  for(const navigation of ["reload","back_forward","prerender"]){
    const f=fixture({navigation});
    f.mount();
    f.consent("accepted");
    assert.deepEqual(f.events,[]);
  }
  for(const choice of ["rejected",null,"invalid","unreadable"]){
    const f=fixture({choice});
    if(choice==="unreadable")f.window.localStorage.getItem=()=>{throw Error("disabled")};
    f.mount();
    await f.login(Response.json({ok:true}));
    f.metrics.trackConfirmedPurchase("en",200,claim);
    assert.deepEqual(f.events,[]);
    assert.equal(f.redirects.length,1);
    f.noExternal();
  }
});

test("Only a confirmed single-use sign-in emits a login, with no token, contact details or URL",async()=>{
  const f=fixture();
  await f.login(Response.json({ok:true}),false);
  await f.login(new Response(null,{status:410}));
  await f.login(Response.json({ok:true,replayed:true}));
  await f.login(Response.json({ok:false}));
  await f.login(new Response("not-json"));
  assert.deepEqual(f.events,[]);
  await f.login(Response.json({ok:true,name:"private",customer:"abc"}));
  await f.login(Response.json({ok:true}));
  assert.deepEqual(f.events,[{event:"map_login_confirmed",language:"ru"}]);
  assert.equal(f.network[0].action,"request");
  assert.equal(f.network.at(-1).action,"confirm");
  f.noExternal();
});

test("Only a fresh server claim for a captured test order emits a distinct local purchase, once",()=>{
  const f=fixture();
  f.mount();
  for(const delta of [{ok:false},{replayed:true},{replayed:undefined},{mode:"demo"},{mode:"live"},
    {status:"pending"},{status:"declined"},{status:"cancelled"},{status:"refunded"},{status:"return"}]){
    assert.equal(f.metrics.trackConfirmedPurchase("en",200,{...claim,...delta}),false);
  }
  for(const status of [202,302,401,403,500])assert.equal(f.metrics.trackConfirmedPurchase("en",status,claim),false);
  assert.equal(f.metrics.trackConfirmedPurchase("private",200,claim),false);
  assert.equal(f.metrics.trackConfirmedPurchase("ru",200,{...claim,id:"secret",owner:"private"}),true);
  assert.equal(f.metrics.trackConfirmedPurchase("ru",200,claim),false);
  assert.deepEqual(f.events,[{event:"map_viewed",language:"en"},{event:"map_purchase_confirmed",language:"ru"}]);
  f.noExternal();
  const revoked=fixture();
  revoked.consent("rejected");
  assert.equal(revoked.metrics.trackConfirmedPurchase("ru",200,claim),false);
  assert.deepEqual(revoked.events,[]);
});

test("Guest cards only include photos and localized descriptions for public pins",async()=>{
  const f=fixture();
  const read=file=>JSON.parse(readFileSync(new URL("../../lib/"+file+".json",source),"utf8"));
  const photos=read("travel/place-photos"),intros=read("travel/map-intros"),details=read("travel/place-details");
  const points=read("trip-pdf/catalog").points;
  const {guestOverview}=await import("../lib/travel/place-categories.mjs");
  const guestPoints=Object.fromEntries(guestOverview.map(([id])=>[id,points[id]]));
  Object.assign(f.dependencies,{
    "@/lib/travel/roads":{roadOptions:()=>({})},
    "@/lib/travel/session":{travelSession:async()=>({enabled:true,active:false,account:null})},
    "@/lib/travel/map-intent":{guestPoints,selection:()=>"",selectionTitle:()=>""},
    "@/lib/trip-pdf/tour-routes":{tourPoints:points},
    "@/lib/travel/place-photos.json":photos,
    "@/lib/travel/map-intros.json":intros,
    "@/lib/travel/place-details.json":details,
    "../guide-book/product":{guideBookProduct:{}}
  });
  const page=f.load("map/page.tsx").default;
  for(const lang of ["ru","en"]){
    const tree=await page({params:Promise.resolve({lang}),searchParams:Promise.resolve({})});
    const previews=tree.props.children.find(child=>child?.props?.previews).props.previews;
    assert.deepEqual(Object.keys(previews),Object.keys(guestPoints));
    for(const [id,entry] of Object.entries(previews)){
      assert.equal(entry.intro,intros[id][lang]);
      assert.equal(entry.kind,details[id].kind[lang]);
      assert.deepEqual(new Set(Object.keys(entry.files).map(Number)),new Set(photos.places[id].ids));
    }
  }
});

test("Existing sessions and demo accounts mount no purchase or guest-view listener on the map",async()=>{
  const f=fixture();
  let account=null;
  Object.assign(f.dependencies,{
    "../TravelMetrics":f.TravelMetrics,
    "@/lib/travel/roads":{roadOptions:()=>({})},
    "@/lib/travel/session":{travelSession:async()=>({enabled:true,active:account?.active,account})},
    "@/lib/travel/access.mjs":{accessUntil:()=>10000},
    "@/lib/travel/map-intent":{guestPoints:{},selection:()=>"",selectionTitle:()=>"",guides:[]},
    "@/lib/trip-pdf/tour-routes":{tourPoints:{},getTourRoute:()=>null},
    "../guide-book/product":{guideBookProduct:{price:"test"}},
    "../my-travel/Workspace":()=>null,"../my-travel/Directory":()=>null,"./GuestMap":()=>null
  });
  const page=f.load("map/page.tsx").default;
  const open=()=>page({params:Promise.resolve({lang:"en"}),searchParams:Promise.resolve({status:"captured"})});
  const observes=element=>[element,...[element.props.children].flat()].some(el=>el?.type===f.TravelMetrics);
  assert.equal(observes(await open()),true);
  for(const status of ["failed","pending","captured"]){
    account={id:"private",active:status==="captured",saved:[],route:{ids:[]},sale:{mode:"demo",status}};
    assert.equal(observes(await open()),false);
  }
  assert.deepEqual(f.events,[]);
});
