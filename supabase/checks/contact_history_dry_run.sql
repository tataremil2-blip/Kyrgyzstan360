-- Count existing sources BEFORE installing the registry. Run as the schema owner.
-- One read-only statement. No live contacts, IDs, URLs or tokens in the result.
-- Mirrors crm_contact_backfill(false) on an empty registry without optional extras
-- or private test-address overrides. Legacy map grants contain no email.
with staff as (
  select s.user_id, lower(btrim(u.email)) as addr
  from public.staff_members s join auth.users u on u.id=s.user_id
), candidates as (
  -- Confirmed accounts contribute one request, one proof and at most one later login.
  select u.email, e.kind, false as test_order
  from auth.users u
  cross join lateral (values
    ('signup_requested',true),
    ('signup_verified',u.email_confirmed_at is not null),
    ('login',u.last_sign_in_at>u.email_confirmed_at)
  ) e(kind,include_event)
  where e.include_event and not exists(select from staff where user_id=u.id)
  union all
  select customer_email,'travel_request',false from public.travel_requests
  union all
  -- A reader with no surviving request job still contributes one historical request.
  select s.email,'mini_guide',false from public.guide_subscribers s
  left join public.guide_mail m on m.subscriber=s.id and m.step in (-1,0)
  union all
  select s.email,e.kind,false
  from public.guide_subscribers s
  cross join lateral (values
    ('marketing_opt_in',s.confirmed_at is not null and s.consent_version='guide-4-v1'),
    ('marketing_pending',s.status='pending' and s.requested_at is not null),
    ('unsubscribe',s.unsubscribed_at is not null)
  ) e(kind,include_event)
  where e.include_event
  union all
  select b.email,e.kind,b.mode='test' from public.book_orders b
  left join public.book_delivery d on d.order_id=b.id
  cross join lateral (values
    ('guide_order',true),
    ('guide_paid',b.state in ('paid','refunded') and b.paid_at is not null
      and b.payment is not null and d.order_id is not null),
    ('guide_refund',b.state='refunded' and b.refunded_at is not null)
  ) e(kind,include_event)
  where e.include_event
), normalized as (
  select lower(btrim(email)) addr,kind,test_order from candidates
), people as (
  select addr,count(*) n,
    bool_or(kind in ('signup_verified','login','marketing_opt_in')) verified,
    bool_or(test_order)
      or addr ~ '(@(example\.(net|org|com)|.+\.(test|invalid|example|localhost))$|^(test|qa|codex)([+._-]|@))'
      or exists(select from staff where staff.addr=normalized.addr) as is_test
  from normalized
  where length(addr)<=254 and addr ~ '^[a-z0-9.!#$%&''*+/=?^_`{|}~-]+@[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$'
  group by addr
)
select coalesce(sum(n),0) records,
  count(*) unique_contacts,
  coalesce(sum(n-1),0) duplicates, -- repeat events, not necessarily duplicate customers
  count(*) filter(where is_test) tests,
  count(*) filter(where not verified) unverified,
  -- Opt-in to the four-message guide series never grants general newsletter consent.
  count(*) without_consent,
  0 applied
from people;
