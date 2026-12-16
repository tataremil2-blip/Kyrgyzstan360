import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
const read = path=>JSON.parse(readFileSync(new URL("../lib/"+path+".json",import.meta.url),"utf8"));
const {places,files}=read("travel/place-photos");

test("All map pins have eight distinct, credited photographs, with regional views labelled",()=>{
  assert.deepEqual(Object.keys(places).sort(),Object.keys(read("trip-pdf/catalog").points).sort());
  for(const [key,{ids,direct,area,more}] of Object.entries(places)){
    assert.ok(ids.length>=8 && new Set(ids).size===ids.length,key);
    assert.ok(direct>=0 && direct<=ids.length,key);
    if(direct<ids.length)assert.ok(area?.[0] && area?.[1],key);
    if(more)assert.equal(new URL(more).protocol,"https:");
    const names=ids.map(id=>files[id][0]);
    assert.equal(new Set(names).size,ids.length,key);
  }
  for(const [name,hash,author,license,link,width] of Object.values(files)){
    assert.match(name,/\.jpe?g$/i);
    assert.equal(hash,createHash("md5").update(name.replaceAll(" ","_")).digest("hex").slice(0,2));
    assert.ok(author && Number(width)>=350);
    assert.match(license,/^(CC BY(-SA)? [1-4]\.[05]|CC0|Public domain)$/);
    if(license!=="Public domain")assert.equal(new URL(link).hostname,"creativecommons.org");
  }
});

test("Sary-Mogol and Lenin Peak open on location-specific views",()=>{
  assert.match(files[places["lenin-peak-panorama"].ids[0]][0],/Peak Lenin/i);
  assert.ok(places["sary-mogol"].ids.some(i=>/Lenin peak from Sary-mogol/i.test(files[i][0])));
});
