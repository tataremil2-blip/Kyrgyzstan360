import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import ts from "typescript";
import * as filters from "../lib/travel/place-categories.mjs";
import {createPlaceSearch} from "../lib/travel/place-search.mjs";

function load(file, mocks = {}) {
  const url = new URL("../" + file, import.meta.url);
  const local = createRequire(url), exports = {};
  const code = ts.transpileModule(readFileSync(url, "utf8"), {
    fileName: file, compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
      esModuleInterop: true, jsx: ts.JsxEmit.ReactJSX},
  }).outputText;
  new Function("exports", "require", code)(exports, key => mocks[key] ?? local(key));
  return exports;
}
const require = createRequire(import.meta.url);
const {points} = require("../lib/trip-pdf/catalog.json");
const details = require("../lib/travel/place-details.json");
const {guestPoints} = load("lib/travel/map-intent.ts");
const {filterPlaces, categoryOptions} = filters;
const all = Object.keys(points), guest = Object.keys(guestPoints);

test("every catalogue point belongs to one multilingual group, including cards without an explicit kind", () => {
  const options = categoryOptions(all, "all", details);
  const groups = options.flatMap(option => {
    assert.ok(option.en && option.ru && option.it && option.fr && option.count > 0);
    const members = filterPlaces(all, option.id, details);
    assert.equal(members.length, option.count);
    return members;
  });
  assert.deepEqual(groups.sort(), [...all].sort());
  assert.deepEqual(filterPlaces(["taldyk-pass", "issyk", "dolon-pass"], "passes", details), ["taldyk-pass", "dolon-pass"]);
  assert.deepEqual(filterPlaces(all, "bars", details).sort(), [...require("../lib/travel/bishkek.json").bars].sort());
});

test("members can search the Issyk-Kul camps, Kara-Koo and the Naryn viewpoint without opening them to guests", () => {
  const search = createPlaceSearch(points);
  const guestSearch = createPlaceSearch(guestPoints);
  const pins = [
    ["issyk-kul-south-camp", 42.262716165154764, 76.65043694117423, "camping"],
    ["kara-koo-pass", 41.526141119238865, 74.71015059400573, "passes"],
    ["naryn-region-panorama", 41.51157755323497, 74.72237694623294, "mountains"],
    ["issyk-kul-north-camp", 42.595539732806515, 76.88575265729942, "camping"],
  ];
  for (const [id, lat, lng, category] of pins) {
    assert.deepEqual([points[id].lat, points[id].lng], [lat, lng]);
    assert.ok(filterPlaces(all, category, details).includes(id));
    assert.ok(!guest.includes(id));
    for (const name of [points[id].ru, points[id].en, points[id].fr]) {
      assert.equal(search(name)[0], id);
      assert.deepEqual(guestSearch(name), []);
    }
  }
  for (const query of ["кемпинг", "кэмпинг", "camping"]) {
    assert.deepEqual(filterPlaces(search(query), "camping", details), [pins[0][0], pins[3][0], "toktogul-camp"]);
    assert.deepEqual(filterPlaces(guestSearch(query), "camping"), ["toktogul-camp"]);
  }
  assert.equal(categoryOptions(guest, "all").find(option => option.id === "camping").count, 1);
  assert.equal(search("кара коо")[0], "kara-koo-pass");
});

test("Chon-Ak-Suu is an independent searchable stop at the guide's pin on both maps", () => {
  const id = "chon-ak-suu-gorge";
  const {guestStops, mapIntent} = load("lib/travel/map-intent.ts");
  for (const [catalogue, kinds] of [[guestPoints, undefined], [points, details]]) {
    assert.deepEqual([catalogue[id].lat, catalogue[id].lng], [42.756339641271055, 77.47497744340902]);
    const search = createPlaceSearch(catalogue);
    for (const name of ["Чон Ак Суу", "Чоң-Ак-Суу", "Чон Аксу", "Chong Ak Suu", "Chon-Ak-Suu Gorge"]) {
      assert.deepEqual(filterPlaces(search(name), "mountains", kinds), [id]);
    }
  }
  assert.equal(mapIntent("place=" + id), "place=" + id);
  assert.ok(guestStops(["karakol", id, "cholpon-ata"]));
  assert.notDeepEqual(points[id], points["grigorievskoe-gorge"]);
});

