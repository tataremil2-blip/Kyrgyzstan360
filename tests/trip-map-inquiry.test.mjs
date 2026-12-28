import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import {stopLimit} from "../lib/travel/route-stops.mjs";

function load(fileName, mocks = {}) {
  const file = new URL("../" + fileName, import.meta.url);
  const require = createRequire(file);
  const { outputText } = ts.transpileModule(readFileSync(file, "utf8"), {
    fileName, compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  });
  const exports = {};
  new Function("exports", "require", outputText)(exports, key => {
    if (fileName === "lib/travel-guides.ts" && /^\.\/guide-[a-z0-9-]+$/.test(key)) {
      return load("lib/" + key.slice(2) + ".ts");
    }
    return mocks[key] ?? require(key);
  });
  return exports;
}

const tours = createRequire(import.meta.url)("../lib/trip-pdf/tour-routes.json");
const catalog = createRequire(import.meta.url)("../lib/trip-pdf/catalog.json");
const map = load("lib/travel/map-intent.ts");
const guides = load("lib/travel-guides.ts");
const { validateLead } = load("lib/email-leads/validation.ts");
const schedule = load("lib/trip-budget/schedule.ts");
const examples = load("lib/road-trip-examples.ts", {
  "./trip-budget/schedule": schedule,
  "./trip-budget/engine": load("lib/trip-budget/engine.ts"),
  "./trip-budget/default-rates": load("lib/trip-budget/default-rates.ts"),
});

test("Private loop uses all six days, five stays and no jeep mileage for the lake walk", () => {
  const { days } = tours.find(tour => tour.id === "individual");
  const bill = examples.privateTourExample(days);
  assert.deepEqual(Array.from(bill.dayKm), [318, 257, 142, 209, 183, 430]);
  assert.deepEqual(Array.from(bill.dayKm), days.map(day => day.km));
  assert.equal(bill.km, 1539);
  const ids = map.publicTourStops("individual", -1);
  const input = schedule.tourBudgetDefaults("individual", ids, days);
  assert.equal(input.travelers, 2);
  assert.equal(input.activities.horse.enabled, false);
  assert.deepEqual(Array.from(ids.filter((_, i) => input.stopNights[i])), ["sonkol", "kok-kiya", "naryn", "tosor", "karakol"]);
  assert.deepEqual(schedule.tourBudgetDefaults("other", ids, days), schedule.scheduleFor(ids, days));
  assert.equal(bill.travelers, 2);
  assert.equal(bill.lodging, 2 * 5 * 30);
  assert.equal(bill.meals, 2 * 6 * 25);
  assert.equal(bill.activities, 2 * 45);
  const common = bill.lodging + bill.meals + bill.activities;
  const cents = amount => Math.round(amount * 100);
  assert.equal(cents(bill.guided), cents(bill.guidedTransport) + cents(common));
  assert.equal(cents(bill.self), cents(bill.rent) + cents(bill.fuel) + cents(common));
  assert.equal(bill.deposit, 700);
  assert.equal(map.accountIntent("tour=individual&tool=budget"), "tour=individual&tool=budget");
});

test("all planner drives use connected public road legs and link to published guides", () => {
  for (const { route, guide } of examples.sampleDrives) {
    assert.equal(map.mapIntent(route.intent), "stops=" + route.ids.join(","));
    assert.ok(guides.findGuide(guide), guide);
    assert.ok(route.legs.every(day => day.seconds > 0 && day.meters > 0));
    assert.equal(route.ids[0], "bishkek");
    assert.equal(route.ids.at(-1), "bishkek");
  }
  const lake = examples.lakeDrive;
  assert.equal(guides.findGuide("kyrgyzstan-self-drive-or-guided").map, "/map?" + lake.intent);
  assert.equal(lake.legs.length, 5);
  assert.equal(Math.round(lake.meters / 1000), 860);
  for (const lang of ["ru", "en"]) {
    const next = lake.intent + "&tool=budget";
    assert.equal(map.accountPath(lang, next), "/" + lang + "/my-travel?next=" + encodeURIComponent(next));
  }
});

