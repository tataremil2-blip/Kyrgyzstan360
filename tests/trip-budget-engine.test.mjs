import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import ts from "typescript";

// Exercise the standalone calculation without Next, a session, storage or a road provider.
function load(file) {
  const {outputText} = ts.transpileModule(readFileSync(new URL("../lib/trip-budget/" + file + ".ts", import.meta.url), "utf8"), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
  });
  const out = {};
  new Function("exports", outputText)(out);
  return out;
}
const {calculateBudget, validBudget} = load("engine");
const {defaultRates} = load("default-rates");
const city = ["bishkek", "burana"];
const estimate = (input = {}, meters = 0, ids = city, rates = defaultRates) => calculateBudget(ids, meters, input, rates);

test("Charge stays, meals and tickets per traveller, transfers per jeep and the rental just once", () => {
  const base = {days:2, ticket:7, entry:10, pickupKm:25, returnKm:50};
  for (const travelers of [1,2,4,5,6,10,11,100]) {
    const q = estimate({...base, travelers}, 100_000);
    const common = 87 * travelers + 10;
    const cars = travelers <= 5 ? 1 : travelers <= 10 ? 2 : null;
    assert.deepEqual([q.travelers,q.guidedCars,q.driveKm,q.guidedKm], [travelers,cars,100,175]);
    assert.deepEqual([q.lodging,q.meals,q.tickets], [30*travelers,50*travelers,7*travelers+10]);
    assert.deepEqual([q.rent,q.deposit,q.fuel,q.budget], [280,700,22.86,(100286+common*100)/100]);
    assert.equal(q.guidedTransport, cars === null ? null : cars === 1 ? 580 : 1060);
    assert.equal(q.guided, cars === null ? null : common + (cars === 1 ? 580 : 1060));
    if (cars === null) assert.deepEqual([q.delta,q.netDelta],[null,null]);
    assert.deepEqual(estimate({...base,travelers,mode:"guided"},100_000),q);
  }
  assert.deepEqual(estimate({...base,travelers:4}),estimate(base));
  const custom = {...defaultRates,secondDriver:160,guideStay:80};
  const q = estimate({...base,travelers:6,food:false,lodging:false}, 100_000, city, custom);
  assert.equal(q.guided, 52 + (200+160+2*80)*2 + 2*40);
  assert.doesNotMatch(JSON.stringify(q), /secondDriver|guideStay/);
  assert.equal(estimate({travelers:6}, null).guided, null);
});

test("Six travellers share the UAZ, buy individual permits and can select smaller activity groups",()=>{
  const ids=["kel-suu","sonkol","altyn-arashan"];
  const q=estimate({travelers:6,days:2,activities:{horse:{count:2}},stayCount:3,foodCount:1},1000,ids);
  assert.deepEqual([q.lodging,q.meals,q.activities], [90,50,6*45+2*50+100]);
  assert.equal(estimate({travelers:6,arashan:"horse"},1000,ids).activities,6*(45+50+100));
});

test("Ak-Suu and Karakol offer one yurt session at the chosen venue",()=>{
  const place="issyk-kul-hot-springs";
  const input={activities:{yurt:{enabled:true,place}}};
  const result=estimate(input,12000,["karakol",place,"karakol"]);
  assert.equal(result.activities,100);
  assert.equal(result.items.find(i=>i.id==="yurt").place,place);
  assert.equal(estimate(input,12000,["karakol","kochkor"]).items.find(i=>i.id==="yurt").place,"karakol");
});

test("Ten-day reference trip uses the same activities, accommodation and food in both modes", () => {
  const ids = ["bishkek","alaarcha","sonkol","naryn","kel-suu","issyk","karakol","altyn-arashan","bishkek"];
  const input = {start:"2027-06-26", end:"2027-07-05", stopNights:[0,1,2,2,1,0,2,1,0]};
  const q = estimate(input, 2_000_000, ids);
  assert.deepEqual([q.days, q.nights, q.roadKm, q.rent, q.fuel], [10, 9, 2000, 1400, 457.14]);
  assert.deepEqual([q.lodging, q.meals, q.activities, q.tickets], [1080, 1000, 580, 0]);
  assert.deepEqual(Object.fromEntries(q.items.filter(item=>item.enabled).map(item=>[item.id,item.amount])),
    {permit:180, horse:200, "uaz-night":200});
  assert.deepEqual([q.self, q.deposit, q.budget, q.guided, q.delta, q.netDelta],
    [4517.14, 700, 5217.14, 5817.14, 600, 1300]);
  assert.deepEqual(estimate({...input, mode:"guided", currency:"KGS"}, 2_000_000, ids), q);
});

