// Run against local Next only, with K360_LOCAL_DEMO=1. No third-party traffic or submitted forms.
import {createRequire} from "node:module";
import assert from "node:assert/strict";
import {mkdirSync} from "node:fs";
import offers from "../lib/travel/tour-offers.json" with {type:"json"};
import {tourPayment, digitalTerms} from "../lib/payments/policy.mjs";
const {chromium} = createRequire(import.meta.url)("playwright");
const port = Number(process.env.K360_QA_PORT || 3176);
assert.ok(Number.isInteger(port) && port >= 1024 && port < 65536);
const origin = "http://localhost:" + port;
const tours = Object.keys(offers).map(key => key === "winter-freeride" ? key : "tours/" + key);
const pages = ["terms","legal","privacy","cookies","guide-book","plan-your-trip","my-travel",...tours,"rent","tours/extreme-group",""];
const browser = await chromium.launch({channel:process.env.K360_QA_BROWSER || "msedge"});
const output="coverage/freedom-review";
mkdirSync(output,{recursive:true});
let failed=0;
try {
  for(const lang of ["ru","en"]) {
    const context = await browser.newContext({serviceWorkers:"block",reducedMotion:"reduce",
      storageState:{cookies:[],origins:[{origin,localStorage:[{name:"kyrgyzstan360-cookie-consent-v3",value:"rejected"}]}]}});
    await context.route("**/*", route=>{
      const request=route.request(), url=new URL(request.url());
      if(url.origin!==origin||request.method()!=="GET"||url.pathname.startsWith("/api/"))return route.abort();
      return route.continue();
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(15000);
    for(const route of pages){
      const slug=route.replaceAll("/","-")||"home";
      try{
        errors.length=0;
        await page.setViewportSize({width:1366,height:860});
        const response=await page.goto(origin + "/" + lang + (route?"/"+route:""),{waitUntil:"domcontentloaded",timeout:45000});
        assert.equal(response.status(),200);
        await page.locator("main").first().waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const text=(await page.locator("main").first().innerText()).replace(/\s+/g," ");
        assert.doesNotMatch(text,/EXNO|100% when booking|pay 100%|сразу оплатить 100%|100% стоимости при бронировании/i);
        if(route==="terms"||route==="legal"){
          const seller=page.locator("#operator");
          assert.equal(await seller.locator("a[href^='tel:'],a[href^='mailto:']").count(),2);
          assert.match(await seller.innerText(),/720014/);
          assert.match(await seller.innerText(),/Оптима Банк|Optima Bank/);
          assert.ok(text.includes(tourPayment[lang]));
          assert.ok(text.includes("Freedom Pay"));
        }
        if(route==="terms"){
          for(const id of ["payment","methods","delivery","refunds","guidebook","operator"]){
            assert.equal(await page.locator("#"+id).count(),1,id);
          }
          assert.match(await page.locator("#refunds").innerText(),/100%.*50%.*0%/s);
          assert.equal(await page.locator("#payment strong").count(),2);
          assert.equal(await page.locator("a[href='/"+lang+"/privacy']").count()>=1,true);
        }
        if(route==="guide-book"||route==="terms"){
          assert.ok(text.includes(digitalTerms[lang]),"Missing digital terms");
          assert.match(text,/1 300 (сом|KGS)/);
          assert.match(text,/14[.,]99/);
          assert.match(text,/Freedom Pay/);
        }
        if(route==="my-travel"){
          assert.ok(text.includes(digitalTerms[lang]));
          assert.equal(await page.locator('form[action="/api/freedompay/init"]').count(),0);
        }
        if(tours.includes(route)||route==="plan-your-trip"){
          assert.match(text,/20%.*80%/s);
          assert.equal(await page.locator("main a[href='/"+lang+"/terms#payment']").count(),1);
        }
        if(tours.includes(route))assert.match(text,/KGS|сом/);
        if(route!=="my-travel"){
          await page.locator("footer.k360-footer").scrollIntoViewIfNeeded();
          await page.waitForFunction(()=>[...document.querySelectorAll("footer img[src^='/payment/']")].filter(i=>i.naturalWidth>0).length===3);
          for(const target of ["/terms#payment","/terms#refunds","/terms#delivery","/legal#operator","/privacy"]){
            assert.equal(await page.locator("footer a[href='/"+lang+target+"']").count(),1,target);
          }
        }
        for(const [width,height] of [[1366,860],[390,844],[320,640]]){
          await page.setViewportSize({width,height});
          await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
          const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
          assert.ok(overflow<=1,"overflow "+overflow+"px at "+width);
          if(await page.locator("main.legal-page, main.tour-detail").count()){
            assert.equal(await page.locator("body > .back-button").evaluateAll(links=>links.some(el=>getComputedStyle(el).position==="fixed"&&getComputedStyle(el).display!=="none")),false,"Back button overlaps page content");
          }
          if(tours.includes(route)){
            const link=page.locator(".tour-payment-note a");
            const style=await link.evaluate(el=>[getComputedStyle(el).backgroundColor,parseFloat(getComputedStyle(el).fontSize)]);
            assert.equal(style[0],"rgba(0, 0, 0, 0)","Payment link should inherit the paragraph background");
            assert.ok(style[1]>=14,"Small payment link at "+width);
          }
          if(["terms","legal","guide-book","plan-your-trip","tours/group","winter-freeride","privacy","my-travel"].includes(route)&&width!==390){
            const focus={"terms":"#payment","legal":"#operator .seller-details","guide-book":"#purchase","plan-your-trip":".trip-privacy","tours/group":".tour-payment-note","winter-freeride":".tour-payment-note","privacy":".legal-document article:last-of-type","my-travel":".mt-welcome"}[route];
            await page.locator(focus).first().evaluate(node=>node.scrollIntoView({block:"start",behavior:"instant"}));
            await page.screenshot({path:output+"/"+lang+"-"+slug+"-"+width+".png"});
          }
        }
        assert.deepEqual(errors,[]);
        console.log(lang,slug,"OK");
      }catch(error){
        failed++;
        await page.screenshot({path:output+"/fail-"+lang+"-"+slug+".png"}).catch(()=>{});
        console.error(lang,slug,error.message.slice(0,280));
      }
    }
    await context.close();
  }
}finally{await browser.close()}
assert.equal(failed,0,"Failed page checks");
