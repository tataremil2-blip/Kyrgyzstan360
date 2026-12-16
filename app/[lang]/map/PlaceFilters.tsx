"use client";

import {useEffect, useRef} from "react";
import {categoryOptions} from "@/lib/travel/place-categories.mjs";
import "./place-filters.css";

type Props = {
  lang: "ru" | "en";
  ids: string[];
  category: string;
  onChange: (category: string) => void;
  details?: Record<string, {kind: {en: string}}>;
};

export default function PlaceFilters({lang, ids, category, onChange, details}: Props) {
  const track = useRef<HTMLDivElement>(null);
  const options = categoryOptions(ids, category, details);
  const signature = options.map(item => item.id + item.count).join(",");
  const ru = lang === "ru";

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    // Move the chips only. Scrolling the enclosing sheet would lose the
    // traveller's place when returning from a place card.
    const active = row.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    if (!active) {
      row.scrollLeft = 0;
      return;
    }
    const reveal = () => {
      const chip = active.getBoundingClientRect(), box = row.getBoundingClientRect();
      if (chip.left < box.left || chip.right > box.right) {
        row.scrollLeft += chip.left - box.left + (chip.width - box.width) / 2;
      }
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(row);
    return () => observer.disconnect();
  }, [category, signature, lang]);

  return <div role="group" aria-label={ru ? "Категории мест" : "Place categories"} className="km-categories">
    <button type="button" aria-pressed={category === "all"} onClick={() => onChange("all")}>
      {ru ? "Все" : "All"} <span>{ids.length}</span>
    </button>
    <div className="km-category-track" ref={track}>
      {options.map(item => <button key={item.id} type="button" aria-pressed={category === item.id}
        onClick={() => onChange(category === item.id ? "all" : item.id)}>
        {item[lang]} <span>{item.count}</span>
      </button>)}
    </div>
  </div>;
}
