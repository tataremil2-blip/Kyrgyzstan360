"use client";

import {
  analyticsLocation, captureAttribution, parseUtmAllowlist, publicAnalyticsPath, publicArticleId, publicPlaceId, restoreAttribution,
  withoutAdClick, type Attribution,
} from "./analytics-attribution";
import { cookieConsentKey, type CookieChoice } from "./browser-preferences";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const approvedUtm = parseUtmAllowlist(process.env.NEXT_PUBLIC_GA_UTM_ALLOWLIST);
const attributionKey = "k360-analytics-attribution-v1";
const countedReferences = new Set<string>();
let firstVisit: Attribution | undefined;
const firstKey = "k360-first-campaign-v1";
let initialVisit: Attribution | undefined;
let activeVisit: Attribution | undefined;
let lastPath: string | undefined;
let viewedKey: string | undefined;
let lastPublicPath: string | undefined;
let lastReferrer = "";
let tagInitialized = false;
let configuredConsent: CookieChoice | undefined;
const articleKey = "k360-article-trail-v1";
type ArticleTrail = { article?: string; place?: string; via: string; at: number };
let articleTrail: ArticleTrail | undefined;

function consentChoice(): CookieChoice | undefined {
  try {
    const stored = localStorage.getItem(cookieConsentKey);
    if (stored === "rejected" || stored === "accepted" || stored === "accepted-attribution") return stored;
  } catch { /* Storage may be disabled. */ }
}

