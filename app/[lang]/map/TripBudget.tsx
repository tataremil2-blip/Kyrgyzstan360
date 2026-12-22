"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { ActivityChoice, BudgetInput, BudgetItem, BudgetRoute, Estimate, EstimateSnapshot, StayDay, ViaNight } from "@/lib/trip-budget/types";
import { bookingSearch } from "@/lib/trip-budget/booking";
import { schedule } from "@/lib/trip-budget/engine";
import { matchesProgramme, recommendedDays } from "@/lib/trip-budget/schedule";
import "./trip-budget.css";

type Props = {
  lang: "en" | "ru";
  route: BudgetRoute;
  roadKm?: number;
  programme?: StayDay[];
  compareModes?: boolean;
  name: (id: string, locale?: "en" | "ru") => string;
  owner: string;
  initial?: EstimateSnapshot;
  initialIds?: string[];
  onInput?: (route: BudgetRoute, input: BudgetInput) => void;
  onExport?: (snapshot: EstimateSnapshot | null | undefined, estimate?:Estimate) => void;
  children?: (input: BudgetInput, estimate: Estimate) => ReactNode;
};
type Translate = (en: string, ru: string) => string;
type Draft = { ids: string[]; input: BudgetInput };

// A new party size applies to all stays and meals. Preserve smaller activity
// groups (including shared snapshots) unless they now cover the entire party.
export function resizeParty(input: BudgetInput, travelers: number): BudgetInput {
  const previous = input.travelers ?? 4;
  const activities = input.activities && Object.fromEntries(Object.entries(input.activities).map(([id, choice]) =>
    [id, choice.count && choice.count < Math.min(previous, travelers) ? choice : { ...choice, count: undefined }]));
  return { travelers, stayCount: undefined, foodCount: undefined, activities };
}

// Keep the first and last visit to the same town distinct when editing a loop.
export function matchStops({ ids, input }: Draft, next: string[]): BudgetInput {
  if (!input.stopNights) return input;
  const visits = new Map<string, number[]>();
  ids.forEach((id, i) => {
    if (!visits.has(id)) visits.set(id, []);
    visits.get(id)!.push(i);
  });
  const previous = next.map(id => visits.get(id)?.shift());
  const stopNights = previous.map(i => i === undefined ? 0 : input.stopNights![i]);
  // Keep manual roadside stays only for the same directed leg and visit.
  // New road sections must not inherit towns from the old road.
  const viaNights: ViaNight[] = [];
  for (const [after,key,count] of input.viaNights ?? []) {
    const index = previous.indexOf(after);
    if (index >= 0 && previous[index+1] === after+1 && key !== "programme")
      viaNights.push([index,key,count]);
  }
  return { ...input, stopNights, ...(input.viaNights && {viaNights}) };
}

type Result = { body: string; signature?: string; quote?: Estimate; error?: number };

export default function TripBudget(props: Props) {
  const { route, initial, owner } = props;
  const [draft, setDraft] = useState<Draft>(() => {
    const input: BudgetInput = { travelers: 4, ...initial?.input };
    if (!route.tour && !route.guide && !initial?.version && !input.stopNights && !input.viaNights && !input.days && !input.end) {
      input.autoNights ??= true;
      input.daysByNights ??= true;
    }
    return { ids: props.initialIds ?? route.ids, input };
  });
  const [result, setResult] = useState<Result>();
  const [attempt, setAttempt] = useState(0);
  const sameStops = draft.ids.length === route.ids.length && draft.ids.every((id, i) => id === route.ids[i]);
  const input = sameStops ? draft.input : matchStops(draft, route.ids);
  if (!sameStops) setDraft({ ids: route.ids, input });
  const { ids, guide, tour } = route;
  const signature = ids.join();
  const body = JSON.stringify({ action: "budget", owner, route: { ids, guide, tour }, input });
  const valid = schedule(input).valid;

  useEffect(() => {
    if (!valid) return;
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(async () => {
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch("/api/travel", {
          method: "POST", headers: { "Content-Type": "application/json" }, body, signal: controller.signal,
        });
        const quote: Estimate | undefined = response.ok ? await response.json() : undefined;
        if (!active) return;
        if (quote?.rates && Array.isArray(quote.items)) setResult({ body, quote, signature });
        else setResult(last => ({ ...last, body, error: response.status }));
      } catch {
        if (active) setResult(last => ({ ...last, body, error: -1 }));
      } finally {
        clearTimeout(timeout);
      }
    }, 260);
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [body, valid, attempt, signature]);

  function update(changes: BudgetInput) {
    const next = { ...input, ...changes };
    setDraft({ ids, input: next });
    props.onInput?.(route, next);
  }

  return <BudgetPanel {...props} input={input} patch={update}
    quote={result?.signature === signature ? result.quote : undefined} pending={valid && result?.body !== body} error={result?.body === body ? result.error : undefined}
    retry={() => { setResult(last => ({ ...last, body: "" })); setAttempt(n => n + 1); }} />;
}

