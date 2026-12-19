begin;

-- Optional dedicated Preview database. A single branch-scoped row makes
-- replacing a rate card and all of its service-to-place links atomic.
create table public.trip_budget_rates (
  scope text primary key check (scope ~ '^[0-9a-f]{64}$'),
  rates jsonb not null check (
    jsonb_typeof(rates) = 'object' and rates ?& array['version','activities','cars','fx']
    and jsonb_typeof(rates->'activities') = 'array'
    and jsonb_typeof(rates->'cars') = 'object'
    and jsonb_typeof(rates->'fx') = 'number' and (rates->>'fx')::numeric > 0
    and (rates->>'version')::uuid is not null
  ),
  actor uuid not null,
  updated_at timestamptz not null default now()
);
alter table public.trip_budget_rates enable row level security;
revoke all on public.trip_budget_rates from public, anon, authenticated;
grant select, insert, update on public.trip_budget_rates to service_role;

notify pgrst, 'reload schema';
commit;
