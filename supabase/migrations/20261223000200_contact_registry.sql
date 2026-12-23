-- A derived, staff-only registry. Never creates a purchase, map entitlement or mail job.
begin;
set local lock_timeout = '5s';
alter table public.staff_members add column contacts_owner boolean not null default false;
create unique index crm_single_active_owner on public.staff_members(contacts_owner) where contacts_owner and active;

create table public.crm_contacts (
  contact_id uuid primary key default gen_random_uuid(),
  email text not null unique check(email=lower(btrim(email)) and length(email) between 3 and 254),
  name text, country text, locale text not null,
  created_at timestamptz not null, last_seen timestamptz, last_event_at timestamptz not null,
  first_source text not null, last_source text not null, sources text[] not null,
  first_attribution jsonb not null, last_attribution jsonb not null,
  verified_at timestamptz, registration_source text, registered_at timestamptz,
  user_id text, map_user_id text unique, map_verified_at timestamptz,
  premium_status text not null default 'none' check (premium_status in ('none','trial','active','expired')),
  premium_until timestamptz, premium_updated_at timestamptz, has_paid_map boolean not null default false,
  marketing_status text not null default 'unknown' check (marketing_status in ('unknown','pending','opt_in','unsubscribed')),
  consent_at timestamptz, consent_source text, consent_version text,
  guide_status text not null default 'unknown' check (guide_status in ('unknown','pending','opt_in','unsubscribed')),
  guide_consent_at timestamptz, guide_consent_version text,
  is_test boolean not null default false, suspect boolean not null default false
);
create index crm_contacts_date on public.crm_contacts (created_at desc, contact_id);
create table public.crm_contact_events (
  id bigint generated always as identity primary key,
  contact_id uuid not null references public.crm_contacts on delete cascade,
  event_hash bytea not null,
  kind text not null, source text not null, locale text not null, occurred_at timestamptz not null,
  attribution jsonb not null, request_id uuid, order_id text, consent_version text,
  unique(contact_id,event_hash)
);
create index crm_contact_events_timeline on public.crm_contact_events(contact_id,occurred_at desc,id desc);
-- Random per-database salt. Deletions retain a non-address marker to reject delayed/replayed history.
create table public.crm_contact_config (singleton boolean primary key default true check(singleton), salt uuid not null default gen_random_uuid());
insert into public.crm_contact_config default values;
create table public.crm_contact_test (tag bytea primary key);
create table public.crm_contact_suppression (
  tag bytea primary key, stopped_at timestamptz not null, erased_at timestamptz
);
create table public.crm_contact_queue (
  id bigint generated always as identity primary key, payload jsonb not null,
  attempts int not null default 0, available_at timestamptz not null default now()
);
create index crm_contact_queue_due on public.crm_contact_queue(available_at,id);
create table public.crm_contact_audit (
  id bigint generated always as identity primary key, actor uuid not null, performed_at timestamptz not null default now(),
  action text not null, row_count integer not null, segment text
);
alter table public.crm_contacts enable row level security;
alter table public.crm_contact_events enable row level security;
alter table public.crm_contact_config enable row level security;
alter table public.crm_contact_test enable row level security;
alter table public.crm_contact_suppression enable row level security;
alter table public.crm_contact_queue enable row level security;
alter table public.crm_contact_audit enable row level security;
revoke all on public.crm_contacts, public.crm_contact_events, public.crm_contact_config, public.crm_contact_test,
  public.crm_contact_suppression, public.crm_contact_queue, public.crm_contact_audit from public, anon, authenticated, service_role;

create function public.crm_contact_tag(addr text) returns bytea language sql stable set search_path='' as $$
  select sha256(convert_to(salt::text || lower(btrim(addr)), 'UTF8')) from public.crm_contact_config
$$;
create function public.crm_contact_valid(addr text) returns boolean language sql immutable set search_path='' as $$
  -- Keep parity with validEmail in lib/email-leads/validation.ts. Flag unusual local parts below.
  select length(addr) <= 254 and addr ~ '^[a-z0-9.!#$%&''*+/=?^_`{|}~-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$'
$$;
create function public.crm_contact_test_email(addr text) returns boolean language sql stable set search_path='' as $$
  select addr ~ '(@(example\.(net|org|com)|.+\.(test|invalid|example|localhost))$|^(test|qa|codex)([+._-]|@))'
    or exists(select from public.crm_contact_test where tag=public.crm_contact_tag(addr))
    or exists(select from public.staff_members s join auth.users u on s.user_id=u.id where lower(btrim(u.email))=addr)
$$;
create function public.crm_contact_tags(e jsonb) returns jsonb language sql immutable set search_path='' as $$
  select jsonb_strip_nulls(jsonb_build_object(
    'page',case when e->>'page' ~ '^/(fr|en|it|ru)(/[a-z0-9-]{1,65}){0,3}$' then e->>'page' end,
    'utm_source',case when e->>'utm_source' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'utm_source' end,
    'utm_medium',case when e->>'utm_medium' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'utm_medium' end,
    'utm_campaign',case when e->>'utm_campaign' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'utm_campaign' end,
    'first_source',case when e->>'first_source' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'first_source' end,
    'first_medium',case when e->>'first_medium' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'first_medium' end,
    'first_campaign',case when e->>'first_campaign' ~ '^[a-zA-Z0-9_-]{1,64}$' then e->>'first_campaign' end,
    'referrer',case when e->>'referrer' ~ '^(https?://)?([A-Za-z0-9-]+\.)+[A-Za-z]{2,24}/?$' then left(e->>'referrer',253) end
  ))
