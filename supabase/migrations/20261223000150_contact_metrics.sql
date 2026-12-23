-- Aggregate only. Called in the same transaction as the first successful insert of an event.
create table public.crm_contact_metrics (
  day date not null,
  locale text not null check (locale in ('en','it','fr','ru','other')),
  metric text not null check (metric in ('signup_requested','signup_verified','lead_created')),
  total bigint not null default 1,
  primary key (day, locale, metric)
);
alter table public.crm_contact_metrics enable row level security;
revoke all on public.crm_contact_metrics from public,anon,authenticated,service_role;
grant select,insert,update on public.crm_contact_metrics to service_role;

create function public.crm_contact_measure(e jsonb, created boolean, verified_now boolean)
returns void language plpgsql set search_path='' as $$
begin
  if e->'analytics' is distinct from 'true'::jsonb then return; end if;
  insert into public.crm_contact_metrics(day,locale,metric)
  select ((e->>'occurred_at')::timestamptz at time zone 'Asia/Bishkek')::date,
    case when e->>'locale' in ('en','it','fr','ru') then e->>'locale' else 'other' end, name
  from (values
    ('lead_created',created),
    ('signup_requested',e->>'kind'='signup_requested'),
    ('signup_verified',verified_now and e->>'kind'='signup_verified')
  ) as metrics(name,track) where track
  on conflict (day,locale,metric) do update set total=public.crm_contact_metrics.total+1;
exception when others then
  -- Measurement is optional and never prevents an account or CRM write.
  return;
end $$;
revoke all on function public.crm_contact_measure(jsonb,boolean,boolean) from public,anon,authenticated;
grant execute on function public.crm_contact_measure(jsonb,boolean,boolean) to service_role;
