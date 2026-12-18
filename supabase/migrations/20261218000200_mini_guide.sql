begin;
create table public.guide_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null check (email=lower(email) and length(email)<=254),
  locale text not null check (locale in ('en','ru')),
  source_page text not null, campaign jsonb not null,
  created_at timestamptz not null default now(),
  status text not null default 'guide_only' check (status in ('guide_only','pending','active','unsubscribed')),
  requested_at timestamptz, confirmed_at timestamptz, unsubscribed_at timestamptz,
  consent_version text, confirmation uuid unique, stop_key uuid unique not null default gen_random_uuid()
);
create table public.guide_mail (
  id uuid primary key default gen_random_uuid(),
  subscriber uuid not null references public.guide_subscribers on delete cascade,
  locale text not null, step int not null check(step between -1 and 4),
  created_at timestamptz not null default now(),
  due timestamptz default now(), attempts int not null default 0,
  sent_at timestamptz, provider_id uuid, cancelled boolean not null default false
);
create index guide_due on public.guide_mail(due) where due is not null;
create index guide_history on public.guide_mail(subscriber,created_at desc);
alter table public.guide_subscribers enable row level security;
alter table public.guide_mail enable row level security;
revoke all on public.guide_subscribers, public.guide_mail from public, anon, authenticated;
grant select, insert, update on public.guide_subscribers, public.guide_mail to service_role;

-- -1 is a standalone PDF, 0 is a confirmation request. Only POST confirmation starts 1..4.
create function public.request_guide(addr text, lang text, page_path text, tags jsonb, opt_in boolean)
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
  insert into public.guide_mail(id,subscriber,locale,step) values(job,s.id,lang,n);
  return job;
end $$;

create function public.guide_action(ticket uuid, stop_mail boolean)
returns uuid language plpgsql set search_path='' as $$
declare s public.guide_subscribers; job uuid;
begin
  if stop_mail then
    update public.guide_subscribers set status='unsubscribed',confirmation=null,unsubscribed_at=now()
      where stop_key=ticket returning * into s;
    if not found then return null; end if;
    update public.guide_mail set cancelled=true,due=null where subscriber=s.id and sent_at is null;
    return s.id;
  end if;
  update public.guide_subscribers set status='active',confirmed_at=now(),confirmation=null
    where confirmation=ticket and status='pending' and requested_at>now()-interval '48 hours' returning * into s;
  if not found then return null; end if;
  insert into public.guide_mail(subscriber,locale,step) values(s.id,s.locale,1) returning id into job;
  return job;
end $$;

create function public.claim_guide(job uuid)
returns setof public.guide_mail language sql set search_path='' as $$
  with ready as (
    select id from public.guide_mail where due<=now() and not cancelled and sent_at is null
    and attempts<5 and (job is null or id=job) order by due limit 8 for update skip locked
  )
  update public.guide_mail m set attempts=attempts+1,due=now()+interval '5 minutes'
    from ready where m.id=ready.id returning m.*
$$;

create function public.finish_guide(job uuid, receipt uuid)
returns void language plpgsql set search_path='' as $$
declare m public.guide_mail; s public.guide_subscribers;
begin
  select * into s from public.guide_subscribers where id=(select subscriber from public.guide_mail where id=job) for update;
  update public.guide_mail set sent_at=now(),provider_id=receipt,due=null
    where id=job and sent_at is null and not cancelled returning * into m;
  if found and m.step between 1 and 3 and s.status='active' then
    insert into public.guide_mail(subscriber,locale,step,due)
      values(s.id,m.locale,m.step+1,now()+case when m.step=1 then interval '2 days' else interval '3 days' end);
  end if;
end $$;
revoke all on function public.request_guide(text,text,text,jsonb,boolean), public.guide_action(uuid,boolean), public.claim_guide(uuid), public.finish_guide(uuid,uuid) from public,anon,authenticated;
grant execute on function public.request_guide(text,text,text,jsonb,boolean), public.guide_action(uuid,boolean), public.claim_guide(uuid), public.finish_guide(uuid,uuid) to service_role;
notify pgrst, 'reload schema';
commit;
