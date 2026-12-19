const test = require("node:test");
const assert = require("node:assert/strict");
const fs=require("node:fs"),ts = require("typescript"),path=require("node:path"),{createRequire}=require("node:module");
function load(file, stubs={}) {
 const local=createRequire(path.resolve(file));
 const s = ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS,esModuleInterop:true}}).outputText;
 const out={};new Function("exports","require","fetch",s)(out, k=>stubs[k]??local(k),()=>{throw Error("no network")});return out;
}
const {planNights,suggestedNights}=load("lib/trip-budget/night-plan.ts",{"./schedule":load("lib/trip-budget/schedule.ts")});
const {travelRoads}=load("lib/travel/roads.ts",{"../trip-pdf/tour-routes":load("lib/trip-pdf/tour-routes.ts")});

const fixture=async(ids,input={autoNights:true})=>{
 const legs=await travelRoads(ids);const meters=legs.reduce((s,l)=>s+l.meters,0);const plan=planNights(ids,legs,meters,input);
 return {ids,legs,meters,plan}
};

const count = plan => plan.stopNights.reduce((s,n)=>s+n,0)+plan.via.reduce((s,v)=>s+v.count,0);
const manual = plan => ({stopNights:plan.stopNights, viaNights:plan.via.map(v=>[v.after,v.key,v.count])});

test("Short day trips need no night; 1,500 km needs seven. A loop uses the travelled road, including returns",async()=>{
  assert.deepEqual([0,100,250,251,450,1500,500000].map(suggestedNights),[0,0,0,1,2,7,364]);
  assert.equal(count((await fixture(["bishkek","burana","chong-kemin"])).plan),0);
  const {ids,legs,meters,plan}=await fixture(["bishkek","osh","bishkek","karakol"]);
  assert.ok(meters>1_500_000 && meters<1_510_000);
  assert.equal(count(plan),7);
  assert.equal(plan.stopKm.at(-1),Math.round(meters/1000));
  assert.equal(plan.via.length,7);
  assert.ok(plan.via.every((v,i)=>v.label?.en && v.label.ru && v.km>(plan.via[i-1]?.km??0)));
  assert.deepEqual(planNights(ids,legs,meters,manual(plan)),plan);
  assert.equal(count(planNights(ids,legs,meters,{autoNights:true,start:"2027-01-01",end:"2027-01-04"})),3);
  const item=plan.via.findIndex(v=>v.alternatives?.length);
  assert.ok(item>=0);
  const custom=manual(plan);
  const other=plan.via[item].alternatives[0];
  custom.viaNights[item]=[plan.via[item].after,other.key,2];
  const changed=planNights(ids,legs,meters,custom);
  assert.deepEqual(changed.via[item].label,other.label);
  assert.equal(count(changed),8);
});

test("Choose selected villages, not passes, starting pins or the final arrival",async()=>{
  const {plan}=await fixture(["bishkek","kochkor","naryn","tashrabat"]);
  assert.deepEqual(plan.stopNights,[0,1,1,0]);
  assert.equal(plan.via.length,0);
  const other=await fixture(["osh","taldyk-pass","sary-tash","sary-mogol"]);
  assert.equal(other.plan.stopNights[1],0);
});

test("Plan the author's original seven stays with all three off-pin overnights editable",async()=>{
  const ids=["bishkek","burana","chong-kemin","kochkor","kalmak-ashuu-pass","sonkol","mels-pass","tashrabat","kel-suu","tosor-pass","altyn-arashan","bishkek"];
  const {legs,meters,plan}=await fixture(ids);
  assert.equal(count(plan),7);
  assert.equal(plan.stopLabels[8].ru,"Кок-Кия у Кёль-Суу");
  assert.deepEqual(plan.via.map(v=>v.label.en),["Naryn","Kaji-Sai","Karakol"]);
  const input=manual(plan);
  input.viaNights[0][2]=0;
  input.stopNights[2]=3;
  assert.equal(count(planNights(ids,legs,meters,input)),8);
});

test("No inferred village across a mountain, no placement from missing roads",()=>{
  const ids=["bishkek","karakol"];
  const legs=[{meters:1500000,road:[[30,40],[31,41]]}];
  const p=planNights(ids,legs,1500000,{autoNights:true});
  assert.equal(p.via.length,7);
  assert.ok(p.via.every(v=>v.label===null));
  assert.deepEqual(planNights(ids,legs,1500000,manual(p)),p);
  assert.equal(planNights(ids,legs,null,{autoNights:true}).missing,true);
  assert.equal(planNights(ids,legs,null,{viaNights:[[0,"nonsense",1]]}),null);
});

test("Sixty road stops retain every occurrence and stay within the request limit",async()=>{
  const ids=Array(30).fill(["osh","bishkek"]).flat();
  const {legs,meters,plan}=await fixture(ids);
  assert.equal(count(plan),suggestedNights(meters/1000));
  assert.equal(plan.stopNights.length,60);
  const input=manual(plan);
  assert.ok(Buffer.byteLength(JSON.stringify({input,route:{ids}}))<9500);
  assert.equal(count(planNights(ids,legs,meters,input)),count(plan));
});