test("both catalogues let travellers choose each town and each reservoir pin independently", () => {
  const {guestStops, mapIntent} = load("lib/travel/map-intent.ts");
  const pins = [
    ["cholpon-ata", "towns", 42.6417055, 77.0665164],
    ["karakol", "towns", 42.4917441, 78.396857],
    ["kazarman", "towns", 41.40452, 74.02828],
    ["toktogul-viewpoint", "mountains", 41.74323564088364, 72.91084598867252],
    ["toktogul-camp", "camping", 41.78040919123819, 72.97362429163125],
  ];
  for (const [catalogue, kinds] of [[guestPoints, undefined], [points, details]]) {
    const find = createPlaceSearch(catalogue);
    for (const [id, category, lat, lng] of pins) {
      assert.deepEqual([catalogue[id].lat, catalogue[id].lng], [lat, lng]);
      for (const name of [catalogue[id].ru, catalogue[id].en]) {
        const result = filterPlaces(find(name), category, kinds);
        assert.deepEqual(result, [id]);
      }
      assert.equal(mapIntent("place=" + id), "place=" + id);
      assert.ok(guestStops(["bishkek", id]));
    }
    assert.equal(find("чолпон ата")[0], "cholpon-ata");
    assert.equal(find("каракол")[0], "karakol");
    for (const name of ["Токтогульское водохранилище", "Тогтогул", "Toktogul Reservoir"]) {
      assert.deepEqual(find(name), ["toktogul-viewpoint", "toktogul-camp"]);
    }
  }
});

test("border posts and Kok-Kyya lookout are searchable only in the member catalogue", () => {
  const memberSearch = createPlaceSearch(points), guestSearch = createPlaceSearch(guestPoints);
  const post = "sary-jaz-border-post", kaindy = "kaindy-border-post", lookout = "kok-kiya-river-viewpoint";
  const {guestStops, mapIntent, tourPins} = load("lib/travel/map-intent.ts");
  for (const [id, lat, lng, category] of [
    [post, 42.24660233082187, 79.11794958224762, "transport"],
    [lookout, 40.87449444880342, 76.50998226044263, "mountains"],
    [kaindy, 41.06940314121288, 76.44935943154456, "transport"],
  ]) {
    assert.deepEqual([points[id].lat, points[id].lng], [lat, lng]);
    assert.ok(filterPlaces(all, category, details).includes(id));
    assert.ok(!guest.includes(id) && !Object.hasOwn(tourPins, id));
    assert.equal(guestStops(["bishkek", id]), false);
    assert.equal(mapIntent("place=" + id), "place=" + id);
    for (const name of [points[id].ru, points[id].en]) {
      assert.equal(memberSearch(name)[0], id);
      assert.deepEqual(guestSearch(name), []);
    }
  }
  assert.deepEqual(memberSearch("погран застава"), [post, kaindy]);
  assert.deepEqual(memberSearch("пограничная застава Каинды"), [kaindy]);
  assert.deepEqual(memberSearch("Kok Kiya River"), [lookout]);
  assert.deepEqual(guestSearch("Каинды"), ["kaindy"]);
});

test("Kok-Moynok Canyons are a separate nature stop for members only", () => {
  const id = "kok-moynok-canyons";
  const {guestStops, mapIntent, tourPins} = load("lib/travel/map-intent.ts");
  const find = createPlaceSearch(points), publicFind = createPlaceSearch(guestPoints);
  assert.deepEqual([points[id].lat, points[id].lng], [42.508701419430196, 75.82236772166065]);
  assert.ok(filterPlaces(all, "mountains", details).includes(id));
  for (const name of ["Каньоны Кок-Мойнок", "кок мойнок", "Көк-Мойнок", "Kok-Moynok Canyons", "Kok Moinok"]) {
    assert.deepEqual(find(name), [id]);
    assert.deepEqual(publicFind(name), []);
  }
  assert.ok(!guest.includes(id) && !Object.hasOwn(tourPins,id));
  assert.equal(guestStops(["bishkek",id]), false);
  assert.equal(mapIntent("place=" + id), "place=" + id);
  assert.equal(mapIntent("stops=bishkek," + id), "");
});

