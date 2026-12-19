// End-to-end regression check for an isolated, local Next preview.
// Start a local Next server with K360_LOCAL_DEMO=1,
// NEXT_TELEMETRY_DISABLED=1 and scripts/deny-env-files.cjs. No credentials.
// Run "node scripts/audit-design.mjs" with Playwright available in NODE_PATH.
// K360_QA_PORT (3176), K360_QA_BROWSER (msedge, chrome or chromium) and
// K360_QA_WIDTHS (390,1360,320) select the test environment. No live URL is accepted.
// K360_QA_RECHECK=1 retests failed, retried and new cases after an initial pass.
// K360_QA_ROUTES=/journeys,/terms also refreshes these paths in both languages.
// K360_QA_VISUAL=1 saves representative Russian viewports to coverage/design/.
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = fileURLToPath(new URL("..", import.meta.url));
const port = Number(process.env.K360_QA_PORT ?? 3176);
const widths = (process.env.K360_QA_WIDTHS ?? "390,1360,320").split(",").map(Number);
if (!Number.isInteger(port) || port < 1024 || port > 65535 || !widths.every(w => Number.isInteger(w) && w >= 320 && w <= 2560))
  throw new Error("Invalid QA port or viewport.");
const origin = "http://127.0.0.1:" + port;
const dir = path.join(root, "coverage");
mkdirSync(dir, { recursive: true });
const report = path.join(dir, "design-report.json");
const visual = process.env.K360_QA_VISUAL==="1";
const examples = new Set(["/ru","/ru/tours","/ru/about-emil","/ru/legal","/ru/tours/group","/ru/guide-book","/ru/journeys","/ru/map","/ru/my-travel"]);
if(visual)mkdirSync(path.join(dir,"design"),{recursive:true});
const xml = await fetch(origin + "/sitemap.xml", {redirect:"error"}).then(r => r.text());
const canonical = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
if (!canonical.length || canonical.some(url => !/^\/(en|ru)(?:\/[a-z0-9-]+)*$/.test(url))) throw new Error("Unexpected sitemap.");
const pages = readdirSync(path.join(root, "app"), {recursive:true})
  .map(file => file.replaceAll("\\", "/")).filter(file => file.endsWith("/page.tsx"))
  .map(file => file.slice(0, -"/page.tsx".length).replace(/\/\([^/]+\)/g,""));
const direct = pages.filter(p => p.startsWith("[lang]") && !p.slice(6).includes("[")).map(p => p.slice(6));
const paths = new Set(canonical.map(p => p.slice(3)));
for (const p of direct) paths.add(p);
if (pages.includes("[lang]/payment/[result]")) {
  paths.add("/payment/pending");
  paths.add("/payment/failed");
}
for (const section of pages.filter(p => p.startsWith("[lang]") && p.includes("[slug]"))) {
  if (![...paths].some(p => p.startsWith(section.slice(6, -6)))) throw new Error("Missing slugs for "+section);
}
const gated = pages.filter(p => /^(account|admin)(\/|$)/.test(p)).map(p => "/" + p.replace("[id]", "00000000-0000-4000-8000-000000000000"));
const locks = [];
for (const url of gated) {
  const status = await fetch(origin+url,{redirect:"manual"}).then(r=>r.status);
  locks.push({url,status});
}
const jobs = [...paths].flatMap(route => ["ru","en"].map(lang => "/"+lang+route))
  .sort((a,b)=>Number(examples.has(b))-Number(examples.has(a)));
