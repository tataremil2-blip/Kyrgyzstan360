"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/app/LocaleProvider";
import TripRequestForm from "./plan-your-trip/TripRequestForm";
import "./plan-your-trip/trip-request.css";
import "./mini-guide.css";

export default function MiniGuide() {
  const [open, setOpen] = useState(false);
  const {locale} = useLocale();
  const page = usePathname();
  const ru = locale === "ru";
  return <aside className="mini-offer">
    <div>
      <strong>{ru ? "Два дня в Бишкеке и Ала-Арче" : "Two days in Bishkek & Ala-Archa"}</strong>
      <p>{ru ? "Бесплатный мини-гид на английском · 9 страниц" : "Free mini-guide in English · 9 pages"}</p>
    </div>
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? (ru ? "Свернуть" : "Close") : (ru ? "Получить по email" : "Send me the guide")}
    </button>
    {open && <TripRequestForm locale={locale} mini page={page} />}
  </aside>;
}
