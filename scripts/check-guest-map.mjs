// Start a local Next preview with K360_LOCAL_DEMO=1. Uses an isolated Playwright
// context, no credentials, no external services and no writes to an account.
import {createRequire} from "node:module";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
import {guestOverview} from "../lib/travel/place-categories.mjs";
import tours from "../lib/trip-pdf/tour-routes.json" with {type:"json"};
import {tourStopIds} from "../lib/trip-pdf/tour-program.mjs";
import allPresets from "../lib/travel/guest-routes.json" with {type:"json"};

const presets=allPresets.filter(p=>p.recommended);
const {chromium}=createRequire(import.meta.url)("playwright");
const port=Number(process.env.K360_QA_PORT??3176);
assert.ok(Number.isInteger(port)&&port>=1024&&port<=65535);
// Match the same-origin check after Next normalizes the loopback hostname.
const origin="http://localhost:"+port;
const browser=await chromium.launch({channel:process.env.K360_QA_BROWSER??"msedge"});
mkdirSync("coverage/guest-map",{recursive:true});
const allowed=new Set(guestOverview.map(([id])=>id));

async function check(lang,width,height){
  const label=lang+"-"+width;
  const context=await browser.newContext({viewport:{width,height},isMobile:width<800,hasTouch:width<800,
    serviceWorkers:"block",reducedMotion:"reduce",storageState:{cookies:[],origins:[
      {origin,localStorage:[{name:"kyrgyzstan360-cookie-consent-v3",value:"rejected"}]}]}});
  const page=await context.newPage();
  page.on("response",r=>{if(r.url()===origin+"/api/travel-preview"&&!r.ok())errors.push("Roads "+r.status())});
  page.setDefaultTimeout(15000);
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await context.route("**/*",async route=>{
    const request=route.request(),url=new URL(request.url());
    if(url.hostname==="tile.openstreetmap.org")return route.fulfill({contentType:"image/svg+xml",body:'<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>'});
    if(url.origin!==origin||url.pathname.startsWith("/_vercel/"))return route.abort();
    if(request.method()==="POST"&&url.pathname==="/api/travel-preview"){
      const data=request.postDataJSON();
      if(data.action==="guest-roads"&&data.stops.every(id=>allowed.has(id)))return route.continue();
      if(data.action==="tour-roads"&&!Object.hasOwn(data,"stops")&&tours.some(t=>t.id===data.tour))return route.continue();
      errors.push("Unexpected preview action");
    }
    if(request.method()!=="GET"||url.pathname.startsWith("/api/"))return route.abort();
    return route.continue();
  });
  const item=s=>page.locator(s);
  const dock=item(".route-dock button");
  const routesButton=page.getByRole("button",{name:lang==="ru"?"Готовые маршруты":"Curated routes",exact:true});
  const tripButton=item(".route-dock").getByRole("button",{name:lang==="ru"?/^Мой маршрут/:/^My route/});
  const buyName={name:lang==="ru"?"Купить полную версию":"Buy full access",exact:true};
  const buyButton=item(".route-dock").getByRole("button",buyName);
  const cardBuy=item(".km-floating .guest-upgrade").getByRole("button",buyName);
  const startHint=lang==="ru"?"Укажи точку на карте, с которой ты хочешь начать свой маршрут.":"Choose where you want to start your route on the map.";
  const offer=lang==="ru"
    ?"Получи полный доступ ко всем уникальным местам, маршрутам и гайдбуку всего за 1 300 сом (14,99 USD)."
    :"Get full access to all our unique places, routes and the guidebook for just 1 300 KGS (14.99 USD).";
  const panelText=async()=> (await item(".guest-body").innerText()).replace(/\s+/g," ");
  const checkRoutesEntry=async()=>{
    assert.equal(await routesButton.count(),1);
    assert.equal(await tripButton.count(),1);
    assert.equal(await buyButton.count(),1);
    assert.equal(await item(".km-guest input[type=search]").count(),0);
    assert.equal(await page.getByRole("button",{name:/^(Поиск|Search)$/}).count(),0);
    assert.equal(await item('.guest-tours,.guest-offers,a[href$="/tours/group"],a[href$="/winter-freeride"]').count(),0);
    assert.ok(await dock.evaluateAll(buttons=>buttons.length===3&&buttons.every((button,i)=>{
      const rect=button.getBoundingClientRect();
      return rect.left>=0&&rect.right<=innerWidth+1&&rect.height>=44&&
        (!i||buttons[i-1].getBoundingClientRect().right<=rect.left)&&
        button.scrollWidth<=button.clientWidth+1&&button.scrollHeight<=button.clientHeight+1;
    })), "The three dock buttons and their labels must fit without overlap");
  };
  const options=item(".km-options .km-option");
  // Narrow screens merge nearby places. Pick a tappable pin, expanding a
  // cluster if necessary, and check its name against the real place card.
  const pickPin=async()=>{
    const exposed=nodes=>nodes.findIndex(pin=>{
      const r=pin.getBoundingClientRect();
      return pin.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
    });
    const pins=item(".km-pin");
    let index=await pins.evaluateAll(exposed);
    if(index<0){
      const clusters=item(".km-pin-group");
      const group=await clusters.evaluateAll(exposed);
      assert.ok(group>=0,"There must be an accessible pin or cluster on the overview");
      await clusters.nth(group).click();
      index=await pins.evaluateAll(exposed);
    }
    assert.ok(index>=0,"A place pin must be tappable");
    const pin=pins.nth(index),name=await pin.getAttribute("title");
    await pin.click();
    await item(".guest-actions .km-primary").waitFor();
    assert.equal(await cardBuy.count(),1);
    await buyButton.click();
    await item(".km-access .km-close").click();
    assert.equal(await item(".km-floating .km-name h3").innerText(),name);
    assert.ok((await item(".km-preview p").innerText()).length>90);
    assert.ok(await item(".km-preview").evaluate(preview=>preview.nextElementSibling.matches(".guest-actions")));
    await item(".guest-actions .km-primary").click();
    await options.first().waitFor();
    assert.ok((await item(".km-stop summary").last().innerText()).endsWith(name));
  };
  const waitForOverview=async()=>{
    // The full guest catalogue is on the map, including places inside clusters.
    await page.waitForFunction(n=>document.querySelectorAll(".km-pin").length+
      [...document.querySelectorAll(".km-pin-group span")].reduce((sum,p)=>sum+Number(p.textContent),0)===n,allowed.size);
    assert.equal(await item(".km-categories,.guest-results button").count(),0);
    assert.equal(await item(".km-guest .km-sheet").count(),0);
    assert.ok(await item(".km-stage").evaluate(stage=>{
      const map=stage.closest(".km").getBoundingClientRect(),box=stage.getBoundingClientRect();
      return ["top","left","right"].every(edge=>Math.abs(box[edge]-map[edge])<=1);
    }),"The map overview must fill the width and start at the top edge");
    const account=item("a.guest-account");
    assert.equal(new URL(await account.getAttribute("href"),origin).pathname,"/"+lang+"/my-travel");
    assert.ok(await account.evaluate(link=>{
      const box=link.getBoundingClientRect();
      return link.contains(document.elementFromPoint(box.left+box.width/2,box.top+box.height/2)) &&
        [".km-brand",".leaflet-control-zoom"].every(selector=>{
          const other=document.querySelector(selector).getBoundingClientRect();
          return box.right<=other.left||box.left>=other.right||box.top>=other.bottom||box.bottom<=other.top;
        });
    }),"Sign-in must be tappable without overlapping the language or zoom controls");
  };
  const open=async(q="")=>{
    await page.goto(origin+"/"+lang+"/map"+q,{waitUntil:"domcontentloaded",timeout:60000});
    await item(".km-canvas.leaflet-container").waitFor();
    // Only the Next dev badge covers the bottom left button on small screens.
    await page.addStyleTag({content:"nextjs-portal{display:none!important}"});
  };
  const shot=async name=>page.screenshot({path:"coverage/guest-map/"+label+"-"+name+".png"});
  async function verifyAccess(next,url){
    const link=item(".km-access .guest-access a");
    await link.waitFor();
    assert.ok(await link.evaluate(a=>{
      const box=a.getBoundingClientRect(),panel=a.closest(".guest-body").getBoundingClientRect();
      return box.top>=panel.top && box.bottom<=panel.bottom+1;
    }),"The sign-in link must be fully visible on opening the panel");
    assert.equal(await buyButton.getAttribute("aria-pressed"),"true");
    assert.ok((await panelText()).includes(offer),"Full access must show the offer in KGS and USD");
    const benefits=await item(".km-access .guest-benefits").innerText();
    for(const section of lang==="ru"?[/105 мест/i,/Эмиля/i,/контакты/i,/обновлений/i]:[/105 places/i,/Emil/i,/contacts/i,/updates/i]){
      assert.match(benefits,section);
    }
    assert.equal(await item(".km-access .guest-upcoming").count(),1);
    assert.match(await item(".guest-access").innerText(),lang==="ru"?/без списаний/i:/no charge/i);
    const login=new URL(await link.getAttribute("href"),origin);
    assert.equal(login.origin,origin);
    assert.equal(login.pathname,"/"+lang+"/my-travel");
    assert.equal(login.searchParams.get("next"),next);
    assert.equal(page.url(),url);
    await checkRoutesEntry();
  }
  async function checkAccess(next){
    const url=page.url();
    await buyButton.click();
    await verifyAccess(next,url);
    if(next==="view=places")await shot("access");
    await tripButton.click();
    assert.equal(await tripButton.getAttribute("aria-pressed"),"true");
    assert.equal(page.url(),url);
  }
  async function checkCardAccess(name,benefit,stops,back){
    const url=page.url(), heading=item(".km-floating .km-name h3");
    assert.equal(await heading.innerText(),name);
    assert.match(await item(".km-floating .guest-upgrade").innerText(),benefit);
    await cardBuy.click();
    await verifyAccess("stops="+stops.join(","),url);
    await item(".km-access "+back).click();
    assert.equal(await heading.innerText(),name);
    assert.equal(page.url(),url);
    assert.equal(await buyButton.getAttribute("aria-pressed"),"false");
  }
  async function stopAction(index,button){
    const stop=item(".km-stop").nth(index);
    if(await stop.getAttribute("open")===null)await stop.locator("summary").click();
    await stop.locator(".km-stop-actions button").nth(button).click();
  }
  async function verify(stops,preset){
    await page.waitForFunction(n=>document.querySelectorAll(".tour-road-line").length===n-1
      &&document.querySelector(".km-road-summary .km-time")?.textContent.includes("≈"),stops.length);
    const params=new URL(page.url()).searchParams;
    assert.equal(params.get("preset"),preset?.id??null);
    assert.equal(params.get("stops"),preset?null:stops.join());
    assert.equal(await options.count(),preset?0:3);
    assert.equal(await item(".km-suggested").count(),preset?0:3);
    assert.equal(await item(".km-visit").count(),new Set(stops).size);
    if(preset)assert.equal(await item(".km-pin,.km-pin-group").count(),0);
    else assert.ok(await item(".km-pin:not(.km-suggested),.km-pin-group").count()>0);
    assert.equal(await item(".km-stop").count(),stops.length);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.ok(await item(".tour-road-line").first().getAttribute("d")!=="M0 0");
    const box=await item(".route-dock").boundingBox();
    assert.ok(box.y>height*.78&&box.y+box.height<=height+1);
    return item(".km-road-summary").innerText();
  }
  try{
    await open("?stops=almaty");
    assert.equal(await item(".km-trip-head a svg").count(),1);
    assert.equal(await item(".km-brand a:first-child svg").count(),1);
    const names=lang==="ru"
      ?["Чарынский каньон","КПП Кордай — Ак-Жол","Бишкек"]
      :["Charyn Canyon","Korday–Ak-Jol border","Bishkek"];
    assert.deepEqual(await options.locator("span").allTextContents(),names);
    const distances=await options.locator("small").allTextContents();
    assert.equal(distances.length,3);
    const km=distances.map(distance=>{
      assert.match(distance,lang==="ru"?/км/i:/km/i);
      return Number(distance.match(/\d+(?:[.,]\d+)?/)[0].replace(",","."));
    });
    assert.ok(km[0]>210 && km[0]<km[1] && km[1]<km[2] && km[2]<245,"Driving distances from Almaty must increase");
    await shot("almaty");
    await options.nth(2).click();
    await item(".km-place .guest-actions .km-primary").click();
    await verify(["almaty","bishkek"]);
    await stopAction(-1,0);
    await checkCardAccess(names[2],lang==="ru"?/бар/i:/bar/i,["almaty","bishkek"],".km-back");
    await item(".km-floating .km-back").click();
    await verify(["almaty","bishkek"]);
    await stopAction(-1,1);
    await item(".guest-add").nth(1).click();
    await verify(["almaty","korday-border"]);
    await open("?stops=bishkek");
    const gorge=lang==="ru"?"Ала-Арча":"Ala-Archa";
    await options.filter({hasText:gorge}).click();
    await checkCardAccess(gorge,lang==="ru"?/пеш/i:/hik|trail/i,["bishkek"],".km-close");
    await item(".guest-actions .km-primary").click();
    await verify(["bishkek","alaarcha"]);
    await open("?place=charyn-canyon");
    assert.match(await item(".km-preview p").innerText(),lang==="ru"?/Долиной замков/:/Valley of Castles/);
    await page.waitForFunction(()=>document.querySelector(".kg-open img")?.naturalWidth>0);
    await shot("charyn");
    await item(".kg-open").click();
    await page.waitForFunction(()=>document.querySelector(".kg-light[open] .kg-view img")?.naturalWidth>0);
    const photos=item(".kg-strip button"),count=await photos.count();
    assert.ok(count>=10);
    await photos.last().click();
    assert.equal(await item(".kg-top span").innerText(),count+" / "+count);
    await page.keyboard.press("ArrowRight");
    assert.equal(await item(".kg-top span").innerText(),"1 / "+count);
    await item(".kg-view .kg-next").click();
    await page.waitForFunction(()=>document.querySelector(".kg-view img")?.naturalWidth>0);
    await shot("gallery");
    await item(".kg-top button").click();
    assert.equal(await item(".kg-count").innerText(),"2 / "+count);
    await item(".guest-actions .km-primary").click();
    await item(".km-stop").waitFor();
    assert.equal(new URL(page.url()).searchParams.get("stops"),"charyn-canyon");
    await open();
    await waitForOverview();
    await checkRoutesEntry();
    assert.equal(await item(".km-choice").count(),0);
    await shot("places");
    await checkAccess("view=places");
    const empty=await panelText();
    assert.ok(empty.includes(startHint)&&empty.includes(offer),"An empty route must explain how to start and show the offer");
    await shot("empty");
    assert.equal(await item(".km-start-places,.guest-results button").count(),0);
    await item(".km-trip-head .km-soft").click();
    await waitForOverview();
    await pickPin();
    assert.ok(!(await panelText()).includes(offer),"Hide the offer once the route has a starting point");
    assert.equal(await options.count(),3);
    const before=page.url(),suggestion=await options.first().locator("span").innerText();
    await options.first().click();
    assert.equal(await item(".km-floating .km-name h3").innerText(),suggestion);
    assert.equal(page.url(),before,"Opening a recommendation must not add the stop");
    await item(".kg-open").click();
    await item(".kg-light[open]").waitFor();
    // The remote full-size image is blocked in this test. Local JPEGs must
    // still load, and browsing must not silently discard a stop or a slide.
    await page.waitForFunction(()=>document.querySelector(".kg-view img:not(.kg-placeholder)")?.naturalWidth>0);
    assert.ok(await item(".kg-strip button").count()>=10);
    await page.keyboard.press("Escape");
    await item(".guest-actions .km-primary").click();
    const firstStops=new URL(page.url()).searchParams.get("stops").split(",");
    assert.equal(firstStops.length,2);
    assert.ok(firstStops.every(id=>allowed.has(id)));
    await verify(firstStops);
    await open("?stops=bishkek,issyk");
    const lake=await verify(["bishkek","issyk"]);
    await shot("lake");
    await checkAccess("stops=bishkek,issyk");
    assert.equal(await verify(["bishkek","issyk"]),lake);
    await item(".km-options .km-soft").click();
    await item(".km-pin,.km-pin-group").first().waitFor({state:"attached"});
    assert.equal(await item(".tour-road-line").count(),1);
    await pickPin();
    const third=new URL(page.url()).searchParams.get("stops").split(",")[2];
    assert.ok(allowed.has(third));
    const longer=await verify(["bishkek","issyk",third]);
    assert.notEqual(longer,lake);
    await stopAction(-1,2);
    await verify(["bishkek",third,"issyk"]);
    await stopAction(1,1);
    assert.equal(await verify(["bishkek","issyk"]),lake);
    await item(".km-lang").click();
    await page.waitForURL("**/"+(lang==="ru"?"en":"ru")+"/map?stops=bishkek,issyk");
    await verify(["bishkek","issyk"]);
    const highlandStops="bishkek,burana,chong-kemin,kochkor,kalmak-ashuu-pass,sonkol,mels-pass,tashrabat,kel-suu,tosor-pass,altyn-arashan,bishkek";
    await open("?stops="+highlandStops);
    const stays=item(".km-stays");
    assert.equal(await stays.getAttribute("open"),null);
    await stays.locator("summary").click();
    assert.equal(await stays.locator("li").count(),8);
    assert.equal(await stays.locator("a:visible").count(),7);
    assert.equal(new URL(page.url()).searchParams.get("stops"),highlandStops);
    assert.ok(await stays.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await open("?stops=naryn,kel-suu");
    await verify(["naryn","kel-suu"]);
    assert.equal(await stays.count(),0);
    await item(".tour-road-gap").first().waitFor({state:"attached"});
    assert.ok(await item(".tour-road-gap").first().getAttribute("stroke-dasharray"));
    assert.equal(await item(".km-gap-list").count(),0);
    assert.equal(await item(".km-gap-zoom").textContent(),lang==="ru"?"Пунктир — бездорожье":"Dashed line — off-road");
    await item(".km-gap-zoom").click();
    await page.waitForFunction(()=>document.querySelector(".tour-road-gap")?.getTotalLength()>45);
    await shot("gap");
    await item(".km-gap-zoom").click();
    await verify(["naryn","kel-suu"]);
    await routesButton.click();
    const groups=item(".ready-tours-group");
    const headings=groups.locator("summary");
    const expandGroup=async i=>{
      if(await groups.nth(i).getAttribute("open")!==null)return;
      await headings.nth(i).click();
      await page.waitForFunction(index=>{
        const group=document.querySelectorAll(".ready-tours-group")[index];
        const first=group.querySelector("button").getBoundingClientRect();
        const body=group.closest(".ready-tours-body").getBoundingClientRect();
        return group.open&&first.top>=body.top-1&&first.bottom<=body.bottom+1;
      },i);
      if(i===2)await shot("routes-recommended");
    };
    await headings.first().waitFor();
    assert.deepEqual(await headings.allTextContents(),lang==="ru"
      ?["Летние туры","Зимние туры","Рекомендуем для самостоятельной поездки"]
      :["Summer tours","Winter tours","Our self-drive picks"]);
    assert.equal(await item(".ready-tour-row:visible").count(),0);
    assert.ok(await headings.evaluateAll(nodes=>nodes.every(n=>n.clientHeight>=44&&n.scrollWidth<=n.clientWidth+1)));
    await checkRoutesEntry();
    assert.equal(await routesButton.getAttribute("aria-pressed"),"true");
    await shot("routes");
    await headings.first().press("Enter");
    const summerCount=await groups.first().locator(".ready-commercial").count();
    assert.equal(summerCount,3);
    assert.equal(await item(".ready-commercial:visible").count(),summerCount);
    await shot("routes-summer");
    await headings.first().press("Space");
    assert.equal(await item(".ready-tour-row:visible").count(),0);
    assert.equal(await item(".km-choice").count(),2);
    const commercial=item(".ready-commercial");
    assert.equal(await commercial.count(),tours.length);
    const checkTour=async ids=>{
      await page.waitForFunction(([pins,roads])=>document.querySelectorAll(".km-visit").length===pins&&
        document.querySelectorAll(".tour-road-line").length===roads,[new Set(ids).size,ids.length-1]);
      assert.equal(await item(".km-pin,.km-pin-group,.km-pdf,.km-road-warning").count(),0);
      assert.ok(await item(".ready-tours-body").evaluate(el=>el.clientWidth+1>=el.scrollWidth));
    };
    for(const i of width===1360||width===390?tours.keys():[0]){
      await expandGroup(i<summerCount?0:1);
      await commercial.nth(i).click();
      await item(".ready-tour-title").waitFor();
      const id=new URL(page.url()).searchParams.get("tour");
      const tour=tours.find(t=>t.id===id);
      assert.ok(tour);
      await checkTour(tourStopIds(tour));
      assert.equal(await item(".ready-tour-day .km-stay-link").count(),tour.id==="highland-loop"?7:0);
      if(!i)await shot("tour");
      assert.equal(new URL(await item(".ready-request").getAttribute("href"),origin).searchParams.get("trip"),tour.title[lang]);
      const days=item(".ready-tour-days button");
      assert.equal(await days.count(),tour.days.length+1);
      await days.nth(2).click();
      await checkTour(tour.days[1].ids);
      assert.equal(await item(".ready-tour-day").count(),1);
      assert.equal(await item(".ready-tour-day .km-stay-link").count(),tour.id==="highland-loop"?1:0);
      await item(".ready-tours-back").click();
      assert.equal(new URL(page.url()).searchParams.get("stops"),"naryn,kel-suu");
    }
    await expandGroup(2);
    page.once("dialog",dialog=>dialog.dismiss());
    await item(".km-choice").first().click();
    assert.equal(new URL(page.url()).searchParams.get("stops"),"naryn,kel-suu");
    for(const [i,preset] of presets.entries()){
      await routesButton.click();
      await expandGroup(2);
      page.once("dialog",dialog=>dialog.accept());
      await item(".km-choice").nth(i).click();
      await verify(preset.ids,preset);
      if(i===1){
        await shot("preset");
        await checkAccess("preset="+preset.id);
        await verify(preset.ids,preset);
        await stopAction(0,0);
        await item(".km-floating .km-back").waitFor();
        assert.equal(await item(".km-pin,.km-pin-group").count(),0);
        await item(".km-floating .km-back").click();
        await verify(preset.ids,preset);
        await item(".km-next").click();
        await options.first().waitFor();
        assert.equal(await item(".km-pin,.km-pin-group").count(),0);
        await item(".km-options .km-soft").click();
        await item(".km-pin,.km-pin-group").first().waitFor({state:"attached"});
        await tripButton.click();
        await item(".km-lang").click();
        await page.waitForURL("**/"+(lang==="ru"?"en":"ru")+"/map?preset="+preset.id);
        await verify(preset.ids,preset);
        await open("?preset="+preset.id);
        await verify(preset.ids,preset);
        await item(".km-next").click();
        await item(".guest-suggestion .guest-add").first().click();
        const custom=new URL(page.url()).searchParams.get("stops").split(",");
        assert.deepEqual(custom.slice(0,-1),preset.ids);
        await verify(custom);
        await stopAction(-1,1);
        // Same stops, now manually edited. The surrounding places must stay visible.
        await verify(preset.ids);
      }
    }
    await item(".guest-body > .km-buttons > button.km-clear").click();
    await item(".guest-body [role=alert] .km-clear").click();
    await waitForOverview();
    assert.equal(await item(".tour-road-line").count(),0);
    assert.equal(await item(".km-road-summary").count(),0);
    // Follow the purchase link to email sign-in, without submitting anything.
    await open("?stops=bishkek,issyk");
    await buyButton.click();
    await item(".guest-access a").click();
    await item('.mt-login input[type=email]').waitFor();
    assert.equal(new URL(page.url()).searchParams.get("next"),"stops=bishkek,issyk");
    await item('.mt-login a[href*="/map?stops="]').click();
    await verify(["bishkek","issyk"]);
    assert.deepEqual(errors,[]);
    console.log(label,"OK",lake,longer);
  }catch(e){
    await shot("failed");
    console.error(label,errors,e);
    process.exitCode=1;
  }finally{await context.close()}
}

try{
  const request=(body,source=origin)=>fetch(origin+"/api/travel-preview",{method:"POST",redirect:"error",
    headers:{"Content-Type":"application/json",Origin:source},body:JSON.stringify(body)});
  const plan={action:"guest-roads",lang:"ru",stops:["bishkek","issyk"]};
  const published={action:"tour-roads",lang:"ru",tour:"group",day:-1};
  for(const [body,status] of [
    [published,200],[{...published,day:0},200],[{...published,day:8},400],[{...published,day:1.5},400],
    [{...published,stops:["manas","bishkek"]},400],[{...published,tour:"unknown"},400],
    [plan,200],[{...plan,stops:["bishkek","manas"]},400],[{...plan,stops:["issyk","issyk"]},400],
    [{...plan,stops:Array(30).fill(plan.stops).flat().concat(plan.stops[0])},400],[{...plan,guide:"test"},400],
    [{...plan,action:"roads"},401],[{...plan,action:"download"},401],
  ]){
    const response=await request(body);
    assert.equal(response.status,status);
    await response.body?.cancel();
  }
  assert.equal((await request(plan,"https://example.invalid")).status,403);
  console.log("Local guest road access checks OK");
  for(const [lang,w,h] of [["ru",897,784],["ru",677,784],["ru",320,640],["ru",390,844],["en",1360,860],["ru",1360,860],["en",320,640],["ru",1617,784]])
    await check(lang,w,h);
}finally{await browser.close()}