const previous=process.env.K360_QA_RECHECK==="1" ? JSON.parse(readFileSync(report,"utf8")).results : [];
const refresh=new Set((process.env.K360_QA_ROUTES||"").split(",").filter(Boolean));
const results=[];
const tests = jobs.flatMap(url=>widths.map(width=>({url,width}))).filter(({url,width})=>{
  if((visual&&examples.has(url))||refresh.has(url.slice(3)||"/"))return true;
  const passed=previous.find(r=>r.url===url && r.width===width && !r.flags.length && r.attemptStatuses?.length===1);
  if (passed) results.push(passed);
  return !passed;
});
const channel = process.env.K360_QA_BROWSER || "msedge";
const browser = await chromium.launch({headless:true, channel, args:["--disable-background-networking","--disable-sync","--no-first-run"]});
console.log("Design checks:", paths.size, "localised pages,", jobs.length, "URLs,",tests.length,"viewports,",gated.length,"legacy locks");
function measure() {
  const root=document.documentElement, style=getComputedStyle;
  const visible=e=>e.getClientRects().length && e.getBoundingClientRect().width>1 && style(e).visibility==="visible" && !e.closest('[aria-hidden="true"],.leaflet-container');
  const all=s=>[...document.querySelectorAll(s)].filter(visible);
  const css=e=> e.tagName.toLowerCase()+(e.classList.length?"."+[...e.classList].slice(0,3).join("."):"");
  const font=e=>style(e).fontFamily.split(",")[0].trim().replaceAll('"',"");
  function box(e) {
    if(!e)return null;
    const s=style(e), b=e.getBoundingClientRect();
    return {element:css(e),font:font(e),size:s.fontSize,weight:s.fontWeight,line:s.lineHeight,tracking:s.letterSpacing,
      color:s.color,bg:s.backgroundColor,round:s.borderRadius,left:Math.round(b.left),right:Math.round(innerWidth-b.right),
      height:Math.round(b.height),padding:s.padding,margin:s.margin};
  }
  const text=all("main h1,main h2,main h3,main p,main a,main li,main button,main input,main select,main textarea,header a,footer a");
  const headings=all("main h1");
  const primary=all(".k360-primary-button,.home-guide-action,.k360-header-cta,.experience-cta,.trip-submit,.guide-button,.tour-detail-cta,.gb-action,.winter-offer-button,.recommended-route-cta,.tour-detail .button,.rent-page .button,.mt button.mt-primary,.mt a.mt-link,.route-pdf > button,.route-pdf-upgrade,.km-guest .guest-access a").filter(e=>!e.matches(":disabled"));
  const secondary=all(".trip-callout-secondary");
  const controls=[...new Set([...primary,...secondary,...all('main button, main a[class*="button"], main a[class*="cta"], main a[class*="action"]')])];
  const offscreen=text.filter(e=>{
    const b=e.getBoundingClientRect();
    if(b.left >= -1 && b.right<=innerWidth+1) return false;
    for(let el=e.parentElement;el&&el!==document.body;el=el.parentElement)
      if(["auto","scroll"].includes(style(el).overflowX))return false;
    return true;
  });
  const unique=els=>[...new Set(els.map(css))].slice(0,12);
  const gutters=all("main > header, main .k360-container, main > section, main > article, footer .k360-container")
    .map(e=>[css(e),Math.round(e.getBoundingClientRect().left),Math.round(innerWidth-e.getBoundingClientRect().right)])
    .filter(([,l,r])=>l>0||r>0).slice(0,12);
  const wrongFonts=text.filter(e=>font(e)!=="K360 Inter");
  const badFamily=unique(wrongFonts);
  const badFamilyDetails=[...new Set(wrongFonts.map(e=>css(e.parentElement)+" > "+css(e)+" ("+font(e)+")"))].slice(0,12);
  const heading=box(headings[0]),header=box(all('header .k360-brand,header > a, header a:has(> .site-symbol)')[0]);
  const token=name=>parseFloat(style(root).getPropertyValue("--k360-"+name));
  const gutter=Math.max(token("gutter"),(innerWidth-token("content"))/2);
  const clipped=unique([...headings,...controls].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2));
  const smallActions=unique(controls.filter(e=>e.matches('a, .trip-submit, .mt-primary, .tour-detail-cta, .recommended-route-cta')&&e.getBoundingClientRect().height<43));
  const pine="rgb(20, 89, 78)";
  const inconsistentActions=[...primary,...secondary].filter(e=>{
    const b=box(e);
    const green=e.closest(".k360-landing,.trip-callout,.experience-copy,.km,.mt,.guide-page,.trip-request,.about-emil-page");
    const soft=secondary.includes(e);
    const background=soft?"rgb(229, 238, 233)":green?pine:"rgb(182, 92, 32)";
    return b.bg!==background||b.color!==(soft?pine:"rgb(255, 255, 255)")||b.round!=="14px"||b.height<52;
  }).map(box);
  const overflow=Math.max(0,root.scrollWidth-innerWidth,document.body.scrollWidth-innerWidth);
  const flags=[];
  if(!document.querySelector("main"))flags.push("missing-main");
  // The full-screen guest map has a screen-reader heading, checked by role below.
  if(document.querySelector("main.km-guest")){
    if(headings.length)flags.push("visible-map-heading");
  }else if(headings.length!==1)flags.push("headings:"+headings.length);
  if(overflow>1)flags.push("overflow:"+overflow);
  // Articles and forms can be narrower. The map is a separate split view.
  if(!document.querySelector("main.km")&&heading&&Math.min(heading.left,heading.right)<gutter-1)flags.push("heading-gutter");
  if(header&&header.left<gutter-1)flags.push("header-gutter");
  if(clipped.length)flags.push("clipped");
  if(smallActions.length)flags.push("small-action");
  if(inconsistentActions.length)flags.push("action-style");
  for (const section of all(".trip-callout")) {
    const block=box(section);
    const actions=all(".trip-callout-actions a").map(box);
    if(block.bg!=="rgb(250, 251, 248)" || Math.abs(block.left-gutter)>1 || Math.abs(block.right-gutter)>1 ||
       !actions.length || actions.some(a=>a.size!=="15px"||a.weight!=="700"||a.left<block.left-1||a.right<block.right-1))flags.push("trip-callout");
  }
  if(badFamily.length||font(document.body)!=="K360 Inter")flags.push("font-family");
  if(![...document.fonts].some(face=>face.family.replaceAll('"',"")==="K360 Inter"&&face.status==="loaded"))flags.push("font-load");
  if(style(document.body).backgroundColor!=="rgb(250, 251, 248)")flags.push("body-bg");
  if(offscreen.length)flags.push("offscreen");
  const buttons=[],seen=new Set();
  for(const e of controls){
    if(seen.has(css(e)))continue;
    seen.add(css(e));buttons.push(box(e));
  }
  return {flags,body:box(document.body),heading,subhead:box(all('main h2')[0]),paragraph:box(all('main p')[0]),
    header,buttons:buttons.slice(0,12),primaryCount:primary.length,inconsistentActions:inconsistentActions.slice(0,8),
    smallActions,clipped,gutter,gutters,offscreen:unique(offscreen),badFamily,badFamilyDetails,overflow};
}
async function worker(){
  const context = await browser.newContext({ serviceWorkers: "block", reducedMotion:"reduce", storageState:{
    cookies:[],origins:[{origin,localStorage:[{name:"kyrgyzstan360-cookie-consent-v3",value:"rejected"}]}]}});
  await context.route("**/*", async route=>{
    const request=route.request(), target=new URL(request.url());
    if(target.origin!==origin || !["GET","HEAD"].includes(request.method()) ||
        target.pathname.startsWith("/api/") || target.pathname.startsWith("/_vercel/") ||
        request.resourceType()==="media" || request.headers()["next-router-prefetch"])return route.abort();
    if(target.pathname==="/_next/image"){
      const src=target.searchParams.get("url");
      if(!src || !src.startsWith("/") || new URL(src,origin).origin!==origin) return route.abort();
      return route.continue({url:origin+src});
    }
    return route.continue();
  });
  while(tests.length){
    const {url,width}=tests.shift();
    const page=await context.newPage();
    await page.setViewportSize({width,height:width>800?900:844});
    const errors=[],assets=[],blockedImageHosts=new Set();
    page.on("request",request=>{
      if(request.resourceType()!=="image")return;
      const u=new URL(request.url());
      if(u.hostname&&u.origin!==origin)blockedImageHosts.add(u.hostname);
    });
    page.on("pageerror",e=>errors.push(e.name));
    page.on("response",r=>{
      if(r.status()<400)return;
      const u=new URL(r.url());
      if(u.origin===origin && !u.pathname.startsWith("/_next/webpack"))assets.push([r.status(),u.pathname]);
    });
    const last=previous.find(r=>r.url===url&&r.width===width);
    let row={url,width,errors,assets,attemptStatuses:[],previousStatuses:last&&[...(last.previousStatuses||[]),...(last.attemptStatuses||[])]};
    try {
      const hash=url.endsWith('/shared-trip')?'#stops=bishkek,issyk,karakol':'';
      for(let attempt=0;attempt<3;attempt++){
        // Cold development builds may briefly return 500 while writing manifests.
        // Retain every HTTP status, including any recovered first-load failure.
        // Clear the failed document first. Repeating a URL with a fragment can
        // otherwise be a same-document navigation without a new HTTP request.
        if(attempt)await page.goto("about:blank");
        errors.length=assets.length=0;
        const main=await page.goto(origin+url+hash,{waitUntil:"domcontentloaded",timeout:90000});
        row.status=main?.status();
        row.attemptStatuses.push(row.status);
        if(row.status&&row.status<500)break;
      }
      row.resolved=new URL(page.url()).pathname;
      if(row.status===200&&hash)await page.waitForSelector(".shared-itinerary li:nth-child(3)",{timeout:10000});
      if(row.status===200&&url.endsWith("/map"))await page.waitForSelector(".leaflet-marker-pane .km-pin",{timeout:10000});
      await page.evaluate(async()=>{await document.fonts.ready; await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
      row={...row,...await page.evaluate(measure)};
      if(url.endsWith("/map")){
        const map=page.locator("main.km-guest");
        const name=url.startsWith("/ru/")?"Карта Кыргызстана":"Map of Kyrgyzstan";
        const title=map.getByRole("heading",{level:1});
        if(await title.count()!==1 || await map.locator("h1").and(map.getByRole("heading",{level:1,name,exact:true})).count()!==1)
          row.flags.push("map-heading");
      }
      if(visual&&[390,1360].includes(width)&&examples.has(url)&&row.status===200) {
        const name=(url.slice(4).replaceAll("/","-")||"home")+"-"+width+".png";
        await page.evaluate(async()=>Promise.allSettled([...document.images]
          .filter(img=>img.getBoundingClientRect().top<innerHeight&&img.getBoundingClientRect().bottom>0&&img.width&&img.height)
          .map(img=>img.decode())));
        await page.screenshot({path:path.join(dir,"design",name),animations:"disabled",style:"nextjs-portal {display:none !important}"});
      }
      if(row.status!==200)row.flags.push("http:"+row.status);
      if(row.resolved!==(url.endsWith("/plan-my-trip")?url.replace("plan-my-trip","plan-your-trip"):url))row.flags.push("redirect");
      if(errors.length)row.flags.push("runtime");
      if(assets.length)row.flags.push("asset");
    } catch(e) {row.flags=["navigation:"+e.name];}
    finally{await page.close();row.blockedImageHosts=[...blockedImageHosts].sort();}
    results.push(row);
    if(results.length%12===0||!tests.length){
      writeFileSync(report,JSON.stringify({jobs,locks,widths,results},null,2));
      console.log(results.length+"/"+(jobs.length*widths.length),row.url,row.width);
    }
  }
  await context.close();
}
// A single worker prevents competing cold builds in the local dev server.
try{await worker();}finally{await browser.close();}
results.sort((a,b)=>a.url.localeCompare(b.url)||a.width-b.width);
writeFileSync(report,JSON.stringify({jobs,locks,widths,results},null,2));
const failures=results.filter(row=>row.flags.length);
console.log("Checked",results.length,"cases.",failures.length,"with flags. Details:",report);
for (const row of failures) console.log(row.url,row.width,row.flags.join(","),row.badFamily,row.offscreen);
for (const row of results) if(row.attemptStatuses?.length>1)console.log("Retries:",row.url,row.width,row.attemptStatuses);
if(failures.length||locks.some(item=>item.status!==404))process.exitCode=1;
