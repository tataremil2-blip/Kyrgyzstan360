import test from "node:test";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
const read = path=>JSON.parse(readFileSync(new URL("../lib/"+path+".json",import.meta.url),"utf8"));
const {places,files}=read("travel/place-photos");

test("Every pin has a distinct bilingual introduction",()=>{
  const intros=read("travel/map-intros");
  assert.deepEqual(Object.keys(intros).sort(),Object.keys(places).sort());
  for(const lang of ["ru","en"]){
    const copy=Object.values(intros).map(row=>row[lang].trim());
    assert.equal(new Set(copy).size,copy.length);
    assert.ok(copy.every(str=>str.length>90&&str.length<300));
  }
});

test("All map pins have at least ten distinct, credited photographs, with regional views labelled",()=>{
  assert.deepEqual(Object.keys(places).sort(),Object.keys(read("trip-pdf/catalog").points).sort());
  assert.equal(new Set(Object.values(places).map(place=>place.ids[0])).size,Object.keys(places).length);
  for(const [key,{ids,direct,area,more}] of Object.entries(places)){
    assert.ok(ids.length>=10 && new Set(ids).size===ids.length,key);
    assert.ok(direct>=0 && direct<=ids.length,key);
    if(direct<ids.length)assert.ok(area?.[0] && area?.[1],key);
    if(more)assert.equal(new URL(more).protocol,"https:");
    const names=ids.map(id=>files[id][0]);
    assert.equal(new Set(names).size,ids.length,key);
    const hashes=ids.map(pid=>{
      const jpeg=readFileSync(new URL("../public/map-photos/"+pid+".jpg",import.meta.url));
      assert.equal(jpeg.readUInt16BE(),0xffd8,key);
      assert.equal(jpeg.readUInt16BE(jpeg.length-2),0xffd9,key);
      return createHash("sha256").update(jpeg).digest("hex");
    });
    assert.equal(new Set(hashes).size,hashes.length,key);
  }
  for(const [name,hash,author,license,link,width] of Object.values(files)){
    assert.match(name,/\.jpe?g$/i);
    assert.equal(hash,createHash("md5").update(name.replaceAll(" ","_")).digest("hex").slice(0,2));
    assert.ok(author && Number(width)>=350);
    assert.match(license,/^(CC BY(-SA)? [1-4]\.[05]|CC0|Public domain)$/);
    if(license!=="Public domain")assert.equal(new URL(link).hostname,"creativecommons.org");
  }
});

test("Charyn Canyon opens on the Valley of Castles with a full local gallery",()=>{
  const series=places["charyn-canyon"];
  assert.equal(series.direct,series.ids.length);
  assert.ok(series.local);
  assert.match(read("travel/map-intros")["charyn-canyon"].ru,/Долиной замков/);
  assert.ok(series.ids.length>=12);
});

test("Sary-Mogol and Lenin Peak open on location-specific views",()=>{
  assert.match(files[places["lenin-peak-panorama"].ids[0]][0],/Peak Lenin/i);
  assert.ok(places["sary-mogol"].ids.some(i=>/Lenin peak from Sary-mogol/i.test(files[i][0])));
});

test("Kyrgyzstan360 photographs open the eagle show gallery ahead of credited regional views",()=>{
  const gallery=places["eagle-hunting"];
  assert.ok(gallery.originals.length>=2);
  assert.equal(gallery.direct,0);
  for(const path of gallery.originals){
    assert.match(path,/^\/(field|journeys)\/.*eagle.*\.(jpg|webp)$/);
    assert.ok(readFileSync(new URL("../public"+path,import.meta.url)).length>0);
  }
});
