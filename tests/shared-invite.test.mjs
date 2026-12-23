import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";
import {sharedPath} from "../app/[lang]/shared-trip/links.mjs";

const file=new URL("../app/[lang]/my-travel/EmailLogin.tsx",import.meta.url);
const require=createRequire(file);
const {outputText}=ts.transpileModule(readFileSync(file,"utf8"),{
  fileName:file.pathname,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,
    jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true},
});

// Give each browser a separate storage area and mock the login response.
// No provider, credentials, or real login email are involved.
function browser(invitation){
  const store=new Map();
  const localStorage={getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value),removeItem:key=>store.delete(key)};
  const calls=[],redirects=[];
  const fetch=async(path,{body})=>{
    assert.equal(path,"/api/travel");
    calls.push(JSON.parse(body));
    return {ok:true,json:async()=>({ok:true,invitation})};
  };
  function open(next,hash,lang="ru",signedIn=false,state=[]){
    let index=0;
    const location={hash,pathname:"/"+lang+"/my-travel",replace:href=>redirects.push(href)};
    const mocks={
      react:{
        useState:value=>{
          const slot=index++;
          if(!(slot in state))state[slot]=slot===0?"verification":typeof value==="function"?value():value;
          return [state[slot],next=>{state[slot]=typeof next==="function"?next(state[slot]):next}];
        },
        useEffect:()=>{},useSyncExternalStore:(_,read)=>read(),
      },
      "@/lib/travel/route-stops.mjs":require("../../../lib/travel/route-stops.mjs"),
      "@/public/km/store.mjs":{clearPremium:()=>{}},
      "../plan-your-trip/Turnstile":()=>null,
      "../EmailSuggestions":{EmailSuggestions:()=>null},
      "../ContactNotice":()=>null,
      "../analytics":{contactMeasurement:()=>({}),inquiryCampaign:()=>({})},
    };
    const exports={};
    new Function("exports","require","window","location","localStorage","fetch","FormData",outputText)(
      exports,key=>mocks[key]??require(key),{location},location,localStorage,fetch,
      class { constructor(data){return data??new FormData()} },
    );
    return exports.default({lang,next,signedIn});
  }
  const submit=(form,currentTarget)=>form.props.onSubmit({preventDefault:()=>{},currentTarget});
  const request=next=>submit(open(next,""));
  const confirm=(flow,lang,invite)=>submit(open("","#login=key"+(flow?"&flow="+flow:"")+(invite?"&invite="+invite:""),lang));
  return {calls,redirects,open,request,confirm,submit};
}

const modern=sharedPath("ru",["bishkek","burana","bishkek"]).split("shared-trip")[1];
const legacy="#stops=burana,bishkek";

test("email sign-in accepts a phone-filled address without typing or losing the invitation",async()=>{
  for(const lang of ["en","ru","fr","it"]){
    const {open,calls,submit}=browser();
    const form=open(modern,"",lang);
    const html=renderToStaticMarkup(form);
    assert.match(html,/<form [^>]*autocomplete="on"/i);
    assert.match(html,/for="travel-login-email"/);
    const input=html.match(/<input [^>]*id="travel-login-email"[^>]*>/)?.[0]??"";
    for(const attribute of ["type","name","autocomplete","inputmode"])
      assert.match(input,new RegExp(attribute+'="email"',"i"));
    const data=new FormData();
    data.set("email","autofill+map@example.invalid");
    assert.equal(calls.length,0);
    await submit(form,data);
    assert.equal(calls.length,1);
    assert.equal(calls[0].email,data.get("email"));
    assert.equal(calls[0].invitation,modern);
  }
});

test("only validated invitation fragments go into the separate request field",async()=>{
  const {calls,request}=browser();
  await request(modern);
  await request(legacy);
  assert.deepEqual(calls.map(payload=>payload.invitation),[modern,legacy]);
  for(const payload of calls){
    assert.equal(payload.next,"");
    assert.equal(payload.invite,undefined);
    assert.match(payload.flow,/^[a-f0-9]{32}$/);
  }
  assert.notEqual(calls[0].flow,calls[1].flow);
  for(const input of ["#stops=burana,","#plan=bad?next=https://example.org","#stops=burana&next=evil","stops=burana,bishkek","saved=123"]){
    await request(input);
    assert.equal(calls.at(-1).next,"");
    assert.equal(calls.at(-1).invitation,undefined);
    if(input.startsWith("#"))assert.equal(calls.at(-1).flow,undefined);
  }
  await request("tour=individual");
  assert.equal(calls.at(-1).next,"tour=individual");
  assert.equal(calls.at(-1).invitation,undefined);
});