test('each localised driving day has matching advice and overnight stops on the five-day trip', () => {
  assert.deepEqual(Array.from(examples.sampleDrives, item => item.route.legs.length), [1, 2, 5]);
  const lake = examples.sampleDrives.find(item => item.id === 'lake');
  assert.equal(lake.route, examples.lakeDrive);
  assert.deepEqual(Array.from(lake.route.legs, day => day.stops.at(-1)),
    ['cholpon-ata', 'karakol', 'karakol', 'cholpon-ata', 'bishkek']);
  for (const lang of ['en', 'fr', 'it']) {
    for (const item of examples.sampleDrives) {
      const copy = item[lang];
      assert.equal(copy.days.length, item.route.legs.length);
      assert.equal(parseInt(copy.duration, 10), copy.days.length);
      assert.ok(copy.days.every(note => note.trim()));
    }
    assert.match(lake[lang].days[0], /Cholpon-Ata/);
    assert.match(lake[lang].days[1], /Karakol/);
    assert.match(lake[lang].days[3], /Cholpon-Ata/);
    const next = lake.route.intent + '&tool=budget';
    assert.equal(map.accountPath(lang, next), '/' + lang + '/my-travel?next=' + encodeURIComponent(next));
  }
});

test("calculator examples agree with article totals, count people and keep the deposit separate", () => {
  for (const [party, self, guided] of [[2, 1386.63, 2036.63], [4, 1876.63, 2526.63]]) {
    const quote = examples.exampleBudget(party);
    assert.equal(quote.self, self);
    assert.equal(quote.guided, guided);
    assert.equal(quote.lodging, 4 * party * 30);
    assert.equal(quote.meals, 5 * party * 25);
    assert.equal(quote.budget, self + 700);
    assert.ok(!("rates" in quote || "guide" in quote || "guideStay" in quote));
    const article = guides.findGuide("kyrgyzstan-self-drive-or-guided");
    for (const total of [self, guided]) {
      assert.ok(article.en.rows.some(row => row.join(" ").includes(total.toLocaleString("en-US"))));
      assert.ok(article.ru.rows.some(row => row.join(" ").replaceAll(/\s/g, "").includes(String(total).replace(".", ","))));
    }
  }
});
let selection;
const empty = () => null;
const page = load("app/[lang]/plan-your-trip/page.tsx", {
  "@/lib/place-slugs": load("lib/place-slugs.ts"),
  "../rent/rental-copy": load("app/[lang]/rent/rental-copy.ts"),
  "@/lib/travel-guides": guides, "@/lib/trip-pdf/catalog.json": catalog,
  "@/lib/travel/map-intent": map, "@/lib/trip-pdf/tour-routes.json": tours,
  "@/lib/i18n": { isLocale: lang => ["ru", "en", "it", "fr"].includes(lang) }, "@/lib/seo": {},
  "../EmilContact": empty,
  "./TripRequestForm": props => { selection = props; return null; },
  "../MiniGuide": empty, "../SiteMark": empty, "./TripBackLink": empty, "../HomeNavLinks": empty,
  "../Messengers": empty, "../MobileNav": empty, "@/app/LanguageSwitcher": empty,
  "@/app/LocalizedLink": { LocalizedAnchor: empty }, "../phase4-home.css": {},
  "./trip-request.css": {}, "./mobile-overrides.css": {},
}).default;

async function inspect(lang, query) {
  selection = undefined;
  renderToStaticMarkup(await page({ params: Promise.resolve({ lang }), searchParams: Promise.resolve(query) }));
  assert.ok(selection);
  return selection;
}

