"use client";

import { useState, type FormEvent } from "react";
import type { Activity, Copy, Rates } from "@/lib/trip-budget/types";

type Place = Copy & { id: string };
type Locale = "en" | "ru" | "it";
type Props = { initial: Rates; places: Place[]; locale: Locale };
type Field = Exclude<keyof Rates, "version" | "cars" | "activities">;
type Translate = (en: string, ru: string, it: string) => string;

function Price({ value, change, name, min = 0 }: {
  value: number; change: (n: number) => void; name: string; min?: number;
}) {
  return <label>{name}
    <input type="number" inputMode="decimal" required min={min} max="1000000" step="0.01"
      value={Number.isFinite(value) ? value : ""} onChange={e => change(e.currentTarget.valueAsNumber)} />
  </label>;
}

function Service({ item, lang, t, places, patch, remove }: {
  item: Activity; lang: Locale; t: Translate; places: Place[];
  patch: (changes: Partial<Activity>) => void; remove: () => void;
}) {
  const transfer = ["arashan-horse", "uaz-day", "uaz-night"].includes(item.id);
  const permit = item.id === "permit";
  const custom = item.id.startsWith("extra-");
  const [initiallyOpen] = useState(custom && !item.label.en && !item.label.ru);
  const label = item.label[lang] || t("New service", "Новая услуга", "Nuovo servizio");
  const unit = item.unit === "person" ? t("Per person", "За человека", "A persona") : t("Per group", "За группу", "A gruppo");
  return <details open={initiallyOpen}>
    <summary>{label} <small>{Number.isFinite(item.price) && "$" + item.price} · {unit}</small></summary>
    <div className="rate-grid">
      {(["ru", "en", "it"] as const).map(l => <label key={l}>{l === "ru" ? "Название на русском" : l === "it" ? "Nome in italiano" : "English name"}
        <input required maxLength={90} pattern=".*\S.*" lang={l} value={item.label[l]} onChange={e =>
          patch({ label: { ...item.label, [l]: e.target.value } })} />
      </label>)}
      <Price name={t("Price, USD", "Цена, USD", "Prezzo, USD")} value={item.price} change={price => patch({ price })} />
      <label>{t("Charge", "Расчёт", "Tariffa")}
        <select value={item.unit} disabled={transfer || permit}
          onChange={e => patch({ unit: e.target.value === "person" ? "person" : "group" })}>
          <option value="person">{t("Per person", "За человека", "A persona")}</option>
          <option value="group">{t("Per group", "За группу", "A gruppo")}</option>
        </select>
      </label>
    </div>
    {transfer ? <p>{t("Altyn Arashan. The traveller’s transport choice and overnight stay determine this rate.",
      "Алтын-Арашан. Выбор транспорта и ночёвки определяет тариф.", "Ad Altyn Arashan la tariffa dipende dal mezzo scelto e dal pernottamento.")}</p> : <>
      <label className="rate-toggle"><input type="checkbox" checked={item.selected}
        onChange={e => patch({ selected: e.target.checked })} />
        {t("Include by default", "Включать в расчёт по умолчанию", "Includi per impostazione predefinita")}</label>
      <label>{permit ? t("Add a border zone", "Добавить пограничную зону", "Aggiungi una zona di frontiera") : t("Add a location", "Добавить локацию", "Aggiungi un luogo")}
        <select required={custom && !item.places.length} value="" onChange={e => {
          if (e.target.value) patch({ places: [...item.places, e.target.value] });
        }}>
          <option value="">{t("Choose a place", "Выберите место", "Scegli un luogo")}</option>
          {places.filter(p => !item.places.includes(p.id)).map(p => <option key={p.id} value={p.id}>{p[lang]}</option>)}
        </select>
      </label>
      <div className="rate-links">
        {item.places.map(id => {
          const title = places.find(p => p.id === id)?.[lang] ?? id;
          return <button type="button" key={id} aria-label={t("Remove ", "Убрать ", "Rimuovi ") + title}
            onClick={() => patch({ places: item.places.filter(p => p !== id) })}>{title} ×</button>;
        })}
      </div>
      {!item.places.length && <p>{custom ? t("Select at least one location.", "Выберите хотя бы одну точку.", "Seleziona almeno un luogo.")
        : t("This service is off until you add a location.", "Без локаций услуга отключена.", "Questo servizio resta disattivato finché non aggiungi un luogo.")}</p>}
      {custom && <button type="button" className="rate-remove" onClick={remove}>
        {t("Remove service", "Удалить услугу", "Rimuovi servizio")}</button>}
    </>}
  </details>;
}

