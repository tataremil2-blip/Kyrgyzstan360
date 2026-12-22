import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import ts from "typescript";
import {stopLimit} from "../lib/travel/route-stops.mjs";

function load(file, imports = {}, browser = {}) {
  const {outputText} = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS},
  });
  const exports = {};
  new Function("exports", "require", ...Object.keys(browser), outputText)(exports, key => {
    assert.ok(Object.hasOwn(imports, key), "Unexpected import " + key);
    return imports[key];
  }, ...Object.values(browser));
  return exports;
}
const dir = "app/[lang]/my-travel/";
const local = load(dir+"local-trips.ts", {
  "@/lib/trip-budget/engine":load("lib/trip-budget/engine.ts"),
  "@/lib/travel/route-stops.mjs":{stopLimit},
});
const routeFile = browser => load(dir+"route-file.ts", {"./local-trips":local}, browser);
const {encodeRouteFile, decodeRouteFile, maxRouteFileBytes} = routeFile();
const ids = ["bishkek","burana","bishkek"];
const file = route => JSON.stringify({format:"KyrgyzMap",version:1,route});

test("route files retain visits, day plans, programme references and manually cleared nights", () => {
  for (const route of [
    {ids:["bishkek"]},
    {ids,name:"Кыргызстан в июле 🏔️",nights:[0,1,0],days:1},
    {ids,nights:[0,0,0],days:1},
    {ids,guide:"capital-foothills",days:2,nights:[0,1,0]},
    {ids,tour:"group",days:7},
    {ids,days:4,nights:[0,2,0],via:[[0,"1527715",1],[0,"gap-32000",0],[1,"programme",1]]},
    {ids:Array.from({length:stopLimit}, (_,i) => "place-"+i), days:364,
      via:Array.from({length:364},(_,i)=>[0,String(100000000000+i),1])},
  ]) {
    const text = encodeRouteFile(route);
    assert.ok(Buffer.byteLength(text) < maxRouteFileBytes);
    assert.deepEqual(decodeRouteFile("\ufeff"+text+"\n"),route);
  }
});

test("route files omit local keys and account, session and budget data", () => {
  const record = {ids,key:"a".repeat(32),owner:"account",email:"private@example.com",
    token:"private",url:"https://example.com",budget:{days:5},stars:["osh"],name:"July"};
  const original = structuredClone(record);
  assert.deepEqual(JSON.parse(encodeRouteFile(record)), {format:"KyrgyzMap",version:1,route:{ids,name:"July"}});
  assert.deepEqual(record, original);
});

test("invalid or foreign files cannot inject fields into the trip library", () => {
  const base = JSON.parse(file({ids}));
  for(const text of [
    "", "null", "[]", "{", JSON.stringify({ids}), "https://example.com",
    JSON.stringify({...base,format:"NotKyrgyzMap"}), JSON.stringify({...base,version:"1"}),
    JSON.stringify({...base,version:2}), JSON.stringify({...base,url:"https://example.com"}),
    file({ids,["__proto__"]:{owner:"stranger"}}), file({ids,constructor:"fake"}),
    file({ids,key:"a".repeat(32)}), file({ids,token:"x"}), file({ids,name:"x".repeat(161)}),
    " ".repeat(maxRouteFileBytes)+file({ids}),
    "\u3000".repeat(maxRouteFileBytes/2)+file({ids}),
  ]) assert.equal(decodeRouteFile(text),null);
});

test("malformed stops, unsupported overnight identifiers and invalid durations fail closed", () => {
  for (const route of [
    {}, {ids:[]}, {ids:["bishkek","bishkek"]}, {ids:["https://example.com"]},
    {ids:["constructor"]}, {ids:["osh",null]}, {ids:Array.from({length:stopLimit+1},(_,i)=>"place-"+i)},
    {ids,days:0}, {ids,days:366}, {ids,nights:[0,1]}, {ids,nights:[0,-1,0]},
    {ids,nights:[0,1.5,0]}, {ids,nights:[0,3,0],days:2}, {ids,guide:"x",tour:"y"},
    {ids,guide:"x",days:1,nights:[0,1,0]}, {ids,via:[[2,"123",1]]},
    {ids,via:[[0,"123",1],[0,"123",1]]}, {ids,via:[[0,"unknown",1]]},
    {ids,via:[[0,"gap-1234567890",1]]}, {ids,via:[[0,"1234567890123",0]]},
  ]) {
    assert.equal(decodeRouteFile(file(route)), null);
    assert.throws(()=>encodeRouteFile(route));
  }
});

test("downloading only uses a local blob and releases its temporary URL", async () => {
  const events = [];
  let blob, link, release;
  const api = routeFile({
    document:{
      createElement(tag){
        assert.equal(tag,"a");
        link = {click:()=>events.push("click"),remove:()=>events.push("remove")};
        return link;
      },
      body:{append:node=>{assert.equal(node,link);events.push("append");}},
    },
    URL:{
      createObjectURL(value){blob=value;return "blob:local";},
      revokeObjectURL(value){events.push(value);},
    },
    setTimeout(callback){release=callback;},
    fetch:()=>assert.fail("unexpected network access"),
  });
  api.downloadRouteFile({ids,name:"Весна"});
  assert.match(link.download,/^KyrgyzMap-[a-z0-9-]+\.kyrgyzmap\.json$/);
  assert.equal(link.href,"blob:local");
  assert.match(blob.type,/^application\/json/);
  assert.deepEqual(decodeRouteFile(await blob.text()),{ids,name:"Весна"});
  release();
  assert.deepEqual(events,["append","click","remove","blob:local"]);
});
