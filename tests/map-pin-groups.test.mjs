import test from "node:test";
import assert from "node:assert/strict";
import {groupPins,separatePins,splitTownPins} from "../app/[lang]/map/pin-groups.mjs";

const positions={a:0,b:12,c:28,d:90,e:100,f:200};
const ids=Object.keys(positions);
const project=(scale=1,offset=0)=>id=>({x:positions[id]*scale+offset,y:300+offset});

test("Narrow map combines overlapping markers and preserves all IDs during pan and zoom",()=>{
  const result=groupPins(ids,project(),390,5,104);
  assert.deepEqual(result,[["a","b","c"],["d","e"],["f"]]);
  assert.deepEqual(groupPins(ids,project(1,-450),390,5,104),result);
  assert.deepEqual(groupPins(ids,project(8),390,8,104),ids.map(id=>[id]));
  assert.deepEqual(groupPins([],project(),390,5,104),[]);
});

test("Guests, desktop and maximum zoom keep point markers individually selectable",()=>{
  const singletons=ids.map(id=>[id]);
  for(const [width,zoom,count] of [[320,5,10],[1280,5,104],[390,16,104]]){
    assert.deepEqual(groupPins(ids,project(),width,zoom,count),singletons);
  }
});

test("Separated regions do not merge along a chain of nearby locations",()=>{
  const groups=groupPins(ids,id=>({x:100,y:ids.indexOf(id)*35}),360,6,104);
  assert.deepEqual(groups,[["a","b"],["c","d"],["e","f"]]);
});

test("Guest catalogue opens to individual pins at the 50 km scale on a phone",()=>{
  const singletons=ids.map(id=>[id]);
  assert.deepEqual(groupPins(ids,project(),320,7,37,true),singletons);
  assert.deepEqual(groupPins(ids,project(),390,8,37,true),singletons);
  assert.ok(groupPins(ids,project(),320,5,37,true).some(group=>group.length>1));
  assert.ok(groupPins(ids,project(),320,7,104).some(group=>group.length>1));
});

test("towns remain selectable beside clustered sights at the same scale as the guest map",()=>{
  const towns=["cholpon-ata","karakol","kazarman"];
  const sights=["cholpon-ata-petroglyphs","ruh-ordo","karakol-ski-base"];
  const all=[...towns,...sights];
  assert.deepEqual(splitTownPins(all,5),{towns:[],rest:all});
  assert.deepEqual(splitTownPins(all,6.75),{towns,rest:sights});
  assert.deepEqual(splitTownPins(sights,10),{towns:[],rest:sights});
});

test("Nearly coincident free markers have separate tap targets without moving route stops",()=>{
  const stops=[{x:0,y:300,width:36,height:38}];
  const pins=separatePins(ids,project(),stops);
  assert.deepEqual(pins.map(pin=>pin.id),ids);
  assert.deepEqual(stops,[{x:0,y:300,width:36,height:38}]);
  assert.deepEqual(pins.at(-1),{id:"f",dx:0,dy:0});
  const targets=[...stops];
  for (const {id,dx,dy} of pins) {
    const x=positions[id]+dx, y=300+dy;
    assert.ok(targets.every(p=>Math.abs(x-p.x)>=p.width/2+13||Math.abs(y-p.y)>=p.height/2+13));
    targets.push({x,y,width:26,height:26});
  }
  const moved=separatePins(ids,project(1,70),[{x:70,y:370,width:36,height:38}]);
  assert.deepEqual(moved,pins);
});