test("confirmation restores a shared trip on another device with or without a local flow",async()=>{
  const sender=browser();
  await sender.request(modern);
  for(const lang of ["en","it","fr"])for(const flow of [sender.calls[0].flow,undefined]){
    const receiver=browser(modern);
    await receiver.confirm(flow,lang,"sealed-value");
    assert.deepEqual(receiver.calls,[{action:"confirm",key:"key",lang,invite:"sealed-value",reminder:false}]);
    assert.deepEqual(receiver.redirects,["/"+lang+"/shared-trip"+modern]);
  }
});

test("an authenticated browser asks explicitly before switching accounts",async()=>{
  const receiver=browser(legacy);
  assert.equal(receiver.open("","","ru",true),null);
  const prompt=receiver.open("","#login=key&invite=sealed-value","ru",true);
  const html=renderToStaticMarkup(prompt);
  assert.match(html,/Подтвердить вход/);
  assert.match(html,/Остаться в текущем аккаунте/);
  assert.doesNotMatch(html,/sealed-value/);
  assert.equal(receiver.calls.length,0);
  assert.equal(receiver.redirects.length,0);
  await receiver.submit(prompt.props.children.find(child=>child.type==="form"));
  assert.equal(receiver.calls[0].invite,"sealed-value");
  assert.deepEqual(receiver.redirects,["/ru/shared-trip"+legacy]);
});

test("a validated response takes precedence over the browser's fallback",async()=>{
  const {calls,request,confirm,redirects}=browser(modern);
  await request(legacy);
  await confirm(calls[0].flow,"ru","sealed-value");
  assert.deepEqual(redirects,["/ru/shared-trip"+modern]);
});

test("older responses and invalid destinations fall back only to the matching browser flow",async()=>{
  for(const invitation of [undefined,"//example.org","#plan=bad"]){
    const {calls,request,confirm,redirects}=browser(invitation);
    await request(modern);
    await request(legacy);
    const [first,second]=calls;
    await confirm(second.flow,"en");
    await confirm(first.flow,"ru");
    await confirm(first.flow,"ru");
    assert.deepEqual(redirects,["/en/shared-trip"+legacy,"/ru/shared-trip"+modern,"/ru/my-travel"]);
  }
});

test("the sign-in receipt helps find the email and permits immediate address corrections",async()=>{
  for(const [lang,subject,folder,fallback] of [
    ["ru","Вход в Kyrgyzstan360","Промоакциях","исходную ссылку"],
    ["en","Sign in to Kyrgyzstan360","Promotions","original trip link"],
    ["it","Accedi a Kyrgyzstan360","Promozioni","link originale"],
    ["fr","Connexion à Kyrgyzstan360","promotions","lien initial"],
  ]){
    const {open,submit,calls}=browser();
    const state=[];
    const render=()=>open(modern,"",lang,false,state);
    const data=new FormData();
    data.set("email","typo@example.com");
    await submit(render(),data);
    const receipt=render();
    const html=renderToStaticMarkup(receipt);
    for(const word of [subject,folder,fallback,"15","typo@example.com"])assert.ok(html.includes(word),word);
    receipt.props.children.find(child=>child?.type==="button"&&child.props.type==="button").props.onClick();
    // A fresh Turnstile widget is mounted when the user edits the address.
    state[0]="verification";
    const edit=render();
    assert.match(renderToStaticMarkup(edit),/value="typo@example.com"/);
    await submit(edit,data);
    assert.equal(calls.length,1);
    data.set("email","correct@example.com");
    await submit(edit,data);
    assert.equal(calls[1].email,"correct@example.com");
    assert.equal(calls[1].invitation,modern);
    assert.doesNotMatch(renderToStaticMarkup(open(modern,"",lang)),/typo@example|correct@example/);
  }
});
