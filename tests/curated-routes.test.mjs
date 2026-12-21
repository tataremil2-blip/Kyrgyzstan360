import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import test from "node:test";
import {Children, createElement, isValidElement} from "react";
import {renderToStaticMarkup} from "react-dom/server";
import ts from "typescript";

const load = createRequire(import.meta.url);
const tours = load("../lib/trip-pdf/tour-routes.json");
const presets = load("../lib/travel/guest-routes.json");
const offers = load("../lib/travel/tour-offers.json");
const catalog = load("../lib/trip-pdf/catalog.json");
const emil = load("../lib/travel/emil.json");
const points = {...catalog.points, ...catalog.tourOnly};
const fileName = "app/[lang]/map/ReadyTours.tsx";
const code = ts.transpileModule(readFileSync(fileName, "utf8"), {
  fileName, compilerOptions: {target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true},
}).outputText;
const modules = {
  "./tours.css": {},
  "./MapSheet": ({children}) => children,
  "./MapDock": {routesTitle: {ru: "Готовые маршруты", en: "Curated routes"}},
};
const out = {};
new Function("exports", "require", code)(out, key => modules[key] ?? load(key.replace(/^@\//, "../")));
const ReadyTours = out.default;
const loop = tours.find(tour => tour.id === "highland-loop");
const original = "bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek".split(",");
const expanded = "bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,naryn,tosor-pass,tosor,kadji-sai,karakol,altyn-arashan,karakol,bishkek".split(",");

function checkStays(html, days) {
  const links = Array.from(html.matchAll(/<a class="km-stay-link"[^>]+>/g), match => match[0]);
  const stays = days.filter(day => day.booking);
  assert.equal(links.length, stays.length);
  for (const [i, link] of links.entries()) {
    const href = link.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&");
    assert.equal(href, stays[i].booking);
    assert.equal(new URL(href).origin, "https://www.booking.com");
    assert.match(link, /target="_blank" rel="noopener noreferrer"/);
  }
}

test("Overnight searches follow the camp and village named by the programme", () => {
  const destination = (id, day) => new URL(tours.find(tour => tour.id === id).days[day - 1].booking).searchParams.get("ss");
  assert.deepEqual([1, 2, 3, 4, 5].map(day => destination("individual", day)), [
    "Song-Kul Lake, Kyrgyzstan", "Kok-Kiya, Kel-Suu, Kyrgyzstan",
    "Naryn, Kyrgyzstan", "Tosor, Kyrgyzstan", "Karakol, Kyrgyzstan",
  ]);
  assert.equal(tours.find(tour => tour.id === "individual").days[5].booking, undefined);
  assert.equal(destination("winter-freeride", 5), "Jyrgalan, Kyrgyzstan");
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(day => destination("group", day)), [
    "Song-Kul Lake, Kyrgyzstan", "Tash Rabat, Kyrgyzstan", "Kok-Kiya, Kel-Suu, Kyrgyzstan",
    "Naryn, Kyrgyzstan", "Tosor, Kyrgyzstan", "Karakol, Kyrgyzstan",
  ]);
  assert.equal(tours.find(tour => tour.id === "group").days.length, 7);
});

for (const lang of ["ru", "en"]) {
  test(lang + " shows optional nights only for the two exact loops, preserving the traveller's stops", () => {
    const render = ids => renderToStaticMarkup(createElement(out.TripPlanning, {ids, lang, name:id=>points[id][lang]}));
    assert.equal(render([]), "");
    assert.equal(render(["bishkek"]), "");
    const unrelated = render(["bishkek", "burana"]);
    assert.match(unrelated, lang === "ru" ? /грунтовым.*200 км/ : /unpaved.*200 km/);
    assert.doesNotMatch(unrelated, /km-stays/);
    assert.doesNotMatch(render(original.slice(0, -1)), /km-stays/);
    assert.doesNotMatch(render(expanded.slice().reverse()), /km-stays/);
    const loop = load("../lib/travel/self-drive-loop.json");
    assert.equal(loop.days.filter(day => day.booking).length, 7);
    assert.ok(!loop.days[7].booking);
    for (const ids of [original, expanded]) {
      const html = render(Object.freeze([...ids]));
      assert.match(html, /<details class="km-stays"><summary>/);
      assert.ok(html.includes(lang === "ru" ? "Где ночевать · 8 дней" : "Where to stay · 8 days"));
      assert.equal(html.includes(lang === "ru" ? "Предлагаем добавить" : "We suggest adding"), ids === original);
      assert.equal((html.match(/<li>/g) ?? []).length, 8);
      assert.ok(html.includes(`href="/${lang}/tours/highland-loop"`));
      for (const [i, day] of loop.days.entries()) {
        const route = i === 3 ? day.title[lang] : day.ids.map(id=>points[id][lang]).join(" → ")
          .replaceAll("Кажы-Сай", "Каджи-Сай").replaceAll("Кель-Суу", "Кёль-Суу");
        assert.ok(html.includes(route), route);
      }
      checkStays(html, loop.days);
    }
  });
}

function elements(tree, type) {
  const result = [];
  Children.forEach(tree, child => {
    if (!isValidElement(child)) return;
    if (child.type === type) result.push(child);
    else result.push(...elements(child.props.children, type));
  });
  return result;
}

for (const lang of ["ru", "en"]) for (const member of [false, true]) {
  const label = lang + (member ? " member" : " guest");
  const props = {lang, day: -1, name: id => points[id][lang]};
  if (member) Object.assign(props, {guidebook: {published:catalog.guides,emil}, pdf: createElement("button", null, "Export PDF")});

  test(label + " starts with closed summer, winter and self-drive groups in that order", () => {
    const selected = [];
    const menu = ReadyTours({...props, choose: id => selected.push(id), applyPreset: p => selected.push(p.id)});
    const groups = elements(menu, "details");
    const headings = lang === "ru"
      ? ["Летние туры", "Зимние туры", "Рекомендуем для самостоятельной поездки"]
      : ["Summer tours", "Winter tours", "Our self-drive picks"];
    if(member) headings.push(...(lang==="ru"?["Маршруты из гайдбука","Маршруты Эмиля"]:["Guidebook routes","Emil’s routes"]));
    assert.equal(groups.length, headings.length);
    const routes = groups.map((group, i) => {
      assert.ok(group.props.className.split(" ").includes("ready-tours-group"));
      assert.ok(!group.props.open);
      const [summary] = Children.toArray(group.props.children);
      assert.equal(summary.type, "summary");
      assert.equal(renderToStaticMarkup(summary.props.children), "<h3>" + headings[i] + "</h3>");
      for (const button of elements(group, "button")) button.props.onClick();
      return selected.splice(0);
    });
    assert.deepEqual(routes[0], ["individual", "group", "highland-loop"]);
    assert.deepEqual(routes[1], [
      "ski-weekend-bishkek", "ski-weekend-almaty", "kel-suu-winter-expedition",
      "enilchek-winter-expedition", "winter-freeride",
    ]);
    assert.deepEqual(routes[2], ["issyk-north", "alay"]);
    if(member){
      assert.deepEqual(routes[3],catalog.guides.map(g=>g.id));
      assert.deepEqual(routes[4],emil.map(g=>g.id));
    }
  });

  test(label + " ends only the summer list with the 12- and 25-day itineraries in new tabs", () => {
    const menu = ReadyTours(props);
    const [summer] = elements(menu, "details");
    const programs = [
      ["osh-to-bishkek", 12, lang === "ru" ? "Из Оша в Бишкек" : "Osh to Bishkek"],
      ["central-asia-25-days", 25, lang === "ru" ? "Центральная Азия · 4 страны" : "Central Asia · 4 countries"],
    ];
    const links = Children.toArray(summer.props.children).slice(-programs.length);
    for (const [i, [slug, days, title]] of programs.entries()) {
      const link = links[i];
      const href = `/${lang}/tours/${slug}#program`;
      assert.equal(link.type, "a");
      assert.equal(link.props.href, href);
      assert.equal(elements(menu, "a").filter(a => a.props.href === href).length, 1);
      assert.equal(link.props.target, "_blank");
      assert.equal(link.props.rel, "noopener noreferrer");
      const html = renderToStaticMarkup(link);
      assert.ok(html.includes(title));
      assert.ok(html.includes(days + (lang === "ru" ? " дней" : " days")));
      assert.ok(html.includes(lang === "ru" ? "в новой вкладке" : "in a new tab"));
    }
  });

  test(label + " shows every tour before the two editable recommendations", () => {
    const selected = [];
    const menu = ReadyTours({...props, choose: id => selected.push(id), applyPreset: p => selected.push(p.id)});
    const controls = elements(menu, "button");
    const rows = controls.filter(b => b.props.className?.split(" ").includes("ready-tour-row"));
    const memberIds=member?[...catalog.guides,...emil].map(g=>g.id):[];
    assert.equal(rows.length, tours.length + 2 + memberIds.length);
    assert.equal(new Set(rows.map(b => renderToStaticMarkup(b.props.children))).size, rows.length);
    for (const row of rows) row.props.onClick();
    assert.deepEqual(selected.slice(0, tours.length).sort(), tours.map(t => t.id).sort());
    assert.deepEqual(selected.slice(tours.length), ["issyk-north", "alay", ...memberIds]);
    const recommendations = rows.filter(b => b.props.className.split(" ").includes("km-choice"));
    assert.deepEqual(recommendations, rows.slice(tours.length,tours.length+2));
    for (const [i, row] of recommendations.entries()) {
      const preset = presets.find(p => p.id === selected[tours.length + i]);
      assert.ok(renderToStaticMarkup(row).includes(preset[lang]));
    }
    assert.equal(controls.filter(b=>b.props["aria-haspopup"]==="dialog").length,0);
    if(!member) for(const g of catalog.guides) assert.ok(!renderToStaticMarkup(menu).includes(g[lang]));
  });

  if(member) test(label+" opens each guide in the map panel, with a separate show action and costs PDF",()=>{
    for(const route of [...catalog.guides,...emil]){
      const actions=[];
      const guidebook={...props.guidebook,preview:{route,programme:createElement("p",null,route.days[0][lang]),show:()=>actions.push("map")}};
      const panel=ReadyTours({...props,guidebook,choose:id=>actions.push(id),pdf:createElement("button",{onClick:()=>actions.push("pdf")},"PDF")});
      const html=renderToStaticMarkup(panel);
      assert.ok(html.includes(route[lang]));
      assert.ok(html.includes(lang==="ru"?"Показать на карте":"Show on map"));
      assert.doesNotMatch(html,/dialog|<select/);
      if (catalog.guides.includes(route) && route.days.length===3) {
        const links = elements(panel, "a").map(a=>a.props.href);
        assert.ok(links.includes("/"+lang+"/plan-your-trip?bookRoute="+route.id));
        assert.ok(links.some(url => url.startsWith("https://wa.me/") && decodeURIComponent(url).includes(route[lang])));
      } else assert.doesNotMatch(html,/plan-your-trip/);
      assert.deepEqual(actions,[]);
      const [back,,show,pdf]=elements(panel,"button");
      pdf.props.onClick();
      show.props.onClick();
      back.props.onClick();
      assert.deepEqual(actions,["pdf","map",""]);
    }
  });

  test(label + " embeds lodging in the selected days of the ten-day tour", () => {
    for (const day of [-1, 0, 4, 7, 8, 9]) {
      const html = renderToStaticMarkup(createElement(ReadyTours, {...props, tour:loop, day}));
      assert.doesNotMatch(html, /km-stays/);
      assert.equal((html.match(/km-road-tip/g) ?? []).length, 1);
      assert.equal((html.match(/200 (км|km)/g) ?? []).length, 1);
      checkStays(html, day < 0 ? loop.days : [loop.days[day]]);
    }
  });

  test(label + " shows accommodation searches for every overnight, excluding the final arrival", () => {
    for (const tour of tours) {
      const html = renderToStaticMarkup(createElement(ReadyTours, {...props, tour}));
      checkStays(html, tour.days);
      assert.ok(!tour.days.at(-1).booking, tour.id);
      for (const day of tour.days.slice(0, -1)) {
        const url = new URL(day.booking);
        assert.equal(url.pathname, "/searchresults.html");
        assert.match(url.searchParams.get("ss"), /^.+, Kyrgyzstan$/);
        assert.ok(html.includes(day.overnight[lang]), tour.id);
      }
    }
  });

  test(label + " links each tour to its own programme and booking form", () => {
    for (const tour of tours) {
      const html = renderToStaticMarkup(createElement(ReadyTours, {...props, tour}));
      const links = Array.from(html.matchAll(/href="([^"]+)"/g), m => m[1].replaceAll("&amp;", "&"));
      const path = tour.id === "winter-freeride" ? "/winter-freeride" : "/tours/" + tour.id;
      assert.ok(links.includes("/" + lang + path), tour.id);
      const book = links.find(link => link.startsWith("/" + lang + "/plan-your-trip?"));
      assert.ok(book, tour.id);
      const query = new URL(book, "https://example.invalid").searchParams;
      assert.equal(query.get("trip"), tour.title[lang]);
      assert.equal(query.get("duration"), String(tour.days.length));
      assert.equal(query.get("source"), offers[tour.id][lang].source ?? null);
      if (tour.id === "group") {
        assert.ok(html.includes(offers.group[lang].amount));
        assert.ok(html.includes(offers.group[lang].unit));
      }
      assert.equal(html.includes("Export PDF"), member);
    }
  });
}
