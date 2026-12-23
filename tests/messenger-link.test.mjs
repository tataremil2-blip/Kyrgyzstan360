import test from "node:test";
import assert from "node:assert/strict";
import { messengerLinks, messengerPath, messengerPlan } from "../lib/travel/messenger-link.mjs";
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
