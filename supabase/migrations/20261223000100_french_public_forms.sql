begin;
set local lock_timeout = '5s';

alter table public.travel_requests
  drop constraint travel_requests_locale_check,
  add constraint travel_requests_locale_check check (locale in ('en', 'ru', 'it', 'fr'));
alter table public.guide_subscribers
  drop constraint guide_subscribers_locale_check,
  add constraint guide_subscribers_locale_check check (locale in ('en', 'ru', 'it', 'fr'));

commit;
