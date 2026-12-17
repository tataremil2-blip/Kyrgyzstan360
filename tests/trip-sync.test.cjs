const {test}=module.require("node:test");
const assert=module.require("node:assert/strict");
const fs=module.require("node:fs"),ts=module.require("typescript");

const code=ts.transpileModule(fs.readFileSync("app/[lang]/my-travel/useTripSync.ts","utf8"),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}
}).outputText;
const load=new Function("exports","require","window","document","location","sessionStorage","fetch","Date","clearTimeout","AbortSignal",code);
const route=(...ids)=>({ids});
const draft=(...ids)=>({action:"draft",route:route(...ids)});
const response=(status=200,data={})=>({status,ok:status>=200&&status<300,
  json:async()=>({saved:[],stars:[],revision:4,...data})});
const offline=()=>{throw new TypeError("offline")};

function events(){
  const listeners=new Map();
  return {
    addEventListener(key,fn){
      if(!listeners.has(key))listeners.set(key,new Set());
      listeners.get(key).add(fn);
    },
    removeEventListener(key,fn){listeners.get(key)?.delete(fn)},
    fire(key){
      const event={defaultPrevented:false,preventDefault(){this.defaultPrevented=true}};
      for(const fn of listeners.get(key)??[])fn(event);
      return event;
    }
  };
}

// Minimal render/effect loop for this hook. No browser, real timers, sessions,
// services or global fetch/storage overrides participate in these tests.
function mount({owner="A",storage=new Map(),revision=3,lifetime=60000}={}){
  const slots=[],effects=[],calls=[],answers=[],timers=new Map();
  let cursor=0,changes=false,time=0,reloads=0,nextTimer=1;
  const snapshot={owner,revision,route:route("bishkek"),saved:[],stars:[],until:lifetime};
  const same=(a,b)=>!!a&&!!b&&a.length===b.length&&a.every((v,i)=>Object.is(v,b[i]));
  const react={
    useRef(value){return slots[cursor++]??={current:value}},
    useState(initial){
      const cell=slots[cursor++]??={value:typeof initial==="function"?initial():initial};
      return [cell.value,value=>{
        const next=typeof value==="function"?value(cell.value):value;
        if(!Object.is(next,cell.value)){cell.value=next;changes=true}
      }];
    },
    useCallback(fn,deps){
      const i=cursor++;
      if(!same(slots[i]?.deps,deps))slots[i]={fn,deps};
      return slots[i].fn;
    },
    useEffect(fn,deps){
      const i=cursor++;
      if(!same(slots[i]?.deps,deps))effects.push(()=>{
        slots[i]?.cleanup?.();
        slots[i]={deps,cleanup:fn()};
      });
    }
  };
  const window=events(),document=events(),location={reload(){reloads++}};
  window.setTimeout=(fn,ms)=>{
    const id=nextTimer++;
    timers.set(id,{fn,at:time+ms});
    return id;
  };
  const sessionStorage={
    getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)
  };
  const fetch=async(path,opts)=>{
    const body=JSON.parse(opts.body);
    calls.push({path,method:opts.method,body});
    const result=answers.shift();
    if(!result)throw Error("Unscripted request");
    return typeof result==="function"?result():result;
  };
  const exports={};
  load(exports,id=>{assert.equal(id,"react");return react},window,document,location,sessionStorage,
    fetch,{now:()=>time},id=>timers.delete(id),{timeout:()=>({})});
  const app={
    window,document,calls,answers,storage,
    get reloads(){return reloads},
    get warns(){return window.fire("beforeunload").defaultPrevented},
    get persisted(){return JSON.parse(storage.get("km:edits:"+owner)??"null")},
    tick(ms){
      time+=ms;
      for(const [id,timer] of timers){
        if(timer.at<=time){timers.delete(id);timer.fn()}
      }
    },
    unmount(){for(const cell of slots)cell?.cleanup?.()},
    async settle(){
      await new Promise(resolve=>setImmediate(resolve));
      while(changes){
        render();
        await new Promise(resolve=>setImmediate(resolve));
      }
    }
  };
  function render(){
    cursor=0;changes=false;
    app.sync=exports.useTripSync(snapshot);
    for(const effect of effects.splice(0))effect();
  }
  render();
  return app;
}

