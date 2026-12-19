"use client";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { trackPublicEvent } from "./analytics";
import { useLocale } from "@/app/LocaleProvider";
import TripRequestForm from "./plan-your-trip/TripRequestForm";
import "./plan-your-trip/trip-request.css";
import "./mini-guide.css";

export default function MiniGuide() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const {locale} = useLocale();
  const page = usePathname();
  const ru = locale === "ru";
  return <aside className="mini-offer" id="mini-guide">
    <div>
      <strong>{ru ? "Два дня в Бишкеке и Ала-Арче" : "Two days in Bishkek & Ala-Archa"}</strong>
      <p>{ru ? "Бесплатный мини-гид на русском · 9 страниц" : "Free mini-guide in English · 9 pages"}</p>
    </div>
    <button type="button" aria-haspopup="dialog" onClick={() => {trackPublicEvent("mini_guide_open",locale); setOpen(true); dialog.current?.showModal();}}>
      {open ? (ru ? "Свернуть" : "Close") : (ru ? "Получить по email" : "Send me the guide")}
    </button>
    <dialog ref={dialog} aria-labelledby="mini-heading" onClose={()=>setOpen(false)}>
      <div className="mini-top">
        <h2 id="mini-heading">{ru ? "Бишкек и Ала-Арча" : "Bishkek & Ala-Archa"}</h2>
        <button type="button" aria-label={ru ? "Закрыть" : "Close"} onClick={()=>dialog.current?.close()}>×</button>
      </div>
      {open && <TripRequestForm locale={locale} mini page={page} />}
    </dialog>
  </aside>;
}
