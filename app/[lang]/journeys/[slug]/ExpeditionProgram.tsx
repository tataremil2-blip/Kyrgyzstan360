"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ExpeditionDay, expeditionStages } from "@/lib/central-asia-days";
type Expedition = "12-days-kyrgyzstan" | "25-days-central-asia";
import type { MapProps } from "./ExpeditionMap";
import type { Locale } from "@/lib/i18n";
import "./expedition.css";

const loading = () => <div className="exp-map-placeholder" aria-busy="true">KyrgyzMap</div>;
const AsiaMap = dynamic<MapProps>(async () => {
  const [{default: Map}, {default: route}] = await Promise.all([import("./ExpeditionMap"), import("@/lib/central-asia-route.json")]);
  return function Asia(props: MapProps) { return <Map {...props} route={route} />; };
}, {ssr: false, loading});
const KyrgyzstanMap = dynamic<MapProps>(async () => {
  const [{default: Map}, {default: route}] = await Promise.all([import("./ExpeditionMap"), import("@/lib/kyrgyzstan-12-route.json")]);
  return function Kyrgyzstan(props: MapProps) { return <Map {...props} route={route} />; };
}, {ssr: false, loading});

type Day = Pick<ExpeditionDay, "day" | "km"> & ExpeditionDay[Locale];

type Props = { lang: Locale; days: Day[]; stages: typeof expeditionStages; journey: Expedition; stagePhotos?: string[]; summerTour?: boolean };
export default function ExpeditionProgram({ lang, days, stages, journey, stagePhotos, summerTour = false }: Props) {
  const ru = lang === "ru";
  const kg = journey === "12-days-kyrgyzstan";
  const ExpeditionMap = kg ? KyrgyzstanMap : AsiaMap;
  const summerAsia = !kg && summerTour;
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
        <p>{kg ? (ru ? "Летняя экспедиция · Ош — Бишкек" : "Summer expedition · Osh to Bishkek")
          : summerAsia ? (ru ? "Летняя экспедиция · Ташкент — Алматы" : "Summer expedition · Tashkent to Almaty")
          : (ru ? "Экспедиция · 8 октября — 2 ноября 2026" : "Expedition · 8 October – 2 November 2026")}</p>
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
        {stagePhotos?.[i] && <Image src={stagePhotos[i]} alt="" width={280} height={110}
          sizes={summerAsia && i === stages.length - 1
            ? "(max-width: 600px) 92vw, (max-width: 900px) 46vw, 220px"
            : "(max-width: 900px) 46vw, (max-width: 1150px) 24vw, 280px"} />}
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
        <p>{kg ? (ru
          ? "Вся экспедиция — около 3 000 км. На карте показан основной путь на машине, около 2 700 км. Расстояния по дням округлены, время в пути взято из путеводителя."
          : "The full trip covered about 3,000 km. The main drive shown on the map is about 2,700 km. Daily distances are rounded and travel times come from the guidebook.") : summerAsia ? (ru
          ? "На карте показан примерный путь. Километраж указан для переездов на машине. Даты старта и возвращения согласуем с вашей группой."
          : "The map shows an approximate route. Distances cover driving only. We’ll agree on travel dates with your group.") : ru
          ? "Карта показывает примерный путь. Расстояния на машине указаны по программе, даты включают ночёвку."
          : "The route is approximate. Driving distances are from the itinerary. Dates include the overnight stay."}</p>
      </div>
      <div className="exp-days">
        <h3>{group[lang]}</h3>
        {days.map(({ day, date, distance, km, route, description, note, overnight }) => {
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
                  <b>{dayLabel} {day}</b>{date && <span>{date}</span>}
                  {distance && <span>{distance}</span>}
                  {km !== null && <span>≈ {km} {ru ? "км" : "km"}</span>}
                  {kg && (day === 6 || day === 10) && <span className="exp-border-label">{ru ? "Нужен пропуск" : "Permit required"}</span>}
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
      <p>{kg ? (ru
        ? "Для Кёль-Суу и Энылчека заранее уточните условия въезда в пограничные зоны и оформите пропуска. Перед выездом проверьте состояние перевалов. Возьмите паспорт, тёплую куртку, дождевик, обувь для троп и наличные. Сохраните маршрут на телефон, пока есть связь."
        : "Check border zone requirements for Kel-Suu and Enilchek and arrange your permits in advance. Check the mountain passes before departure. Bring your passport, warm layers, rain gear, walking shoes and cash. Save the itinerary on your phone while you have reception.") : summerAsia ? (ru
          ? "Из Таджикистана мы возвращаемся в Узбекистан. До покупки билетов проверьте условия повторного въезда для вашего паспорта. Заранее обсудим пропуска для Кель-Суу и Сары-Джаза. Поездки в горы зависят от погоды и состояния перевалов."
          : "We return to Uzbekistan from Tajikistan. Before booking flights, check re-entry requirements for your passport. We’ll discuss permits for Kel-Suu and Sary-Jaz in advance. Mountain excursions depend on the weather and pass conditions.") : ru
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