function deactivate(browser: AnalyticsWindow, clearVisit: boolean) {
  if (!id) return;
  Reflect.set(browser, `ga-disable-${id}`, true);
  if (configuredConsent) {
    browser.gtag?.("consent", "update", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
  }
  configuredConsent = undefined;
  lastPath = undefined;
  lastPublicPath = undefined;
  lastReferrer = "";
  if(clearVisit)try{sessionStorage.removeItem("km-verified-at")}catch{/* Storage unavailable. */}
  if (clearVisit || activeVisit) {
    initialVisit = undefined;
    activeVisit = undefined;
    firstVisit = undefined;
    articleTrail = undefined;
    try { sessionStorage.removeItem(articleKey); } catch {}
    try { sessionStorage.removeItem(firstKey); } catch {}
    try { sessionStorage.removeItem(attributionKey); } catch { /* Storage may be disabled. */ }
  }
}

const enquiryPath = /^\/(?:en|ru|it|fr)\/plan-your-trip\/?$/;
const rentalPath = /^\/(?:en|ru|it|fr)\/rent\/?$/;
function tourPage(path: string) {
  return knownTour(path) || /^\/(?:en|ru|it|fr)\/(?:tours|journeys\/(?:12-days-kyrgyzstan|25-days-central-asia))\/?$/.test(path);
}

// Never spread a session storage object into events. Revalidate every identifier after reload.
function validTrail(value: ArticleTrail | undefined, now: number): ArticleTrail | undefined {
  if (!value || typeof value.via !== "string" || !publicAnalyticsPath(value.via) || !Number.isFinite(value.at) ||
      now < value.at || now - value.at >= 30 * 60_000) return;
  const article = typeof value.article === "string" && publicArticleId(value.article) ? value.article : undefined;
  const place = typeof value.place === "string" && publicPlaceId(value.place) ? value.place : undefined;
  if (!article && !place) return;
  if (value.via !== article && value.via !== place && !rentalPath.test(value.via) &&
      !tourPage(value.via) && !enquiryPath.test(value.via)) return;
  return { article, place, via: value.via, at: value.at };
}

// Follow only a continuous path through a guide, place, tour or rental to the form.
// On a full navigation the referrer must match the last consented page in this tab.
function contentContext(url: URL, newCampaign: boolean) {
  const path = url.pathname;
  const now = Date.now();
  const guide = publicArticleId(path);
  const place = publicPlaceId(path);
  const form = enquiryPath.test(path);
  const allowed = guide || place || form || rentalPath.test(path) || tourPage(path);
  if (newCampaign || !allowed) articleTrail = undefined;
  if (allowed && (lastPath !== path || newCampaign)) {
    let previous = lastPath;
    if (!previous && !newCampaign) {
      try {
        const referrer = new URL(document.referrer);
        if (referrer.origin === url.origin) {
          previous = referrer.pathname;
          articleTrail = JSON.parse(sessionStorage.getItem(articleKey) || "null");
        }
      } catch { /* Missing referrer or unavailable session storage. */ }
    }
    const prior = previous && !enquiryPath.test(previous) && articleTrail?.via === previous
      ? validTrail(articleTrail, now) : undefined;
    if (guide || place || prior) {
      articleTrail = {
        article: guide ? path : prior?.article,
        place: place ? path : prior?.place,
        via: path,
        at: prior?.at ?? now,
      };
    } else articleTrail = undefined;
  }
  articleTrail = validTrail(articleTrail, now);
  try {
    if (articleTrail && !form) sessionStorage.setItem(articleKey, JSON.stringify(articleTrail));
    else sessionStorage.removeItem(articleKey);
  } catch { /* Fall back to in-document navigation. */ }
  return {
    ...(articleTrail?.article && { article_id: publicArticleId(articleTrail.article) }),
    ...(articleTrail?.place && { place_id: publicPlaceId(articleTrail.place) }),
  };
}

function loadGoogle(browser: AnalyticsWindow, location: string, referrer: string, choice: CookieChoice) {
  if (!id) return;
  Reflect.set(browser, `ga-disable-${id}`, false);
  if (!tagInitialized) {
    const queue = browser.dataLayer ??= [];
    // gtag consumes the arguments object as a command in the data layer.
    // eslint-disable-next-line prefer-rest-params
    browser.gtag ??= function () { queue.push(arguments); };
    // A linked destination can auto-configure on js, before the explicit config.
    // Suppress its raw-URL view before bootstrap, including on a map deep link.
    browser.gtag("set", "send_page_view", false);
    browser.gtag("consent", "default", {
      analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
  }
  if (configuredConsent !== choice) {
    browser.gtag?.("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: choice === "accepted-attribution" ? "granted" : "denied",
      ad_personalization: "denied",
    });
    configuredConsent = choice;
  }
  // Keep the tag defaults sanitized as well as each event payload.
  browser.gtag?.("set", { page_location: location, page_referrer: referrer, page_title: "Kyrgyzstan360" });
  if (tagInitialized) return;
  browser.gtag?.("js", new Date());
  browser.gtag?.("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: location,
    page_referrer: referrer,
  });
  const script = document.createElement("script");
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
  tagInitialized = true;
}

// Distinguish published stories locally even though GA4 sees /journeys/detail.
// Do not import the full journey catalogue into the browser bundle.
const journeyIds = new Set([
  "25-days-central-asia", "12-days-kyrgyzstan", "birthday-in-kyrgyzstan", "colors-and-traditions",
  "private-adventure-with-friends", "4x4-adventure-with-friends", "summer-festival-adventure",
  "freeride-in-jyrgalan", "winter-adventures-kyrgyzstan", "fwtq-kyrgyzstan",
]);

// This key survives consent changes only in memory. Never retain a raw unknown slug.
function viewKey(pathname: string, path: string | undefined) {
  if (!path?.endsWith("/detail")) return path;
  const [, , section, slug] = pathname.split("/");
  if (knownTour(pathname) || (section === "tours" && slug === "extreme-group") ||
      (section === "journeys" && journeyIds.has(slug))) return pathname;
  return path;
}

function updateAnalytics() {
  if (typeof window === "undefined" || !id || !/^G-[A-Z0-9]+$/.test(id)) return;
  const browser = window as AnalyticsWindow;
  const url = new URL(browser.location.href);
  const path = publicAnalyticsPath(url.pathname);
  const key = viewKey(url.pathname, path);
  // During consent, lastPath also distinguishes two unlisted detail pages.
  if (viewedKey !== key || (lastPath && lastPath !== url.pathname)) viewedKey = undefined;
  if(path?.endsWith("/map")&&browser.navigator?.onLine===false)return;
  if (!path) {
    deactivate(browser, false);
    return;
  }

  const choice = consentChoice();
  if (!choice || choice === "rejected") {
    // Hold the first landing route only in this document until a choice is made.
    // No analytics storage or external request exists before opt-in.
    if (!choice && !initialVisit) initialVisit = captureAttribution(url, document.referrer, approvedUtm);
    deactivate(browser, choice === "rejected");
    return;
  }

  let restored: Attribution | undefined;
  if (!activeVisit) {
    try {
      const value = sessionStorage.getItem(attributionKey);
      if (value) restored = restoreAttribution(value, url.origin, approvedUtm);
    } catch { /* Storage may be disabled. */ }
  }
  const capture = initialVisit ?? captureAttribution(url, document.referrer, approvedUtm);
  if (!capture) return;
  const visit = choice === "accepted-attribution" ? capture : withoutAdClick(capture);
  const saved = activeVisit ?? restored;
  const differentCampaign = Object.entries(visit.campaign).some(([key, value]) =>
    saved?.campaign[key as keyof Attribution["campaign"]] !== value);
  const externalArrival = !activeVisit && visit.referrer && visit.referrer !== saved?.referrer;
  const attributed = saved && !differentCampaign && !externalArrival ? saved : visit;
  activeVisit = choice === "accepted-attribution" ? attributed : withoutAdClick(attributed);
  initialVisit = undefined;
  if (!firstVisit) {
    try {
      firstVisit = restoreAttribution(sessionStorage.getItem(firstKey) || "", url.origin, approvedUtm);
    } catch { /* Memory fallback */ }
    const original=firstVisit || activeVisit;
    firstVisit = withoutAdClick(original);
    if (original.campaign.gclid) {
      firstVisit.campaign.utm_source ??= "google";
      firstVisit.campaign.utm_medium ??= "cpc";
    }
    try { sessionStorage.setItem(firstKey, JSON.stringify(firstVisit)); } catch { /* Memory fallback */ }
  }
  try { sessionStorage.setItem(attributionKey, JSON.stringify(activeVisit)); } catch { /* Storage may be disabled. */ }

  const tour = knownTour(url.pathname);
  const content = contentContext(url, differentCampaign || Boolean(externalArrival));
  const location = analyticsLocation(url.origin, tour && path.endsWith("/detail") ? path.replace(/detail$/,tour) : path, activeVisit);
  const referrer = lastPath === url.pathname ? lastReferrer
    : lastPublicPath ? new URL(lastPublicPath, url.origin).href : activeVisit.referrer;
  loadGoogle(browser, location, referrer, choice);
  if (!viewedKey) {
    browser.gtag?.("event", "page_view", {
      send_to: id, page_location: location, page_referrer: referrer, landing_path: activeVisit.landingPath,
      language: path.split("/")[1], ...content,
    });
    const category = path.split("/")[2];
    const view = category==="winter-freeride" ? "tour_view" : category === "guide-book" ? "guidebook_view" : (category === "tours" || category === "experiences") && path.endsWith("/detail") ? "tour_view" : undefined;
    if (view) emit(browser, view, { send_to:id, page_location:location, page_referrer:referrer,
      landing_path:activeVisit.landingPath, language:path.split("/")[1], tour_id:knownTour(url.pathname), ...content });
    viewedKey = key;
  }
  lastPath = url.pathname;
  lastPublicPath = path;
  lastReferrer = referrer;
  return { browser, visit: activeVisit, location, referrer, content };
}

export function syncPublicAnalytics() {
  try {
    return updateAnalytics();
  } catch { /* Tracking errors must never interrupt navigation or form delivery. */ }
}

function emit(browser: AnalyticsWindow, name: string, params: Record<string, string | number | undefined>) {
  try {
    if (!browser.gtag) return false;
    browser.gtag("event", name, params);
    return true;
  } catch { return false; }
}

// One transport and one sanitized page context, also during a navigation flush.
export function mapTransport(){
  const context=syncPublicAnalytics();
  if(!context||!/^\/(en|ru|it|fr)\/map\/?$/.test(window.location.pathname))return;
  const language=window.location.pathname.split("/")[1];
  return (name:string,fields:Record<string,string|number>)=>{
    const choice=consentChoice();
    if(!navigator.onLine||!choice||choice==="rejected"||choice!==configuredConsent)return false;
    return emit(context.browser,name,{...fields,language,send_to:id,
      page_location:context.location,page_referrer:context.referrer,transport_type:"beacon"});
  };
}

function knownTour(path:string) {
  const [, , section,slug]=path.split("/");
  if(section==="winter-freeride")return "winter-freeride-8-days";
  if(section==="experiences")return ["mountains-hiking","horse-riding-nomadic-life","4x4-expeditions","silk-road-culture","nature-photography","skiing-freeride","water-adventures","eagle-hunting-traditions"].includes(slug)?slug:undefined;
  if(section!=="tours")return;
  return [
    "individual", "group", "highland-loop", "osh-to-bishkek", "central-asia-25-days",
    "journey-12-days-kyrgyzstan", "journey-25-days-central-asia", "journey-colors-and-traditions",
    "journey-summer-festival-adventure",
    "winter-freeride-8-days", "ski-weekend-bishkek", "ski-weekend-almaty", "kel-suu-winter-expedition", "enilchek-winter-expedition",
  ].includes(slug) ? slug : undefined;
}

type PublicEvent = "map_benefits_view" | "map_access_click" | "begin_checkout" | "map_link_click" | "map_info_click" | "map_pdf_click" | "route_pdf_download" | "route_pdf_email" |
  "mini_guide_open" | "newsletter_requested" | "mini_guide_request" | "join_waitlist" | "whatsapp_click" | "telegram_click" |
  "build_your_adventure_click" | "rental_click" | "tour_click" | "trip_request_viewed" | "trip_request_started" |
  "trip_request_submit_attempted" | "trip_request_validation_failed" | "trip_request_failed" |
  "trip_request_verification_failed";

// Use the destination only for classification. Query strings, chat links and map stops are private.
export function trackPublicLink(href: string, adventure: boolean, placement?: string) {
  const current = window.location;
  const lang = current.pathname.split("/")[1];
  if (lang !== "fr" && lang !== "it" && lang !== "ru" && lang !== "en") return;
  let target: URL;
  try { target = new URL(href, current.href); } catch { return; }
  if (target.origin !== current.origin) {
    if (target.protocol !== "https:") return;
    if (target.hostname === "map.kyrgyzstan360.com") {
      if(target.pathname==="/premium"&&target.searchParams.get("feature")!=="pdf"){
        trackPublicEvent("map_info_click",lang);
        return;
      }
      trackPublicEvent(target.searchParams.get("feature") === "pdf" ? "map_pdf_click" : "map_link_click", lang);
    } else if (target.hostname === "wa.me" || target.hostname === "t.me") {
      trackPublicEvent(target.hostname === "wa.me" ? "whatsapp_click" : "telegram_click", lang, { placement });
    }
    return;
  }
  const path = target.pathname;
  if (path === current.pathname) {
    if(path.endsWith("/kyrgyzmap")&&["#access","#premium"].includes(target.hash))trackPublicEvent("map_access_click",lang);
    return;
  }
  if (/^\/(?:en|ru|it|fr)\/map\/?$/.test(path)) {
    trackPublicEvent(target.searchParams.get("feature") === "pdf" ? "map_pdf_click" : "map_link_click", lang);
  } else if (!current.pathname.endsWith("/map")&&/^\/(?:en|ru|it|fr)\/kyrgyzmap\/?$/.test(path)) {
    trackPublicEvent("map_info_click", lang);
  } else if (adventure && enquiryPath.test(path)) {
    trackPublicEvent("build_your_adventure_click", lang);
  } else if (rentalPath.test(path)) {
    trackPublicEvent("rental_click", lang);
  } else if (tourPage(path) && publicAnalyticsPath(path)) {
    trackPublicEvent("tour_click", lang, { targetPath: path });
  }
}

export type RentalType = "car" | "motorcycle" | "equipment" | "other";
function rentalFields(type?: RentalType) {
  return type && ["car", "motorcycle", "equipment", "other"].includes(type)
    ? { request_type: "rental", rental_type: type } : {};
}

type EventDetails = {
  placement?: string;
  reason?: "challenge" | "rate" | "conflict" | "validation" | "unavailable" | "network" | "expired";
  stage?: "client" | "transport" | "api";
  rentalType?: RentalType;
  targetPath?: string;
};

export function trackPublicEvent(name: PublicEvent, language: "en" | "ru" | "it" | "fr",
  { reason, stage, rentalType, targetPath, placement }: EventDetails = {}) {
  const context = syncPublicAnalytics();
  if (!context) return false;
  return emit(context.browser, name, {
    send_to: id, language, page_location: context.location, page_referrer: context.referrer,
    landing_path: context.visit.landingPath,
    tour_id: knownTour(new URL(context.browser.location.href).pathname),
    ...context.content,
    ...rentalFields(rentalType),
    ...((name === "whatsapp_click" || name === "telegram_click") &&
      placement && ["form", "tour", "rental", "route"].includes(placement) && { contact_placement: placement }),
    ...(targetPath && { target_tour_id: knownTour(targetPath) }),
    ...(reason ? { reason } : {}),
    ...(stage ? { stage } : {}),
  });
}

export function trackAcceptedTripRequest(status: number, result: { reference: string; replayed?: unknown; crmStored?: unknown },
  language: "en" | "ru" | "it" | "fr", source = "", rentalType?: RentalType) {
  // Preview email receipts and guide subscriptions also return a 201 and a reference.
  if (status !== 201 || result.crmStored !== true || result.replayed !== false ||
    !/^WEB-[A-F0-9]{16}$/.test(result.reference)) return;
  if (countedReferences.has(result.reference)) return;
  const context = syncPublicAnalytics();
  if (!context) return;
  // The reference is used only for local deduplication and is never sent to Google.
  const key = `k360-analytics:conversion:${result.reference}`;
  try { if (sessionStorage.getItem(key)) return; } catch { /* Memory fallback */ }
  const queued = emit(context.browser, "trip_request_conversion", {
    tour_id: knownTour("/"+language+"/tours/"+source),
    ...context.content,
    ...rentalFields(rentalType),
    send_to: id, language, page_location: context.location, page_referrer: context.referrer,
    landing_path: context.visit.landingPath,
  });
  if (!queued) return;
  countedReferences.add(result.reference);
  try { sessionStorage.setItem(key, "1"); } catch { /* Memory fallback */ }
}

function channel(visit:Attribution) {
  const tags = Object.fromEntries(Object.entries(visit.campaign).filter(([key]) => key.startsWith("utm_")));
  if (visit.campaign.gclid) {
    tags.utm_source ??= "google";
    tags.utm_medium ??= "cpc";
  }
  if (!tags.utm_source && visit.referrer) {
    const host = new URL(visit.referrer).hostname;
    const source = host === "map.kyrgyzstan360.com" || host === "kyrgyzcraft-journey.iphone11proemil.chatgpt.site"
      ? "kyrgyzmap" : host === "t.me" ? "telegram" : host.replace(/^www[.]/,"").split(".")[0];
    tags.utm_source = source;
    tags.utm_medium ??= ["google","yandex","bing","duckduckgo"].includes(source) ? "organic" : "referral";
  }
  if (!tags.utm_source) tags.utm_source="unattributed";
  return tags;
}

// A local choice only. Never initialise a tracker or send identifiers on account pages.
export function contactMeasurement() {
  const choice = consentChoice();
  if (choice !== "accepted" && choice !== "accepted-attribution") return {};
  return {
    analytics: true,
    landingPath: firstVisit?.landingPath ?? activeVisit?.landingPath,
    referrer: activeVisit?.referrer || undefined,
  };
}

export function inquiryCampaign() {
  const choice=consentChoice();
  if (!activeVisit || (choice!=="accepted" && choice!=="accepted-attribution")) return {};
  const latest=channel(choice==="accepted"?withoutAdClick(activeVisit):activeVisit);
  if (!firstVisit) return latest;
  const first=channel(firstVisit);
  if (first.utm_source!==latest.utm_source || first.utm_medium!==latest.utm_medium || first.utm_campaign!==latest.utm_campaign) {
    return {...latest,first_source:first.utm_source,first_medium:first.utm_medium||"unknown",first_campaign:first.utm_campaign||"unknown"};
  }
  return latest;
}

export function trackBookPurchase(transaction:string,language:"en"|"ru" | "it" | "fr"){
  if(!/^k360-[a-f0-9]{32}$/.test(transaction) || countedReferences.has(transaction))return;
  const context=syncPublicAnalytics();
  if(!context?.browser.gtag)return;
  const key="k360-paid:"+transaction;
  try{if(sessionStorage.getItem(key))return;}catch{}
  try{
    context.browser.gtag("event","purchase",{send_to:id,language,transaction_id:transaction,currency:"KGS",value:1300,
      page_location:context.location,page_referrer:context.referrer,items:[{item_id:"guide-2027",item_name:"Kyrgyzstan360 Travel Guide 2027",price:1300,quantity:1}]});
    countedReferences.add(transaction);
    sessionStorage.setItem(key,"1");
  }catch{ /* Analytics must never block order status. */ }
}