for (const lang of ['ru', 'en', 'fr', 'it']) {
  test(lang + ' WhatsApp draft uses only the localized public tour title', async () => {
    const Contact = load("app/[lang]/EmilContact.tsx", {
      "next/image": empty, "./emil-contact.module.css": {},
    }).default;
    const tour = tours.find(t => t.id === "ski-weekend-almaty");
    const trip = "private@example.invalid";
    const form = await inspect(lang, { source: tour.id, trip, duration: "3", dates: trip });
    assert.equal(form.directContact.props.subject, tour.title[lang]);
    const html = renderToStaticMarkup(createElement(Contact, form.directContact.props));
    assert.match(html, /data-contact-placement="form"/);
    const url = new URL(html.match(/href="(https:\/\/wa\.me\/[^"]+)"/)[1]);
    assert.equal(url.pathname, "/996557444225");
    assert.deepEqual([...url.searchParams.keys()], ["text"]);
    assert.ok(url.searchParams.get("text").endsWith(tour.title[lang]));
    assert.ok(!url.searchParams.get("text").includes(trip));
    assert.equal((await inspect(lang, { trip })).directContact.props.subject, undefined);
    const rental = await inspect(lang, { from: "/" + lang + "/rent", trip });
    assert.ok(!rental.directContact.props.subject.includes(trip));
  });

  test(lang + ' rentals preserve the selected vehicle or equipment without creating a tour booking', async () => {
    const rental = load("app/[lang]/rent/Rental.tsx", {
      "next/image": empty, "@/app/LocalizedLink": { LocalizedAnchor: "a" },
      "@/lib/trip-budget/default-rates": load("lib/trip-budget/default-rates.ts"),
      "../EmilContact": empty, "../LandingHeader": empty, "./rental-copy": load("app/[lang]/rent/rental-copy.ts"),
      "../phase4-home.css": {}, "../landing.css": {}, "./rental.css": {},
    }).default;
    const html = renderToStaticMarkup(createElement(rental, { lang }));
    for (const id of ['vehicles', 'gear', 'motorcycles', 'request', 'overview', 'budget', 'faq']) {
      assert.ok(html.includes('id="' + id + '"'));
    }
    assert.match(html, /560 USD/);
    assert.match(html, /700 USD/);
    if (lang === 'ru') assert.match(html, /<h1>Аренда внедорожников 4×4 в Бишкеке<\/h1>/);
    for (const href of ['/guides/kyrgyzstan-motorcycle-rental', '/guides/kyrgyzstan-car-rental',
      '/guides/kyrgyzstan-4x4-routes', '/trip-calculator', '/road-trip-planner', '/tours/individual', '/tours/group']) {
      assert.ok(html.includes('href="' + href + '"'));
    }
    const links = Array.from(html.matchAll(/href="(\/plan-your-trip\?[^"]+)"/g), m =>
      new URL(m[1].replaceAll('&amp;', '&'), 'https://example.invalid'));
    assert.equal(links.length, 5);
    const choices = new Set();
    const categories = [];
    for (const link of links) {
      assert.equal(link.hash, '#trip-form');
      const selection = await inspect(lang, Object.fromEntries(link.searchParams));
      assert.equal(selection.page, '/' + lang + '/rent');
      assert.equal(selection.rental, true);
      categories.push(selection.rentalType);
      assert.equal(selection.source, '');
      assert.equal(selection.context, link.searchParams.get('trip'));
      assert.equal(selection.directContact.props.subject, selection.context);
      choices.add(selection.context);
    }
    assert.equal(choices.size, 5);
    assert.deepEqual(categories, ['car', 'car', 'car', 'motorcycle', 'equipment']);
    for (const model of ['Toyota Land Cruiser 100', 'Lexus LX 470']) {
      assert.equal([...choices].filter(c => c.includes(model)).length, 1);
    }
    assert.equal((await inspect(lang, { from: '/' + lang + '/tours/group', trip: 'Group tour' })).rental, false);
    assert.equal((await inspect(lang, { from: '/' + lang + '/rent', trip: 'private text' })).rentalType, 'other');
    assert.equal((await inspect(lang, { from: '/' + lang + '/rent', trip: 'Bike', source: 'group' })).rentalType, undefined);
  });

  test(lang + ' place referrals keep only a known destination in the selected language', async () => {
    const hub = '/' + lang + '/places';
    for (const from of [hub, hub + '/ala-kul']) {
      const choice = await inspect(lang, { from, trip: 'Ala-Kul' });
      assert.equal(choice.page, from);
      assert.equal(choice.context, 'Ala-Kul');
      assert.equal(choice.rentalType, undefined);
    }
    for (const from of [hub + '/some-profile', hub + '/ala-kul?name=private', hub + '/ala-kul/extra',
      (lang === 'ru' ? '/en' : '/ru') + '/places/ala-kul']) {
      assert.equal((await inspect(lang, { from })).page, '');
    }
  });
}

test("French enquiries preserve the itinerary, map selection and French tour source", async () => {
  const route = await inspect("fr", { stops: "bishkek,burana,bishkek" });
  assert.equal(route.context, "Je souhaite un devis pour cet itinéraire. Bichkek → Tour de Bourana → Bichkek");
  assert.equal(route.page, "/fr/map");
  assert.equal(route.routeHref, "/fr/map?stops=bishkek,burana,bishkek");

  const guide = catalog.guides.find(item => item.id === "three-issyk-kul");
  const fromBook = await inspect("fr", { bookRoute: guide.id });
  assert.equal(fromBook.initialDuration, "3");
  assert.equal(fromBook.context, "Circuit en 4×4 avec guide · " + guide.fr);
  assert.equal(fromBook.routeHref, "/fr/map?guide=" + guide.id + "&view=tours");

  const group = tours.find(item => item.id === "group");
  const fromMap = await inspect("fr", { trip: group.title.fr, from: "/fr/tours/group" });
  assert.equal(fromMap.source, "group");
  assert.equal(fromMap.page, "/fr/tours/group");
  assert.equal(fromMap.initialDuration, String(group.days.length));
});

