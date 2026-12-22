"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./guide.module.css";

const samples = [
  { id: "contents", number: 2, en: "Contents", it: "Indice", ru: "Содержание" },
  { id: "regions", number: 3, en: "Regions", it: "Regioni", ru: "Регионы" },
  { id: "p7", number: 7, en: "Seasons and altitude", it: "Stagioni e altitudine", ru: "Сезоны и высота" },
  { id: "p8", number: 8, en: "Getting around", it: "Come spostarsi", ru: "Транспорт" },
  { id: "p13", number: 13, en: "Bishkek", it: "Bishkek", ru: "Бишкек" },
  { id: "itinerary", number: 54, en: "Two-day itinerary", it: "Itinerario di due giorni", ru: "На два дня" },
];
export default function SamplePages({ lang, fieldEdition }: { lang: import("@/lib/i18n").Locale; fieldEdition: boolean }) {
  const pages = fieldEdition
    ? [...samples.slice(0, -1), { id: "three-days", number: 55, en: "Three-day itineraries", it: "Itinerari di tre giorni", ru: "На три дня" }]
    : samples;
  const file = (id: string) => {
    const prefix = fieldEdition && (id === "contents" || id === "three-days") ? "field-" : "";
    return "/guidebook-sample/" + (lang === "it" ? "it/" : "") + prefix + id + ".png";
  };
  const ru = lang === "ru";
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = pages[index];
  function select(i: number) {
    setIndex((i + pages.length) % pages.length);
    setZoom(false);
  }
  return <>
    <ul className={styles.samples}>
      {pages.map((page, i) => (
        <li key={page.id}>
          <a href={file(page.id)} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog"
            onClick={event => {
              if (!dialog.current?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              select(i);
              dialog.current.showModal();
            }}>
            <div>
              <Image src={file(page.id)} alt="" width={778} height={1100} sizes="(max-width: 720px) 30vw, 185px" />
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
            </div>
            <small>{lang === "it" ? "Pagina " : ru ? "Стр. " : "Page "}{page.number}</small>
            {page[lang]}
          </a>
        </li>
      ))}
    </ul>
    <dialog ref={dialog} className={styles.reader} aria-label={lang === "it" ? "Anteprima della guida" : ru ? "Фрагмент гайдбука" : "Guidebook preview"}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      onKeyDown={event => {
        if (zoom) return;
        if (event.key === "ArrowLeft") select(index - 1);
        if (event.key === "ArrowRight") select(index + 1);
      }}>
      <div className={styles.controls}>
        <button type="button" aria-label={lang === "it" ? "Pagina precedente" : ru ? "Предыдущая страница" : "Previous page"} onClick={() => select(index - 1)}>←</button>
        <span aria-live="polite">{selected[lang]} · {index + 1}/{pages.length}</span>
        <button type="button" aria-label={lang === "it" ? "Pagina successiva" : ru ? "Следующая страница" : "Next page"} onClick={() => select(index + 1)}>→</button>
        <button type="button" aria-label={lang === "it" ? "Chiudi" : ru ? "Закрыть" : "Close"} onClick={() => dialog.current?.close()}>×</button>
      </div>
      <div className={styles.paper} key={selected.id}>
        <button type="button" aria-pressed={zoom} aria-label={lang === "it" ? (zoom ? "Riduci la pagina" : "Ingrandisci la pagina") : ru ? "Увеличить страницу" : "Zoom page"}
          onClick={() => setZoom(!zoom)}>
          <Image src={file(selected.id)} width={778} height={1100} alt={selected[lang]} unoptimized />
        </button>
      </div>
      <a className={styles.original} href={file(selected.id)} target="_blank" rel="noopener noreferrer">
        {lang === "it" ? "Pagina " : ru ? "Стр. " : "Page "}{selected.number} · {lang === "it" ? "Apri l’originale" : ru ? "Открыть оригинал" : "Open original"} ↗
      </a>
    </dialog>
  </>;
}
