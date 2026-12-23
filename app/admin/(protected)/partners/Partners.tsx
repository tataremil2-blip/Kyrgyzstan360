"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { stages, type Partner } from "@/lib/b2b/model";
import "./partners.css";

const endpoint = "/admin/partners/data";
const countries: Record<string, string> = {
  UK: "Великобритания", DE: "Германия", ES: "Испания", IT: "Италия",
  NL: "Нидерланды", PL: "Польша", FR: "Франция", CH: "Швейцария",
  US: "США", CA: "Канада", ZA: "ЮАР", AU: "Австралия", NZ: "Новая Зеландия",
  IE: "Ирландия", SG: "Сингапур", IN: "Индия",
};
const kinds = { sent: "Отправлено", reply: "Ответ партнёра", auto: "Автоответ", bounce: "Ошибка доставки" };
const clock = new Intl.DateTimeFormat("ru-RU", {
  timeZone: "Asia/Bishkek", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
});
const calendar = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Bishkek" });
const todayInBishkek = () => calendar.format(new Date());
const dayAfter = (day: string, count: number) => {
  const next = new Date(day + "T00:00:00Z");
  next.setUTCDate(next.getUTCDate() + count);
  return next.toISOString().slice(0, 10);
};
const dayLabel = (day: string) => day.split("-").reverse().join(".");
const timeLabel = (time: string) => Number.isFinite(Date.parse(time)) ? clock.format(new Date(time)) : "—";
const hasReply = (p: Partner) => p.messages.some(m => m.kind === "reply");
type Data = { partners: Partner[]; lastSync: string | null };

function Source({ href, children, gmail = false }: { href: string; children: string; gmail?: boolean }) {
  let url: URL;
  try { url = new URL(href); } catch { return null; }
  if (gmail ? url.origin !== "https://mail.google.com" : !["http:", "https:"].includes(url.protocol)) return null;
  return <a href={url.href} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}

function Reminder({ date, today }: { date: string; today: string }) {
  if (!date) return <span className="bp-muted">Без даты</span>;
  return <span className={date <= today ? "bp-urgent" : ""}>
    {date < today ? "Просрочено · " : ""}{date === today ? "Сегодня" : dayLabel(date)}
  </span>;
}