test("Disconnected edits warn before leaving and retry once online, keeping only the last unsent draft",async()=>{
  const app=mount(),first=draft("bishkek","burana"),last=draft("bishkek","issyk","karakol");
  app.answers.push(offline,offline,response());
  assert.equal(app.warns,false);
  app.sync.change(first);
  await app.settle();
  assert.equal(app.sync.phase,"error");
  assert.equal(app.warns,true);
  app.sync.change(last);
  await app.settle();
  assert.deepEqual(app.persisted,{revision:3,pending:[last]});
  app.window.fire("online");
  await app.settle();
  app.window.fire("online");
  assert.deepEqual(app.calls.map(c=>c.body),[first,last,last].map(edit=>({...edit,owner:"A",revision:3})));
  assert.ok(app.calls.every(c=>c.path==="/api/travel-preview"&&c.method==="POST"));
  assert.equal(app.sync.phase,"saved");
  assert.equal(app.sync.dirty(),false);
  assert.equal(app.warns,false);
  assert.equal(app.persisted,null);
});

test("One in-flight write, latest pending draft retained, favourite response cannot advance a draft revision",async()=>{
  const app=mount(),delayed=Promise.withResolvers();
  app.answers.push(delayed.promise,response(200,{revision:99,stars:["burana"]}),response(200,{revision:5,stars:["burana"]}));
  app.sync.change(draft("bishkek","burana"));
  app.sync.change({action:"star",id:"burana",selected:true});
  app.sync.change(draft("issyk"));
  app.sync.change(draft("issyk","karakol"));
  await app.settle();
  assert.equal(app.calls.length,1);
  assert.equal(app.sync.phase,"pending");
  assert.equal(app.warns,true);
  delayed.resolve(response(200,{revision:4}));
  await app.settle();
  assert.deepEqual(app.calls.map(({body})=>[body.action,body.revision]),[["draft",3],["star",4],["draft",4]]);
  assert.deepEqual(app.calls.at(-1).body.route.ids,["issyk","karakol"]);
  assert.deepEqual(app.sync.stars,["burana"]);
  assert.equal(app.persisted,null);
});

test("A concurrent edit is never silently overwritten. Preserving it saves a separate copy",async()=>{
  const app=mount(),edit=draft("sonkol","bishkek");
  app.answers.push(response(409),response(200,{saved:[edit.route]}));
  app.sync.change(edit);
  await app.settle();
  assert.equal(app.sync.phase,"conflict");
  assert.equal(app.warns,true);
  app.window.fire("online");
  app.sync.change(draft("issyk"));
  assert.equal(app.calls.length,1);
  await app.sync.preserve();
  await app.settle();
  assert.equal(app.calls.length,2);
  assert.deepEqual(app.calls[1].body,{action:"save",owner:"A",revision:3,route:edit.route});
  assert.deepEqual(app.sync.saved,[edit.route]);
  assert.equal(app.reloads,1);
  assert.equal(app.warns,false);
});

test("Recovery is tab- and account-scoped, requires a choice and uses the original revision",async()=>{
  const first=mount(),edit=draft("osh","sary-mogol");
  first.answers.push(offline);
  first.sync.change(edit);
  await first.settle();
  first.unmount();
  first.window.fire("online");
  assert.equal(first.calls.length,1);
  assert.equal(first.warns,false);
  for(const other of [mount(),mount({storage:first.storage,owner:"B"})]){
    await other.settle();
    assert.equal(other.sync.phase,"idle");
    assert.equal(other.sync.dirty(),false);
    assert.equal(other.calls.length,0);
    other.unmount();
  }
  const restored=mount({storage:first.storage,revision:5});
  await restored.settle();
  assert.equal(restored.sync.phase,"recover");
  assert.equal(restored.warns,true);
  assert.equal(restored.calls.length,0);
  restored.answers.push(response(409));
  await restored.sync.recover();
  await restored.settle();
  assert.equal(restored.sync.phase,"conflict");
  assert.equal(restored.calls[0].body.revision,3);
  assert.equal(restored.reloads,0);
  restored.sync.discard();
  assert.equal(restored.persisted,null);
  assert.equal(restored.reloads,1);
  assert.equal(restored.calls.length,1);
});

test("Login expiry and revoked access keep pending edits private and stop further changes",async()=>{
  for(const status of [401,403]){
    const app=mount();
    app.answers.push(response(status));
    app.sync.change(draft("issyk"));
    await app.settle();
    assert.equal(app.sync.phase,"expired");
    assert.equal(app.warns,true);
    app.sync.change(draft("burana"));
    app.window.fire("online");
    assert.equal(app.calls.length,1);
    assert.deepEqual(app.persisted.pending,[draft("issyk")]);
  }
});