type NumericProps = {
  label: string; field: string; value: number; onValue: (n: number) => void; t: Translate;
  min?: number; max?: number; decimals?: number; report: (field: string, invalid: boolean) => void;
};

export function parseEntry(text: string, min: number, max: number, decimals: number) {
  const normalized = text.trim().replace(/\s/g, "").replace(",", ".");
  const n = Number(normalized);
  if (!/^\d+(\.\d*)?$/.test(normalized) || (!decimals && normalized.includes(".")) ||
      (normalized.split(".")[1]?.length ?? 0) > decimals || n < min || n > max) return null;
  return n;
}

function Numeric({ label, field, value, onValue, report, t, min = 0, max = 1000000, decimals = 2 }: NumericProps) {
  const [raw, edit] = useState<string | null>(null);
  // Changing other stops can expand this field’s limit. An uncommitted edit still needs confirmation.
  const invalid = raw != null && parseEntry(raw, min, max, decimals) !== value;
  // A hidden category (for example, rental when switching to guided) no longer blocks the estimate.
  useEffect(() => {
    report(field, invalid);
    return () => report(field, false);
  }, [field, invalid, report]);
  return <label><span>{label}</span>
    <input type="text" autoComplete="off" name={field} inputMode={decimals ? "decimal" : "numeric"} maxLength={16}
      value={raw ?? String(value)} aria-invalid={invalid} onBlur={() => { if (!invalid) edit(null); }}
      onChange={e => {
        const text = e.target.value;
        const n = parseEntry(text, min, max, decimals);
        edit(text);
        if (n != null) onValue(n);
      }} />
    {invalid && <small role="alert">{t("Enter a value from ", "Введи число от ")}{min}{t(" to ", " до ")}{max}.
      {decimals ? t(" Decimal places", " Знаков после запятой") + " ≤ " + decimals : t(" Whole numbers only.", " Только целые числа.")}</small>}
  </label>;
}

function NightCount({ label, field, value, max = 364, onValue, report, t }: NumericProps) {
  const [invalid, setInvalid] = useState<string | null>(null);
  useEffect(() => {
    report(field, invalid !== null);
    return () => report(field, false);
  }, [field, invalid, report]);
  function change(n: number) {
    setInvalid(null);
    onValue(n);
  }
  return <div className="tb-night-count">
    <span>{label}</span>
    <div>
      <button type="button" className="tb-night-minus" disabled={!value}
        aria-label={t("Remove a night", "Убрать ночь") + " · " + label} onClick={() => change(value - 1)}>−</button>
      <input aria-label={t("Nights", "Ночей") + " · " + label} type="text" inputMode="numeric" name={field}
        autoComplete="off" maxLength={3} value={invalid ?? (value || "")} placeholder="—" aria-invalid={invalid !== null}
        onFocus={e => e.target.select()} onChange={e => {
          const raw = e.target.value.trim();
          const n = !raw || /^[-–—]$/.test(raw) ? 0 : parseEntry(raw, 0, max, 0);
          if (n == null) setInvalid(raw);
          else change(n);
        }} />
      <button type="button" className="tb-night-plus" disabled={value >= max}
        aria-label={t("Add a night", "Добавить ночь") + " · " + label} onClick={() => change(value + 1)}>+</button>
    </div>
    {invalid !== null && <small role="alert">{t("Enter a whole number up to ", "Введи целое число до ")}{max}.</small>}
  </div>;
}

function nightCount(lang: Props["lang"], nights: number) {
  if (lang === "en") return nights + (nights === 1 ? " night" : " nights");
  const form = new Intl.PluralRules("ru").select(nights);
  return nights + (form === "one" ? " ночь" : form === "few" ? " ночи" : " ночей");
}

function dayCount(lang: Props["lang"], days: number) {
  if (lang === "en") return days + (days === 1 ? " day" : " days");
  const form = new Intl.PluralRules("ru").select(days);
  return days + (form === "one" ? " день" : form === "few" ? " дня" : " дней");
}

function Section({ title, amount, children }: { title: string; amount?: string; children: ReactNode }) {
  return <details className="tb-section">
    <summary><span>{title}</span>{amount && <b>{amount}</b>}</summary>
    <div className="tb-settings">{children}</div>
  </details>;
}

type PanelProps = Props & {
  input: BudgetInput; patch: (next: BudgetInput) => void;
  quote?: Estimate; pending?: boolean; error?: number; retry: () => void;
};