test("compact map cards allow a first stop or return visit, but never adjacent duplicates or a stop over the limit", () => {
  const PlaceQuick = load("app/[lang]/map/PlaceQuick.tsx", {
    "@/lib/travel/route-stops.mjs": {stopLimit}, "./place-quick.css": {},
  }).default;
  for (const lang of ["ru", "en"]) {
    const name = catalog.points.bishkek[lang];
    const card = (count, last) => renderToStaticMarkup(createElement(PlaceQuick, {
      lang, name, count, last, add: empty, explore: empty, close: empty,
    }));
    for (const count of [0, stopLimit - 1]) {
      const html = card(count, false);
      assert.ok(html.includes(name) && html.includes(lang === "ru" ? "Добавить в маршрут" : "Add to route"));
      assert.ok(html.includes(lang === "ru" ? "Изучить" : "Explore"));
      assert.doesNotMatch(html, /disabled|<img|<details/);
    }
    for (const html of [card(1, true), card(stopLimit, false)]) {
      assert.match(html, /class="km-primary" disabled/);
      assert.equal(html.match(/disabled/g)?.length, 1);
    }
  }
});

const planning = load("app/[lang]/kyrgyzmap/MapPlanning.tsx", {
  "@/lib/road-trip-examples": examples, "@/lib/travel/map-intent": map,
});

for (const lang of ["en", "fr", "it"]) {
  test(lang + " map visitors can select a direct drive or opt into Burana, without paid pins", () => {
    const html = renderToStaticMarkup(createElement(planning.CompareDrives, { lang }));
    const choices = Array.from(html.matchAll(/href="([^"]+)"/g), item => item[1]);
    assert.deepEqual(choices, [
      "/" + lang + "/map?stops=bishkek,cholpon-ata",
      "/" + lang + "/map?stops=bishkek,burana,cholpon-ata",
    ]);
    for (const url of choices) {
      const stops = new URL(url, "https://example.invalid").searchParams.get("stops");
      assert.ok(map.guestStops(stops.split(",")));
      assert.equal(map.selection({ stops }), "stops=" + stops);
    }
    for (const drive of Object.values(examples.issykKulDrives)) {
      const km = (drive.meters / 1000).toLocaleString(lang, { maximumFractionDigits: 1 });
      const minutes = Math.round(drive.legs[0].seconds / 60);
      assert.ok(html.includes(km + " km · ≈ " + Math.floor(minutes / 60) + " h " + minutes % 60 + " min"));
    }
    const faq = renderToStaticMarkup(createElement(planning.MapQuestions, { lang }));
    assert.equal(faq.match(/<details/g).length, 5);
    assert.ok(faq.includes(String(stopLimit)) && faq.includes("GPX") && faq.includes("KML"));
    assert.ok(faq.includes("/" + lang + "/rent"));
    assert.ok(!faq.includes("undefined"));
  });
}

