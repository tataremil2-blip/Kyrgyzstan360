import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {createElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";

const require = createRequire(import.meta.url);
function load(file) {
  const {outputText} = ts.transpileModule(readFileSync(new URL("../" + file, import.meta.url), "utf8"), {
    fileName: file,
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX},
  });
  const out = {};
  new Function("exports", "require", outputText)(out, key => key.endsWith(".css") ? {} :
    key.startsWith("@/lib/trip-budget/") ? load(key.slice(2) + ".ts") : require(key));
  return out;
}
const {default: TripBudget, BudgetPanel, schedule, matchStops, parseEntry, resizeParty} = load("app/[lang]/map/TripBudget.tsx");
const {calculateBudget} = load("lib/trip-budget/engine.ts");
const {defaultRates} = load("lib/trip-budget/default-rates.ts");
const route = {ids: ["bishkek", "sonkol", "kel-suu", "karakol", "altyn-arashan", "kochkor", "bishkek"]};
const input = {start: "2027-06-26", end: "2027-07-05", stopNights: [1, 1, 1, 2, 1, 2, 1]};
const props = {lang: "en", route, owner: "test", name: id => id};
const estimate = calculateBudget(route.ids, 2_000_000, input, defaultRates);
const bookingLinks = html => Array.from(html.matchAll(/<a class="tb-booking" href="([^"]+)" target="_blank" rel="noopener noreferrer"/g),
  match => new URL(match[1]).searchParams.get("ss"));
const render = (options = {}) => renderToStaticMarkup(createElement(BudgetPanel, {
  ...props, input, quote: estimate, patch() {}, retry() {}, ...options,
}, () => createElement("span", null, "Save this estimate"))).replaceAll(/[^\S\n\r]/g, " ");

test("The signed-in panel starts closed and does not invent a total before the response", () => {
  for (const lang of ["ru", "en"]) {
    const html = renderToStaticMarkup(createElement(TripBudget, {...props, lang}));
    assert.match(html, /<details class="km-budget"><summary>/);
    assert.match(html, lang === "ru" ? /Настроить бюджет/ : /Customize your budget/);
    assert.match(html, /aria-busy="true"/);
    assert.doesNotMatch(html, /tb-compare|\$0\b|\$700|<form/);
  }
});

test("Dates are inclusive. Nights follow each occurrence when reordering, adding and deleting stops", () => {
  assert.deepEqual(schedule(input), {days: 10, assigned: 9, dated: true, valid: true});
  assert.equal(schedule({...input, end: "2027-07-04"}).valid, false);
  assert.equal(schedule({days: 366}).valid, false);
  const draft = {ids: ["A", "B", "C", "A"], input: {stopNights: [2, 1, 4, 3], activities: {horse: {count: 2}}}};
  const next = matchStops(draft, ["B", "A", "D", "A"]);
  assert.deepEqual(next.stopNights, [1, 2, 0, 3]);
  assert.equal(next.activities.horse.count, 2);
  assert.equal(schedule(next).days, 7);
  assert.equal(schedule({...next, days: 12}).days, 12);
  assert.equal(schedule({...next, days: 6}).valid, false);
  assert.equal(schedule({start: "2028-02-28", end: "2028-03-01"}).days, 3);
});

test("Overnight stays on the way follow only the same leg, even on repeated visits",()=>{
  const ids=["A","B","A","B"];
  const original={stopNights:[0,1,0,0],viaNights:[[0,"111",2],[2,"222",3]],autoNights:false};
  const next=matchStops({ids,input:original},["A","C","B","A","B"]);
  assert.deepEqual(next.viaNights,[[3,"222",3]]);
  assert.deepEqual(next.stopNights,[0,0,1,0,0]);
  assert.equal(schedule(next).days,5);
  assert.deepEqual(matchStops({ids,input:{autoNights:true}},["A","C"]),{autoNights:true});
});