test("Inclusive calendar dates, leap days, explicit days and assigned nights have a clear precedence", () => {
  assert.deepEqual([estimate().days, estimate().lodging, estimate().meals], [1, 0, 100]);
  assert.equal(estimate({start:"2028-02-28", end:"2028-03-01", days:8}).days, 3);
  assert.equal(estimate({start:"2027-12-31", end:"2028-01-01"}).nights, 1);
  assert.equal(estimate({start:"2028-02-29", end:"2028-02-29"}).days, 1);
  assert.equal(estimate({start:"2027-06-02", days:4, stopNights:[1,1]}).nights, 3);
  assert.equal(estimate({stopNights:[1,2]}).days, 4);
  assert.equal(estimate({stopNights:[364,0]}).days, 365);
});

test("Reject invalid dates, counts, money, distance overrides, private fields and malformed service choices", () => {
  for (const input of [
    null, [], "{}", {start:"2027-02-29"}, {start:"2027-2-01"}, {start:"2027-04-31"},
    {end:"2027-01-01"}, {start:"2027-01-02",end:"2027-01-01"}, {start:"2028-01-01",end:"2028-12-31"},
    {daysByNights:1}, {daysByNights:true,days:2}, {daysByNights:true,stopNights:[364,1]},
    {daysByNights:true,start:"2028-01-01",end:"2028-01-06"},
    {days:0}, {days:366}, {days:2.5}, {days:2,stopNights:[1,1]}, {stopNights:[0]},
    {stopNights:[0,-1]}, {stopNights:[0,1.2]}, {stopNights:[364,1]}, {stopNights:Array(2)},
    {mode:"admin"}, {currency:"EUR"}, {lodging:1}, {food:"true"}, {foodCount:5}, {stayCount:0},
    {travelers:-1},{travelers:0},{travelers:101},{travelers:"2"},{travelers:1.5},{travelers:null},
    {travelers:2,foodCount:3},{travelers:6,stayCount:7},{travelers:1,activities:{horse:{count:2}}},
    {secondDriver:0},{guidedCars:1},{autoNights:1},{autoNights:true,stopNights:[1,0]},
    {autoNights:true,viaNights:[[0,"123",1]]},{viaNights:[[1,"town",1]]},{viaNights:[[0,"123",-1]]},
    {viaNights:[[0,"123",1],[0,"123",1]]},{viaNights:[[0,"123",364]],stopNights:[0,1]},
    {viaNights:[[0,"town",1,"forged"]]},{viaNights:[[0,"<invalid>",2]]},{days:2,viaNights:[[0,"town",2]]},
    {room:NaN}, {meal:Infinity}, {room:1.111}, {daily:-1}, {car:"custom"}, {car:"custom", daily:0},
    {car:"__proto__"}, {limit:-100}, {delivery:"10"}, {pickupKm:0.0001}, {returnKm:1_000_001},
    {rates:defaultRates}, {profit:1}, {meters:5}, {guided:0}, {arashan:"jeep"}, {activities:[]},
    {activities:{horse:{price:1}}}, {activities:{horse:{count:0}}}, {activities:{horse:{count:5}}},
    {activities:{yurt:{place:"bad value"}}}, {activities:{constructor:{enabled:true}}},
    JSON.parse('{"activities":{"__proto__":{"enabled":true}}}'),
  ]) assert.equal(validBudget(input, city), false, JSON.stringify(input));
  assert.throws(()=>estimate({days:1, stopNights:[1,0]}), RangeError);
  assert.throws(()=>estimate({}, 1, city, {...defaultRates, fx:0}), RangeError);
});

test("Rental charges and guide transfers use distinct mileage bases and actual road precision", () => {
  const input = {days:3, car:"custom", daily:75.25, insurance:3.25, delivery:25,
    limit:70, excess:0.50, pickupKm:40, returnKm:90, detourKm:7.655, lodging:false, food:false};
  const q = estimate(input, 212345);
  assert.deepEqual([q.roadKm, q.driveKm, q.guidedKm, q.excessKm], [212.345, 220, 350, 10]);
  assert.deepEqual([q.rent, q.insurance, q.delivery, q.excess, q.fuel], [225.75, 9.75, 25, 5, 50.29]);
  assert.deepEqual([q.self, q.budget, q.guided, q.delta, q.netDelta], [315.79, 1015.79, 890, -125.79, 574.21]);
  assert.equal(estimate({...input, limit:0}, 212345).excess, 0);
  assert.equal(estimate({...input, limit:100}, 212345).excess, 0);
  assert.equal(estimate({car:"sedan",days:2}).rent, 120);
  assert.equal(estimate({car:"crossover",days:2}).rent, 200);
  assert.equal(estimate({car:"custom",daily:350,food:false}).netDelta, -80);
  assert.equal(estimate({}, 0, city, {...defaultRates, deposit:130}).delta, 0);
});