test("guidebook links keep only a validated ID through sign-in and resume in preview, preserving the draft", async () => {
  let account, login;
  const shared = {
    "next/navigation": { redirect: url => { throw new Error(url); } },
    "@/lib/travel/map-intent": map, "@/lib/trip-pdf/catalog.json": catalog,
    "@/lib/travel/session": { travelSession: async () => ({ enabled: true, active: !!account, account }) },
    "@/lib/travel/production": { previewChallenge: () => false }, "../MapUpdates": empty,
    "@/lib/travel/emil.json": createRequire(import.meta.url)("../lib/travel/emil.json"),
  };
  const mapPage = load("app/[lang]/map/page.tsx", {
    ...shared, "@/lib/travel/roads": { roadTable: empty }, "@/lib/travel/locked-pins": {},
    "./active-catalog": { activeCatalog: catalog }, "./GuestMap": empty, "../my-travel/LocalWorkspace": empty,
    "@/lib/trip-pdf/tour-routes": { getTourRoute: empty, tourPoints: {} }, "../my-travel/Directory": empty,
    "../my-travel/travel.css": {}, "./map.css": {},
    ...Object.fromEntries(["place-summaries","place-details","map-intros","place-photos"].map(name =>
      ["@/lib/travel/"+name+".json", createRequire(import.meta.url)("../lib/travel/"+name+".json")])),
  }).default;
  const offer = load("app/[lang]/kyrgyzmap/page.tsx", {
    ...shared, "@/lib/i18n": { isLocale: () => true }, "@/lib/seo": { pageSchema: empty },
    "../guide-book/product": { guideBookProduct: {} }, "../LandingHeader": empty, "../SeoJsonLd": empty,
    "./Examples": { CompareMaps: empty, Costs: empty, Example: empty },
    "./MapPlanning": planning,
    "./PremiumRequest": empty, "@/lib/contacts/registry": {contactsEnabled:()=>false},
    "../my-travel/EmailLogin": props => { login = props.next; return null; },
    "../phase4-home.css": {}, "../landing.css": {}, "./kyrgyzmap.css": {},
  }).default;
  const travel = load("app/[lang]/my-travel/page.tsx", {
    "@/lib/contacts/registry": {contactsEnabled:()=>false}, "./Newsletter":empty,
    "@/lib/trip-pdf/tour-routes.json": tours,
    ...shared, "next/image": empty, "../SiteMark": empty, "./AccountTrips": empty,
    "../map/Premium": { AccountCleanup: empty }, "@/lib/travel/cloud": { reminderPending: async () => false },
    "./Directory": empty, "./EmailLogin": empty, "./MapSnapshot": empty, "./travel.css": {}, "./account-access.css": {},
  }).default;
  for (const lang of ["ru","en"]) {
    const props = query => ({ params: Promise.resolve({ lang }), searchParams: Promise.resolve(query) });
    for (const { id } of map.guides) {
      account = undefined;
      const query = { guide: id, view: "tours" };
      const guest = await mapPage(props(query));
      assert.equal(guest.props.destination, "guide="+id);
      assert.equal(guest.props.points, map.guestPoints);
      assert.ok(!guest.props.catalog);
      const html = renderToStaticMarkup(await offer(props({ next: guest.props.destination })));
      assert.equal(login, "guide="+id);
      assert.ok(html.includes('/'+lang+'/map?guide='+id+'&amp;view=tours'));
      account = { id: "member" };
      await assert.rejects(travel(props({ next: login })), { message: "/"+lang+"/map?guide="+id+"&view=tours" });
      const member = await mapPage(props(query));
      assert.equal(member.props.initialTour, id);
      assert.equal(member.props.requested, undefined);
    }
    await assert.rejects(travel(props({ next: "tour=individual&tool=budget" })), { message: "/"+lang+"/map?tour=individual&tool=budget" });
    account = undefined;
    const premiumUntil = Date.UTC(2030, 0, 20, 18);
    account = { id: "tester", premiumUntil, expires: premiumUntil - 3600000, previewPremium: true };
    assert.equal((await mapPage(props({}))).props.premiumUntil, account.expires);
    const signedIn = renderToStaticMarkup(await travel(props({})));
    assert.ok(signedIn.includes(lang === "ru" ? "Тестовый Premium по 20 января" : "Premium preview through 20 January"));
    const activeOffer = renderToStaticMarkup(await offer(props({})));
    assert.ok(!activeOffer.includes("map.kyrgyzstan360.com/premium"));
    assert.ok(activeOffer.includes(lang === "ru" ? "Вам доступно в Premium" : "Your Premium tools"));
    account = { id: "trial", freeAccess: true, mapAccessUntil: premiumUntil, premiumUntil, expires: premiumUntil - 1000 };
    const trialOffer = renderToStaticMarkup(await offer(props({})));
    assert.ok(trialOffer.includes(lang === "ru" ? "Вам доступно в Premium" : "Your Premium tools"));
    assert.ok(!trialOffer.includes("map.kyrgyzstan360.com/premium"));
    assert.equal((await mapPage(props({}))).props.premiumUntil, account.expires);
    const trialAccount = renderToStaticMarkup(await travel(props({})));
    assert.ok(trialAccount.includes(lang === "ru" ? "Избранное синхронизируется" : "Your favourite places sync"));
    account = undefined;
    const guestOffer = renderToStaticMarkup(await offer(props({})));
    const actions=guestOffer.split('class="ky-actions"')[1].split("</div>")[0];
    assert.ok(actions.indexOf('href="/'+lang+'/map?view=places"')>=0);
    assert.ok(actions.includes(lang==="ru"?"Открыть гостевую карту":"Open guest map"));
    assert.ok(actions.indexOf("#access")>actions.indexOf("view=places"));
    assert.ok(guestOffer.includes(lang === "ru" ? "все функции Premium" : "every Premium feature"));
    assert.ok(guestOffer.includes("map.kyrgyzstan360.com/premium?lang="+lang+"&amp;feature=places"));
    assert.ok(guestOffer.includes("$14.99"));
    assert.doesNotMatch(guestOffer,/Coming soon to Premium|Скоро в Premium/);
    for (const guide of ["unknown", "emil-yurt&view=tours", ["emil-yurt"]]) {
      assert.equal((await mapPage(props({ guide }))).props.destination, "");
      renderToStaticMarkup(await offer(props({ next: "guide="+String(guide)+"&tool=pdf" })));
      assert.equal(login, "view=places");
    }
  }
});

