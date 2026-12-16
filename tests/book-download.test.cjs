const {test}=module.require("node:test");
const assert=module.require("node:assert/strict");
const ts=module.require("typescript");
const fs=module.require("node:fs");
const source=fs.readFileSync("lib/travel/book.ts","utf8");
const code=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
class Reject extends Error{constructor(status){super();this.status=status}}
test("Private book requires verified Preview owner and unexpired purchase on every download",async()=>{
  process.env.VERCEL_ENV="preview";
  process.env.TRAVEL_STORE_ID="private-fixture";
  process.env.TRAVEL_BOOK_TEST_UID="owner";
  const demo=await import("../lib/travel/demo.mjs");
  const user={uid:"owner",account:demo.simulate(demo.simulate(null,"login"),"pay")};
  let stored,reads=0,puts=0;
  const db={get:async(path,opts)=>{
    assert.equal(opts.access,"private");assert.equal(opts.useCache,false);reads++;
    return stored?{statusCode:200,stream:new Response(stored).body}:null;
  },put:async(path,buf,opts)=>{
    assert.equal(opts.allowOverwrite,false);assert.equal(opts.access,"private");puts++;stored=buf;
  }};
  const bytes=new Uint8Array(335772).fill(12);
  const hash=module.require("node:crypto").createHash("sha256").update(bytes).digest("hex");
  const out={};
  // Substitute a synthetic edition digest. The actual book stays out of the repository.
  new Function("exports","require",code.replace(/[a-f0-9]{64}/,hash))(out,n=>({"./cloud":{Reject},"./demo.mjs":demo,"@vercel/blob":db}[n]??module.require(n)));
  for(const invalid of [null,{...user,uid:"someone"},{...user,account:{...user.account,sale:null}},
    {...user,account:{...user.account,expires:1}},{...user,account:{...user.account,sale:{...user.account.sale,status:"refunded"}}}]){
    await assert.rejects(out.previewBook(invalid),{status:403});
    await assert.rejects(out.previewBook(invalid,bytes),{status:403});
  }
  assert.equal(reads,0);assert.equal(puts,0);
  await assert.rejects(out.previewBook(user,new Uint8Array(bytes.length)),{status:422});
  await out.previewBook(user,bytes);
  await out.previewBook(user,bytes);
  for(let n=0;n<2;n++)assert.deepEqual(await out.previewBook(user),bytes);
  assert.equal(puts,1);stored[0]=1;
  await assert.rejects(out.previewBook(user),{status:503});
  process.env.VERCEL_ENV="production";
  await assert.rejects(out.previewBook(user),{status:403});
});
