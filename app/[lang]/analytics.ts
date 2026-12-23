"use client";

import {
  analyticsLocation, captureAttribution, parseUtmAllowlist, publicAnalyticsPath, publicArticleId, restoreAttribution,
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
let lastPublicPath: string | undefined;
let lastReferrer = "";
let tagInitialized = false;
let configuredConsent: CookieChoice | undefined;
const articleKey = "k360-article-trail-v1";
type ArticleTrail = { article: string; via: string; at: number };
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

// Only carry a consented guide view through a contiguous trip to the enquiry form.
// Plain anchors reload the document, so require a matching same-origin referrer there.
function articleContext(url: URL, newCampaign: boolean) {
  const path = url.pathname;
  const now = Date.now();
  const guide = publicArticleId(path);
  const form = /^\/(en|ru|it|fr)\/plan-your-trip\/?$/.test(path);
  const tour = knownTour(path) || /^\/(en|ru|it|fr)\/(tours|journeys\/(12-days-kyrgyzstan|25-days-central-asia))\/?$/.test(path);
  if (lastPath !== path || newCampaign) {
    let previous = lastPath;
    if (!previous && !guide && !newCampaign && (tour || form)) {
      try {
        const referrer = new URL(document.referrer);
        if (referrer.origin === url.origin) {
          previous = referrer.pathname;
          articleTrail = JSON.parse(sessionStorage.getItem(articleKey) || "null");
        }
      } catch { /* Missing referrer or unavailable session storage. */ }
    }
    if (guide) articleTrail = { article: path, via: path, at: now };
    else if (!newCampaign && (tour || form) && previous && articleTrail?.via === previous &&
             !/^\/(en|ru|it|fr)\/plan-your-trip\/?$/.test(previous)) {
      articleTrail = { ...articleTrail, via: path };
    } else articleTrail = undefined;
  }
  if (articleTrail && (!Number.isFinite(articleTrail.at) || now < articleTrail.at ||
      now - articleTrail.at >= 30 * 60_000 || typeof articleTrail.article !== "string" ||
      !publicArticleId(articleTrail.article))) articleTrail = undefined;
  try {
    if (articleTrail && !form) sessionStorage.setItem(articleKey, JSON.stringify(articleTrail));
    else sessionStorage.removeItem(articleKey);
  } catch { /* Fall back to in-document navigation. */ }
  return articleTrail ? { article_id: publicArticleId(articleTrail.article) } : {};
}

function loadGoogle(browser: AnalyticsWindow, location: string, referrer: string, choice: CookieChoice) {
  if (!id) return;
  Reflect.set(browser, `ga-disable-${id}`, false);
  if (!tagInitialized) {
    const queue = browser.dataLayer ??= [];
    // gtag consumes the arguments object as a command in the data layer.
    // eslint-disable-next-line prefer-rest-params
    browser.gtag ??= function () { queue.push(arguments); };
    browser.gtag("js", new Date());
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

function updateAnalytics() {
  if (typeof window === "undefined" || !id || !/^G-[A-Z0-9]+$/.test(id)) return;
  const browser = window as AnalyticsWindow;
  const url = new URL(browser.location.href);
  const path = publicAnalyticsPath(url.pathname);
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
  const article = articleContext(url, differentCampaign || Boolean(externalArrival));
  const location = analyticsLocation(url.origin, tour && path.endsWith("/detail") ? path.replace(/detail$/,tour) : path, activeVisit);
  const referrer = lastPath === url.pathname ? lastReferrer
    : lastPublicPath ? new URL(lastPublicPath, url.origin).href : activeVisit.referrer;
  loadGoogle(browser, location, referrer, choice);
  // Compare actual paths locally so two different journey/tour details each count.
  if (lastPath !== url.pathname) {
    browser.gtag?.("event", "page_view", {
      send_to: id, page_location: location, page_referrer: referrer, landing_path: activeVisit.landingPath,
      ...article,
    });
    const category = path.split("/")[2];
    const view = category==="winter-freeride" ? "tour_view" : category === "guide-book" ? "guidebook_view" : (category === "tours" || category === "experiences") && path.endsWith("/detail") ? "tour_view" : undefined;
    if (view) emit(browser, view, { send_to:id, page_location:location, page_referrer:referrer,
      landing_path:activeVisit.landingPath, language:path.split("/")[1], tour_id:knownTour(url.pathname), ...article });
    lastPath = url.pathname;
    lastPublicPath = path;
    lastReferrer = referrer;
  }
  return { browser, visit: activeVisit, location, referrer, article };
}

export function syncPublicAnalytics() {
  try {
    return updateAnalytics();
  } catch { /* Tracking errors must never interrupt navigation or form delivery. */ }
}

function emit(browser: AnalyticsWindow, name: string, params: Record<string, string | undefined>) {
  try {
    if (!browser.gtag) return false;
    browser.gtag("event", name, params);
    return true;
  } catch { return false; }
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

type PublicEvent = "begin_checkout" | "map_open" | "map_pdf_click" | "route_pdf_download" | "route_pdf_email" | "mini_guide_open" | "newsletter_requested" | "mini_guide_request" | "join_waitlist" | "whatsapp_click" | "telegram_click" | "build_your_adventure_click" | "trip_request_viewed" | "trip_request_started" |
  "trip_request_submit_attempted" | "trip_request_validation_failed" | "trip_request_failed" |
  "trip_request_verification_failed";

export function trackPublicEvent(name: PublicEvent, language: "en" | "ru" | "it" | "fr",
  reason?: "challenge" | "rate" | "conflict" | "validation" | "unavailable" | "network" | "expired",
  stage?: "client" | "transport" | "api") {
  const context = syncPublicAnalytics();
  if (!context) return false;
  return emit(context.browser, name, {
    send_to: id, language, page_location: context.location, page_referrer: context.referrer,
    landing_path: context.visit.landingPath,
    tour_id: knownTour(new URL(context.browser.location.href).pathname),
    ...context.article,
    ...(reason ? { reason } : {}),
    ...(stage ? { stage } : {}),
  });
}

export function trackAcceptedTripRequest(status: number, result: { reference: string; replayed?: unknown },
  language: "en" | "ru" | "it" | "fr", source = "") {
  if (status !== 201 || result.replayed !== false || !/^WEB-[A-F0-9]{16}$/.test(result.reference)) return;
  if (countedReferences.has(result.reference)) return;
  const context = syncPublicAnalytics();
  if (!context) return;
  // The reference is used only for local deduplication and is never sent to Google.
  const key = `k360-analytics:conversion:${result.reference}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch { /* Keep deduplication in memory when storage is disabled. */ }
  countedReferences.add(result.reference);
  emit(context.browser, "trip_request_conversion", {
    tour_id: knownTour("/"+language+"/tours/"+source),
    ...context.article,
    send_to: id, language, page_location: context.location, page_referrer: context.referrer,
    landing_path: context.visit.landingPath,
  });
}

function channel(visit:Attribution) {
  const tags = Object.fromEntries(Object.entries(visit.campaign).filter(([key]) => key.startsWith("utm_")));
  if (visit.campaign.gclid) {
    tags.utm_source ??= "google";
    tags.utm_medium ??= "cpc";
  }
  if (!tags.utm_source && visit.referrer) {
    const host = new URL(visit.referrer).hostname;
    const source = host==="map.kyrgyzstan360.com" ? "kyrgyzmap" : host==="t.me" ? "telegram" : host.replace(/^www[.]/,"").split(".")[0];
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
  return {analytics:true, referrer:activeVisit?.referrer || undefined};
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
