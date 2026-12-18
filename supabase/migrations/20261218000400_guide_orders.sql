begin;
create table public.book_assets (
  digest text primary key, body text not null check(length(body) between 10000 and 1000000),
  created_at timestamptz not null default now()
);
create table public.book_orders (
  id text primary key check(id ~ '^k360-[a-f0-9]{32}$'),
  mode text not null check(mode in ('test','live')),
  product text not null default 'guide-2027' check(product='guide-2027'),
  minor integer not null default 130000 check(minor=130000),
  currency text not null default 'KGS' check(currency='KGS'),
  merchant text not null, payment text, email text not null, lang text not null check(lang in ('ru','en')),
  terms_version text not null, campaign jsonb not null default '{}',
  created_at timestamptz not null default now(), paid_at timestamptz, refunded_at timestamptz,
  state text not null default 'creating' check(state in ('creating','pending','failed','paid','refunded','uncertain')),
  asset text references public.book_assets(digest),
  unique(mode,merchant,payment),
  check(mode='test' or asset is not null)
);
create index book_customer on public.book_orders(lower(email),state);
create table public.book_delivery (
  order_id text primary key references public.book_orders(id),
  token uuid unique not null default gen_random_uuid(), expires_at timestamptz not null default now()+interval '7 days',
  due timestamptz default now(), attempts int not null default 0, sent_at timestamptz, receipt uuid,
  revision integer not null default 1
);
create table public.book_actions (
  id uuid primary key default gen_random_uuid(), order_id text not null references public.book_orders(id),
  actor uuid not null references public.staff_members(user_id), action text not null, created_at timestamptz not null default now()
);
alter table public.book_assets enable row level security;
alter table public.book_orders enable row level security;
alter table public.book_delivery enable row level security;
alter table public.book_actions enable row level security;
revoke all on public.book_assets,public.book_orders,public.book_delivery,public.book_actions from public,anon,authenticated;
grant select,insert on public.book_assets,public.book_actions to service_role;
grant select,insert,update on public.book_orders,public.book_delivery to service_role;

create function public.book_result(oid text,pid text,mid text,env text,captured boolean)
returns void language plpgsql set search_path='' as $$
declare r public.book_orders;
begin
  select * into strict r from public.book_orders where id=oid and payment=pid and merchant=mid and mode=env for update;
  if r.state in ('paid','refunded') then return; end if;
  if captured then
    update public.book_orders set state='paid',paid_at=now() where id=oid;
    insert into public.book_delivery(order_id) values(oid);
  else
    update public.book_orders set state='failed' where id=oid;
  end if;
end $$;

create function public.claim_book_mail(oid text)
returns setof public.book_delivery language sql set search_path='' as $$
  with ready as (
    select d.order_id from public.book_delivery d join public.book_orders o on o.id=d.order_id
    where o.state='paid' and d.due<=now() and d.sent_at is null and d.attempts<5
      and d.expires_at>now() and (oid is null or oid=d.order_id)
    order by d.due limit 4 for update of d skip locked
  )
  update public.book_delivery d set due=now()+interval '5 minutes',attempts=attempts+1
    from ready where ready.order_id=d.order_id returning d.*
$$;

create function public.manage_book(oid text,staff uuid,operation text)
returns void language plpgsql set search_path='' as $$
begin
  if not exists(select from public.staff_members where user_id=staff and active) then raise exception 'Staff only'; end if;
  perform 1 from public.book_orders where id=oid and state='paid' for update;
  if not found then raise exception 'Not paid'; end if;
  if operation='resend' then
    update public.book_delivery set token=gen_random_uuid(),revision=revision+1,due=now(),attempts=0,
      expires_at=now()+interval '7 days',sent_at=null,receipt=null where order_id=oid;
  elsif operation='refund_recorded' then
    update public.book_orders set state='refunded',refunded_at=now() where id=oid;
    update public.book_delivery set due=null,expires_at=now() where order_id=oid;
  else raise exception 'Unknown operation'; end if;
  insert into public.book_actions(order_id,actor,action) values(oid,staff,operation);
end $$;
revoke all on function public.book_result(text,text,text,text,boolean),public.claim_book_mail(text),public.manage_book(text,uuid,text) from public,anon,authenticated;
grant execute on function public.book_result(text,text,text,text,boolean),public.claim_book_mail(text),public.manage_book(text,uuid,text) to service_role;
notify pgrst,'reload schema';
commit;
