-- Synthetic fixtures only. Run against an isolated throwaway Supabase-compatible database.
begin;
do $$
declare
  actor_id uuid:=gen_random_uuid(); viewer_id uuid:=gen_random_uuid(); inactive_id uuid:=gen_random_uuid();
  addr text:='ada+alps@sample.org'; first_uid text:='verified_1';
  pending jsonb:=jsonb_build_object('kind','signup_requested','source','kyrgyzmap','event_key','one',
    'email',' Ada+Alps@SAMPLE.ORG ','occurred_at',now()-interval '1 hour','locale','it',
    'page','/it/map','utm_source','organic','referrer','https://a.test/path?ticket=secret');
  verified jsonb:=pending||jsonb_build_object('kind','signup_verified','event_key','two','email',addr,
    'user_id',first_uid,'occurred_at',now()-interval '5 minutes','premium_status','trial','premium_until',now()+interval '28 days');
  res jsonb; card jsonb; ticket uuid; id1 uuid; ord text:='k360-'||replace(gen_random_uuid()::text,'-','');
  f jsonb; snapshot jsonb;
  today date:=(now() at time zone 'Asia/Bishkek')::date;
  midnight timestamptz:=today::timestamp at time zone 'Asia/Bishkek';
begin
  insert into auth.users(id,email) values(actor_id,'owner@example.test'),(viewer_id,'member@example.test'),(inactive_id,'inactive@example.test');
  insert into public.staff_members(user_id,display_name,contacts_owner,active)
    values(actor_id,'Owner',true,true),(viewer_id,'Staff',false,true),(inactive_id,'Inactive',true,false);
  assert not has_function_privilege('authenticated','public.crm_contact_list(uuid,jsonb,integer,integer,boolean)','execute');
  assert not has_function_privilege('anon','public.crm_contact_ingest(jsonb)','execute');
  assert not has_table_privilege('authenticated','public.crm_contacts','select');
  assert not has_table_privilege('anon','public.crm_contact_events','select');
  assert not has_table_privilege('service_role','public.crm_contact_config','select');
  assert has_function_privilege('service_role','public.crm_contact_preference(text,text)','execute');
  assert not has_function_privilege('authenticated','public.request_guide(text,text,text,jsonb,boolean)','execute');
  assert not has_function_privilege('authenticated','public.crm_contact_backfill(boolean,jsonb,text[])','execute');
  assert not has_function_privilege('service_role','public.crm_contact_erase(uuid)','execute');
  begin
    perform public.crm_contact_list(inactive_id,'{}');
    raise exception 'Inactive access permitted';
  exception when insufficient_privilege then null; end;
  begin
    perform public.crm_contact_list(viewer_id,'{}',10,0,true);
    raise exception 'Non-owner export permitted';
  exception when insufficient_privilege then null; end;
  res:=public.crm_contact_ingest(pending);
  assert (res->>'created')::boolean and not (res->>'verified_now')::boolean;
  assert public.crm_contact_ingest(pending)->>'ignored'='true';
  select contact_id into strict id1 from public.crm_contacts where email=addr;
  assert public.crm_contact_detail(viewer_id,id1)->>'verified_at' is null;
  assert public.crm_contact_detail(viewer_id,id1)#>>'{first_attribution,referrer}' is null;
  assert public.crm_contact_detail(viewer_id,id1)#>>'{first_attribution,utm_source}'='organic';
  assert public.crm_contact_preference(first_uid,'subscribe')->>'status'='unavailable';
  res:=public.crm_contact_ingest(verified);
  assert (res->>'verified_now')::boolean and not (res->>'created')::boolean;
  assert public.crm_contact_ingest(verified||jsonb_build_object('kind','login','event_key','three','occurred_at',now()))->>'verified_now'='false';
  assert public.crm_contact_ingest(verified||jsonb_build_object('kind','premium_request','event_key','four','premium_status','active'))->>'created'='false';
  card:=public.crm_contact_detail(viewer_id,id1);
  assert card->>'premium_status'='trial' and jsonb_array_length(card->'events')=4;
  assert card->>'marketing_status'='unknown';
  assert public.crm_contact_preference(first_uid)->>'status'='unknown';
  assert public.crm_contact_ingest(verified||jsonb_build_object('kind','marketing_opt_in','event_key','forged-guide',
    'consent_version','guide-4-v1'))->>'ignored'='true';
  assert public.crm_contact_ingest(verified||jsonb_build_object('kind','marketing_opt_in','event_key','unsolicited-news',
    'source','guide_order','consent_version','travel-news-v1'))->>'ignored'='true';
  assert public.crm_contact_list(viewer_id,'{"q":"Ada+Alps","locale":"it","verified":"yes","premium":"trial","source":"kyrgyzmap"}')->>'total'='1';
  assert public.crm_contact_list(viewer_id,'{"q":"Ada+Alps","locale":"fr"}')->>'total'='0';
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','ada@sample.org','event_key','five'));
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','a.da@sample.org','event_key','six'));
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','person@example.com','event_key','seven'));
  assert public.crm_contact_list(viewer_id,'{}')->>'total'='3';
  assert public.crm_contact_list(viewer_id,'{}')#>>'{counts,tests}'='1';
  assert public.crm_contact_list(viewer_id,'{}')#>>'{counts,confirmed}'='1';
  assert public.crm_contact_list(viewer_id,'{"test":"yes"}')->>'total'='1';

  insert into public.travel_requests(request_key,fingerprint,customer_name,customer_email,locale,consent_version,flexible_dates,details)
    values(gen_random_uuid(),'fake','Ada',addr,'fr','privacy',true,'{"page":"/fr/plan-your-trip","utm":{"utm_campaign":"french"}}');
  assert public.crm_contact_list(viewer_id,'{"q":"Ada+Alps"}')#>>'{counts,travel_request}'='1';
  assert public.crm_contact_detail(viewer_id,id1)#>>'{last_attribution,utm_campaign}'='french';
  ticket:=public.request_guide(addr,'fr','/fr','{}',true);
  assert public.crm_contact_detail(viewer_id,id1)->>'guide_status'='pending';
  assert public.crm_contact_list(viewer_id,'{}')#>>'{counts,mini_guide}'='1';
  perform public.guide_action(ticket,false);
  assert public.crm_contact_detail(viewer_id,id1)->>'guide_status'='opt_in';
  assert public.crm_contact_list(viewer_id,'{"segment":"marketing"}')->>'total'='0';
  assert public.crm_contact_preference(first_uid,'subscribe')->>'status'='subscribed';
  assert public.crm_contact_preference(first_uid,'subscribe')->>'status'='subscribed';
  assert public.crm_contact_list(actor_id,'{"segment":"marketing"}',50,0,true)->>'total'='1';
  assert exists(select from public.crm_contact_audit where actor=actor_id and action='export' and row_count=1);
  assert public.crm_contact_unsubscribe(actor_id,id1);
  assert public.crm_contact_list(actor_id,'{"segment":"marketing"}',50,0,true)->>'total'='0';
  assert public.crm_contact_preference(first_uid,'subscribe')->>'status'='blocked';
  assert public.crm_contact_preference(first_uid)->>'status'='unsubscribed';
  assert public.crm_contact_detail(actor_id,id1)->>'guide_status'='unsubscribed';
  assert exists(select from public.guide_subscribers where email=addr and status='unsubscribed');
  assert not exists(select from public.guide_mail m join public.guide_subscribers g on g.id=m.subscriber
    where g.email=addr and m.step>=0 and not m.cancelled and m.sent_at is null);

  insert into public.book_orders(id,mode,merchant,payment,email,lang,terms_version)
    values(ord,'test','demo','fixture','buyer@example.test','en','example');
  assert public.crm_contact_ingest(pending||jsonb_build_object('email','buyer@example.test','event_key','fake',
    'kind','guide_paid','order_id',ord))->>'ignored'='true';
  assert public.crm_contact_list(actor_id,'{"test":"yes","source":"guide_order"}')#>>'{counts,guide_paid}'='0';
  perform public.book_result(ord,'fixture','demo','test',true);
  perform public.book_result(ord,'fixture','demo','test',true);
  assert public.crm_contact_list(actor_id,'{"test":"yes","source":"guide_order"}')#>>'{counts,guide_paid}'='1';
  assert not exists(select from public.crm_contact_queue);

  insert into public.crm_contact_queue(payload) values (verified);
  assert public.crm_contact_retry(4)=1;
  begin
    perform public.crm_contact_delete(viewer_id,id1);
    raise exception 'Non-owner deleted';
  exception when insufficient_privilege then null; end;
  assert public.crm_contact_delete(actor_id,id1);
  assert public.crm_contact_detail(actor_id,id1) is null;
  assert public.crm_contact_ingest(verified)->>'ignored'='true';
  assert public.crm_contact_preference(first_uid)->>'status'='unavailable';
  assert public.crm_contact_optout(addr);
  assert not exists(select from public.crm_contacts where email=addr);

  insert into auth.users(id,email,email_confirmed_at) values(gen_random_uuid(),'historical@example.test',now());
  f:=jsonb_build_array(verified,verified||jsonb_build_object('email','historical@example.test','user_id','verified_2'));
  snapshot:=public.crm_contact_backfill(false,f);
  assert (snapshot->>'duplicates')::int>=1 and snapshot->>'applied'='0';
  assert not exists(select from public.crm_contacts where email='historical@example.test');
  perform public.crm_contact_backfill(true,f);
  assert public.crm_contact_backfill(true,f)->>'applied'='0';
  assert not exists(select from public.crm_contacts where email=addr);
  assert exists(select from public.crm_contacts where email='historical@example.test' and verified_at is not null and marketing_status='unknown');
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','idle@example.test','event_key','idle','occurred_at',now()-interval '13 months'));
  perform public.crm_contact_ingest(verified||jsonb_build_object('email','former@example.test','event_key','paid',
    'user_id','former','occurred_at',now()-interval '18 months','premium_status','expired',
    'premium_until',now()-interval '13 months','has_paid_map',true));
  perform public.crm_contact_ingest(verified||jsonb_build_object('email','active@example.test','event_key','grant',
    'user_id','trial','occurred_at',now()-interval '18 months','premium_status','trial','premium_until',now()+interval '1 day'));
  assert public.crm_contact_retention()->>'eligible'='1';
  assert public.crm_contact_retention(true)->>'deleted'='1';
  assert not exists(select from public.crm_contacts where email='idle@example.test');
  assert exists(select from public.crm_contacts where email='former@example.test' and has_paid_map);
  assert exists(select from public.crm_contacts where email='active@example.test');
  assert public.crm_contact_ingest(pending||jsonb_build_object('email','idle@example.test','event_key','idle','occurred_at',now()-interval '13 months'))->>'ignored'='true';

  -- No consent and no tracker grants in the historical candidates above.
  assert not exists(select from public.crm_contact_metrics);
  pending:=pending||jsonb_build_object('email','measure@sample.org','analytics',true);
  verified:=verified||jsonb_build_object('email','measure@sample.org','analytics',true,'user_id','verified_measure');
  perform public.crm_contact_ingest(pending);
  perform public.crm_contact_ingest(pending);
  perform public.crm_contact_ingest(verified);
  perform public.crm_contact_ingest(verified);
  perform public.crm_contact_ingest(pending||jsonb_build_object('event_key','repeat','occurred_at',now()));
  perform public.crm_contact_ingest(verified||jsonb_build_object('event_key','repeat_confirm','occurred_at',now()));
  perform public.crm_contact_ingest(pending||'{"email":"other@sample.org","analytics":false}');
  perform public.crm_contact_ingest(pending||'{"email":"internal@sample.org","is_test":true}');
  perform public.crm_contact_ingest(pending||'{"email":"suspect@sample.org","suspect":true}');
  perform public.crm_contact_ingest(pending||'{"email":"another@sample.org","analytics":"true"}');
  assert (select sum(total)=3 and count(distinct metric)=3 and bool_and(locale='it') from public.crm_contact_metrics);

  -- A repeat request must not inherit the analytics consent, tags, or page of a previous request.
  ticket:=public.request_guide('reader@sample.org','en','/en',
    '{"analytics":true,"utm_source":"social","first_source":"direct","first_medium":"invalid?secret"}',false);
  assert (select sum(total)=4 from public.crm_contact_metrics);
  update public.guide_mail set created_at=now()-interval '2 hours' where id=ticket;
  ticket:=public.request_guide('reader@sample.org','fr','/fr/guide-book','{"utm_source":"mail"}',false);
  assert (select contact_attribution->>'analytics'='false' from public.guide_mail where id=ticket);
  assert (select last_attribution->>'utm_source'='mail' and last_attribution->>'page'='/fr/guide-book'
    and first_attribution->>'utm_source'='social' and first_attribution->>'first_source'='direct'
    and first_attribution->>'first_medium' is null from public.crm_contacts where email='reader@sample.org');
  assert (select sum(total)=4 from public.crm_contact_metrics);
  assert not exists(select from public.crm_contact_queue);

  -- Simulate a failed projection without interrupting the original request.
  alter table public.crm_contact_events add constraint simulate_outage check(kind<>'travel_request') not valid;
  insert into public.travel_requests(request_key,fingerprint,customer_name,customer_email,locale,consent_version,flexible_dates,details)
    values(gen_random_uuid(),'fake2','Client','deferred@sample.org','ru','privacy',true,
      '{"page":"/ru/plan-your-trip","phone":"sensitive","contact_attribution":{"analytics":true}}');
  alter table public.crm_contact_events drop constraint simulate_outage;
  assert (select count(*)=1 and bool_and(not (payload ? 'phone')) from public.crm_contact_queue);
  assert not exists(select from public.crm_contacts where email='deferred@sample.org');
  assert public.crm_contact_retry()=1;
  assert public.crm_contact_retry()=0;
  assert (select sum(total)=5 from public.crm_contact_metrics);
  assert exists(select from public.crm_contacts where email='deferred@sample.org' and locale='ru');

  -- A new verification still requires explicit consent after withdrawal.
  assert public.crm_contact_preference('verified_measure','subscribe')->>'status'='subscribed';
  assert public.crm_contact_preference('verified_measure','unsubscribe')->>'status'='unsubscribed';
  assert public.crm_contact_preference('verified_measure','subscribe')->>'status'='blocked';
  perform public.crm_contact_ingest(verified||jsonb_build_object('kind','login','event_key','new_login','occurred_at',clock_timestamp()));
  assert public.crm_contact_preference('verified_measure')->>'status'='unsubscribed';
  assert public.crm_contact_preference('verified_measure','subscribe')->>'status'='subscribed';
  assert public.crm_contact_list(actor_id,'{"segment":"marketing"}')->>'total'='1';
  perform public.crm_contact_ingest(verified||jsonb_build_object('kind','premium_updated','event_key','expired',
    'occurred_at',clock_timestamp(),'premium_until',now()-interval '1 day'));
  assert public.crm_contact_list(viewer_id,'{"q":"measure@","premium":"expired"}')->>'total'='1';

  -- Just before and exactly at Bishkek midnight belong to different cohorts.
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','boundary-a@sample.org',
    'occurred_at',midnight-interval '1 microsecond','analytics',false));
  perform public.crm_contact_ingest(pending||jsonb_build_object('email','boundary-b@sample.org',
    'occurred_at',midnight,'analytics',false));
  res:=public.crm_contact_list(viewer_id,jsonb_build_object('q','boundary-','from',today,'to',today));
  assert res->>'total'='1' and res#>>'{counts,today}'='1' and res#>>'{counts,yesterday}'='1';
  assert res#>>'{rows,0,email}'='boundary-b@sample.org' and res#>>'{counts,week}'='2';

  -- Service API can only reach the audited wrapper functions.
  perform set_config('test.actor',viewer_id::text,true);
end $$;
set local role service_role;
do $$ begin
  assert (public.crm_contact_list(current_setting('test.actor')::uuid,'{}')->>'total')::int>0;
  assert public.crm_contact_backfill()->>'applied'='0';
  assert public.request_guide('role@example.test','it','/it','{}',false) is not null;
  assert public.crm_contact_list(current_setting('test.actor')::uuid,
    '{"test":"yes","source":"mini_guide","q":"role@example.test"}')->>'total'='1';
end $$;
reset role;
set local role anon;
do $$ begin
  begin
    perform public.crm_contact_detail(gen_random_uuid(),gen_random_uuid());
    raise exception 'Anonymous detail permitted';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
set local role authenticated;
do $$ begin
  begin
    perform email from public.crm_contacts;
    raise exception 'Raw personal data exposed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
rollback;