for (const lang of ["ru", "en"]) {
  test(lang + " identifies each three-day programme in the existing booking form", async () => {
    for(const route of catalog.guides.filter(g=>g.days.length===3)) {
      const form = await inspect(lang, {bookRoute: route.id, travelers: "2"});
      assert.ok(form.context.endsWith(route[lang]));
      assert.equal(form.initialDuration, "3");
      assert.equal(form.initialTravelers, "2");
      assert.equal(form.routeHref, "/"+lang+"/map?guide="+route.id+"&view=tours");
      assert.equal(map.accountIntent("guide="+route.id), "guide="+route.id);
      const costs = examples.privateTourExample(route.days);
      assert.ok(costs.km > 0 && costs.travelers===2 && costs.self>0 && costs.guided>0);
      assert.equal((await inspect(lang,{bookRoute:route.id,trip:"Custom"})).context,"Custom");
    }
    for(const bookRoute of ["unknown","capital-foothills",["three-ala-archa"]])
      assert.equal((await inspect(lang,{bookRoute})).context,"");
  });

  test(lang + " only prefills known guide enquiries and preserves explicit trip choices", async () => {
    for (const guide of guides.travelGuides) {
      const form = await inspect(lang, { guide: guide.slug });
      assert.equal(form.context, guide.inquiry[lang].context);
      assert.equal(form.page, "/" + lang + "/guides/" + guide.slug);
      assert.equal(form.source, "");
      assert.equal((await inspect(lang, { guide: guide.slug, trip: "Custom" })).context, "Custom");
      assert.equal((await inspect(lang, { guide: guide.slug, source: "individual" })).context, "");
      assert.ok((await inspect(lang, { guide: guide.slug, stops: "bishkek,burana" })).routeHref.endsWith("?stops=bishkek,burana"));
    }
    for (const guide of ["other", "constructor", ["kel-suu-kok-kiya"]]) {
      const form = await inspect(lang, { guide });
      assert.equal(form.context, "");
      assert.equal(form.page, "");
    }
  });

  test(lang + " preserves guest stops in order and only accepts routes from the public map", async () => {
    const valid = await inspect(lang, { stops: "bishkek,burana,bishkek" });
    assert.ok(valid.context.includes(["bishkek", "burana", "bishkek"].map(id => map.guestPoints[id][lang]).join(" → ")));
    assert.equal(valid.page, "/" + lang + "/map");
    assert.equal(valid.routeHref, valid.page + "?stops=bishkek,burana,bishkek");
    const ids = Array.from({ length: 60 }, (_, i) => i % 2 ? "chunkurchak-ski-base" : "kashka-suu-ski-base");
    const long = await inspect(lang, { stops: ids.join(",") });
    assert.equal(long.routeHref, valid.page + "?stops=" + ids.join(","));
    assert.deepEqual(validateLead({trip: long.context, name: "Test", email: "test@example.invalid"}).errors, []);
    for (const stops of ["bishkek", "bishkek,bishkek", "bishkek,not-a-public-place", ids.join(",") + ",bishkek"]) {
      const bad = await inspect(lang, { stops });
      assert.equal(bad.routeHref, "");
      assert.equal(bad.context, "");
    }
  });

}

