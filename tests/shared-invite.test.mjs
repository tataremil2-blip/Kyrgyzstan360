import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import ts from "typescript";
import {sharedPath} from "../app/[lang]/shared-trip/links.mjs";

const file=new URL("../app/[lang]/my-travel/EmailLogin.tsx",import.meta.url);
const require=createRequire(file);
const {outputText}=ts.transpileModule(readFileSync(file,"utf8"),{
  fileName:file.pathname,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,
    jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true},
});

// Exercise the form request and confirmation across tabs with shared local storage.
// No provider, credentials, or real login email are involved.
function browser(){
  const store=new Map();
  const localStorage={getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value),removeItem:key=>store.delete(key)};
  const calls=[],redirects=[];
  const fetch=async(path,{body})=>{
    assert.equal(path,"/api/travel");
    calls.push(JSON.parse(body));
    return {ok:true,json:async()=>({ok:true})};
  };
  async function submit(next,hash,ru=true){
    const location={hash,pathname:ru?"/ru/my-travel":"/en/my-travel",replace:href=>redirects.push(href)};
    const mocks={
      react:{
        useState:value=>[typeof value==="function"?value():value===""?"verification":value,()=>{}],
        useEffect:()=>{},useSyncExternalStore:(_,read)=>read(),
      },
      "@/lib/travel/route-stops.mjs":require("../../../lib/travel/route-stops.mjs"),
      "@/public/km/store.mjs":{clearPremium:()=>{}},
      "../plan-your-trip/Turnstile":()=>null,
    };
    const exports={};
    new Function("exports","require","window","location","localStorage","fetch",outputText)(
      exports,key=>mocks[key]??require(key),{location},location,localStorage,fetch,
    );
    const form=exports.default({ru,next});
    await form.props.onSubmit({preventDefault:()=>{}});
  }
  return {calls,redirects,request:hash=>submit(hash,hash),confirm:(flow,ru)=>submit("","#login=key&flow="+flow,ru)};
}

test("an invitation resumes only on its own email flow, without disclosing the itinerary to sign-in",async()=>{
  const {calls,redirects,request,confirm}=browser();
  const modern=sharedPath("ru",["bishkek","burana","bishkek"]).split("shared-trip")[1];
  const legacy="#stops=burana,bishkek";
  await request(modern);
  await request(legacy);
  const [first,second]=calls;
  assert.match(first.flow,/^[a-f0-9]{32}$/);
  assert.notEqual(first.flow,second.flow);
  for(const payload of calls){
    assert.equal(payload.next,"");
    assert.ok(!JSON.stringify(payload).includes(modern));
    assert.doesNotMatch(JSON.stringify(payload),/burana|bishkek/);
  }
  await confirm(second.flow,false);
  await confirm(first.flow,true);
  await confirm(first.flow,true);
  assert.deepEqual(redirects,["/en/shared-trip"+legacy,"/ru/shared-trip"+modern,"/ru/my-travel"]);
});

test("malformed fragments never become login destinations",async()=>{
  const {calls,request}=browser();
  for(const invalid of ["#stops=burana,","#plan=bad?next=https://example.org","#stops=burana&next=evil"]){
    await request(invalid);
    assert.equal(calls.at(-1).next,"");
    assert.equal(calls.at(-1).flow,undefined);
  }
});