test("Returning to a tab rechecks the owner, tolerates offline checks, and respects local expiry",async()=>{
  const app=mount();
  app.answers.push(offline,response(403));
  app.document.hidden=true;
  app.document.fire("visibilitychange");
  assert.equal(app.calls.length,0);
  app.document.hidden=false;
  app.document.fire("visibilitychange");
  await app.settle();
  assert.equal(app.sync.phase,"idle");
  app.window.fire("pageshow");
  await app.settle();
  assert.deepEqual(app.calls.map(c=>c.body),Array(2).fill({action:"session",owner:"A"}));
  assert.equal(app.sync.phase,"expired");
  app.unmount();
  app.window.fire("pageshow");
  assert.equal(app.calls.length,2);
  const expired=mount({lifetime:1000});
  expired.tick(1000);
  await expired.settle();
  assert.equal(expired.sync.phase,"expired");
  expired.sync.change(draft("sonkol"));
  assert.equal(expired.calls.length,0);
});

test("A late write response cannot reopen a locally expired session",async()=>{
  const app=mount({lifetime:500}),delayed=Promise.withResolvers();
  app.answers.push(delayed.promise);
  app.sync.change(draft("bishkek"));
  app.tick(500);
  await app.settle();
  assert.equal(app.sync.phase,"expired");
  delayed.resolve(response());
  await app.settle();
  assert.equal(app.sync.phase,"expired");
});

test("A restored draft that first failed offline reloads the recovered route after reconnect",async()=>{
  const storage=new Map([["km:edits:A",JSON.stringify({revision:3,pending:[draft("karakol")]})]]);
  const app=mount({storage});
  await app.settle();
  app.answers.push(offline,response());
  await app.sync.recover();
  await app.settle();
  assert.equal(app.sync.phase,"error");
  assert.equal(app.reloads,0);
  app.window.fire("online");
  await app.settle();
  assert.equal(app.persisted,null);
  assert.equal(app.reloads,1);
});

test("A cached session rejected on return stays closed even after the old write finishes",async()=>{
  const app=mount(),delayed=Promise.withResolvers();
  app.answers.push(delayed.promise,response(403));
  app.sync.change(draft("bishkek"));
  app.sync.change(draft("osh"));
  app.window.fire("pageshow");
  await app.settle();
  assert.equal(app.sync.phase,"expired");
  delayed.resolve(response());
  await app.settle();
  assert.equal(app.sync.phase,"expired");
  assert.equal(app.calls.length,2);
});

test("Map remounts the workspace when ownership changes and uses the earlier of session and paid expiry",async()=>{
  const code=ts.transpileModule(fs.readFileSync("app/[lang]/map/page.tsx","utf8"),{
    fileName:"page.tsx",compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,
      jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
  }).outputText;
  const account={id:"A",stars:[],saved:[],route:route("bishkek"),revision:1,expires:5000,sale:{until:4500}};
  const modules={
    "react/jsx-runtime":module.require("react/jsx-runtime"),
    "@/lib/travel/roads":{roadOptions:()=>({})},
    "@/lib/travel/session":{travelSession:async()=>({enabled:true,active:true,account})},
    "@/lib/travel/access.mjs":{accessUntil:sale=>sale.until},
    "@/lib/travel/map-intent":{selection:()=>"",guides:[]},
    "@/lib/trip-pdf/tour-routes":{getTourRoute:()=>null,tourPoints:require("../lib/trip-pdf/catalog.json").points},
    "@/lib/travel/map-intros.json":require("../lib/travel/map-intros.json"),
    "@/lib/travel/place-details.json":require("../lib/travel/place-details.json"),
    "@/lib/travel/place-photos.json":require("../lib/travel/place-photos.json"),
    "../my-travel/Workspace":()=>null,"../my-travel/Directory":()=>null
  };
  const out={};
  new Function("exports","require",code)(out,key=>modules[key]??{});
  const open=(query={})=>out.default({params:Promise.resolve({lang:"en"}),searchParams:Promise.resolve(query)});
  const first=await open();
  assert.equal(Object.keys(first.props.previews).length,Object.keys(modules["@/lib/trip-pdf/tour-routes"].tourPoints).length);
  assert.match(first.props.previews["charyn-canyon"].intro,/Valley of Castles/);
  // Returning from sign-in on the public map must not open the search panel.
  assert.equal((await open({view:"places"})).props.initialView,null);
  assert.equal((await open({view:"trip"})).props.initialView,"trip");
  account.id="B";
  account.expires=4000;
  const second=await open();
  assert.notEqual(first.key,second.key);
  assert.equal(first.props.initialData.owner,"A");
  assert.equal(second.props.initialData.owner,"B");
  assert.equal(first.props.initialData.until,4500);
  assert.equal(second.props.initialData.until,4000);
});