$$;

create function public.crm_contact_ingest(p_event jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
  addr text:=lower(btrim(p_event->>'email')); k text:=p_event->>'kind'; src text:=p_event->>'source';
  at_time timestamptz:=(p_event->>'occurred_at')::timestamptz;
  lang text:=case when p_event->>'locale' ~ '^[a-z]{2}(-[A-Z]{2})?$' then p_event->>'locale' else 'unknown' end;
  key_hash bytea:=sha256(convert_to(p_event->>'event_key','UTF8'));
  labels jsonb:=public.crm_contact_tags(p_event);
  cv text:=case when p_event->>'consent_version' in ('guide-4-v1','travel-news-v1') then p_event->>'consent_version' end;
  uid text:=case when p_event->>'user_id' ~ '^[a-zA-Z0-9_-]{1,150}$' then p_event->>'user_id' end;
  proof timestamptz; entitlement text:=p_event->>'premium_status';
  expires timestamptz:=(p_event->>'premium_until')::timestamptz;
  map_login boolean:=src='kyrgyzmap' and k in ('signup_verified','login') and uid is not null;
  record_name text:=nullif(left(btrim(regexp_replace(p_event->>'name','[[:cntrl:]]','','g')),120),'');
  place text:=nullif(left(btrim(regexp_replace(p_event->>'country','[[:cntrl:]]','','g')),80),'');
  contact public.crm_contacts; suppression public.crm_contact_suppression;
  tag_hash bytea:=public.crm_contact_tag(addr); is_new boolean; is_latest boolean;
  ignored constant jsonb:='{"created":false,"verified_now":false,"ignored":true}';
begin
  if not coalesce(public.crm_contact_valid(addr), false) or not coalesce(src ~ '^[a-z][a-z0-9_-]{0,63}$',false)
    or not coalesce(length(p_event->>'event_key') between 1 and 300,false) or at_time is null
    or not isfinite(at_time) or at_time>clock_timestamp()+interval '5 minutes'
    or k is null or k not in ('signup_requested','signup_verified','login','premium_request','guide_waitlist',
       'mini_guide','travel_request','guide_order','guide_paid','guide_refund','marketing_opt_in','marketing_pending',
       'unsubscribe','premium_updated') then raise exception 'Invalid registry event'; end if;
  -- Neither a checkout request nor an arbitrary API payload constitutes payment evidence.
  if k in ('guide_paid','guide_refund') and not exists (
    select from public.book_orders b join public.book_delivery d on d.order_id=b.id
    where b.id=p_event->>'order_id' and lower(btrim(b.email))=addr and b.payment is not null and b.paid_at is not null
      and (b.state='refunded' or (k='guide_paid' and b.state='paid'))
  ) then return ignored; end if;
  perform pg_advisory_xact_lock(hashtextextended(addr,71));
  select * into suppression from public.crm_contact_suppression where tag=tag_hash;
  if at_time<=suppression.erased_at then return ignored; end if;
  if k='unsubscribe' then
    insert into public.crm_contact_suppression(tag,stopped_at) values(tag_hash,at_time)
    on conflict(tag) do update set stopped_at=greatest(public.crm_contact_suppression.stopped_at,excluded.stopped_at);
    -- A click on an old unsubscribe link may update the suppression marker,
    -- but must never recreate a deleted profile or count as a fresh lead.
    if not exists(select from public.crm_contacts where email=addr) then return ignored; end if;
  end if;
  if k in ('marketing_pending','marketing_opt_in') and (cv is null or at_time<=suppression.stopped_at) then return ignored; end if;
  if k='marketing_opt_in' and cv='guide-4-v1' and not exists(
    select from public.guide_subscribers g where g.email=addr and g.confirmed_at=at_time and g.consent_version=cv
  ) then return ignored; end if;
  if k='marketing_opt_in' and cv='travel-news-v1' and (src<>'kyrgyzmap' or not exists(
    select from public.crm_contacts c where c.email=addr and c.map_user_id=uid
      and c.map_verified_at>coalesce(suppression.stopped_at,'-infinity'::timestamptz)
  )) then return ignored; end if;
  if k in ('signup_verified','login') then
    proof:=least(at_time,(p_event->>'verified_at')::timestamptz);
    if proof<=suppression.erased_at then proof:=at_time; end if;
  elsif k='marketing_opt_in' and cv='guide-4-v1' then
    proof:=at_time;
  end if;

  insert into public.crm_contacts(email,locale,created_at,last_event_at,first_source,last_source,sources,
      first_attribution,last_attribution,is_test,suspect,marketing_status)
    values(addr,lang,at_time,at_time,src,src,array[src],labels,labels,
      coalesce((p_event->>'is_test')::boolean,false) or public.crm_contact_test_email(addr),
      coalesce((p_event->>'suspect')::boolean,false) or length(split_part(addr,'@',1))>64
        or addr like '.%' or strpos(addr,'..')>0 or strpos(addr,'.@')>0,
      case when suppression.stopped_at is not null then 'unsubscribed' else 'unknown' end)
    on conflict(email) do nothing;
  is_new:=found;
  select * into strict contact from public.crm_contacts where email=addr for update;
  insert into public.crm_contact_events(contact_id,event_hash,kind,source,locale,occurred_at,attribution,request_id,order_id,consent_version)
    values(contact.contact_id,key_hash,k,src,lang,at_time,labels,
      case when k='travel_request' then (p_event->>'request_id')::uuid end,
      case when k in ('guide_order','guide_paid','guide_refund') and p_event->>'order_id' ~ '^k360-[a-f0-9]{32}$' then p_event->>'order_id' end,cv)
    on conflict(contact_id,event_hash) do nothing;
  if not found then return ignored; end if;
  is_latest:=at_time>=contact.last_event_at;
  update public.crm_contacts c set
    name=case when is_latest or c.name is null then coalesce(record_name,c.name) else c.name end,
    country=case when is_latest or c.country is null then coalesce(place,c.country) else c.country end,
    locale=case when (is_latest or c.locale='unknown') and lang<>'unknown' then lang else c.locale end,
    created_at=least(c.created_at,at_time),last_event_at=greatest(c.last_event_at,at_time),
    last_seen=case when k in ('signup_verified','login') then greatest(c.last_seen,at_time) else c.last_seen end,
    first_source=case when at_time<c.created_at or
      (at_time=c.created_at and src='mini_guide' and c.first_source='newsletter') then src else c.first_source end,
    last_source=case when is_latest then src else c.last_source end,
    first_attribution=case when at_time<c.created_at or
      (at_time=c.created_at and src='mini_guide' and c.first_source='newsletter') then labels else c.first_attribution end,
    last_attribution=case when is_latest then labels else c.last_attribution end,
    sources=case when src=any(c.sources) then c.sources else array_append(c.sources,src) end,
    verified_at=least(c.verified_at,proof),
    registration_source=case when k in ('signup_verified','login','signup_requested') and
      (c.registration_source is null or at_time<coalesce(c.registered_at,c.created_at)) then src else c.registration_source end,
    registered_at=case when k in ('signup_verified','login') then least(c.registered_at,proof) else c.registered_at end,
    user_id=case when map_login and (c.map_verified_at is null or at_time>=c.map_verified_at) then uid
      when k in ('signup_verified','login') then coalesce(c.map_user_id,uid,c.user_id) else c.user_id end,
    map_user_id=case when map_login and (c.map_verified_at is null or at_time>=c.map_verified_at) then uid else c.map_user_id end,
    map_verified_at=case when map_login then greatest(c.map_verified_at,at_time) else c.map_verified_at end,
    is_test=c.is_test or coalesce((p_event->>'is_test')::boolean,false),
    suspect=c.suspect or coalesce((p_event->>'suspect')::boolean,false)
  where c.contact_id=contact.contact_id;

  if k in ('signup_verified','login','premium_updated') and src='kyrgyzmap' and uid is not null
      and entitlement in ('none','trial','active','expired') and (entitlement='none' or isfinite(expires)) then
    -- An out-of-order event may still carry evidence of a past purchase.
    if entitlement='active' or p_event->'has_paid_map'='true'::jsonb then
      update public.crm_contacts set has_paid_map=true where contact_id=contact.contact_id and map_user_id=uid;
    end if;
    update public.crm_contacts set premium_status=entitlement,premium_until=case when entitlement<>'none' then expires end,
      premium_updated_at=at_time where contact_id=contact.contact_id and map_user_id=uid
      and (premium_updated_at is null or premium_updated_at<=at_time);
  end if;
  if k='unsubscribe' then
    update public.crm_contacts set
      marketing_status=case when consent_at>at_time then marketing_status else 'unsubscribed' end,
      guide_status=case when guide_consent_at>at_time then guide_status else 'unsubscribed' end
    where contact_id=contact.contact_id;
  elsif cv='guide-4-v1' and k in ('marketing_opt_in','marketing_pending') then
    update public.crm_contacts set guide_status=case when k='marketing_opt_in' then 'opt_in' else 'pending' end,
      guide_consent_at=at_time,guide_consent_version=cv
    where contact_id=contact.contact_id and (guide_consent_at is null or guide_consent_at<at_time
      or (guide_consent_at=at_time and k='marketing_opt_in'));
  elsif cv='travel-news-v1' and k='marketing_opt_in' then
    update public.crm_contacts set marketing_status='opt_in',consent_at=at_time,consent_source=src,consent_version=cv
    where contact_id=contact.contact_id and (consent_at is null or consent_at<=at_time);
  end if;
  if p_event->'analytics'='true'::jsonb and not (k='signup_requested' and contact.registered_at is not null)
      and not (contact.is_test or contact.suspect
      or coalesce((p_event->>'is_test')::boolean,false) or coalesce((p_event->>'suspect')::boolean,false)) then
    perform public.crm_contact_measure(p_event,is_new,contact.registered_at is null and k='signup_verified');
  end if;
  return jsonb_build_object('created',is_new,'verified_now',contact.verified_at is null and proof is not null);
end $$;

-- A returning reader may choose different tracking preferences. Keep the page and consent
-- attached to this request, without overwriting the original subscriber's attribution.
alter table public.guide_mail add column contact_attribution jsonb;
create or replace function public.request_guide(addr text, lang text, page_path text, tags jsonb, opt_in boolean)
returns uuid language plpgsql set search_path='' as $$
declare s public.guide_subscribers; job uuid := gen_random_uuid(); n int := -1;
begin
  insert into public.guide_subscribers(email,locale,source_page,campaign)
    values(lower(addr),lang,page_path,tags) on conflict(email) do nothing;
  select * into strict s from public.guide_subscribers where email=lower(addr) for update;
  if opt_in and s.status <> 'active' then n:=0; end if;
  if exists(select from public.guide_mail where subscriber=s.id and step=n and not cancelled
    and created_at>now()-interval '10 minutes') then return null; end if;
  if n=0 then
    update public.guide_mail set cancelled=true,due=null where subscriber=s.id and step=0 and sent_at is null;
    update public.guide_subscribers set status='pending', requested_at=now(), confirmation=job,
      locale=lang,source_page=page_path,campaign=tags,consent_version='guide-4-v1'
      where id=s.id;
  end if;
  insert into public.guide_mail(id,subscriber,locale,step,contact_attribution) values(job,s.id,lang,n,
    jsonb_strip_nulls(jsonb_build_object('page',page_path,'utm_source',tags->>'utm_source',
      'utm_medium',tags->>'utm_medium','utm_campaign',tags->>'utm_campaign','referrer',tags->>'referrer',
      'first_source',tags->>'first_source','first_medium',tags->>'first_medium','first_campaign',tags->>'first_campaign',
      'analytics',coalesce(tags->'analytics'='true'::jsonb,false))));
  return job;
end $$;

-- Only the selected fields below are written to the queue. Existing source rows
-- remain the durable recovery path even if a trigger cannot queue its work.
create function public.crm_contact_source(kind text, r jsonb) returns jsonb
language plpgsql stable set search_path='' as $$
declare
  event jsonb; ctx jsonb; subscriber public.guide_subscribers; stamp text;
begin
  if kind='travel_request' then
    ctx:=coalesce(r#>'{details,utm}','{}')||jsonb_build_object('page',r#>>'{details,page}')
      ||coalesce(r#>'{details,contact_attribution}','{}');
    event:=jsonb_build_object('request_id',r->>'id','name',r->>'customer_name','email',r->>'customer_email',
      'locale',r->>'locale','source','travel_request','occurred_at',r->>'created_at');
  elsif kind='mini_guide' then
    select * into strict subscriber from public.guide_subscribers where id=(r->>'subscriber')::uuid;
    ctx:=coalesce(nullif(r->'contact_attribution','null'::jsonb),
      (subscriber.campaign-'analytics')||jsonb_build_object('page',subscriber.source_page));
    event:=jsonb_build_object('email',subscriber.email,'locale',r->>'locale','source','mini_guide','occurred_at',r->>'created_at');
  elsif kind in ('marketing_pending','marketing_opt_in','unsubscribe') then
    stamp:=case kind when 'unsubscribe' then r->>'unsubscribed_at' when 'marketing_pending' then r->>'requested_at' else r->>'confirmed_at' end;
    ctx:=(r->'campaign')||jsonb_build_object('page',r->>'source_page');
    if kind<>'marketing_pending' then ctx:=ctx-'analytics'; end if;
    event:=jsonb_build_object('email',r->>'email','locale',r->>'locale','source','newsletter',
      'occurred_at',stamp,'consent_version',r->>'consent_version');
  elsif kind in ('guide_order','guide_paid','guide_refund') then
    ctx:=(r->'campaign')||jsonb_build_object('page','/'||(r->>'lang')||'/guide-book');
    if kind<>'guide_order' then ctx:=ctx-'analytics'; end if;
    event:=jsonb_build_object('email',r->>'email','locale',r->>'lang','source','guide_order',
      'order_id',r->>'id','is_test',r->>'mode'='test','occurred_at',
        case kind when 'guide_paid' then r->>'paid_at' when 'guide_refund' then r->>'refunded_at' else r->>'created_at' end);
  else raise exception 'Unknown source type'; end if;
  return event||public.crm_contact_tags(ctx)||jsonb_build_object(
    'analytics',coalesce(ctx->'analytics'='true'::jsonb,false),
    'kind',kind,'event_key',kind||':'||(r->>'id')||coalesce(':'||extract(epoch from stamp::timestamptz)::text,''));
end $$;

create function public.crm_contact_capture() returns trigger language plpgsql security definer set search_path='' as $$
declare e jsonb; kind text;
begin
  if tg_table_name='travel_requests' then kind:='travel_request';
  elsif tg_table_name='book_orders' then
    if tg_op='INSERT' then kind:='guide_order';
    elsif new.state='refunded' and old.state is distinct from new.state then kind:='guide_refund';
    else return new; end if;
  elsif tg_table_name='book_delivery' then
    -- book_result() creates a delivery only after server verification of capture.
    select public.crm_contact_source('guide_paid',to_jsonb(b)) into e from public.book_orders b where b.id=new.order_id;
  elsif tg_table_name='guide_mail' then
    if new.step not in (-1,0) then return new; end if;
    kind:='mini_guide';
  elsif tg_table_name='guide_subscribers' then
    if new.status='pending' then kind:='marketing_pending';
    elsif new.status='active' then kind:='marketing_opt_in';
    elsif new.status='unsubscribed' then kind:='unsubscribe';
    else return new; end if;
  end if;
  e:=coalesce(e,public.crm_contact_source(kind,to_jsonb(new)));
  if not coalesce(public.crm_contact_valid(lower(btrim(e->>'email'))),false) then return new; end if;
  begin
    perform public.crm_contact_ingest(e);
  exception when others then
    insert into public.crm_contact_queue(payload) values(e);
  end;
  return new;
exception when others then
  -- Do not disclose the offending record or block trip, purchase or mail delivery.
  raise warning 'Contact projection deferred. Reconcile from source history.';
  return new;
end $$;
create trigger crm_trip_capture after insert on public.travel_requests for each row execute function public.crm_contact_capture();
create trigger crm_book_capture after insert or update of state on public.book_orders for each row execute function public.crm_contact_capture();
create trigger crm_payment_capture after insert on public.book_delivery for each row execute function public.crm_contact_capture();
create trigger crm_guide_capture after insert on public.guide_mail for each row execute function public.crm_contact_capture();
create trigger crm_news_capture after update of status on public.guide_subscribers for each row execute function public.crm_contact_capture();

create function public.crm_contact_retry(p_limit int default 50) returns integer
language plpgsql security definer set search_path='' as $$
declare pending record; processed int:=0;
begin
  for pending in select * from public.crm_contact_queue where available_at<=now()
    order by available_at,id limit greatest(1,least(200,p_limit)) for update skip locked
  loop
    begin
      perform public.crm_contact_ingest(pending.payload);
      delete from public.crm_contact_queue where id=pending.id;
      processed:=processed+1;
    exception when others then
      update public.crm_contact_queue set attempts=attempts+1,
        available_at=now()+least(120,attempts+1)*interval '5 minutes' where id=pending.id;
    end;
  end loop;
  return processed;
end $$;

-- Opt-outs take priority over stale guide confirmations and all older queued grants.
create function public.crm_contact_optout(p_email text) returns boolean
language plpgsql security definer set search_path='' as $$
declare addr text:=lower(btrim(p_email)); sid uuid;
begin
  if not coalesce(public.crm_contact_valid(addr),false) then return false; end if;
  update public.guide_subscribers set status='unsubscribed',confirmation=null,unsubscribed_at=clock_timestamp()
    where email=addr and status<>'unsubscribed' returning id into sid;
  if sid is not null then
    update public.guide_mail set cancelled=true,due=null where subscriber=sid and sent_at is null and step>=0;
  end if;
  if not exists(select from public.crm_contacts where email=addr and marketing_status='unsubscribed') then
    perform public.crm_contact_ingest(jsonb_build_object('kind','unsubscribe','source','newsletter',
      'occurred_at',clock_timestamp(),'event_key',gen_random_uuid(),'email',addr));
  end if;
  return true;
end $$;
create function public.crm_contact_preference(p_user_id text,p_action text default 'read') returns jsonb
language plpgsql security definer set search_path='' as $$
declare c public.crm_contacts; stopped timestamptz;
begin
  select * into c from public.crm_contacts where map_user_id=p_user_id and map_verified_at is not null;
  if not found then return '{"status":"unavailable"}'; end if;
  if p_action='unsubscribe' then
    perform public.crm_contact_optout(c.email);
    return '{"status":"unsubscribed"}';
  end if;
  if p_action not in ('read','subscribe') then raise exception 'Invalid preference'; end if;
  perform pg_advisory_xact_lock(hashtextextended(c.email,71));
  select * into c from public.crm_contacts where map_user_id=p_user_id and map_verified_at is not null;
  if not found then return '{"status":"unavailable"}'; end if;
  select stopped_at into stopped from public.crm_contact_suppression where tag=public.crm_contact_tag(c.email);
  if c.marketing_status='opt_in' and c.consent_version='travel-news-v1' and coalesce(c.consent_at>stopped,true)
    then return '{"status":"subscribed"}'; end if;
  if p_action='subscribe' then
    if c.map_verified_at<=stopped then return '{"status":"blocked"}'; end if;
    perform public.crm_contact_ingest(jsonb_build_object('kind','marketing_opt_in','source','kyrgyzmap',
      'event_key',gen_random_uuid(),'email',c.email,'user_id',p_user_id,'occurred_at',clock_timestamp(),
      'locale',c.locale,'consent_version','travel-news-v1'));
    return '{"status":"subscribed"}';
  end if;
  return jsonb_build_object('status',case when stopped is not null then 'unsubscribed' else 'unknown' end);
end $$;

create function public.crm_contact_staff(p_actor uuid, owner_only boolean) returns void
language plpgsql stable set search_path='' as $$
begin
  if not exists(select from public.staff_members where user_id=p_actor and active and (contacts_owner or not owner_only))
    then raise exception 'Staff access denied' using errcode='42501'; end if;
end $$;

-- Retain only a salted suppression stamp to keep old source rows out of subsequent imports.
-- Financial documents and the original inquiry remain subject to their own policies.
create function public.crm_contact_erase(p_id uuid) returns boolean language plpgsql set search_path='' as $$
declare addr text; erased timestamptz;
begin
  select email into addr from public.crm_contacts where contact_id=p_id;
  if not found then return false; end if;
  perform public.crm_contact_optout(addr);
  perform pg_advisory_xact_lock(hashtextextended(addr,71));
  erased:=clock_timestamp();
  insert into public.crm_contact_suppression(tag,stopped_at,erased_at)
    values(public.crm_contact_tag(addr),erased,erased)
    on conflict(tag) do update set stopped_at=excluded.stopped_at,erased_at=excluded.erased_at;
  delete from public.crm_contact_queue where lower(btrim(payload->>'email'))=addr;
  delete from public.crm_contacts where contact_id=p_id;
  return found;
end $$;
create function public.crm_contact_delete(p_actor uuid,p_id uuid) returns boolean
language plpgsql security definer set search_path='' as $$
begin
  perform public.crm_contact_staff(p_actor,true);
  if not public.crm_contact_erase(p_id) then return false; end if;
  insert into public.crm_contact_audit(actor,action,row_count) values(p_actor,'delete',1);
  return true;
end $$;
create function public.crm_contact_unsubscribe(p_actor uuid,p_id uuid) returns boolean
language plpgsql security definer set search_path='' as $$
declare addr text;
begin
  perform public.crm_contact_staff(p_actor,true);
  select email into addr from public.crm_contacts where contact_id=p_id;
  if not found then return false; end if;
  perform public.crm_contact_optout(addr);
  insert into public.crm_contact_audit(actor,action,row_count) values(p_actor,'unsubscribe',1);
  return true;
end $$;

create view public.crm_contact_cards with (security_invoker=true) as
  select c.contact_id,c.email,c.name,c.country,c.locale,c.created_at,c.last_seen,c.last_event_at,c.verified_at,c.registered_at,
    c.user_id,c.registration_source,c.first_source,c.last_source,c.sources,c.first_attribution,c.last_attribution,
    case when c.premium_status in ('active','trial') and c.premium_until<=now() then 'expired' else c.premium_status end as premium_status,
    c.premium_until,c.marketing_status,c.consent_source,c.consent_version,c.consent_at,
    c.guide_status,c.guide_consent_at,c.guide_consent_version,c.suspect,c.is_test,
    s.stopped_at as unsubscribed_at,coalesce(s.stopped_at>=coalesce(c.consent_at,'-infinity'::timestamptz),false) as suppressed
  from public.crm_contacts c left join public.crm_contact_suppression s on s.tag=public.crm_contact_tag(c.email);
revoke all on public.crm_contact_cards from public,anon,authenticated,service_role;

create function public.crm_contact_list(p_actor uuid,p_filters jsonb,p_limit int default 50,p_offset int default 0,p_export boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  report jsonb; bishkek date:=(now() at time zone 'Asia/Bishkek')::date;
  day_start timestamptz:=bishkek::timestamp at time zone 'Asia/Bishkek';
  date_start timestamptz:=(nullif(p_filters->>'from','')::date)::timestamp at time zone 'Asia/Bishkek';
  date_end timestamptz:=(nullif(p_filters->>'to','')::date+1)::timestamp at time zone 'Asia/Bishkek';
  q text:=lower(nullif(btrim(p_filters->>'q'),''));
  test_filter text:=coalesce(nullif(p_filters->>'test',''),'no');
  newsletter boolean:=coalesce(p_filters->>'segment'='marketing',false);
begin
  perform public.crm_contact_staff(p_actor,p_export is true);
  if test_filter not in ('no','yes','all') or coalesce(p_filters->>'segment','') not in ('','all','marketing') then
    raise exception 'Unknown segment'; end if;
  with cohort as materialized (
    select c.*, (c.created_at>=coalesce(date_start,'-infinity') and c.created_at<coalesce(date_end,'infinity')) as in_period
    from public.crm_contact_cards c where
      (q is null or strpos(c.email,q)>0 or strpos(lower(c.name),q)>0)
      and (coalesce(p_filters->>'locale','') in ('','all') or c.locale=p_filters->>'locale')
      and (coalesce(p_filters->>'source','') in ('','all') or p_filters->>'source'=any(c.sources))
      and (coalesce(p_filters->>'verified','') in ('','all') or (case when c.verified_at is null then 'no' else 'yes' end)=p_filters->>'verified')
      and (coalesce(p_filters->>'premium','') in ('','all') or c.premium_status=p_filters->>'premium')
      and (coalesce(p_filters->>'marketing','') in ('','all') or c.marketing_status=p_filters->>'marketing')
      and (not newsletter or (c.marketing_status='opt_in' and c.consent_version='travel-news-v1' and c.consent_at is not null
        and c.verified_at is not null and not c.is_test and not c.suspect and not c.suppressed
        and not exists(select from public.guide_subscribers g where g.email=c.email and g.unsubscribed_at>=c.consent_at)))
  ), visible as materialized (
    select * from cohort where test_filter='all' or is_test=(test_filter='yes')
  ), selected as materialized (
    select * from visible where in_period
  ), page as (
    select * from selected order by created_at desc,contact_id
    limit least(coalesce(p_limit,50),case when p_export then 10000 else 200 end) offset greatest(0,p_offset)
  ), sources as (
    select distinct unnest(sources) as src from public.crm_contacts
  ), activity as (
    select e.contact_id,bool_or(kind='mini_guide') mini,bool_or(kind='travel_request') travel,bool_or(kind='guide_paid') paid
    from selected c join public.crm_contact_events e using(contact_id) group by e.contact_id
  )
  select jsonb_build_object(
    'total',count(*),
    'rows',coalesce((select jsonb_agg(to_jsonb(p)-'in_period' order by p.created_at desc,p.contact_id) from page p),'[]'::jsonb),
    'sources',coalesce((select jsonb_agg(src order by src) from sources),'[]'::jsonb),
    'locales',coalesce((select jsonb_agg(distinct locale order by locale) from public.crm_contacts),'[]'::jsonb),
    'counts',jsonb_build_object(
      'period',count(*),'today',(select count(*) from visible where created_at>=day_start and created_at<day_start+interval '24 hours'),
      'yesterday',(select count(*) from visible where created_at>=day_start-interval '24 hours' and created_at<day_start),
      'week',(select count(*) from visible where created_at>=day_start-interval '144 hours' and created_at<day_start+interval '24 hours'),
      'month',(select count(*) from visible where created_at>=day_start-interval '696 hours' and created_at<day_start+interval '24 hours'),
      'confirmed',count(*) filter(where c.registered_at is not null),
      'mini_guide',count(*) filter(where a.mini),'travel_request',count(*) filter(where a.travel),
      'premium_active',count(*) filter(where c.premium_status='active'),
      'premium_trial',count(*) filter(where c.premium_status='trial'),
      'premium_expired',count(*) filter(where c.premium_status='expired'),
      'guide_paid',count(*) filter(where a.paid),
      'marketing_opt_in',count(*) filter(where c.marketing_status='opt_in' and not c.suppressed),
      'tests',(select count(*) from cohort where is_test and in_period)
    )) into report from selected c left join activity a using(contact_id);
  if p_export then insert into public.crm_contact_audit(actor,action,row_count,segment)
    values(p_actor,'export',jsonb_array_length(report->'rows'),case when newsletter then 'marketing' else 'filtered' end); end if;
  return report;
end $$;

create function public.crm_contact_detail(p_actor uuid,p_id uuid) returns jsonb
language plpgsql stable security definer set search_path='' as $$
begin
  perform public.crm_contact_staff(p_actor,false);
  return (select to_jsonb(c)||jsonb_build_object('events',coalesce((
      select jsonb_agg(to_jsonb(e)-array['contact_id','event_hash'] order by e.occurred_at desc,e.id desc)
      from public.crm_contact_events e where e.contact_id=c.contact_id
    ),'[]'::jsonb)) from public.crm_contact_cards c where contact_id=p_id);
end $$;

-- Staff opt-in and approved backups are required before using the non-default apply path.
create function public.crm_contact_backfill(p_apply boolean default false,p_extra jsonb default '[]',p_test_emails text[] default '{}')
returns jsonb language plpgsql security definer set search_path='' as $$
declare report jsonb; done int:=0; item jsonb; result jsonb;
begin
  if p_apply then
    insert into public.crm_contact_test(tag) select distinct public.crm_contact_tag(addr) from unnest(p_test_emails) addr
      where public.crm_contact_valid(lower(btrim(addr))) on conflict do nothing;
    update public.crm_contacts set is_test=true where not is_test and public.crm_contact_test_email(email);
  end if;
  -- A transaction-local snapshot ensures dry-run and apply use identical candidates.
  -- No data in public tables changes in dry-run mode.
  create temporary table crm_import_snapshot on commit drop as
  with candidates as (
    select public.crm_contact_source('travel_request',to_jsonb(t)) e from public.travel_requests t
    union all select public.crm_contact_source('mini_guide',to_jsonb(m)) from public.guide_mail m where m.step in (-1,0)
    union all select public.crm_contact_source('mini_guide',jsonb_build_object('id',s.id,'subscriber',s.id,'locale',s.locale,'created_at',s.created_at))
      from public.guide_subscribers s where not exists(select from public.guide_mail m where m.subscriber=s.id and m.step in (-1,0))
    union all select public.crm_contact_source('marketing_opt_in',to_jsonb(s))
      from public.guide_subscribers s where s.confirmed_at is not null and s.consent_version='guide-4-v1'
    union all select public.crm_contact_source('marketing_pending',to_jsonb(s))
      from public.guide_subscribers s where s.status='pending' and s.requested_at is not null
    union all select public.crm_contact_source('unsubscribe',to_jsonb(s))
      from public.guide_subscribers s where s.unsubscribed_at is not null
    union all select public.crm_contact_source('guide_order',to_jsonb(b)) from public.book_orders b
    union all select public.crm_contact_source('guide_paid',to_jsonb(b)) from public.book_orders b join public.book_delivery d on b.id=d.order_id
      where b.state in ('paid','refunded') and b.paid_at is not null and b.payment is not null
    union all select public.crm_contact_source('guide_refund',to_jsonb(b)) from public.book_orders b where b.state='refunded' and b.refunded_at is not null
    union all select jsonb_build_object('kind','signup_requested','event_key','auth-request:'||u.id,'source','supabase_auth',
      'email',u.email,'occurred_at',u.created_at)
      from auth.users u where not exists(select from public.staff_members s where s.user_id=u.id)
    union all select jsonb_build_object('kind','signup_verified','event_key','auth-verified:'||u.id,'source','supabase_auth',
      'email',u.email,'user_id',u.id,'occurred_at',u.email_confirmed_at)
      from auth.users u where u.email_confirmed_at is not null and not exists(select from public.staff_members s where s.user_id=u.id)
    union all select jsonb_build_object('kind','login','event_key','auth-login:'||u.id||':'||extract(epoch from u.last_sign_in_at),
      'source','supabase_auth','email',u.email,'user_id',u.id,'occurred_at',u.last_sign_in_at)
      from auth.users u where u.email_confirmed_at is not null and u.last_sign_in_at>u.email_confirmed_at
        and not exists(select from public.staff_members s where s.user_id=u.id)
    union all select x from jsonb_array_elements(p_extra) x
      where x->>'kind' in ('signup_requested','signup_verified','login','premium_updated','premium_request','guide_waitlist')
  )
  select e,lower(btrim(e->>'email')) addr from candidates where public.crm_contact_valid(lower(btrim(e->>'email')))
    and not exists(select from public.crm_contact_suppression s where s.tag=public.crm_contact_tag(e->>'email')
      and s.erased_at>=(e->>'occurred_at')::timestamptz);
  with people as (
    select addr,count(*) n,bool_or(coalesce((e->>'is_test')::boolean,false)) flagged,
      bool_or(e->>'kind' in ('signup_verified','login','marketing_opt_in')) verified from pg_temp.crm_import_snapshot group by addr
  )
  select jsonb_build_object('records',coalesce(sum(n),0),'unique_contacts',count(*),'duplicates',coalesce(sum(n-1),0),
    'tests',count(*) filter(where flagged or public.crm_contact_test_email(addr) or exists(select from unnest(p_test_emails) t where lower(btrim(t))=addr)),
    'unverified',count(*) filter(where not verified and c.verified_at is null),
    'without_consent',count(*) filter(where c.marketing_status is distinct from 'opt_in' or c.suppressed)
  ) into report from people p left join public.crm_contact_cards c on c.email=p.addr;
  if p_apply then
    for item in select e from pg_temp.crm_import_snapshot order by addr,(e->>'occurred_at')::timestamptz,e->>'event_key'
    loop
      result:=public.crm_contact_ingest(item-'analytics');
      if not (result ? 'ignored') then done:=done+1; end if;
    end loop;
  end if;
  drop table pg_temp.crm_import_snapshot;
  return report||jsonb_build_object('applied',done);
end $$;

-- Retention removes only the derived record, never original booking/account data.
create function public.crm_contact_retention(p_apply boolean default false) returns jsonb
language plpgsql security definer set search_path='' as $$
declare candidate record; n int:=0; removed int:=0;
begin
  for candidate in select c.contact_id,c.email,c.last_event_at from public.crm_contacts c
      where c.last_event_at<now()-interval '12 months' and c.marketing_status<>'opt_in' and c.guide_status<>'opt_in'
        and not c.has_paid_map and not (c.premium_status in ('active','trial') and c.premium_until>now())
        and not exists(select from public.crm_contact_events e where e.contact_id=c.contact_id and e.kind in ('guide_paid','guide_refund'))
        and not exists(select from public.travel_requests t where lower(btrim(t.customer_email))=c.email and
          (t.status not in ('lost','cancelled','no_response') or exists(select from public.travel_request_events te where
            te.request_id=t.id and te.changes->>'status_to' in ('paid','deposit_paid','completed'))))
        and not exists(select from public.book_orders b where lower(btrim(b.email))=c.email and b.state<>'failed')
        and not exists(select from public.guide_subscribers g where g.email=c.email and (g.status='active' or exists(
          select from public.guide_mail m where m.subscriber=g.id and m.due is not null and m.sent_at is null and not m.cancelled)))
        and not exists(select from public.crm_contact_queue q where lower(btrim(q.payload->>'email'))=c.email)
      order by c.last_event_at limit case when p_apply then 100 else null end
  loop
    n:=n+1;
    if p_apply and pg_try_advisory_xact_lock(hashtextextended(candidate.email,71)) and exists(
       select from public.crm_contacts where contact_id=candidate.contact_id and last_event_at=candidate.last_event_at
    ) then
      if public.crm_contact_erase(candidate.contact_id) then removed:=removed+1; end if;
    end if;
  end loop;
  return jsonb_build_object('eligible',n,'deleted',removed);
end $$;

revoke all on function
  public.crm_contact_tag(text),
  public.crm_contact_valid(text),
  public.crm_contact_test_email(text),
  public.crm_contact_tags(jsonb),
  public.crm_contact_source(text,jsonb),
  public.crm_contact_capture(),
  public.crm_contact_staff(uuid,boolean),
  public.crm_contact_erase(uuid),
  public.crm_contact_ingest(jsonb),
  public.crm_contact_retry(integer),
  public.crm_contact_list(uuid,jsonb,integer,integer,boolean),
  public.crm_contact_detail(uuid,uuid),
  public.crm_contact_optout(text),
  public.crm_contact_preference(text,text),
  public.crm_contact_delete(uuid,uuid),
  public.crm_contact_unsubscribe(uuid,uuid),
  public.crm_contact_backfill(boolean,jsonb,text[]),
  public.crm_contact_retention(boolean)
from public,anon,authenticated,service_role;
grant execute on function
  public.crm_contact_ingest(jsonb),
  public.crm_contact_retry(integer),
  public.crm_contact_list(uuid,jsonb,integer,integer,boolean),
  public.crm_contact_detail(uuid,uuid),
  public.crm_contact_optout(text),
  public.crm_contact_preference(text,text),
  public.crm_contact_delete(uuid,uuid),
  public.crm_contact_unsubscribe(uuid,uuid),
  public.crm_contact_backfill(boolean,jsonb,text[]),
  public.crm_contact_retention(boolean)
to service_role;
notify pgrst,'reload schema';
commit;