export default function RateEditor({ initial, locale, places }: Props) {
  const [rates, setRates] = useState(initial);
  const [lang, setLang] = useState(locale);
  const [status, setStatus] = useState<"ready" | "edited" | "saving" | "saved" | "conflict" | "error" | "invalid" | "expired">("ready");
  const t: Translate = (en, ru, it) => lang === "ru" ? ru : lang === "it" ? it : en;
  const sorted = [...places].sort((a,b) => a[lang].localeCompare(b[lang], lang));
  function edit(changes: Partial<Rates>) {
    setRates(previous => ({ ...previous, ...changes }));
    setStatus("edited");
  }
  function price(key: Field, en: string, ru: string, it: string) {
    return <Price name={t(en, ru, it)} min={key === "fx" ? 0.01 : 0}
      value={rates[key]} change={n => edit({ [key]: n })} />;
  }
  function services(items: Activity[]) {
    return items.map(item => <Service key={item.id} item={item} places={sorted} lang={lang} t={t}
      patch={changes => edit({ activities: rates.activities.map(a => a === item ? { ...a, ...changes } : a) })}
      remove={() => edit({ activities: rates.activities.filter(a => a !== item) })} />);
  }
  function add(kind: Activity["kind"]) {
    edit({ activities: [...rates.activities, {
      id: "extra-" + crypto.randomUUID(), label: { en: "", ru: "", it: "" },
      selected: false, kind, unit: "person", price: 0, places: [],
    }] });
  }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "saving") return;
    setStatus("saving");
    try {
      const res = await fetch("/api/trip-rates", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(rates),
      });
      if (!res.ok) {
        setStatus(res.status === 409 ? "conflict" : res.status === 403 ? "expired" :
          res.status === 400 || res.status === 413 ? "invalid" : "error");
        return;
      }
      setRates(await res.json());
      setStatus("saved");
    } catch { setStatus("error"); }
  }
  const message = {
    ready: t("Current rates", "Действующие тарифы", "Tariffe attuali"),
    edited: t("Unsaved changes", "Есть несохранённые изменения", "Modifiche non salvate"),
    saving: t("Saving…", "Сохраняем…", "Salvataggio…"),
    saved: t("Rates updated", "Тарифы обновлены", "Tariffe aggiornate"),
    invalid: t("Check prices, names and locations.", "Проверьте цены, названия и привязки.", "Controlla prezzi, nomi e luoghi."),
    conflict: t("Rates were changed elsewhere. Reload before editing.", "Тарифы уже изменены. Обновите страницу.", "Le tariffe sono state modificate altrove. Ricarica la pagina prima di modificarle."),
    expired: t("Sign in again.", "Войдите в кабинет заново.", "Accedi di nuovo."),
    error: t("Unable to save. Please try again.", "Сохранить не удалось. Попробуйте ещё раз.", "Salvataggio non riuscito. Riprova."),
  }[status];
  return <div className="trip-rates" lang={lang}>
    <header className="rates-header"><a href={`/${lang}/my-travel`}>← {t("My account", "Личный кабинет", "Il mio account")}</a>
      <select value={lang} aria-label={t("Language", "Язык", "Lingua")} onChange={e=>setLang(e.currentTarget.value as Locale)}>
        <option value="en">English</option><option value="ru">Русский</option><option value="it">Italiano</option>
      </select>
    </header>
    <h1>{t("Trip budget rates", "Тарифы калькулятора", "Tariffe del calcolatore di viaggio")}</h1>
    <form method="post" onSubmit={save} onInvalidCapture={e => {
      const section = (e.target as Element).closest("details");
      if (section) section.open = true;
    }}>
      <fieldset disabled={status === "saving"}>
        <section>
          <h2>{t("Car rental and mileage", "Аренда и пробег", "Noleggio auto e chilometraggio")}</h2>
          <div className="rate-grid">
            {(["sedan", "crossover", "suv"] as const).map((id, i) => <Price key={id}
              name={t(["Sedan", "Crossover", "4×4"][i] + ", USD/day",
                ["Легковой", "Кроссовер", "Внедорожник"][i] + ", USD/день", ["Berlina", "Crossover", "4×4"][i] + ", USD/giorno")}
              value={rates.cars[id]} change={n => edit({ cars: { ...rates.cars, [id]: n } })} />)}
            {price("deposit", "Refundable deposit, USD", "Возвратный депозит, USD", "Cauzione rimborsabile, USD")}
            {price("perKm", "Mileage, KGS/km", "Пробег, сом/км", "Chilometraggio, KGS/km")}
            {price("fx", "KGS per USD", "Сом за 1 USD", "KGS per USD")}
          </div>
        </section>
        <section>
          <h2>{t("Per traveller", "На одного туриста", "Per viaggiatore")}</h2>
          <div className="rate-grid">
            {price("lodging", "Lodging, USD/night", "Ночёвка, USD", "Pernottamento, USD/notte")}
            {price("meal", "Meals, USD/day", "Питание, USD/день", "Pasti, USD/giorno")}
          </div>
        </section>
        <section>
          <h2>{t("Administrator only", "Только для администратора", "Solo per l’amministratore")}</h2>
          <p>{t("Guided trips use one 4×4 for 1–5 travellers and two for 6–10. Mileage is charged per vehicle. Larger groups get a quote on request.",
            "Для поездки с гидом на 1–5 туристов нужен один джип, на 6–10 — два. Пробег учитывается для каждого джипа. Для групп больше 10 человек цена по запросу.", "Per i tour con guida usiamo un 4×4 da 1 a 5 viaggiatori e due da 6 a 10. Il costo dei chilometri si calcola per veicolo. Per gruppi più grandi, preventivo su richiesta.")}</p>
          <div className="rate-grid">
            {price("guide", "Driver-guide, USD/day", "Водитель-гид, USD/день", "Autista e guida, USD/giorno")}
            {price("secondDriver", "Second driver, USD/day", "Второй водитель, USD/день", "Secondo autista, USD/giorno")}
            {price("guideStay", "Lodging and meals per driver, USD/day", "Проживание и питание на водителя, USD/день", "Vitto e alloggio per autista, USD/giorno")}
          </div>
          <p>{t("The three figures below are for internal planning only. They do not change the quote.",
            "Три суммы ниже нужны для внутреннего планирования. Они не меняют стоимость поездки.", "I tre valori seguenti servono solo per la pianificazione interna. Non modificano il preventivo.")}</p>
          <div className="rate-grid">
            {price("reserve", "Reserve, USD", "Резерв, USD", "Riserva, USD")}
            {price("profit", "Profit target, USD", "Плановая прибыль, USD", "Utile previsto, USD")}
            {price("commission", "Fees, USD", "Комиссии, USD", "Commissioni, USD")}
          </div>
        </section>
        <section>
          <h2>{t("Border zones", "Пограничные зоны", "Zone di frontiera")}</h2>
          <p>{t("One permit per traveller for the whole route.", "Один пропуск на человека за весь маршрут.", "Un permesso per viaggiatore per l’intero itinerario.")}</p>
          {services(rates.activities.filter(a => a.id === "permit"))}
        </section>
        {(["activity", "ticket"] as const).map(kind => <section key={kind}>
          <h2>{kind === "activity" ? t("Activities", "Активности", "Attività") : t("Entrance tickets", "Входные билеты", "Biglietti d’ingresso")}</h2>
          {services(rates.activities.filter(a => a.kind === kind && a.id !== "permit"))}
          <button type="button" disabled={rates.activities.length >= 64} onClick={() => add(kind)}>
            {kind === "activity" ? t("Add activity", "Добавить активность", "Aggiungi attività") : t("Add ticket", "Добавить билет", "Aggiungi biglietto")}
          </button>
        </section>)}
      </fieldset>
      <div className="rate-save">
        <span role="status">{message}</span>
        <button disabled={status !== "edited" && status !== "error"}>{t("Save rates", "Сохранить тарифы", "Salva tariffe")}</button>
      </div>
    </form>
  </div>;
}