test("Automatic stops and intermediate towns are editable, including the number of nights",()=>{
  const stays={stopNights:[0,1,0,0,0,0,0],stopKm:[0,410,420,520,600,700,800],via:[
    {after:0,key:"123",label:{ru:"Нарын",en:"Naryn"},km:205,count:1,
      alternatives:[{key:"456",label:{ru:"Кочкор",en:"Kochkor"},km:180}]},
    {after:3,key:"gap-55",label:null,km:555,count:1},
  ]};
  for (const lang of ["en","ru"]) {
    const html=render({lang,input:{autoNights:true},quote:{...estimate,stays,days:4,nights:3}});
    assert.match(html,/name="town.0"/);
    assert.match(html,/name="viaNights.0"[^>]*value="1"/);
    assert.match(html,/name="stopNights.1"[^>]*value="1"/);
    assert.match(html,lang==="ru"?/4 дн. · 3 ноч./:/4 days · 3 nights/);
    assert.match(html,lang==="ru"?/Ночёвки по точкам/:/Nights by stop/);
    assert.match(html,lang==="ru"?/Кочкор · 180 км/:/Kochkor · 180 km/);
    assert.match(html,lang==="ru"?/205 км за день · 410 км от старта/:/205 km today · 410 km from the start/);
    assert.match(html,lang==="ru"?/До финиша · 245 км/:/Last drive · 245 km/);
    assert.ok(html.includes("GeoNames"));
    assert.ok(html.includes("tb-unplaced"));
    assert.deepEqual(bookingLinks(html), ["Naryn, Kyrgyzstan", "Song-Kul Lake, Kyrgyzstan"]);
    const edited = {...stays, via: [{...stays.via[0], label: {ru:"Кочкор",en:"Kochkor"}, key:"456", count:2}]};
    const manual = render({lang, input:{stopNights:stays.stopNights,viaNights:[[0,"456",2]]}, quote:{...estimate,stays:edited}});
    assert.deepEqual(bookingLinks(manual), ["Kochkor, Kyrgyzstan", "Song-Kul Lake, Kyrgyzstan"]);
    assert.deepEqual(bookingLinks(render({lang,input:{stopNights:route.ids.map(()=>0)}})), []);
    assert.doesNotMatch(html,/tb-restore/);
    assert.match(render({lang,input:{stopNights:stays.stopNights}}),/tb-restore/);
  }
});

test("The budget links each published overnight even when two different stays share a driving pin", () => {
  const {days} = require("../lib/trip-pdf/tour-routes.json").find(tour => tour.id === "individual");
  const ids = require("../lib/trip-pdf/tour-program.mjs").tourStopIds({days});
  const planned = load("lib/trip-budget/schedule.ts").scheduleFor(ids, days);
  const show = input => bookingLinks(render({route:{ids,tour:"individual"},programme:days,input}));
  assert.deepEqual(show(planned), days.slice(0,-1).map(day => new URL(day.booking).searchParams.get("ss")));
  assert.deepEqual(show({stopNights: ids.map((_,i)=>i===0?1:0)}), ["bishkek, Kyrgyzstan"]);
});

test("The reference estimate shows the refundable deposit and both variable comparisons in EN and RU", () => {
  const en = render();
  for (const text of ["10 days · 9 nights · 2,000 km", "$5,217.14", "$4,517.14", "$700", "$5,817.14", "$600 more", "$1,300 more",
    "Explore your private tour", "Save this estimate", "UAZ transfer · next day return"]) assert.ok(en.includes(text), text);
  const ru = render({lang: "ru"});
  for (const text of ["10 дн. · 9 ноч. · 2 000 км", "$5 217,14", "возвратный залог", "на $600 дороже", "Посмотреть тур с гидом"]) assert.ok(ru.includes(text), text);
  const kgs = render({input: {...input, currency: "KGS"}});
  assert.match(kgs, /52,500 KGS more/);
  assert.match(kgs, /113,750 KGS more/);
  const cheap = render({quote: {...estimate, delta: -250, netDelta: 450}});
  assert.match(cheap, /\$250 less/);
  assert.match(cheap, /\$450 more/);
  assert.doesNotMatch(cheap, /\$600 more/);
  assert.match(render({quote: {...estimate, delta: 0}}), /costs the same/);
});

test("Size control is visible when collapsed. Both languages distinguish rental, two jeeps and on request", () => {
  for (const lang of ["en","ru"]) {
    const show=(travelers,mode)=>{
      const selection={...input,travelers,mode};
      return render({lang,input:selection,quote:calculateBudget(route.ids,2_000_000,selection,defaultRates)});
    };
    const six=show(6,"guided");
    assert.ok(six.indexOf('name="travelers"') < six.indexOf('class="km-budget"'));
    for (const key of ["travelers","foodCount","stayCount","permit.count"])
      assert.match(six,new RegExp('name="'+key+'"[^>]*>(?:(?!</select>).)*value="6" selected=""'));
    assert.match(six,lang==="ru"?/2 джипа с водителями/:/2 jeeps with 2 drivers/);
    assert.doesNotMatch(six,/secondDriver|guideStay|\$150\b/);
    const rental=show(6,"self");
    assert.match(rental,lang==="ru"?/одна арендованная машина/:/one rental car/);
    assert.doesNotMatch(rental,/after the deposit refund|после возврата залога поездка/i);
    const large=show(11,"guided");
    assert.match(large,lang==="ru"?/Цена по запросу<\/output>/:/Price on request<\/output>/);
    assert.doesNotMatch(large,/tb-compare|NaN|undefined/);
  }
});

