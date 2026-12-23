-- Isolated B2B Preview only. Run once, in the test project only.
begin;
create schema b2b_preview;
revoke all on schema b2b_preview from public, anon, authenticated;
create table b2b_preview.settings (
 single boolean primary key default true check (single),
 owner_id uuid not null, sync_hash text not null, last_sync timestamptz
);
insert into b2b_preview.settings (owner_id,sync_hash)
values ((select id from auth.users where lower(email)='__OWNER__' and email_confirmed_at is not null),'__HASH__');

create table b2b_preview.partners (
 id text primary key, card jsonb not null,
 stage text not null, note text not null default '', remind_on date,
 revision integer not null default 0, changed timestamptz default now()
);
create unique index b2b_email on b2b_preview.partners(lower(card->>'email')) where card->>'email'<>'';
create table b2b_preview.mail (
 id text primary key, partner_id text not null references b2b_preview.partners(id),
 sent_at timestamptz not null, payload jsonb not null
);
create index b2b_timeline on b2b_preview.mail(partner_id,sent_at desc);
alter table b2b_preview.partners enable row level security;
alter table b2b_preview.mail enable row level security;
alter table b2b_preview.settings enable row level security;
revoke all on all tables in schema b2b_preview from public, anon, authenticated;

create view b2b_preview.cards as
select p.id, p.card || jsonb_build_object('id',p.id,'stage',p.stage,'note',p.note,'revision',p.revision,
 'remindOn',coalesce(to_char(p.remind_on,'YYYY-MM-DD'),''),
 'messages', coalesce((select jsonb_agg(m.payload order by m.sent_at desc,m.id) from b2b_preview.mail m where m.partner_id=p.id),'[]')) as detail
from b2b_preview.partners p;
revoke all on b2b_preview.cards from public, anon, authenticated;

