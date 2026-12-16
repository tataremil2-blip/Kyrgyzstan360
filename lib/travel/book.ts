import {createHash} from "node:crypto";
import {get,put} from "@vercel/blob";
import {previewEnabled,canExplore} from "./demo.mjs";
import {Reject,type identify} from "./cloud";

type User=Awaited<ReturnType<typeof identify>>;
// The demo toggle is intentionally available to everyone in preview. It must
// never grant an arbitrary tester a copy of the actual commercial book.
export function testReader(user:User){
  return !!(previewEnabled()&&user&&user.uid===process.env.TRAVEL_BOOK_TEST_UID&&canExplore(user.account));
}
const fingerprint="abb05c1493cba5c84b1a56c422bead8f1c981965c875e9e5a75db9499c1caf38";
export const bookSize=335772;
const path="private-books/guide-2027-en-"+fingerprint.slice(0,12)+".pdf";
const valid=(bytes:Uint8Array)=>bytes.length===bookSize&&createHash("sha256").update(bytes).digest("hex")===fingerprint;
export async function previewBook(user:User,upload?:Uint8Array){
  if(!testReader(user))throw new Reject(403);
  return storeEdition(upload);
}
// Temporary, write-only import for the one pinned edition on the private preview.
// The import credential cannot authenticate a reader, choose a path, or overwrite.
export async function provisionEdition(key:string,bytes:Uint8Array){
  if(process.env.VERCEL_ENV!=="preview"||!process.env.TRAVEL_BOOK_TEST_UID||
     Date.now()>=Date.parse("2026-12-16T20:25:00Z")||
     createHash("sha256").update(key).digest("hex")!=="02d9f5f9cb20a9e55c7e70aba1666134fb425ca8becf69605001eb9e58b803b9")throw new Reject(403);
  await storeEdition(bytes);
}
async function storeEdition(upload?:Uint8Array){
  const storeId=process.env.TRAVEL_STORE_ID;
  if(!storeId)throw new Reject(503);
  const options={access:"private" as const,storeId};
  if(upload){
    if(!valid(upload))throw new Reject(422);
    // One immutable object, only this exact edition. No user-supplied paths.
    const old=await get(path,{...options,useCache:false});
    if(!old)await put(path,Buffer.from(upload),{...options,addRandomSuffix:false,allowOverwrite:false,contentType:"application/pdf"});
    else await old.stream?.cancel();
  }
  const result=await get(path,{...options,useCache:false});
  if(!result||result.statusCode!==200)throw new Reject(503);
  const bytes=new Uint8Array(await new Response(result.stream).arrayBuffer());
  if(!valid(bytes))throw new Reject(503);
  return bytes;
}
