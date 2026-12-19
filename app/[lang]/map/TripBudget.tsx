"use client";

import { useState } from "react";
import "./trip-budget.css";

const blank = { consumption: "", fuel: "", nights: "", stay: "", other: "" };
type Inputs = typeof blank;
type Field = keyof Inputs;

function parseAmount(key: Field, raw: string) {
  let value = raw.trim().replace(",", ".");
  if (/^\d{1,3}([ \u00a0\u202f]\d{3})+(\.\d+)?$/.test(value)) value = value.replace(/\s/g, "");
  if (!value) return undefined;
  const allowed = key === "nights" ? /^\d{1,4}$/ : /^\d{1,8}(\.\d{1,2})?$/;
  return allowed.test(value) ? Number(value) : NaN;
}

export function estimateBudget(meters: number, inputs: Inputs) {
  const consumption = parseAmount("consumption", inputs.consumption);
  const fuel = parseAmount("fuel", inputs.fuel);
  const nights = parseAmount("nights", inputs.nights);
  const stay = parseAmount("stay", inputs.stay);
  const other = parseAmount("other", inputs.other);
  if (!Number.isFinite(meters) || meters < 0 || [consumption, fuel, nights, stay, other].some(Number.isNaN)) return "invalid";
  if ((consumption === undefined) !== (fuel === undefined)) return "fuel";
  if ((nights === undefined) !== (stay === undefined)) return "stay";
  if (consumption === undefined && nights === undefined && other === undefined) return "empty";
  const driving = Math.round(meters / 100000 * (consumption ?? 0) * (fuel ?? 0) * 100) / 100;
  const lodging = (nights ?? 0) * (stay ?? 0);
  return {driving, lodging, total: driving + lodging + (other ?? 0)};
}

export default function TripBudget({lang, meters}: {lang: "ru" | "en"; meters?: number}) {
  const [values, setValues] = useState(blank);
  const t = (en: string, ru: string) => lang === "ru" ? ru : en;
  const money = (value: number) => value.toLocaleString(lang === "ru" ? "ru-RU" : "en-US", {maximumFractionDigits: 2}) + t(" KGS", " сом");
  const result = meters === undefined ? "unavailable" : estimateBudget(meters, values);
  const prompts = {
    unavailable: t("The estimate needs a complete driving route.", "Для расчёта нужен полный маршрут по дорогам."),
    empty: t("Enter the costs you want to include.", "Заполните только нужные статьи расходов."),
    invalid: t("Use zero or more, with up to two decimals. Enter whole nights.", "Введите число от нуля с точностью до сотых. Число ночей должно быть целым."),
    fuel: t("Enter both fuel consumption and price.", "Укажите расход и цену топлива."),
    stay: t("Enter both the number of nights and the nightly rate.", "Укажите число ночей и цену за ночь."),
  };
  function field(key: Field, label: string) {
    return <label>{label}
      <input inputMode={key === "nights" ? "numeric" : "decimal"} autoComplete="off" maxLength={14} value={values[key]}
        aria-invalid={Number.isNaN(parseAmount(key, values[key]))}
        onChange={event => setValues({...values, [key]: event.target.value})}/>
    </label>;
  }
  return <details className="km-budget">
    <summary>{t("Estimate trip costs", "Рассчитать стоимость поездки")}</summary>
    <div className="km-budget-content">
      <span>{t("Estimate your group’s expenses at your own rates. Tour prices are agreed separately. Figures are not saved.",
        "Укажите расходы на всю группу. Стоимость тура согласуем отдельно. Данные не сохраняются.")}</span>
      <div className="km-budget-fields">
        {field("consumption", t("Fuel use, L/100 km", "Расход, л/100 км"))}
        {field("fuel", t("Fuel, KGS/L", "Топливо, сом/л"))}
        {field("nights", t("Nights", "Число ночей"))}
        {field("stay", t("Per night, KGS", "За ночь, сом"))}
        {field("other", t("Other costs for the whole trip, KGS", "Прочие расходы за всю поездку, сом"))}
      </div>
      <output aria-live="polite">
        {typeof result === "string" ? prompts[result] : <>
          {!!values.consumption && <span>{t("Fuel", "Топливо")} · {money(result.driving)}</span>}
          {!!values.nights && <span>{t("Lodging", "Ночлег")} · {money(result.lodging)}</span>}
          <strong>{t("Estimated total", "Примерно за поездку")} · {money(result.total)}</strong>
        </>}
      </output>
    </div>
  </details>;
}