test("Resizing follows the new party, preserving activity subgroups, places and selections",()=>{
  const original={travelers:4,foodCount:3,stayCount:2,activities:{permit:{count:4},horse:{count:2,enabled:true,place:"sonkol"}}};
  // Match the JSON request, which drops the now-unset per-category overrides.
  const updated=JSON.parse(JSON.stringify({...original,...resizeParty(original,6)}));
  const q=calculateBudget(route.ids,1_000,{...input,...updated},defaultRates);
  assert.deepEqual([q.lodging,q.meals,q.items.find(i=>i.id==="permit").count],[9*6*30,10*6*25,6]);
  assert.deepEqual(updated.activities.horse,original.activities.horse);
  const smaller=JSON.parse(JSON.stringify({...updated,...resizeParty(updated,1)}));
  assert.deepEqual(smaller.activities.horse,{enabled:true,place:"sonkol"});
  assert.equal(calculateBudget(route.ids,1_000,smaller,defaultRates).items.find(i=>i.id==="horse").count,1);
});

test("Shared activities select a location once. Only services on the actual route appear", () => {
  const custom = {...input, activities: {felt: {enabled: true, place: "kochkor"}, permit: {count: 2}}, arashan: "horse"};
  const html = render({input: custom, quote: calculateBudget(route.ids, 2_000_000, custom, defaultRates)});
  assert.equal((html.match(/name="felt"/g) ?? []).length, 1);
  assert.match(html, /name="felt.place".*?value="kochkor" selected=""/);
  assert.match(html, /name="permit.count".*?value="2" selected=""/);
  assert.match(html, /name="arashan-horse.count"/);
  assert.doesNotMatch(html, /name="eagle"|name="kok-boru"|name="yurt.count"|name="uaz-night"/);
  const other = {ids: ["bishkek", "bokonbaevo"]};
  const moved = render({route: other, input: {}, quote: calculateBudget(other.ids, 400000, {}, defaultRates)});
  assert.match(moved, /name="eagle"/);
  assert.doesNotMatch(moved, /name="arashan"|name="permit"|name="felt"/);
});

test("Guided mode uses one quote, no rental controls or internal cost fields", () => {
  const guided = render({input: {...input, mode: "guided"}});
  assert.match(guided, /\$5,817.14/);
  assert.match(guided, /name="pickupKm"/);
  assert.match(guided, /name="returnKm"/);
  assert.doesNotMatch(guided, /name="car"|name="insurance"|name="daily"|\$700|tb-compare/);
  for (const html of [render(), guided]) {
    assert.doesNotMatch(html, /guideStay|commission|profit|reserve|organizer|organiser/i);
    for (const field of ["lodging", "food", "stayCount", "foodCount", "detourKm", "start", "end", "stopNights.4"]) {
      assert.ok(html.includes('name="' + field + '"'), field);
    }
  }
});

test("Unpriced mileage, changed rates, invalid dates and unavailable server states are explicit", () => {
  const missing = render({quote: calculateBudget(route.ids, null, input, defaultRates)});
  assert.match(missing, /driving distance is missing/);
  assert.doesNotMatch(missing, /tb-compare|· 0 km/);
  assert.match(render({initial: {version: "out-of-date"}}), /Rates have changed/);
  assert.match(render({error: 401}), /Sign in again/);
  assert.match(render({error: 500}), /Retry/);
  const invalid = render({input: {...input, end: input.start}});
  assert.match(invalid, /Check dates/);
  for (const html of [invalid, render({error: 500}), render({pending: true})]) {
    assert.doesNotMatch(html, /Save this estimate|tb-compare|\$5,217.14/);
  }
});

test("Only valid currency, distance and duration edits can update a quote", () => {
  for (const raw of ["", "-1", "NaN", "3e10", "12.456", "1000001", "1,2.3"]) {
    assert.equal(parseEntry(raw, 0, 1000000, 2), null);
  }
  assert.equal(parseEntry("55,34", 0, 1000000, 2), 55.34);
  assert.equal(parseEntry("1 000.001", 0, 1000000, 3), 1000.001);
  assert.equal(parseEntry("0", 0.01, 1000000, 2), null);
  assert.equal(parseEntry("1.1", 1, 365, 0), null);
  assert.equal(parseEntry("2", 3, 365, 0), null);
  assert.equal(parseEntry("365", 3, 365, 0), 365);
});

test("A refresh replaces both totals and the comparison", () => {
  const updated = {...defaultRates, version: "new", cars: {...defaultRates.cars, suv: 160}};
  const html = render({initial: {version: defaultRates.version}, quote: calculateBudget(route.ids, 2_000_000, input, updated)});
  assert.match(html, /Recalculate/);
  assert.match(html, /\$5,417.14/);
  assert.match(html, /\$400 more/);
  assert.doesNotMatch(html, /\$5,217.14|\$600 more/);
});
