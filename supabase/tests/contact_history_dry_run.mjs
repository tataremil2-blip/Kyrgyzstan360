// Standalone offline verification. Run with @electric-sql/pglite available via NODE_PATH.
// No connection string is accepted. Seed historical rows before the new migrations.
import assert from "node:assert/strict";
import {readFile, readdir} from "node:fs/promises";
import {createRequire} from "node:module";

const {PGlite}=createRequire(import.meta.url)("@electric-sql/pglite");
const db=new PGlite();
const base=new URL("../",import.meta.url);
const read=path=>readFile(new URL(path,base),"utf8");
const files=(await readdir(new URL("migrations/",base))).filter(name=>name.endsWith(".sql")).sort();
const preflight=await read("checks/contact_history_dry_run.sql");
const boundary=files.indexOf("20261223000150_contact_metrics.sql");
assert.ok(boundary>0);
const totals=row=>Object.fromEntries(Object.entries(row).map(([k,v])=>[k,Number(v)]));
async function count(){
  await db.exec("begin read only");
  try {
    const {rows}=await db.query(preflight);
    assert.equal(rows.length,1);
    return totals(rows[0]);
  } finally { await db.exec("rollback"); }
}
try {
  await db.exec(`
    create role anon;
    create role authenticated;
    create role service_role bypassrls;
    create schema auth;
    create table auth.users(
      id uuid primary key default gen_random_uuid(),email text,created_at timestamptz default now(),
      email_confirmed_at timestamptz,last_sign_in_at timestamptz
    );
  `);
  for(const name of files.slice(0,boundary)) await db.exec(await read("migrations/"+name));
  const expected={records:20,unique_contacts:8,duplicates:12,tests:4,unverified:6,without_consent:8,applied:0};
  assert.deepEqual(await count(),Object.fromEntries(Object.keys(expected).map(key=>[key,0])));
  await db.exec(`
    insert into auth.users(email,created_at,email_confirmed_at,last_sign_in_at) values
      ('Alpha+One@fixture.local',now()-interval '2 days',now()-interval '1 day',now()),
      ('beta@fixture.local',now(),null,null),('owner@fixture.local',now(),now(),null);
    insert into public.staff_members(user_id,display_name)
      select id,'Synthetic staff' from auth.users where email='owner@fixture.local';
    insert into public.travel_requests(request_key,fingerprint,customer_name,customer_email,locale,consent_version,flexible_dates,details)
      select gen_random_uuid(),gen_random_uuid()::text,'Fixture',addr,lang,'privacy',true,'{}'
      from (values (' alpha+one@fixture.local ','fr'),('alpha+two@fixture.local','it'),
        ('OWNER@fixture.local','ru'),('','en')) entries(addr,lang);
    insert into public.guide_subscribers(email,locale,source_page,campaign,status,requested_at,confirmed_at,unsubscribed_at,consent_version)
      values ('alpha+one@fixture.local','fr','/fr','{}','active',now(),now(),null,'guide-4-v1'),
        ('beta@fixture.local','it','/it','{}','pending',now(),null,null,'guide-4-v1'),
        ('prev@fixture.local','en','/en','{}','unsubscribed',now(),now()-interval '1 day',now(),'guide-4-v1'),
        ('reader@fixture.invalid','ru','/ru','{}','guide_only',null,null,null,null);
    insert into public.guide_mail(subscriber,locale,step,due)
      select id,locale,step,null from public.guide_subscribers cross join (values(-1),(0),(1)) steps(step)
      where email='alpha+one@fixture.local';
    insert into public.book_orders(id,mode,merchant,payment,email,lang,terms_version,state,paid_at,refunded_at)
      values ('k360-'||repeat('a',32),'test','fixture','stub1','buyer@fixture.local','en','fixture','refunded',now(),now()),
        ('k360-'||repeat('b',32),'test','fixture','stub2','incomplete@fixture.local','en','fixture','paid',now(),null);
    insert into public.book_delivery(order_id,due) values ('k360-'||repeat('a',32),null);
  `);
  const before=await count();
  assert.deepEqual(before,expected);
  for(const name of files.slice(boundary)) await db.exec(await read("migrations/"+name));
  const run=async apply=>(await db.query("select public.crm_contact_backfill($1) as report",[apply])).rows[0].report;
  assert.deepEqual(await run(false),before);
  assert.equal((await db.query("select count(*)::int n from public.crm_contacts")).rows[0].n,0);
  assert.equal((await run(true)).applied,expected.records);
  assert.equal((await run(true)).applied,0);
  const counts=await db.query("select count(*)::int n,count(*) filter(where marketing_status='opt_in')::int opted_in from public.crm_contacts");
  assert.deepEqual(counts.rows,[{n:expected.unique_contacts,opted_in:0}]);
  console.log("Synthetic history matched the backfill. Replay inserted zero events.",before);
} finally { await db.close(); }
