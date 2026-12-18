begin;
-- Freeze the first confirmed cohort even when a reader leaves and subscribes again.
alter table public.guide_subscribers add column first_confirmed_at timestamptz, add column first_campaign jsonb;
update public.guide_subscribers set first_confirmed_at=confirmed_at,first_campaign=campaign where confirmed_at is not null;
create function public.capture_first_confirmation() returns trigger language plpgsql set search_path='' as $$
begin
  if old.first_confirmed_at is null and new.confirmed_at is not null then
    new.first_confirmed_at:=new.confirmed_at;
    new.first_campaign:=new.campaign;
  end if;
  return new;
end $$;
revoke all on function public.capture_first_confirmation() from public,anon,authenticated;
create trigger first_confirmation before update of confirmed_at on public.guide_subscribers
for each row execute function public.capture_first_confirmation();
create index request_normal_email on public.travel_requests(lower(btrim(customer_email)),created_at);

create function public.k360_conversions(days integer) returns jsonb language sql stable set search_path='' as $$
with boundary as (
 select case when days in (7,30,90,365) then
 ((now() at time zone 'Asia/Bishkek')::date - (days-1))::timestamp at time zone 'Asia/Bishkek'
 else '-infinity'::timestamptz end as start_at
), requests as (
 select r.id,lower(btrim(r.customer_email)) email,r.created_at,r.details->'utm' tags,
   (r.status='paid' or exists(select from public.travel_request_events e where e.request_id=r.id
     and e.changes->>'status_to'='paid')) paid,
   (r.status='deposit_paid' or exists(select from public.travel_request_events e where e.request_id=r.id
     and e.changes->>'status_to'='deposit_paid')) deposit
 from public.travel_requests r,boundary b where r.created_at>=b.start_at
   and r.reference_number<>'K360-000001' and lower(btrim(r.customer_email))<>'tataremil2@gmail.com'
), people as (
 select s.id,s.first_campaign tags,count(r.id)>0 as lead,bool_or(r.paid) paid,bool_or(r.deposit) deposit
 from public.guide_subscribers s cross join boundary b
 left join requests r on r.email=s.email and r.created_at>=s.first_confirmed_at
 where s.first_confirmed_at>=b.start_at and s.email<>'tataremil2@gmail.com'
 group by s.id
), grouped as (
 select 'subscribers' as kind,coalesce(tags->>'first_source',tags->>'utm_source','Unknown') as src,
 coalesce(tags->>'first_medium',tags->>'utm_medium','—') as medium,
 coalesce(tags->>'first_campaign',tags->>'utm_campaign','—') as campaign,
 count(*) as total,count(*) filter(where lead) as leads,count(*) filter(where deposit) as deposits,
 count(*) filter(where paid) as paid
 from people group by 2,3,4
 union all
 select 'requests',coalesce(tags->>'utm_source','Unknown'),coalesce(tags->>'utm_medium','—'),
 coalesce(tags->>'utm_campaign','—'),count(*),count(*) filter(where coalesce(email,'')<>''),
 count(*) filter(where deposit),count(*) filter(where paid)
 from requests group by 2,3,4
)
select coalesce(jsonb_agg(to_jsonb(g) order by g.total desc,g.src),'[]'::jsonb) from grouped g
$$;
revoke all on function public.k360_conversions(integer) from public,anon,authenticated;
grant execute on function public.k360_conversions(integer) to service_role;
notify pgrst,'reload schema';
commit;