function PartnerCard({ partner: p, today, close, saved, reload }: {
  partner: Partner; today: string; close: () => void; saved: (partner: Partner) => void; reload: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [note, setNote] = useState(p.note);
  const [stage, setStage] = useState(p.stage);
  const [date, setDate] = useState(p.remindOn);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);
  const dirty = stage !== p.stage || note !== p.note || date !== p.remindOn;
  const messages = [...p.messages].sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const later = (days: number) => setDate(dayAfter(date && date > today ? date : today, days));

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => { el.close(); };
  }, []);

  function dismiss() {
    if (saving || (dirty && !window.confirm("Закрыть карточку без сохранения изменений?"))) return;
    close();
    if (conflict) reload();
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!dirty || conflict || saving) return;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        credentials: "same-origin", redirect: "error",
        body: JSON.stringify({ id: p.id, revision: p.revision, note, stage, remindOn: date }),
      });
      if (response.status === 409) {
        setConflict(true);
        setError("Карточка изменилась. Скопируйте свои заметки и закройте карточку, чтобы обновить список.");
        return;
      }
      if (response.status === 401 || response.status === 403) {
        setError("Проверьте доступ к CRM. Изменения не сохранены.");
        return;
      }
      if (!response.ok) throw Error();
      const result = await response.json();
      if (result.partner?.id !== p.id) throw Error();
      saved(result.partner);
    } catch {
      setError("Не удалось сохранить карточку. Проверьте данные и подключение.");
    } finally { setSaving(false); }
  }

  return <dialog ref={dialog} className="bp-dialog" aria-labelledby="bp-name"
    onCancel={event => { event.preventDefault(); dismiss(); }}>
    <header className="bp-line">
      <div><small>{countries[p.market]} · Приоритет {p.priority}</small><h2 id="bp-name">{p.name}</h2></div>
      <button type="button" className="bp-secondary" disabled={saving} onClick={dismiss}>Закрыть</button>
    </header>
    <div className="bp-card">
      <div className="bp-links">
        <strong>{p.email || p.contactType}</strong>
        <Source href={p.contactUrl}>Контакты</Source>
        <Source href={p.productUrl}>Программа</Source>
        <Source href={p.website}>Сайт</Source>
      </div>
      <p>{p.fit}</p>
      <p><b>{p.firstRound ? "Что предложили" : "Что предложить"}</b> · {p.pitch}</p>
      {p.notes && <p className="bp-muted">{p.notes}</p>}
      <form onSubmit={save}>
        <fieldset disabled={saving}>
          <label>Статус
            <select value={stage} onChange={e => {
              setStage(e.target.value);
              if (e.target.value === "Не писать") setDate("");
            }}>
              {stages.map(s => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Напоминание · Бишкек
            <input type="date" disabled={stage === "Не писать"} min="2000-01-01" max="2099-12-31"
              value={date} onChange={e => setDate(e.target.value)} />
          </label>
          {stage !== "Не писать" && <div className="bp-reminders">
            <button type="button" onClick={() => setDate(today)}>Сегодня</button>
            <button type="button" onClick={() => later(1)}>+1 день</button>
            <button type="button" onClick={() => later(7)}>+7 дней</button>
            {date && <button type="button" onClick={() => setDate("")}>Выполнено</button>}
          </div>}
          <label className="bp-full">Заметки
            <textarea maxLength={2000} rows={3} value={note} onChange={e => setNote(e.target.value)}
              placeholder="Имя менеджера, условия, следующий шаг" />
          </label>
          {error && <p className="bp-full" role="alert">{error}</p>}
          <div className="bp-full bp-line">
            <button className="bp-save" type="submit" disabled={!dirty || conflict}>{saving ? "Сохранение…" : "Сохранить"}</button>
            <span className="bp-muted" role="status">{date ? <Reminder date={date} today={today} /> : "Без напоминания"}</span>
          </div>
        </fieldset>
      </form>
      <h3>Переписка в Gmail · {messages.length}</h3>
      {messages.length ? <ol className="bp-history">
        {messages.map(m => <li key={m.id} className={"bp-" + m.kind}>
          <div className="bp-line"><b>{kinds[m.kind]}</b><time dateTime={m.at}>{timeLabel(m.at)}</time></div>
          <strong>{m.subject || "Без темы"}</strong>
          <p className="bp-muted">{m.address}</p>
          {m.snippet && <p>{m.snippet}</p>}
          <Source href={m.url} gmail>Открыть в Gmail</Source>
        </li>)}
      </ol> : <p className="bp-muted">Для этого партнёра в CRM пока нет писем.</p>}
    </div>
  </dialog>;
}

const queues = {
  all: "Все партнёры", first: "Первые 8", replies: "Ответы партнёров", due: "На сегодня и раньше", next: "Ближайшие 7 дней",
};
type Queue = keyof typeof queues;
const defaults = { query: "", market: "", priority: "", stage: "", queue: "all" as Queue };
const pageSize = 30;

export default function Partners() {
  const [data, setData] = useState<Data | null>(null);
  const [today, setToday] = useState(todayInBishkek);
  const [filters, setFilters] = useState(defaults);
  const [selected, setSelected] = useState<Partner | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [page, setPage] = useState(0);
  const request = useRef<AbortController | null>(null);
  const heading = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch(endpoint, {
        cache: "no-store", credentials: "same-origin", redirect: "error", signal: controller.signal,
      });
      if (response.status === 401 || response.status === 403) {
        setData(null);
        setError("Проверьте вход в CRM и права владельца.");
        return;
      }
      if (!response.ok) throw Error();
      const result: Data = await response.json();
      if (!Array.isArray(result.partners)) throw Error();
      if (!controller.signal.aborted) setData(result);
    } catch {
      if (!controller.signal.aborted) setError("Не удалось обновить список. Проверьте подключение и повторите попытку.");
    } finally { if (!controller.signal.aborted) setLoading(false); }
  }, []);

  useEffect(() => {
    const start = window.setTimeout(load, 0);
    const timer = window.setInterval(() => setToday(todayInBishkek()), 60_000);
    return () => { clearTimeout(start); clearInterval(timer); request.current?.abort(); };
  }, [load]);

  function saved(partner: Partner) {
    setData(d => d && { ...d, partners: d.partners.map(p => p.id === partner.id ? partner : p) });
    setSelected(null);
    setNotice("Изменения сохранены · " + partner.name);
  }
  function choose(changes: Partial<typeof defaults>) {
    setFilters({ ...filters, ...changes });
    setPage(0);
    setNotice("");
  }
  function go(target: number) {
    setPage(target);
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "start" });
  }

  const rows = data?.partners || [];
  const horizon = dayAfter(today, 7);
  const groups: Record<Queue, Partner[]> = {
    all: rows,
    first: rows.filter(p => p.firstRound),
    replies: rows.filter(hasReply),
    due: rows.filter(p => p.stage !== "Не писать" && p.remindOn && p.remindOn <= today),
    next: rows.filter(p => p.stage !== "Не писать" && p.remindOn > today && p.remindOn <= horizon),
  };
  const q = filters.query.trim().toLowerCase();
  const timed = filters.queue === "due" || filters.queue === "next";
  const found = groups[filters.queue].filter(p =>
    (!filters.market || p.market === filters.market) &&
    (!filters.priority || p.priority === filters.priority) &&
    (!filters.stage || p.stage === filters.stage) &&
    (!q || [p.name, p.email, p.website, p.fit, p.pitch, p.note, p.notes, countries[p.market]].join(" ").toLowerCase().includes(q))
  ).sort((a, b) => (timed ? a.remindOn.localeCompare(b.remindOn) : Number(b.firstRound) - Number(a.firstRound)) ||
    a.priority.localeCompare(b.priority) || a.name.localeCompare(b.name));
  const pages = Math.ceil(found.length / pageSize);
  const current = Math.max(0, Math.min(page, pages - 1));
  const start = current * pageSize;
  const visible = found.slice(start, start + pageSize);

  return <section className="bp" lang="ru" aria-label="B2B Partners">
    <div className="bp-title bp-line">
      <div><small>Работа с агентствами</small><h1>B2B Partners</h1></div>
      <div className="bp-line">
        {data && <div className="bp-sync">Gmail · {data.lastSync ? timeLabel(data.lastSync) : "Нет данных о синхронизации"}<br />Время Бишкека</div>}
        <button type="button" onClick={load} disabled={loading}>{loading ? "Загрузка…" : "Обновить список"}</button>
      </div>
    </div>
    {error && <p role="alert">{error}</p>}
    {data && <>
      <div className="bp-queues" role="group" aria-label="Подборки партнёров">
        {(Object.keys(queues) as Queue[]).map(key => <button type="button" key={key}
          aria-pressed={filters.queue === key} onClick={() => choose({ ...defaults, queue: key })}>
          <span>{queues[key]}</span><strong>{groups[key].length}</strong>
        </button>)}
      </div>
      <div className="bp-tools" role="search">
        <label>Поиск<input type="search" placeholder="Компания, почта, заметка" value={filters.query}
          onChange={e => choose({ query: e.target.value })} /></label>
        <label>Рынок<select value={filters.market} onChange={e => choose({ market: e.target.value })}>
          <option value="">Все страны</option>
          {Object.entries(countries).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
        </select></label>
        <label>Приоритет<select value={filters.priority} onChange={e => choose({ priority: e.target.value })}>
          <option value="">Любой</option><option>A</option><option>B</option><option>C</option>
        </select></label>
        <label>Статус<select value={filters.stage} onChange={e => choose({ stage: e.target.value })}>
          <option value="">Все статусы</option>
          {stages.map(s => <option key={s}>{s}</option>)}
        </select></label>
        <button type="button" className="bp-secondary" onClick={() => choose(defaults)}>Сбросить</button>
      </div>
      <div className="bp-results bp-line" ref={heading} tabIndex={-1}>
        <span aria-live="polite">{found.length ? (start + 1) + "–" + (start + visible.length) + " из " + found.length : "Нет совпадений"}</span>
        <span role="status">{notice || (timed ? "Сначала ближайшие задачи" : "Выберите компанию, чтобы открыть карточку")}</span>
      </div>
      <div className="bp-list">
        <div className="bp-row bp-head" aria-hidden="true">
          <span>Компания</span><span>Статус</span><span>Последнее письмо</span><span>Напоминание</span><span />
        </div>
        {visible.map(p => {
          const latest = p.messages.reduce<Partner["messages"][number] | null>((last, m) =>
            !last || Date.parse(m.at) > Date.parse(last.at) ? m : last, null);
          return <button key={p.id} type="button" className="bp-row" disabled={loading}
            aria-haspopup="dialog" onClick={() => setSelected(p)}>
            <span><b className="bp-company">{p.name}</b><span className="bp-muted">{countries[p.market]} · Приоритет {p.priority}</span></span>
            <span><span className="bp-stage">{p.stage}</span></span>
            <span className="bp-last">{latest ? <><span>{kinds[latest.kind]}</span><time dateTime={latest.at}>{timeLabel(latest.at)}</time></> : "Писем нет"}</span>
            <span><span className="bp-mobile">Напоминание · </span><Reminder date={p.remindOn} today={today} /></span>
            <span className="bp-arr" aria-hidden="true">→</span>
          </button>;
        })}
        {!visible.length && <p>{timed ? "Нет напоминаний по выбранным условиям." : "Нет партнёров по выбранным условиям."}</p>}
      </div>
      {pages > 1 && <nav className="bp-pages bp-line" aria-label="Страницы списка">
        <button type="button" className="bp-secondary" disabled={!current} onClick={() => go(current - 1)}>Назад</button>
        <span>{current + 1} / {pages}</span>
        <button type="button" disabled={current + 1 >= pages} onClick={() => go(current + 1)}>Далее</button>
      </nav>}
    </>}
    {selected && <PartnerCard partner={selected} today={today} close={() => setSelected(null)} saved={saved} reload={load} />}
  </section>;
}