for (const lang of ["ru", "en", "fr", "it"]) {
  test(lang + " group dates keep all starts, cover seven days and open the correct enquiry", async () => {
    const { group } = createRequire(import.meta.url)("../lib/travel/tour-offers.json");
    const locale = { useLocale: () => ({ locale: lang }), useTranslator: () => text => text };
    const Calendar = load("app/[lang]/GroupDepartureCalendar.tsx", {
      "@/app/LocaleProvider": locale, "@/lib/formatting": load("lib/formatting.ts"), "./InquiryForm": empty,
    }).default;
    const Inquiry = load("app/[lang]/InquiryForm.tsx", {
      "@/app/LocaleProvider": locale, "next/navigation": { usePathname: () => "/" + lang + "/tours/group" },
      "@/app/LocalizedLink": "a", "./inquiry-form.css": {},
    }).default;
    const GroupTour = load("app/[lang]/tours/GroupTour.tsx", {
      "./JeepTourQuestions": load("app/[lang]/tours/JeepTourQuestions.tsx", {
        "@/app/LocalizedLink": "a", "@/lib/travel/tour-offers.json": { group },
      }),
      "next/image": empty, "@/lib/server-translations": { getTranslator: async () => text => text },
      "@/lib/trip-pdf/tour-routes": { getTourRoute: id => tours.find(tour => tour.id === id) },
      "@/lib/travel/tour-offers.json": { group }, "@/lib/field-clips": { tourClips: [] },
      "../FieldClips": empty, "../GroupDepartureCalendar": Calendar, "../InquiryForm": Inquiry,
      "../LandingHeader": empty, "../TourPaymentNote": empty, "../TourRouteMap": empty,
      "../TripCallout": ({inquiry}) => inquiry, "../journeys/[slug]/JourneyPhotoAlbum": empty,
      "./TourPhotos": { tourPhotos: {} }, "../phase4-home.css": {}, "../landing.css": {},
      "./highland-loop.css": {}, "./group-tour.css": {},
    }).default;
    const html = renderToStaticMarkup(await GroupTour({ lang }));
    assert.ok(html.includes(group[lang].amount));
    assert.ok(html.includes('id="faq"'));
    assert.ok(html.includes('/guides/kyrgyzstan-self-drive-or-guided'));
    if (lang === "ru") {
      assert.match(html, /Групповой джип-тур по Кыргызстану за 7 дней/);
      assert.match(html, /Можно присоединиться одному/);
      assert.ok(html.includes(group.ru.amount + " с человека"));
      assert.doesNotMatch(html, /Joining a group|Apri l’itinerario|Ouvrir le circuit/);
    }
    if (lang === "it") {
      assert.match(html, /Date di partenza 2027/);
      assert.match(html, /Serve un permesso per il lago Kel-Suu/);
      assert.ok(html.includes(group.it.amount + " a persona"));
      assert.doesNotMatch(html, /trip=Group\+tour|trip=Group\+expedition|Faut-il un permis/);
    }
    if (lang === "fr") {
      assert.match(html, /Dates de départ en 2027/);
      assert.match(html, /Faut-il un permis pour le lac Kel-Suu/);
      assert.ok(html.includes(group.fr.amount + " par personne"));
      assert.doesNotMatch(html, /trip=Group\+tour|trip=Group\+expedition|2027 départs/);
    }
    assert.equal(html.includes("Do I need a permit for Kel-Suu?"), lang === "en");
    assert.doesNotMatch(html, /<table|164 400|180 300|204 800|1,880|8 дней|8 days/);
    const dates = Array.from(html.matchAll(/aria-label="([^"]+ 2027)" aria-haspopup="dialog"/g), m => m[1]);
    const {formatDepartureLabel} = load("lib/formatting.ts");
    const expected = ["01 — 07 May", "12 — 18 May", "24 — 30 May", "05 — 11 June", "19 — 25 June",
      "30 Jun — 06 Jul", "13 — 19 July", "24 — 30 July", "03 — 09 August", "20 — 26 August",
      "31 Aug — 06 Sep", "10 — 16 September", "21 — 27 September"];
    assert.deepEqual(dates, expected.map(date => formatDepartureLabel(date + " 2027", lang)));
    const link = renderToStaticMarkup(createElement(Inquiry, {
      groupBooking: true, tour: "Group expedition", duration: 7, preferredDates: dates[10],
    }));
    const url = new URL(link.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&"), "https://example.invalid");
    assert.equal(url.pathname, "/plan-your-trip");
    if (lang === "fr") assert.match(url.searchParams.get("trip"), /Circuit en groupe/);
    if (lang === "it") assert.equal(url.searchParams.get("trip"), "Tour di gruppo in 4×4 in Kirghizistan");
    const details = await inspect(lang, Object.fromEntries(url.searchParams));
    assert.equal(details.source, "group");
    assert.equal(details.initialDuration, "7");
    assert.equal(details.initialTravelDates, dates[10]);
  });

}

for (const lang of ["ru", "en"]) {
  test(lang + " flagship page uses all ten day photos and transfers ten days to a quote request", async () => {
    const programme = tours.find(t => t.id === "highland-loop");
    const files = new Set();
    const images = [];
    const HighlandLoop = load("app/[lang]/tours/HighlandLoop.tsx", {
      "@/lib/trip-pdf/tour-routes": { getTourRoute: id => tours.find(t => t.id === id) },
      "@/lib/travel/tour-offers.json": createRequire(import.meta.url)("../lib/travel/tour-offers.json"),
      "@/lib/field-clips": { tourClips: [] }, "../FieldClips": empty, "../LandingHeader": empty,
      "../guides/ReadingLinks": empty, "../TourPaymentNote": empty,
      "../TourRouteMap": ({ dayMedia }) => dayMedia,
      "../journeys/[slug]/JourneyPhotoAlbum": ({ images: photos, thumbnailIndex }) => {
        if (thumbnailIndex !== undefined) images.push(photos[thumbnailIndex].src);
        for (const {src, alt} of photos) { files.add(src); assert.ok(alt.en && alt.ru); }
        return null;
      },
      "./TourPhotos": load("app/[lang]/tours/TourPhotos.tsx", {"../journeys/[slug]/JourneyPhotoAlbum": empty}),
      "../phase4-home.css": {}, "../landing.css": {}, "./highland-loop.css": {}, "./group-tour.css": {}, "./flagship.css": {},
    }).default;
    const html = renderToStaticMarkup(HighlandLoop({ lang }));
    assert.equal(images.length, 10);
    assert.equal(new Set(images).size, 10);
    for (const path of files) assert.ok(readFileSync("public" + path).length > 0, path);
    assert.ok(html.includes(programme.title[lang]));
    assert.match(html, lang === "ru" ? /Прогулка на катере по Кель-Суу включена/ : /boat ride is included/);
    assert.doesNotMatch(html, /Алтын-Арашан|Altyn Arashan|8 дней|8 days|All inclusive|Всё включено/i);
    const links = [...html.matchAll(/href="([^"]+plan-your-trip\?[^"]+)"/g)];
    assert.ok(links.length >= 2);
    for (const [,href] of links) {
      const query = new URL(href.replaceAll("&amp;", "&"), "https://example.invalid").searchParams;
      const selected = await inspect(lang, Object.fromEntries(query));
      assert.equal(selected.source, programme.id);
      assert.equal(selected.initialDuration, "10");
      assert.ok(query.get("trip").includes(programme.title[lang]));
    }
  });

  test(lang + " KOLFEST camp enquiries retain the journey without fixing trip length", async () => {
    const source = "journey-summer-festival-adventure";
    const trip = lang === "ru" ? "Лагерь на KOLFEST" : "KOLFEST camp";
    const form = await inspect(lang, { source, trip });
    assert.equal(form.source, source);
    assert.equal(form.page, "/" + lang + "/journeys/summer-festival-adventure");
    assert.equal(form.context, trip);
    assert.equal(form.initialDuration, "");
    assert.equal((await inspect(lang, { source, trip, duration: "3" })).initialDuration, "");
  });

  for (const [source, duration, story, title] of [
    ["osh-to-bishkek", "12", "12-days-kyrgyzstan", { ru: "Из Оша в Бишкек через горные озёра", en: "Osh to Bishkek via the mountain lakes" }],
    ["central-asia-25-days", "25", "25-days-central-asia", { ru: "Из Ташкента в Алматы через четыре страны", en: "Four countries from Tashkent to Almaty" }],
  ]) {
    test(lang + " " + source + " enquiries keep the tour and story sources distinct", async () => {
      const trip = title[lang];
      const from = "/" + lang + "/tours/" + source;
      const form = await inspect(lang, { from, source, trip, duration });
      assert.equal(form.source, source);
      assert.equal(form.page, from);
      assert.equal(form.context, trip);
      assert.equal(form.initialDuration, duration);
      assert.equal(form.routeHref, "");
      assert.equal((await inspect(lang, { source, trip, duration })).page, from);
      assert.equal((await inspect(lang, { source, trip, duration: "10" })).initialDuration, "");
      assert.equal((await inspect(lang, { trip, duration })).source, "");

      const journey = await inspect(lang, { source: "journey-" + story, trip, duration });
      assert.equal(journey.source, "journey-" + story);
      assert.equal(journey.page, "/" + lang + "/journeys/" + story);
      assert.equal(journey.initialDuration, duration);
    });
  }

  test(lang + " summer map bookings preserve tour, duration, group and dates", async () => {
    for (const id of ["individual", "group", "highland-loop"]) {
      const route = tours.find(tour => tour.id === id);
      const form = await inspect(lang, { trip: route.title[lang], duration: String(route.days.length), dates: "2027-07", travelers: "6" });
      assert.equal(form.source, id);
      assert.equal(form.initialDuration, String(route.days.length));
      assert.equal(form.initialTravelDates, "2027-07");
      assert.equal(form.initialTravelers, "6");
    }
  });
}
