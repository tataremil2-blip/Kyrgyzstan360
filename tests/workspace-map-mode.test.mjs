import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import ts from "typescript";
import * as routeStops from "../lib/travel/route-stops.mjs";
import {createPlaceSearch} from "../lib/travel/place-search.mjs";

const load=createRequire(import.meta.url);
const catalog=load("../lib/trip-pdf/catalog.json");
const tourRoutes=load("../lib/trip-pdf/tour-routes.json");
const preset=load("../lib/travel/guest-routes.json")[0];
const idsOf=route=>route.days.flatMap(day=>day.ids).filter((id,i,ids)=>id!==ids[i-1]);
const code=ts.transpileModule(readFileSync("app/[lang]/my-travel/Workspace.tsx","utf8"),{
  fileName:"Workspace.tsx",compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}
}).outputText;

// Capture the props passed to the map and controls, without a session or network.
function workspace(route,initialTour="",stars=[]){
  const cells=[],out={};
  let index,controls;
  const jsx=(type,props)=>{
    controls[type]=props;
    if(props.className==="km-row")controls.rowCount++;
    if(props.className==="km-filter")controls.favourites=props;
    if(type==="button"&&props.children==="Поиск мест")controls.placeSearch=props;
  };
  const modules={
    "react/jsx-runtime":{jsx,jsxs:jsx},
    react:{useEffect(){},useMemo:f=>f(),useCallback:f=>f,useRef:current=>({current}),
      useState(initial){
        const i=index++;
        if(!(i in cells))cells[i]=initial;
        return [cells[i],v=>{cells[i]=typeof v==="function"?v(cells[i]):v}];
      }},
    "@/lib/trip-pdf/tour-routes":{tourPoints:catalog.points,tourRoutes,tourStopIds:idsOf,withTransit:ids=>ids},
    "@/lib/trip-pdf/catalog.json":catalog,
    "@/lib/travel/route-stops.mjs":routeStops,
    "@/lib/travel/next-stops":{nextStops:()=>["osh"]},
    "@/lib/travel/place-search.mjs":{createPlaceSearch},
    "../map/BishkekList":{collectionTitle:{sights:{},bars:{}},collectionOf:()=>null},
    "./TravelMap":{useTravelRoads:()=>({roadMeters:120500,resetApproach(){}})},
    "./useTripSync":{useTripSync:()=>({saved:[],stars,change(){}})}
  };
  new Function("exports","require","window",code)(out,key=>modules[key]??key,{history:{replaceState(){}}});
  return ()=>{
    index=0;controls={rowCount:0};
    out.default({lang:"ru",initialView:"trip",initialTour,initialPlace:"",initialData:{route},emil:[],descriptions:{},previews:{}});
    return {map:controls["../map/MapCanvas"],tour:controls["../map/ReadyTours"],controls,
      dock:controls["../map/MapDock"],place:controls["../map/PlaceCard"]};
  };
}

test("Full access does not offer a second purchase on the map",()=>{
  const render=workspace({ids:[]});
  assert.equal(render().dock.onPurchase,undefined);
  render().dock.open("tours");
  assert.equal(render().dock.onPurchase,undefined);
});

test("The budget follows the route or complete tour and never trusts client distances",()=>{
  const key="../map/RouteBudget";
  assert.equal(workspace({ids:[]})().controls[key],undefined);
  assert.equal(workspace({ids:["bishkek"]})().controls[key],undefined);
  const render=workspace({ids:["bishkek","burana"]});
  assert.deepEqual(render().controls[key].route.ids,["bishkek","burana"]);
  assert.equal(render().controls[key].meters,undefined);
  const tour=workspace({ids:[]},"highland-loop")().controls[key];
  assert.equal(tour.route.tour,"highland-loop");
  assert.equal(tour.days.length,8);
  render().dock.open("tours");
  assert.equal(render().controls[key],undefined);
});

test("Member search leaves all pins visible without a catalogue until typing or choosing favourites",()=>{
  const render=workspace({ids:[]},"",["bishkek"]);
  render().controls.placeSearch.onClick();
  const enter=value=>render().controls.input.onChange({target:{value}});
  const check=expected=>{
    const {controls,map}=render();
    assert.equal(controls.rowCount,expected?.length??0);
    assert.deepEqual(map.matches,expected);
    assert.equal(map.routeOnly,false);
  };
  check(undefined);
  enter("Бишкек");
  check(["bishkek"]);
  enter("  ");
  check(undefined);
  render().controls.favourites.onClick();
  check(["bishkek"]);
  enter("Karakol");
  check([]);
  render().controls.favourites.onClick();
  check(["karakol","karakol-ski-base"]);
  enter("");
  check(undefined);
});

test("Tour views restrict pins to the tour or selected day, including a single stop",()=>{
  for(const tour of tourRoutes){
    const render=workspace({ids:[]},tour.id);
    assert.equal(render().map.routeOnly,true);
    assert.deepEqual(render().map.ids,idsOf(tour));
    tour.days.forEach((day,i)=>{
      render().tour.selectDay(i);
      const {map}=render();
      assert.equal(map.routeOnly,true);
      assert.deepEqual(map.ids,day.ids);
    });
    render().tour.close();
    assert.equal(render().map.routeOnly,false);
  }
});

test("Guides and presets hide other pins until exploring or editing, custom trips never hide them",()=>{
  const guide=catalog.guides[0];
  for(const route of [{guide:guide.id,ids:idsOf(guide)},{preset:preset.id,ids:preset.ids}]){
    const render=workspace(route);
    assert.equal(workspace({ids:route.ids})().map.routeOnly,false);
    assert.equal(render().map.routeOnly,true);
    render().map.onPlace(route.ids[0]);
    assert.equal(render().map.routeOnly,true);
    render().place.openPlaces();
    assert.equal(render().map.routeOnly,false);
    render().dock.open("trip");
    assert.equal(render().map.routeOnly,true);
    render().map.onPlace(route.ids[0]);
    render().place.openPlaces();
    render().map.onPlace("osh");
    render().place.add();
    assert.deepEqual(render().map.ids,[...route.ids,"osh"]);
    assert.equal(render().map.routeOnly,false);
  }
});
