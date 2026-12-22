begin;
alter table public.travel_requests drop constraint travel_requests_locale_check,
  add constraint travel_requests_locale_check check (locale in ('en', 'ru', 'it'));
commit;
