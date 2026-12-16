import test from "node:test";
import assert from "node:assert/strict";
import {groupPins} from "../app/[lang]/map/pin-groups.mjs";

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
