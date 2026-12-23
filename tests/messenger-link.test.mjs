import test from "node:test";
import assert from "node:assert/strict";
import { messengerLinks, messengerPath, messengerPlan, shareTargets } from "../lib/travel/messenger-link.mjs";
import { sharedPath, sharedSummary } from "../lib/travel/shared-plan.mjs";

const origin = "https://www.kyrgyzstan360.com";
const stops = ["bishkek", "burana", "karakol", "bishkek"];
const input = { days: 3, km: 845, nights: [0,0,2,0], via: [[1,"1527121",0]] };
const message = "KyrgyzMap · Иссык-Куль & montagnes";

test("WhatsApp and Telegram transfer the same fragment-free invitation, in every language", () => {
  for (const lang of ["ru","en","fr","it"]) {
    const original = new URL(sharedPath(lang,stops,input), origin);
    const short = new URL(messengerPath(lang,original.hash), origin);
    assert.equal(short.pathname, "/"+lang+"/r");
    assert.ok(short.href.length < original.href.length);
    assert.equal(short.hash, "");
    assert.match(short.search, /^\?p=[a-zA-Z0-9_-]+x$/);
    const {whatsapp,telegram} = messengerLinks(short.href,message);
    assert.equal(new URL(whatsapp).searchParams.get("text"), message+"\n"+short.href);
    assert.equal(new URL(telegram).searchParams.get("text"), message);
    assert.equal(new URL(telegram).searchParams.get("url"),short.href);
    for (const messenger of [whatsapp,telegram]) assert.equal(new URL(messenger).hash,"");
    const received = messengerPlan(short.searchParams.get("p"));
    assert.equal(received,original.hash);
    assert.deepEqual(sharedSummary(received),{days:3,count:4,km:845});
  }
});

test("a missing, repeated, clipped or malformed parameter cannot open a different trip", () => {
  const hash = new URL(sharedPath("en",stops,input),origin).hash;
  const code = new URL(messengerPath("en",hash),origin).searchParams.get("p");
  for (const p of [null,undefined,"",[code,code],code.slice(0,-1),"https://example.org/x",code.slice(0,-5)+"x",code+"!"]) {
    assert.equal(messengerPlan(p),"");
  }
  assert.equal(messengerPath("en","#login=private"),"");
});

test("protected previews keep test links out of the clipboard and messenger targets", () => {
  for (const lang of ["ru","en","it","fr"]) {
    const original = sharedPath(lang,stops,input);
    const preview = "https://project-git-example.vercel.app";
    const live = shareTargets(origin,lang,original);
    const test = shareTargets(preview,lang,original);
    assert.equal(test.url,origin+original);
    assert.equal(test.testUrl.replace(preview,origin),live.url);
    assert.equal(live.testUrl,"");
    assert.equal(messengerPlan(new URL(live.url).searchParams.get("p")),new URL(test.url).hash);
    for (const {url} of [test,live]) {
      const send = messengerLinks(url,message);
      assert.ok(!JSON.stringify(send).includes("vercel.app"));
      assert.equal(new URL(send.telegram).searchParams.get("url"),url);
      assert.equal(new URL(send.whatsapp).searchParams.get("text"),message+"\n"+url);
    }
    assert.deepEqual(shareTargets(preview,lang,""),{url:"",testUrl:""});
  }
});