test("guest counts and membership use only the open locations and agree with the full catalogue", () => {
  const summaries = require("../lib/travel/place-summaries.json");
  for (const id of guest) {
    assert.deepEqual(guestPoints[id], points[id]);
    assert.ok(Number.isFinite(points[id].lat) && Number.isFinite(points[id].lng), id);
    for (const lang of ["en", "ru"]) {
      assert.ok(points[id][lang] && summaries[id][lang], id);
    }
  }
  assert.deepEqual(filterPlaces(guest, "ski").sort(), ["ala-too-resort", "chunkurchak-ski-base", "kashka-suu-ski-base"]);
  const options = categoryOptions(guest, "all");
  assert.deepEqual(options, categoryOptions(guest, "all", details));
  assert.equal(options.reduce((n, option) => n + option.count, 0), guest.length);
  for (const {id} of options) {
    assert.deepEqual(filterPlaces(guest, id), filterPlaces(guest, id, details));
  }
  assert.deepEqual(filterPlaces(guest, "bars"), []);
  assert.deepEqual(categoryOptions([], "all"), []);
});

test("search, favourites and zero matches keep their order, counts and clear action", () => {
  const search = createPlaceSearch(points);
  const chunkurchak = search("Чункурчак");
  assert.deepEqual(filterPlaces(chunkurchak, "mountains", details), ["supara-chunkurchak"]);
  assert.deepEqual(filterPlaces(chunkurchak, "ski", details), ["chunkurchak-ski-base"]);
  assert.deepEqual(filterPlaces(search("Коль Тор"), "lakes", details), ["kol-tor-naryn", "kol-tor-kegeti"]);
  assert.deepEqual(filterPlaces(search("Jeti Oguz"), "mountains", details), ["seven-bulls"]);
  const favourites = ["osh", "sonkol", "issyk"];
  assert.deepEqual(filterPlaces(favourites, "lakes", details), ["sonkol", "issyk"]);
  assert.deepEqual(filterPlaces(favourites, "all", details), favourites);
  const options = categoryOptions(search("Jeti Oguz"), "lakes", details);
  assert.deepEqual(options.map(item => [item.id, item.count]), [["lakes", 0], ["mountains", 1]]);
});

test("all open markers can be found by name in either language without categories", () => {
  const search = createPlaceSearch(guestPoints);
  for (const id of guest) for (const lang of ["ru", "en"]) {
    assert.ok(search(guestPoints[id][lang]).includes(id), id);
  }
  assert.deepEqual(search("no-name-bar"), []);
});

test("Bokonbaevo and the eagle demonstration can be found and selected separately in both maps",()=>{
  const {guestStops,mapIntent}=load("lib/travel/map-intent.ts");
  const town="bokonbaevo",show="eagle-hunting";
  for(const [catalogue,kinds] of [[points,details],[guestPoints,undefined]]){
    const search=createPlaceSearch(catalogue);
    for(const name of ["Боконбаево","Бөкөнбаев","Bokonbayevo","Bokonbaevo"])assert.deepEqual(search(name),[town]);
    for(const name of ["Охота с орлами","Охота с беркутом","Беркутчи","Eagle hunting","Chasse à l’aigle","Caccia con l’aquila"])assert.deepEqual(search(name),[show]);
    assert.deepEqual(filterPlaces([town,show],"towns",kinds),[town]);
    assert.deepEqual(filterPlaces([town,show],"culture",kinds),[show]);
    assert.deepEqual([catalogue[show].lat,catalogue[show].lng],[42.11606036709163,76.9595615918987]);
    assert.deepEqual([catalogue[town].lat,catalogue[town].lng],[42.1137908,76.9979291]);
    for(const id of [town,show])assert.equal(mapIntent("place="+id),"place="+id);
    assert.ok(guestStops([town,show]));
  }
});
