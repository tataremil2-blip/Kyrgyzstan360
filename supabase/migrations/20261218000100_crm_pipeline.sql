begin;
set local lock_timeout = '5s';
alter table public.travel_requests add column next_contact date;
alter table public.travel_requests add constraint crm_stage_check check (status in
  ('new','in_progress','contacted','planning','proposal_sent','negotiating','booked','deposit_paid','paid','completed','review_requested','review_received','lost','postponed','cancelled','no_response','repeat_trip'));
alter table public.travel_requests drop constraint travel_requests_status_check;
create index crm_next_contact on public.travel_requests(next_contact) where next_contact is not null;

create function public.update_travel_request(p_actor uuid,p_id uuid,p_status text,p_manager uuid,p_note text,p_next_contact date)
returns void language plpgsql set search_path='' as $$
declare previous date;
begin
  perform public.update_travel_request(p_actor,p_id,p_status,p_manager,p_note);
  select next_contact into strict previous from public.travel_requests where id=p_id for update;
  if previous is distinct from p_next_contact then
    update public.travel_requests set next_contact=p_next_contact where id=p_id;
    insert into public.travel_request_events(request_id,actor_id,changes)
    values(p_id,p_actor,jsonb_build_object('event','follow_up','before',previous,'after',p_next_contact));
  end if;
end $$;

alter table public.notification_jobs add column auto_retry boolean not null default false;
create index crm_retry_due on public.notification_jobs(available_at)
  where auto_retry and kind='telegram' and state in ('pending','sending');

create table public.crm_monitor (
  singleton boolean primary key default true check(singleton),
  checked_at timestamptz not null default now()
);
alter table public.crm_monitor enable row level security;
revoke all on public.crm_monitor from public,anon,authenticated;
grant select,insert,update on public.crm_monitor to service_role;

create function public.claim_crm_telegram()
returns setof public.notification_jobs language plpgsql set search_path='' as $$
begin
  update public.notification_jobs set state='failed',error_code='retry_limit'
    where auto_retry and kind='telegram' and state='sending' and available_at<=now() and attempts>=5;
  return query with due as (
    select id from public.notification_jobs where auto_retry and kind='telegram'
      and state in ('pending','sending') and provider_id is null and attempts<5 and available_at<=now()
      order by available_at,id limit 12 for update skip locked
  )
  update public.notification_jobs j set state='sending',attempts=j.attempts+1,available_at=now()+interval '2 minutes'
    from due where j.id=due.id returning j.*;
end $$;

create function public.crm_summary() returns jsonb language sql stable set search_path='' as $$
  select jsonb_build_object(
    'checkedAt',(select checked_at from public.crm_monitor where singleton),
    'stages',(select jsonb_object_agg(status,n) from (select status,count(*) n from public.travel_requests group by status) s),
    'overdue',(select count(*) from public.travel_requests where next_contact<(now() at time zone 'Asia/Bishkek')::date),
    'pending',(select count(*) from public.notification_jobs where auto_retry and state in ('pending','sending')),
    'failed',(select count(*) from public.notification_jobs where auto_retry and state='failed'));
$$;
revoke all on function public.update_travel_request(uuid,uuid,text,uuid,text,date),public.claim_crm_telegram(),public.crm_summary() from public,anon,authenticated;
grant execute on function public.update_travel_request(uuid,uuid,text,uuid,text,date),public.claim_crm_telegram(),public.crm_summary() to service_role;
notify pgrst, 'reload schema';
commit;
