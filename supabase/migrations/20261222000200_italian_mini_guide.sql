begin;
alter table public.guide_subscribers
  drop constraint guide_subscribers_locale_check,
  add constraint guide_subscribers_locale_check check (locale in ('en', 'ru', 'it'));
commit;
