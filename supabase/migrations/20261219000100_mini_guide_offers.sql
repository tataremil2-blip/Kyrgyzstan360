begin;

-- Separate scope from guide_subscribers, whose existing consent covers a fixed series.
-- A standalone guide request never inserts an address here.
create table public.mini_guide_offers (
  email text primary key check (email = lower(email) and length(email) <= 254),
  locale text not null check (locale in ('en', 'ru')),
  source_page text not null,
  consent_version text not null default 'special-offers-v1',
  status text not null default 'pending' check (status in ('pending', 'active', 'unsubscribed')),
  requested_at timestamptz not null default now(),
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  confirmation uuid unique default gen_random_uuid(),
  stop_key uuid not null unique default gen_random_uuid(),
  check (status <> 'active' or (confirmed_at is not null and unsubscribed_at is null and confirmation is null))
);
alter table public.mini_guide_offers enable row level security;
revoke all on public.mini_guide_offers from public, anon, authenticated;
grant select, insert, update on public.mini_guide_offers to service_role;

-- Repeated requests reuse an unexpired ticket. Only an explicit POST can activate a row.
create function public.request_mini_guide_offers(addr text, lang text)
returns jsonb language plpgsql set search_path='' as $$
declare
  subscriber public.mini_guide_offers;
begin
  insert into public.mini_guide_offers (email, locale, source_page)
    values (lower(addr), lang, '/' || lang) on conflict(email) do nothing;
  select * into strict subscriber from public.mini_guide_offers where email=lower(addr) for update;
  if subscriber.status = 'unsubscribed' or
      (subscriber.status = 'pending' and subscriber.requested_at <= now() - interval '48 hours') then
    update public.mini_guide_offers set status='pending', requested_at=now(), confirmed_at=null,
      confirmation=gen_random_uuid(), stop_key=gen_random_uuid(), locale=lang, source_page='/' || lang,
      consent_version='special-offers-v1'
      where email=lower(addr) returning * into subscriber;
  end if;
  return jsonb_build_object('confirmation', subscriber.confirmation, 'stop_key', subscriber.stop_key);
end $$;

create function public.mini_guide_offer_action(ticket uuid, stop_mail boolean)
returns boolean language plpgsql set search_path='' as $$
begin
  if stop_mail then
    update public.mini_guide_offers set status='unsubscribed', confirmation=null,
      unsubscribed_at=coalesce(unsubscribed_at, now()) where stop_key=ticket;
  else
    update public.mini_guide_offers set status='active', confirmed_at=now(), confirmation=null, unsubscribed_at=null
      where confirmation=ticket and status='pending' and requested_at > now() - interval '48 hours';
  end if;
  return found;
end $$;

revoke all on function public.request_mini_guide_offers(text,text), public.mini_guide_offer_action(uuid,boolean)
  from public, anon, authenticated;
grant execute on function public.request_mini_guide_offers(text,text), public.mini_guide_offer_action(uuid,boolean)
  to service_role;

create view public.confirmed_mini_guide_offers with (security_invoker=true) as
  select email, locale, stop_key from public.mini_guide_offers
  where status='active' and confirmed_at is not null and unsubscribed_at is null and consent_version='special-offers-v1';
revoke all on public.confirmed_mini_guide_offers from public, anon, authenticated;
grant select on public.confirmed_mini_guide_offers to service_role;

notify pgrst, 'reload schema';
commit;