export function BudgetPanel({ lang, route, roadKm, name, programme, compareModes, initial, input, patch, quote, pending, error, retry, children, onExport }: PanelProps) {
  const t: Translate = (en, ru) => lang === "ru" ? ru : en;
  const editor = useRef<HTMLDetailsElement>(null);
  const stays = quote?.stays;
  const auto = !!input.autoNights;
  const pins = auto ? stays?.stopNights : input.stopNights;
  const via: ViaNight[] = auto ? stays?.via.map(({after,key,count}) => [after,key,count]) ?? [] : input.viaNights ?? [];
  const custom = !route.guide && !route.tour;
  const byNights = !!input.daysByNights && !(auto && stays?.programme);
  const { days, nights, assigned, dated } = schedule({ ...input, daysByNights:byNights, stopNights:pins, viaNights:via });
  const flexible = custom && !dated && !(input.days && input.daysByNights === false);
  const { valid } = schedule(input);
  const waiting = auto && !stays;
  const published = programme && matchesProgramme(route.ids, input, days - 1, programme) ? programme : undefined;
  function accommodation(key: string, place: string, englishName: string, index?: number) {
    const links = new Map<string, string>();
    if (published && pins && index !== undefined) {
      const start = pins.slice(0, index).reduce((total, n) => total + n, 0);
      for (const day of published.slice(start, start + pins[index])) {
        if (day.booking?.startsWith("https://www.booking.com/")) links.set(day.booking, day.overnight?.[lang] ?? place);
      }
    }
    if (!links.size) links.set(bookingSearch(key, englishName), place);
    const title = t("Find stays on Booking.com", "Жильё на Booking.com");
    return Array.from(links, ([href, location]) =>
      <a key={href} className="tb-booking" href={href} target="_blank" rel="noopener noreferrer"
        aria-label={title + " · " + location}>
        {links.size > 1 ? location + " · Booking.com" : title} <span aria-hidden="true">↗</span>
      </a>);
  }
  function setStays(stopNights: number[], viaNights: ViaNight[]) {
    patch({ autoNights:false, stopNights, viaNights, ...(flexible && { daysByNights:true, days:undefined }) });
  }
  const manualStay = (index: number, value: number, between = false, town?: string) => {
    const stopNights = route.ids.map((_,i) => !between && index === i ? value : pins?.[i] ?? 0);
    const viaNights = via.map(([after,key,count],i): ViaNight => between && index === i
      ? [after,town ?? key,value] : [after,key,count]);
    setStays(stopNights, viaNights);
  };
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const report = useCallback((field: string, invalid: boolean) => {
    setInvalidFields(fields => {
      if (fields.includes(field) === invalid) return fields;
      return invalid ? [...fields, field] : fields.filter(id => id !== field);
    });
  }, []);
  const ready = valid && !invalidFields.length;
  const current = !pending && !error && ready ? quote : undefined;
  const guided = input.mode === "guided";
  const kgs = input.currency === "KGS";
  const rates = quote?.rates;
  const number = new Intl.NumberFormat(lang === "ru" ? "ru-RU" : "en-US", { maximumFractionDigits: 2 });
  const format = (amount: number) => number.format(amount);
  const money = (amount?: number | null) => amount == null ? "—" : kgs && rates
    ? format(amount * rates.fx) + t(" KGS", " сом") : "$" + format(amount);
  const km = (distance?: number | null) => distance == null ? "—" : format(distance) + t(" km", " км");
  const stages = new Map<string, number>();
  if (stays?.stopKm && !error) {
    let previous = 0;
    const leg = (key: string, distance: number) => {
      stages.set(key,distance-previous);
      previous = distance;
    };
    stays.stopKm.forEach((distance,i) => {
      if (pins?.[i]) leg("stop"+i,distance);
      for (const stay of stays.via) {
        if (stay.after === i && via.some(([after,key,n]) => after === i && key === stay.key && n))
          leg(i+":"+stay.key,stay.km);
      }
      if (i === route.ids.length-1 && !pins?.[i] && assigned) leg("end",distance);
    });
  }
  const progress = (key: string, distance?: number) => {
    const stage = stages.get(key);
    if (stage === undefined || !distance) return null;
    return <small>{km(stage)}{t(" today · ", " за день · ")}{km(distance)}{t(" from the start", " от старта")}</small>;
  };
  const duration = valid && !waiting ? dayCount(lang, days) + " · " + nightCount(lang, nights) : "—";
  const travelers = input.travelers ?? 4;
  const jeepTitle = t("Private jeep tour with a guide", "Индивидуальный джип-тур с гидом");
  const title = guided ? jeepTitle : t("Self-drive budget", "Бюджет самостоятельной поездки");
  const priceOnRequest = t("Price on request", "Цена по запросу");
  const request = current?.guidedCars === null;
  const fleet = request ? t("We’ll confirm the vehicles for your group.", "Подберём машины под вашу группу.") :
    current?.guidedCars === 2 ? t("2 jeeps with 2 drivers", "2 джипа с водителями") :
    t("1 jeep with a driver-guide", "1 джип с водителем-гидом");
  const total = guided ? current?.guided : current?.budget;
  const totalText = guided && request ? priceOnRequest : money(total);
  // A pending quote invalidates the previous PDF even while old rates are
  // still visible in the form. An invalid form can only export the map.
  useEffect(() => {
    onExport?.(current ? { input, version: current.rates.version, amount: total ?? null } :
      pending ? undefined : null, current);
  }, [onExport, input, current, pending, total]);
  const distance = guided ? current?.guidedKm : current?.driveKm;
  const tripCar = input.car ?? "suv";
  const counts = (field: string, label: string, value: number, onValue: (count: number) => void) =>
    <label><span>{t("Travellers", "Участники")}</span>
      <select aria-label={label + t(" · travellers", " · участников")} name={field} value={value}
        onChange={e => onValue(Number(e.target.value))}>
        {Array.from({ length: travelers }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
      </select>
    </label>;
  const field = (key: keyof BudgetInput, label: string, fallback = 0, decimals = 2, min = 0) =>
    <Numeric report={report} field={key} label={label} value={Number(input[key] ?? fallback)} t={t} min={min}
      decimals={decimals} onValue={n => patch({ [key]: n })} />;
  const line = (label: string, amount: string) => <div className="tb-line"><span>{label}</span><b>{amount}</b></div>;

  const items = quote?.items.filter(item => item.places.every(id => route.ids.includes(id))) ?? [];
  const horse = items.find(item => item.id === "arashan-horse");
  const uaz = items.find(item => item.id === (quote?.uazDays === 2 ? "uaz-night" : "uaz-day"));
  const ride = input.arashan ?? "uaz";
  const servicePrice = (item: BudgetItem) => money(item.price) +
    (item.unit === "person" ? t(" per person", " за человека") : t(" per group", " за группу"));
  function changeItem(id: string, next: ActivityChoice) {
    patch({ activities: { ...input.activities, [id]: { ...input.activities?.[id], ...next } } });
  }
  function service(item: BudgetItem) {
    const { id, unit, label, places } = item;
    const choice = input.activities?.[id];
    const checked = choice?.enabled ?? item.enabled;
    const venue = id !== "permit" && places.length > 1;
    return <div key={id} className="tb-service">
      <label className="tb-check">
        <input type="checkbox" name={id} checked={checked} onChange={e => changeItem(id, { enabled: e.target.checked })} />
        <span>{label[lang]}<small>{servicePrice(item)}</small></span>
        {checked && <b>{money(current && item.amount)}</b>}
      </label>
      <small>{id === "permit" ? t("One permit per person for the whole route.", "Один пропуск на человека на весь маршрут.") :
        !venue ? name(item.place) : null}</small>
      {checked && <div className="tb-grid">
        {venue && <label><span>{t("Location", "Место проведения")}</span>
          <select name={id + ".place"} value={choice?.place && places.includes(choice.place) ? choice.place : item.place}
            onChange={e => changeItem(id, { place: e.target.value })}>
            {places.map(place => <option key={place} value={place}>{name(place)}</option>)}
          </select>
        </label>}
        {unit === "person" && counts(id + ".count", label[lang], choice?.count ?? travelers, count => changeItem(id, { count }))}
      </div>}
    </div>;
  }

  const roadDistance = roadKm ?? quote?.roadKm;
  const suggested = custom && !stays?.programme && roadDistance != null && roadDistance > 0
    ? dayCount(lang, recommendedDays(roadDistance)) : undefined;

  return <section className="trip-budget" aria-label={t("Trip plan", "План поездки")} tabIndex={-1}>
    {suggested && <div className="tb-recommendation">
      <strong>{t("Allow about ", "Рекомендуем заложить ")}{suggested}</strong>
      <span>{t("At around 250 km per day", "Из расчёта около 250 км в день")}</span>
    </div>}
    <details className="tb-stays" onToggle={e => {
      if (e.currentTarget.open) e.currentTarget.scrollIntoView({ block: "start" });
    }}>
      <summary>
        <span>{t("Choose overnight stops", "Выбрать ночёвки")}</span>
        {!waiting && valid && <b aria-live="polite">{byNights && !assigned ? nightCount(lang, 0) : duration}</b>}
      </summary>
      <div className="tb-settings">
        {custom && !waiting && <button className="tb-restore tb-manual" type="button" disabled={!assigned && !auto}
          onClick={() => setStays(route.ids.map(() => 0), via.map(([after, key]) => [after, key, 0]))}>
          {auto ? t("Choose manually", "Выбрать вручную") : t("Clear stays", "Сбросить ночёвки")}
        </button>}
        <small>{error ? t("Check the route or reset the stays.", "Проверь маршрут или подбери ночёвки заново.") :
          waiting ? t("Checking the route…", "Проверяем маршрут…") :
          auto && stays?.programme ? t("Stays from Emil’s programme.", "Ночёвки по программе Эмиля.") :
          auto && assigned ? t("Suggested stops. Adjust the nights with + and −.", "Мы подобрали ночёвки по пути. Меняй их кнопками + и −.") :
          t("Tap + for each night. Leave other stops blank.", "Нажми + за каждую ночь. Остальные поля оставь пустыми.")}</small>
        {via.some(([after,key,count]) => count && stays?.via.some(s => s.after === after && s.key === key && !s.label)) &&
          <small className="tb-unplaced">{t("Some nights have no nearby town. Move them to a stop on your route.",
            "Для части ночёвок рядом нет подходящего села или города. Перенеси их на выбранные точки.")}</small>}
        {!custom && !waiting && assigned < days - 1 && <small>{t("Nights still to place", "Осталось распределить ночей")} · {days - 1 - assigned}</small>}
        <div className="tb-stops">
          {!waiting && route.ids.map((id,i) => {
            const maxMore = (!flexible && (dated || input.days) ? days : 365) - 1 - assigned;
            const count = pins?.[i] ?? 0;
            const place = stays?.stopLabels?.[i]?.[lang] ?? name(id);
            return <div key={i + id} className="tb-visit">
              <div data-overnight={count > 0 || undefined}>
                <NightCount report={report} t={t} field={"stopNights." + i}
                  label={(i + 1) + ". " + place} value={count} decimals={0}
                  max={Math.max(0, maxMore + count)} onValue={n => manualStay(i,n)} />
                {progress("stop"+i,stays?.stopKm?.[i])}
                {count > 0 && accommodation(id, place, name(id, "en"), i)}
                {i === route.ids.length-1 && stages.has("end") && <small>{t("Last drive · ", "До финиша · ")}{km(stages.get("end"))}</small>}
              </div>
              {via.map(([after,key,nights],j) => {
                if (after !== i) return null;
                const s = stays?.via.find(v => v.after === i && v.key === key);
                if (!nights && key.startsWith("gap-") && !s?.alternatives?.length) return null;
                return <div className="tb-via" key={key} data-overnight={nights > 0 || undefined}>
                  {s?.alternatives?.length ? <select name={"town." + j} value={key} disabled={pending}
                    aria-label={t("Overnight stop after ", "Место ночёвки после точки ") + name(id) + " · " + km(s.km)}
                    onChange={e => manualStay(j,nights,true,e.target.value)}>
                    <option value={key}>{s.label?.[lang] ?? t("Choose a place", "Выбери место")}</option>
                    {s.alternatives.map(place => <option key={place.key} value={place.key}>
                      {place.label[lang]} · {km(place.km)}
                    </option>)}
                  </select> : null}
                  <NightCount report={report} t={t} field={"viaNights." + j}
                    label={s?.label?.[lang] ?? t("Choose a place", "Место нужно уточнить")}
                    value={nights} decimals={0} max={Math.max(0,maxMore+nights)} onValue={n => manualStay(j,n,true)} />
                  {progress(i+":"+key,s?.km) ?? (!!s?.km && <small>{t("On the way · ", "По пути · ")}{km(s.km)}{t(" from the start", " от старта")}</small>)}
                  {nights > 0 && s?.label && accommodation(key, s.label[lang], s.label.en)}
                </div>;
              })}
            </div>;
          })}
        </div>
        {!auto && custom &&
          <button type="button" className="tb-restore" onClick={() => patch({
            autoNights:true,stopNights:undefined,viaNights:undefined,days:undefined,daysByNights:!dated,
          })}>{t("Suggest stays again", "Подобрать ночёвки заново")}</button>}
        {stays?.via.some(s => s.km && s.label) && <small>{t("Town data", "Населённые пункты")} ·{" "}
          <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">GeoNames</a> ·{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
          {t(" (adapted)", " (адаптировано)")}</small>}
        <Section title={t("Dates & duration", "Даты и длительность")}>
          <div className="tb-grid tb-dates">
            <label><span>{t("Start", "Начало")}</span>
              <input type="date" name="start" value={input.start ?? ""} max="9999-12-31"
                onChange={e => patch({ start: e.target.value || undefined, end: e.target.value ? input.end : undefined, daysByNights:custom && !input.days && !(e.target.value && input.end) })} />
            </label>
            <label><span>{t("End", "Окончание")}</span>
              <input type="date" name="end" value={input.end ?? ""} min={input.start} max="9999-12-31" disabled={!input.start}
                onChange={e => patch({ end: e.target.value || undefined, days: undefined, daysByNights:custom && !e.target.value })} />
            </label>
          </div>
          {!dated && <div className="tb-duration">
            <Numeric report={report} t={t} field="days" label={t("Total days", "Всего дней")} min={auto ? 1 : Math.max(1, assigned + (byNights ? 0 : 1))} max={365} decimals={0}
              value={days} onValue={n => patch(byNights && n === assigned ? { days:undefined } : { days: n, daysByNights:false })} />
            <button type="button" aria-pressed={!input.days} onClick={() => patch({ days: undefined, daysByNights:custom })}>
              {t("Use selected nights", "По ночёвкам")}</button>
          </div>}
        </Section>
      </div>
    </details>
    {!valid && <div className="tb-note" role="alert">{t("Check dates and overnight stays. Allow up to 365 days and at least one more day than nights.",
      "Проверь даты и ночёвки. Поездка может длиться до 365 дней. Дней должно быть больше, чем ночёвок.")}</div>}
    {invalidFields.length > 0 && <div className="tb-note" role="alert">{t(
      "Check the highlighted fields before saving your estimate.", "Исправь выделенные поля, чтобы сохранить расчёт.")}</div>}
    {error && <div className="tb-note" role="alert">
      {error === 401 || error === 403 ? t("Sign in again to update your estimate.", "Войди снова, чтобы обновить расчёт.") :
        t("We couldn’t update your estimate.", "Не удалось обновить расчёт.")}
      <button type="button" onClick={retry}>{t("Retry", "Повторить")}</button>
    </div>}
    <details className="km-budget" ref={editor}>
      <summary>{t("Trip budget", "Бюджет поездки")}</summary>
      <div className="tb-hero" aria-busy={pending}>
        <svg aria-hidden="true" viewBox="0 0 210 125" fill="none">
          <circle cx="155" cy="36" r="18" fill="#ffbb69" />
          <path d="M0 98 58 63 74 68 119 23 155 64 190 42 220 72V118Z" fill="#43887e" />
          <path d="m89 53 30-30 27 31-23-14-3 11-8-10Z" fill="#def4e8" />
          <path d="m0 100 75-20 35 3 67-28 33 17v53H0Z" fill="#235e59" />
          <path d="m0 97 72-7 50 8 88-20v47H0Z" fill="#103e3e" />
        </svg>
        <strong>{title}</strong>
        <span>{duration}{distance != null && " · " + km(distance)}</span>
        <output className="tb-total" aria-live="polite">{pending ? "…" : totalText}</output>
        {guided ? current && <span>{fleet}</span> :
          <><span>{t("Includes a refundable deposit of ", "В том числе возвратный залог ")}<b>{money(current?.deposit)}</b></span>
            <span>{t("After the refund", "После возврата залога")} · <b>{money(current?.self)}</b></span></>}
      </div>
      <div className="tb-party">
        <div className="tb-mode" role="group" aria-label={t("Trip type", "Формат поездки")}>
          <button type="button" aria-pressed={!guided} onClick={() => patch({ mode: "self" })}>
            {t("Self-drive", "Самостоятельно")}
            {compareModes && <b>{money(current?.self)}</b>}</button>
          <button type="button" aria-pressed={guided} onClick={() => patch({ mode: "guided" })}>
            {t("Guided jeep tour", "Джип-тур с гидом")}
            {compareModes && <b>{request ? priceOnRequest : money(current?.guided)}</b>}</button>
        </div>
        <div className="tb-party-row" role="group" aria-label={t("Group size", "Размер группы")}>
          <span>{t("Travellers", "Туристов")}</span>
          <div>
            <button type="button" aria-label={t("Remove a traveller", "Убрать туриста")} disabled={travelers <= 1}
              onClick={() => patch(resizeParty(input, travelers - 1))}>−</button>
            <select name="travelers" aria-label={t("Number of travellers", "Количество туристов")} value={travelers}
              onChange={e => patch(resizeParty(input, Number(e.target.value)))}>
              {Array.from({ length: 100 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
            <button type="button" aria-label={t("Add a traveller", "Добавить туриста")} disabled={travelers >= 100}
              onClick={() => patch(resizeParty(input, travelers + 1))}>+</button>
          </div>
        </div>
        <small>{guided ? t("1–5 guests share one jeep. For 6–10, we add a second jeep and driver. Larger groups get a custom quote.",
          "1–5 туристов — один джип, 6–10 — два с водителями. Свыше 10 — цена по запросу.") :
          t("The estimate covers one rental car. Check the seating capacity. Extra vehicles aren’t included.",
            "В расчёте одна арендованная машина. Проверь, хватит ли мест. Дополнительные машины в сумму не входят.")}</small>
      </div>
      {current?.roadKm === null && <div className="tb-note" role="status">{t(
        "The driving distance is missing for part of your route. We’ll need to confirm the total.",
        "На части маршрута неизвестен дорожный километраж. Итоговую стоимость нужно уточнить.")}</div>}
      {initial?.version && current && initial.version !== current.rates.version &&
        <div className="tb-note" role="status">{t("Rates have changed since you saved this trip in this browser. Current rates are shown.",
          "Тарифы изменились с момента сохранения поездки. Расчёт обновлён.")}</div>}
      <div className="tb-currency">
        <small>{rates && <>$1 ≈ {format(rates.fx)} {t("KGS", "сом")}</>}</small>
        <label><span>{t("Show totals in", "Итоги в")}</span>
          <select name="currency" value={input.currency ?? "USD"} onChange={e => patch({ currency: e.target.value as BudgetInput["currency"] })}>
            <option>USD</option><option>KGS</option>
          </select>
        </label>
      </div>
      {rates && <>
        {!guided && <Section title={t("Car rental", "Аренда авто")}
          amount={money(current && current.rent + current.insurance + current.delivery)}>
          <label><span>{t("Daily rate", "Тариф за день")}</span>
            <select name="car" value={tripCar} onChange={e => {
              const car = e.target.value as BudgetInput["car"];
              patch(car === "custom" ? { car, daily: input.daily ?? rates.cars.suv } : { car });
            }}>
              <option value="sedan">{t("Sedan", "Легковая")} · ${format(rates.cars.sedan)}</option>
              <option value="crossover">{t("Crossover", "Кроссовер")} · ${format(rates.cars.crossover)}</option>
              <option value="suv">{t("4×4", "Внедорожник")} · ${format(rates.cars.suv)}</option>
              <option value="custom">{t("Custom rate", "Свой тариф")}</option>
            </select>
          </label>
          {tripCar === "custom" && field("daily", t("Your rate, $/day", "Свой тариф, $/день"), rates.cars.suv, 2, 0.01)}
          <div className="tb-grid">
            {field("insurance", t("Insurance, $/day", "Страховка, $/день"))}
            {field("delivery", t("Delivery & return, $", "Выдача и возврат, $"))}
          </div>
          {line(t("Rental", "Аренда"), money(current?.rent))}
          {line(t("Insurance", "Страховка"), money(current?.insurance))}
          {line(t("Delivery & return", "Выдача и возврат"), money(current?.delivery))}
        </Section>}
        <Section title={guided ? t("Jeep tour transport", "Транспорт в туре") : t("Fuel & mileage", "Топливо и пробег")}
          amount={guided ? request ? priceOnRequest : money(current?.guidedTransport) :
            money(current?.fuel != null && current.excess != null ? current.fuel + current.excess : null)}>
          {line(t("Road distance", "По дорогам"), km(current?.roadKm))}
          {field("detourKm", t("Extra detours, km", "Дополнительные заезды, км"), 0, 3)}
          {guided ? <>
            <div className="tb-grid">
              {field("pickupKm", t("Pick-up, km", "Подача, км"), 0, 3)}
              {field("returnKm", t("Return, km", "Возврат, км"), 0, 3)}
            </div>
            {line(t("Distance per jeep", "Пробег на один джип"), km(distance))}
            {current && !request && line(fleet, money(current.guidedTransport))}
            <small>{t("The tour covers mileage for each jeep, plus each driver’s work, meals and accommodation. No rental deposit.",
              "В стоимость тура входят пробег каждого джипа, работа, питание и проживание каждого водителя. Залога нет.")}</small>
          </> : <>
            <div className="tb-grid">
              {field("limit", t("Allowance, km/day", "Лимит, км/день"), 0, 3)}
              {field("excess", t("Overage, $/km", "Сверх лимита, $/км"))}
            </div>
            <small>{t("Set the allowance to 0 for unlimited mileage.", "Нулевой лимит означает неограниченный пробег.")}</small>
            {line(t("Fuel", "Топливо") + " · " + format(rates.perKm) + t(" KGS/km", " сом/км"), money(current?.fuel))}
            {line(t("Overage", "Сверх лимита") + " · " + km(current?.excessKm), money(current?.excess))}
          </>}
        </Section>
        {(["lodging", "food"] as const).map(key => {
          const stay = key === "lodging";
          const heading = stay ? t("Accommodation", "Проживание") : t("Meals", "Питание");
          const count = stay ? "stayCount" : "foodCount";
          const enabled = input[key] !== false;
          return <Section key={key} title={heading} amount={enabled ? money(stay ? current?.lodging : current?.meals) : t("Excluded", "Исключено")}>
            <label className="tb-check">
              <input type="checkbox" name={key} checked={enabled} onChange={e => patch({ [key]: e.target.checked })} />
              <span>{stay ? t("Include lodging", "Учесть проживание") : t("Include meals", "Учесть питание")}</span>
            </label>
            {enabled && <div className="tb-grid">
              {counts(count, heading, input[count] ?? travelers, n => patch({ [count]: n }))}
              {stay ? field("room", t("$/person per night", "За ночь с человека, $"), rates.lodging) :
                field("meal", t("$/person per day", "За день с человека, $"), rates.meal)}
            </div>}
          </Section>;
        })}
        {items.some(item => item.kind === "activity") &&
          <Section title={t("Experiences & permits", "Активности и пропуска")} amount={money(current?.activities)}>
            {items.filter(item => item.kind === "activity" && !["arashan-horse", "uaz-day", "uaz-night"].includes(item.id)).map(service)}
            {(horse || uaz) && <div className="tb-service">
              <label><span>{t("Getting to Altyn Arashan", "Подъём в Алтын-Арашан")}</span>
                <select name="arashan" value={ride} onChange={e => patch({ arashan: e.target.value as BudgetInput["arashan"] })}>
                  {uaz && <option value="uaz">{uaz.label[lang]}</option>}
                  {horse && <option value="horse">{horse.label[lang]}</option>}
                  <option value="walk">{t("On foot · free", "Пешком · бесплатно")}</option>
                </select>
              </label>
              {ride === "horse" && horse && <>
                {counts("arashan-horse.count", horse.label[lang], input.activities?.[horse.id]?.count ?? travelers,
                  count => changeItem(horse.id, { count }))}
                {line(servicePrice(horse), money(current && horse.amount))}
              </>}
              {ride === "uaz" && uaz && <>
                {line(t("UAZ · per group", "УАЗ · за группу"), money(current && uaz.amount))}
                <small>{t("Add a night at Altyn Arashan under Dates & stays for a next-day return.",
                  "Для возврата на следующий день укажи ночёвку в Алтын-Арашане в разделе «Даты и ночёвки».")}</small>
              </>}
              <details className="tb-road">
                <summary>{t("Why special transport?", "Зачем нужен спецтранспорт?")}</summary>
                <small>{t("The steep, rocky road above Ak-Suu requires a specially equipped vehicle. Choose a UAZ with a local driver, go on horseback or hike up. This section is excluded from your car mileage.",
                  "Выше Ак-Суу дорога крутая и каменистая. Для подъёма нужен подготовленный УАЗ с местным водителем. Можно подняться верхом или пешком. Этот участок исключён из пробега основной машины.")}</small>
              </details>
            </div>}
          </Section>}
        <Section title={t("Tickets & fees", "Билеты и сборы")} amount={money(current?.tickets)}>
          {items.filter(item => item.kind === "ticket").map(service)}
          <small>{t("We multiply the ticket price by the number of travellers and add group fees once.",
            "Цену билета умножаем на число туристов. Сбор за группу добавляем один раз.")}</small>
          <div className="tb-grid">
            {field("ticket", t("Tickets, $/person", "Билеты, $/чел."))}
            {field("entry", t("Group fees, $", "Сборы на группу, $"))}
          </div>
        </Section>
        <div className="tb-subtotal" aria-live="polite">
          {line(t("Estimated total", "Предварительно"), totalText)}
          <button type="button" disabled={pending || !ready} onClick={retry}>
            {pending ? t("Updating…", "Обновляем…") : t("Recalculate", "Пересчитать")}
          </button>
        </div>
      </>}
      {current && children?.(input, current)}
      {current && !guided && (current.guided !== null || request) && <div className="tb-compare">
        <strong>{jeepTitle} · {request ? priceOnRequest : money(current.guided)}</strong>
        <h3>{fleet}</h3>
        {current.guidedCars === 1 && current.delta != null && current.netDelta != null ? <>
        <p>{t("The same trip with a guide ", "Тот же маршрут с гидом ")}
          <b>{current.delta === 0 ? t("costs the same", "стоит столько же") :
            t("costs " + money(Math.abs(current.delta)) + (current.delta > 0 ? " more" : " less"),
              "стоит на " + money(Math.abs(current.delta)) + (current.delta > 0 ? " дороже" : " дешевле"))}</b>
          {current.delta === 0 ? t(" as", ", сколько и") : t(" than", ", чем")}
          {t(" your self-drive budget including the refundable deposit.", " самостоятельная поездка с учётом возвратного залога.")}</p>
        <small>{current.netDelta === 0 ? t("After the deposit refund, both trips cost the same.", "После возврата залога расходы одинаковы.") :
          t("After the refund, travelling with a guide costs " + money(Math.abs(current.netDelta)) + (current.netDelta > 0 ? " more." : " less."),
            "После возврата залога поездка с гидом на " + money(Math.abs(current.netDelta)) + (current.netDelta > 0 ? " дороже." : " дешевле."))}</small>
        </> : <p>{request ? t("Tell us about your group for a personalised quote.", "Отправь маршрут, и мы рассчитаем стоимость для твоей группы.") :
          t("The tour includes a second driver and mileage for both jeeps. The self-drive estimate covers one rental car.",
            "В туре учитываем второго водителя и пробег двух джипов. Для самостоятельной поездки считаем аренду одной машины.")}</p>}
        <button type="button" onClick={() => {
          patch({ mode: "guided" });
          if (editor.current) {
            editor.current.open = true;
            editor.current.querySelector("summary")?.focus({ preventScroll: true });
            editor.current.parentElement?.scrollIntoView({ block: "start" });
          }
        }}>{t("Explore your private tour", "Посмотреть тур с гидом")}</button>
      </div>}
    </details>
  </section>;
}