test("Missing roads cannot become a zero-distance quote, but a measured shared car park can", () => {
  for (const meters of [null, -1, NaN, Infinity]) {
    const q = estimate({days:2,detourKm:80,pickupKm:10}, meters);
    for (const field of ["roadKm","driveKm","guidedKm","excess","excessKm","fuel","self","budget","guided","delta","netDelta"]) {
      assert.equal(q[field], null, field);
    }
    assert.equal(q.rent, 280);
  }
  assert.equal(estimate({},0).self, 240);
});

test("UAZ is charged once, exclusively with horse and walk alternatives, according to the matching stop's night", () => {
  const ids = ["karakol","altyn-arashan","karakol"];
  const q = {stopNights:[0,1,0], activities:{"arashan-horse":{enabled:true,count:3}, "uaz-day":{enabled:true}}};
  assert.equal(estimate(q, 40000, ids).activities, 200);
  assert.equal(estimate({...q, stopNights:[0,0,1]}, 40000, ids).activities, 100);
  assert.equal(estimate({...q, arashan:"horse"}, 40000, ids).activities, 300);
  assert.equal(estimate({...q, arashan:"walk"}, 40000, ids).activities, 0);
  for (const arashan of ["uaz","horse","walk"]) {
    const result = estimate({...q, arashan}, 40000, ids);
    assert.equal(result.driveKm, 40);
    assert.equal(result.items.filter(a=>a.enabled).length, arashan==="walk"?0:1);
  }
});

test("Repeated visits and overlapping locations never duplicate permits, activities or charges", () => {
  const ids = ["kel-suu","enilchek","kel-suu","sonkol","kochkor","karakol","chong-kemin","bokonbaevo"];
  const input = {activities:{permit:{count:3}, horse:{count:2}, felt:{place:"karakol",enabled:true,count:4},
    yurt:{enabled:true}, "kok-boru":{enabled:true}, eagle:{enabled:true}}};
  const q = estimate(input, 500000, ids);
  assert.equal(q.activities, 135+100+50+100+200+100);
  assert.equal(q.items.filter(item=>item.id==="permit").length, 1);
  assert.deepEqual(q.items.find(item=>item.id==="permit").places, ["kel-suu","enilchek"]);
  const felt = q.items.find(item=>item.id==="felt");
  assert.deepEqual([felt.count,felt.amount,felt.place], [1,50,"karakol"]);
  const edited = estimate(input, 500000, ["bishkek","kochkor"]);
  assert.deepEqual(edited.items.map(item=>item.place), ["kochkor"]);
  assert.deepEqual(edited.rates.activities.map(item=>item.places), [["kochkor"]]);
  assert.equal(edited.activities, 50);
  assert.equal(estimate(input, 500000, city).activities, 0);
  assert.deepEqual(estimate(input, 500000, ids), q);
  assert.equal(estimate({activities:{permit:{enabled:false}}}, 10000, ["naryn","kel-suu"]).activities, 0);
});

test("Reprice saved choices, including added or deleted services, without exposing private rates", () => {
  const input = {days:2, stayCount:2, foodCount:3, room:19.95, meal:10.20, ticket:11.11, entry:7.77,
    activities:{museum:{enabled:true,count:3}, retired:{enabled:true,count:1}}};
  const rates = structuredClone(defaultRates);
  Object.assign(rates, {version:"updated", fx:100, perKm:10, guide:210, guideStay:90, profit:500, reserve:99, commission:7});
  rates.cars.suv = 42;
  const museum = {kind:"ticket",id:"museum",unit:"person",places:["burana","osh"],price:2.75,
    selected:false,label:{ru:"Музей",en:"Museum"}};
  rates.activities.push(museum, {...museum,id:"vehicle",unit:"group",price:10,selected:true});
  const q = estimate(input, 1000, city, rates);
  assert.deepEqual([q.lodging,q.meals,q.tickets,q.activities], [39.90,61.20,70.46,0]);
  assert.deepEqual([q.self,q.guided,q.rates.version], [255.66,771.66,"updated"]);
  assert.doesNotMatch(JSON.stringify(q), /"(guide|guideStay|profit|reserve|commission|retired|osh)"/);
  rates.activities = rates.activities.filter(item=>item.id!=="museum");
  assert.equal(estimate(input, 1000, city, rates).tickets, 62.21);
  rates.activities[0].places.push("burana");
  rates.activities[0].price = 55;
  assert.equal(estimate(input, 1000, city, rates).activities, 220);
  assert.equal(estimate({...input,lodging:false,food:false}, 1000, city, rates).meals, 0);
});

test("the optional eagle show is quoted only once with or without a village stop",()=>{
  for(const ids of [["bishkek","eagle-hunting"],["bokonbaevo","eagle-hunting","bokonbaevo"]]){
    const base=estimate({},10000,ids);
    const enabled=estimate({activities:{eagle:{enabled:true}}},10000,ids);
    assert.equal(base.activities,0);
    assert.equal(enabled.items.filter(item=>item.id==="eagle").length,1);
    assert.equal(enabled.activities,100);
  }
});
