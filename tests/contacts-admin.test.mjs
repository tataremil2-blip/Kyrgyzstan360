import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";
import React from "react";
import * as jsx from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { fixture } from "./contacts-admin-fixture.mjs";

const actor = "10000000-0000-4000-8000-000000000001";
const origin = "https://admin.invalid";
const source = readFileSync(new URL("../lib/contacts/admin.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const row = fixture.rows[1];
const list = { action: "list", filters: {} };
const download = { action: "export", filters: {} };

test("admin HTML has no preloaded contacts and the export control is visible only for the owner", () => {
  const src = readFileSync(new URL("../app/admin/(protected)/contacts/Contacts.tsx", import.meta.url), "utf8");
  const compiled = ts.transpileModule(src, {compilerOptions:{
    module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022, jsx:ts.JsxEmit.ReactJSX,
  }});
  const exports = {};
  vm.runInNewContext(compiled.outputText, { exports, require:key=>({"react":React,"react/jsx-runtime":jsx}[key]) });
  const render = initial => renderToStaticMarkup(React.createElement(exports.default,{ initial }));
  assert.ok(!render().includes(row.email));
  const staff = render({...fixture,owner:false});
  assert.match(staff,/method="post"/i);
  assert.ok(staff.includes(row.email));
  assert.ok(!staff.includes("Export CSV"));
  assert.ok(render(fixture).includes("Export CSV"));
});

function harness({ enabled = true, auth = true, staff = true, owner = false, data = fixture, error = null } = {}) {
  const exports = {}, calls = [], predicates = [];
  const deps = {
    "@/lib/admin/auth": { authClient: async () => ({
      auth: { getUser: async () => ({ data: { user: auth ? { id: actor } : null } }) },
    }) },
    "@/lib/travel-requests/database": { database: () => ({
      from(table) {
        assert.equal(table, "staff_members");
        return this;
      },
      select() { return this; },
      eq(key, value) { predicates.push([key, value]); return this; },
      async maybeSingle() { return { data: staff ? { user_id: actor, contacts_owner: owner } : null }; },
      async rpc(name, args) { calls.push([name, structuredClone(args)]); return { data, error }; },
    }) },
    "@/lib/travel-requests/validation": { uuidPattern: /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i },
    "./registry": { contactsEnabled: () => enabled },
  };
  vm.runInNewContext(js, { exports, require: name => deps[name], URL, Request, Response });
  async function send(payload, endpoint = "data", extra = {}) {
    const request = new Request(origin + "/admin/contacts/" + endpoint, {
      method: "POST", headers: { origin, "Content-Type": "application/json", ...extra },
      body: JSON.stringify(payload),
    });
    const res = await exports.contactRequest(request, endpoint);
    assert.match(res.headers.get("cache-control"), /no-store/);
    if (!res.ok) assert.equal(await res.text(), "");
    return res;
  }
  return { send, calls, predicates };
}

test("contacts disabled, anonymous, inactive staff, cross-origin and non-JSON requests never reach data", async () => {
  for (const [options, status] of [[{enabled:false},404],[{auth:false},401],[{staff:false},403]]) {
    const {send, calls} = harness(options);
    assert.equal((await send(list)).status, status);
    assert.equal((await send(download, "export")).status, status);
    assert.equal((await send({action:"detail", id:row.contact_id})).status, status);
    assert.deepEqual(calls, []);
  }
  const {send, calls} = harness({owner:true});
  for (const extra of [{origin:""},{origin:"https://other.invalid"},{"sec-fetch-site":"cross-site"}]) {
    assert.equal((await send(download,"export",extra)).status, 403);
  }
  assert.equal((await send(list, "data", {"Content-Type":"text/plain"})).status, 415);
  assert.equal((await send({...list, oversized:" ".repeat(8200)})).status, 413);
  assert.deepEqual(calls, []);
});

test("list uses the current session, excludes tests by default and passes search via POST", async () => {
  const {send, calls, predicates} = harness();
  const filters = { q: row.email, locale:"fr", from:"2026-02-03", to:"2026-03-14", verified:"yes",
    premium:"active", source:"premium", marketing:"opt_in" };
  const response = await send({...list, filters, page:3, actor:row.contact_id, owner:true});
  assert.equal(response.status, 200);
  assert.equal((await response.json()).owner, false);
  assert.deepEqual(predicates, [["user_id",actor],["active",true]]);
  assert.deepEqual(calls, [["crm_contact_list", {
    p_actor:actor, p_filters:{...filters,test:"no"}, p_offset:80, p_limit:40, p_export:false,
  }]]);
});

test("invalid filters, IDs and page bounds cannot broaden exports", async () => {
  const {send, calls} = harness({owner:true});
  for (const filters of [null, [], {source:"invalid/"}, {premium:"paid"}, {from:"2026-02-30"},
    {from:"2026-07-11",to:"2026-07-10"}, {q:["a"]}, {segment:"all"}, {foo:"bar"}]) {
    assert.equal((await send({...download,filters},"export")).status, 400);
  }
  assert.equal((await send({...download,page:2},"export")).status, 400);
  assert.equal((await send({...list,page:-1})).status,400);
  assert.equal((await send({action:"detail",id:"fake"})).status,400);
  assert.deepEqual(calls, []);
});

test("details must match requested contact, errors are opaque", async () => {
  const action = {action:"detail",id:row.contact_id};
  assert.equal((await harness({data:fixture.rows[0]}).send(action)).status,404);
  assert.equal((await harness({error:{message:row.email}}).send(action)).status,503);
  const {send, calls} = harness({data:{...row,events:[]}});
  const result = await send(action);
  assert.deepEqual((await result.json()).events,[]);
  assert.deepEqual(calls,[["crm_contact_detail",{p_actor:actor,p_id:row.contact_id}]]);
});

test("export, delete and unsubscribe require owner access and mutations require per-contact confirmation", async () => {
  const staff = harness();
  assert.equal((await staff.send({...download,owner:true},"export")).status,403);
  for (const action of ["delete","unsubscribe"]) {
    const id = row.contact_id;
    const confirmed = {action,id,confirm:action+":"+id};
    assert.equal((await staff.send(confirmed)).status,403);
    const {send,calls} = harness({owner:true,data:true});
    assert.equal((await send({action,id})).status,400);
    assert.equal((await send({...confirmed,id:fixture.rows[0].contact_id})).status,400);
    assert.equal((await send(confirmed)).status,204);
    assert.deepEqual(calls,[["crm_contact_"+action,{p_actor:actor,p_id:id}]]);
  }
  assert.deepEqual(staff.calls,[]);
});

test("CSV uses audited RPC, filters, quotes and formula protection, and rejects incomplete exports", async () => {
  const names = ["=1+1", "\t+123", "\u200b-42", "@sum", "＠ref", 'a,"b"\nc'];
  const data = {rows:names.map(name=>({...row,name})),total:names.length};
  const {send,calls} = harness({owner:true,data});
  const response = await send({...download,filters:{locale:"fr"}},"export");
  assert.equal(response.status,200);
  assert.match(response.headers.get("content-disposition"),/attachment/);
  const lines = (await response.text()).trimEnd().split("\r\n");
  assert.equal(lines.length,7);
  for (const line of lines.slice(1,-1)) assert.ok(line.includes(',"\''));
  assert.ok(lines[6].includes('"a,""b"" c"'));
  assert.deepEqual(calls,[["crm_contact_list",{
    p_actor:actor,p_filters:{test:"no",locale:"fr"},p_limit:10000,p_offset:0,p_export:true,
  }]]);
  const partial = harness({owner:true,data:{rows:[row],total:2}});
  assert.equal((await partial.send(download,"export")).status,409);
});

test("newsletter export requires verified, unflagged, unsuppressed contacts with explicit travel news consent", async () => {
  const payload = {...download,filters:{segment:"marketing",test:"all"}};
  for (const change of [{verified_at:null},{is_test:true},{suspect:true},{suppressed:true},{marketing_status:"unknown"},
    {marketing_status:"pending"},{marketing_status:"unsubscribed"},{consent_version:"guide-4-v1"},{consent_at:null}]) {
    const {send} = harness({owner:true,data:{rows:[{...row,...change}],total:1}});
    assert.equal((await send(payload,"export")).status,409);
  }
  const {send,calls} = harness({owner:true,data:{rows:[row],total:1}});
  const response = await send(payload,"export");
  assert.equal(response.status,200);
  const csv = await response.text();
  assert.ok(csv.includes(row.email));
  assert.ok(!csv.includes(row.contact_id));
  assert.deepEqual(calls[0][1].p_filters,{segment:"marketing",test:"no"});
});
