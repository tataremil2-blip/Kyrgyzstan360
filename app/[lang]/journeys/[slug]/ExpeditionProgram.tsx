"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import type { ExpeditionDay } from "@/lib/central-asia-days";
import type { Locale } from "@/lib/i18n";
import "./expedition.css";

const ExpeditionMap = dynamic(() => import("./ExpeditionMap"), {
  ssr: false,
  loading: () => <div className="exp-map-placeholder" aria-busy="true">KyrgyzMap</div>,
});

type Day = Pick<ExpeditionDay, "day" | "km"> & ExpeditionDay[Locale];
const stages = [
  { start: 1, end: 4, ru: "Ташкент и Фанские горы", en: "Tashkent & the Fann Mountains" },
  { start: 5, end: 10, ru: "От Самарканда до Арала", en: "Samarkand to the Aral Sea" },
  { start: 11, end: 15, ru: "Ош и горные озёра", en: "Osh & the high lakes" },
  { start: 16, end: 21, ru: "Иссык-Куль и Каракол", en: "Issyk-Kul & Karakol" },
  { start: 22, end: 25, ru: "Кольсай и Алматы", en: "Kolsai & Almaty" },
];

export default function ExpeditionProgram({ lang, days }: { lang: Locale; days: Day[] }) {
  const ru = lang === "ru";
  const [stage, setStage] = useState<number | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [reset, setReset] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const group = stages[stage ?? 0];
  const selected = chosen === null ? null : days[chosen - 1];
  const start = chosen ?? (stage === null ? 1 : group.start);
  const end = chosen ?? (stage === null ? days.length : group.end);
  const all = ru ? "Весь маршрут" : "Full route";
  const dayLabel = ru ? "День" : "Day";
  const range = (a: number, b: number) => (ru ? "Дни " : "Days ") + a + "–" + b;
  const status = selected ? dayLabel + " " + selected.day : stage === null ? all : range(start, end);
  const dayMap = <ExpeditionMap key={reset} lang={lang} start={start} end={end} />;

  function chooseDay(day: number | null) {
    if (day === null && stage === null) setReset(n => n + 1);
    setChosen(day);
    setStage(day === null ? null : stages.findIndex(s => s.start <= day && day <= s.end));
  }

  function enlarge() {
    setExpanded(true);
    dialog.current?.showModal();
  }

  return <section className="exp-program journey-article-shell" id="program" aria-labelledby="exp-heading">
    <header className="exp-heading">
      <div>
        <p>{ru ? "Экспедиция · 8 октября — 2 ноября 2026" : "Expedition · 8 October – 2 November 2026"}</p>
        <h2 id="exp-heading">{ru ? "Программа по дням" : "Day-by-day itinerary"}</h2>
      </div>
      <button type="button" className="exp-reset" onClick={() => chooseDay(null)}>{all}</button>
    </header>
    <p className="exp-intro">{ru
      ? "Выберите этап и откройте день, чтобы увидеть путь на карте, остановки и место ночёвки."
      : "Choose a stage and open a day to see the route, stops and overnight stay on the map."}</p>
    <div className="exp-stages" role="group" aria-label={ru ? "Этапы экспедиции" : "Expedition stages"}>
      {stages.map((s, i) => <button type="button" key={s.start} aria-pressed={s === group}
        onClick={() => { setStage(i); setChosen(null); }}>
        <span>{ru ? "Дни" : "Days"} <b>{s.start}–{s.end}</b></span><strong>{s[lang]}</strong>
      </button>)}
    </div>
    <div className="exp-layout">
      <div className="exp-map">
        <div className="exp-tools">
          <span aria-live="polite"><b>KyrgyzMap</b> · {status}</span>
          <button type="button" onClick={enlarge} aria-haspopup="dialog">{ru ? "Развернуть" : "Expand"} <span aria-hidden="true">↗</span></button>
        </div>
        {dayMap}
        <p>{ru
          ? "Карта показывает примерный путь. Расстояния на машине указаны по программе, даты включают ночёвку."
          : "The route is approximate. Driving distances are from the itinerary. Dates include the overnight stay."}</p>
      </div>
      <div className="exp-days">
        <h3>{group[lang]}</h3>
        {days.map(({ day, date, km, route, description, note, overnight }) => {
          const open = day === chosen;
          return <div key={day} className="exp-day" hidden={day < group.start || day > group.end}>
            <h4>
              <button type="button" id={"exp-day-" + day} aria-expanded={open} aria-controls={"exp-info-" + day}
                onClick={event => {
                  const button = event.currentTarget;
                  setStage(stage ?? 0);
                  setChosen(open ? null : day);
                  requestAnimationFrame(() => {
                    if (button.getBoundingClientRect().top < 0) button.scrollIntoView({ block: "start" });
                  });
                }}>
                <span className="exp-meta">
                  <b>{dayLabel} {day}</b><span>{date}</span>
                  {km !== null && <span>≈ {km} {ru ? "км" : "km"}</span>}
                </span>
                <span className="exp-route">{route}</span><i aria-hidden="true" />
              </button>
            </h4>
            <div className="exp-info" role="region" aria-labelledby={"exp-day-" + day} id={"exp-info-" + day} hidden={!open}>
              <p>{description}</p>
              {note && <p className="exp-note">{note}</p>}
              <p className="exp-overnight"><b>{day === days.length ? (ru ? "Завершение" : "End of trip") : (ru ? "Ночёвка" : "Overnight")}</b>{overnight}</p>
              <button type="button" className="exp-on-map" onClick={enlarge}>{ru ? "Показать день на карте" : "View day on map"} ↗</button>
            </div>
          </div>;
        })}
      </div>
    </div>
    <div className="exp-prep">
      <h3>{ru ? "Перед поездкой" : "Before you go"}</h3>
      <p>{ru
        ? "В горах осенью холодно и возможны дожди. Возьмите тёплые вещи, непромокаемые куртку и брюки. Поездки на Сон-Куль, Кель-Суу и в долину Сары-Джаз зависят от погоды и состояния дорог. В Алматы оставили день в запасе."
        : "Pack warm layers, a waterproof jacket and waterproof trousers for cold, wet mountain days. Visits to Song-Kul, Kel-Suu and Sary-Jaz depend on weather and road conditions. The schedule includes a reserve day in Almaty."}</p>
    </div>
    <dialog className="exp-dialog" ref={dialog} aria-label={ru ? "Карта экспедиции" : "Expedition map"}
      onClose={() => setExpanded(false)}>
      <div className="exp-tools">
        <select aria-label={ru ? "Показать на карте" : "Show on map"} value={chosen ?? (stage === null ? "all" : "stage")}
          onChange={event => chooseDay(event.target.value === "all" ? null : Number(event.target.value))}>
          <option value="all">{all}</option>
          {stage !== null && !selected && <option value="stage" disabled>{group[lang]}</option>}
          {days.map(day => <option key={day.day} value={day.day}>{dayLabel} {day.day} · {day.route}</option>)}
        </select>
        <button type="button" onClick={() => dialog.current?.close()}>{ru ? "Закрыть" : "Close"} <span aria-hidden="true">×</span></button>
      </div>
      {expanded && dayMap}
    </dialog>
  </section>;
}