create function public.k360_b2b_owner(op text, entry jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $body$
declare item text; day text;
begin
 if not exists(select 1 from b2b_preview.settings c join auth.users u on u.id=c.owner_id
     where c.owner_id=auth.uid() and u.email_confirmed_at is not null and u.deleted_at is null
     and (u.banned_until is null or u.banned_until<now())) then
   raise insufficient_privilege;
 end if;
 if op='access' then return 'true'::jsonb; end if;
 if op='list' then
   return jsonb_build_object('lastSync',(select last_sync from b2b_preview.settings),
     'partners',(select coalesce(jsonb_agg(detail order by detail->>'firstRound' desc,detail->>'name'),'[]') from b2b_preview.cards));
 end if;
 if op='edit' then
   day:=entry->>'remindOn';
   if day is null or (day<>'' and (day !~ '^20[0-9]{2}-[0-9]{2}-[0-9]{2}$' or entry->>'stage'='Не писать'))
      or not (entry ?& array['id','revision','stage','note','remindOn']) or length(entry->>'note')>2000
      or entry->>'stage' not in ('Не связывались','Подготовка','Отправлено','Автоответ','Ошибка доставки','Получен ответ','Переговоры','Договорились','Отложено','Не писать')
      then raise exception 'invalid edit'; end if;
   update b2b_preview.partners set stage=entry->>'stage',note=entry->>'note',
    remind_on=nullif(day,'')::date, revision=revision+1,changed=now()
    where id=entry->>'id' and revision=(entry->>'revision')::integer returning id into item;
   if item is null then return '{"conflict":true}'; end if;
   return jsonb_build_object('partner',(select detail from b2b_preview.cards where id=item));
 end if;
 raise exception 'invalid operation';
end; $body$;
revoke all on function public.k360_b2b_owner(text,jsonb) from public, anon, authenticated;
grant execute on function public.k360_b2b_owner(text,jsonb) to authenticated;

-- Narrow, independently authenticated, write-only for mail. No contact export.
create function public.k360_b2b_worker(op text, entries jsonb default '[]'::jsonb)
returns jsonb language plpgsql security definer set search_path='' as $body$
declare
 token text:=current_setting('request.headers',true)::jsonb->>'x-k360-sync';
 rec jsonb; added int:=0; touched text[]:='{}'; pid text; latest text; next_stage text;
 today date:=(now() at time zone 'Asia/Bishkek')::date;
begin
 if length(token) is distinct from 64 or not exists(select 1 from b2b_preview.settings where
   sync_hash=encode(sha256(convert_to(token,'UTF8')),'hex')) then raise insufficient_privilege; end if;
 if op='seed' then
  if jsonb_array_length(entries) is distinct from 300 then raise exception 'expected 300'; end if;
  insert into b2b_preview.partners (id,card,stage,note,remind_on)
    select j->>'id', j-array['id','stage','note','remindOn','revision','messages'],
      j->>'stage',j->>'note',nullif(j->>'remindOn','')::date from jsonb_array_elements(entries) j
    on conflict(id) do nothing;
  get diagnostics added=row_count;
  if (select count(*) from b2b_preview.partners)<>300 or
      (select count(distinct j->>'id') from jsonb_array_elements(entries) j)<>300
      then raise exception 'invalid import'; end if;
 elsif op='sync' then
  if jsonb_typeof(entries) is distinct from 'array' then raise exception 'invalid mail'; end if;
  perform pg_advisory_xact_lock(23860360);
  for rec in select value from jsonb_array_elements(entries) loop
   if not(rec ?& array['id','partnerId','at','kind','url','address','subject','snippet'])
     or rec->>'id' !~ '^[0-9a-f]{8,40}$' or rec->>'url' not like 'https://mail.google.com/%'
     or rec->>'kind' not in ('sent','reply','auto','bounce') or length(rec->>'snippet')>500
     then raise exception 'invalid message'; end if;
   pid:=rec->>'partnerId';
   insert into b2b_preview.mail values(rec->>'id',pid,(rec->>'at')::timestamptz,rec-'partnerId') on conflict(id) do nothing;
   if found then added:=added+1; touched:=array_append(touched,pid); end if;
  end loop;
  for pid in select distinct unnest(touched) loop
   select payload->>'kind' into latest from b2b_preview.mail where partner_id=pid order by sent_at desc,id desc limit 1;
   next_stage:=case latest when 'reply' then 'Получен ответ' when 'sent' then 'Отправлено' when 'auto' then 'Автоответ' else 'Ошибка доставки' end;
   if latest='auto' and exists(select 1 from b2b_preview.mail where partner_id=pid and payload->>'kind'='reply') then next_stage:='Получен ответ'; end if;
   update b2b_preview.partners set revision=revision+1,
     stage=case when stage in ('Не связывались','Подготовка','Отправлено','Автоответ','Ошибка доставки','Получен ответ') then next_stage else stage end,
     remind_on=case when stage in ('Не писать','Договорились','Отложено') then remind_on
        when latest in ('reply','bounce') then least(today,remind_on)
        when latest='sent' and remind_on is null then today+7 else remind_on end
   where id=pid;
  end loop;
  update b2b_preview.settings set last_sync=now() where single;
 elsif op<>'summary' then raise exception 'invalid operation';
 end if;
 return jsonb_build_object('added',added,'total',(select count(*) from b2b_preview.partners),
   'lastSync',(select last_sync from b2b_preview.settings),'messages',(select count(*) from b2b_preview.mail),
   'byKind',(select jsonb_object_agg(kind,n) from (select payload->>'kind' kind,count(*) n from b2b_preview.mail group by 1) k),
   'stages',(select jsonb_object_agg(stage,n) from (select stage,count(*) n from b2b_preview.partners group by 1) k),
   'withMail',(select count(distinct partner_id) from b2b_preview.mail),
   'reminders',(select count(*) from b2b_preview.partners where remind_on is not null and stage<>'Не писать'),
   'due',(select coalesce(jsonb_agg(jsonb_build_object('name',card->>'name','date',remind_on,'stage',stage) order by remind_on),'[]')
      from b2b_preview.partners where remind_on<=today and stage<>'Не писать'));
end; $body$;
revoke all on function public.k360_b2b_worker(text,jsonb) from public, anon, authenticated;
grant execute on function public.k360_b2b_worker(text,jsonb) to anon;
notify pgrst,'reload schema';
commit;
select count(*) as preview_owners from b2b_preview.settings;
