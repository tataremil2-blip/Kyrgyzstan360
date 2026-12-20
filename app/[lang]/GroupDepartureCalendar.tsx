"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslator } from "@/app/LocaleProvider";
import { formatDepartureLabel } from "@/lib/formatting";
import InquiryForm from "./InquiryForm";

type Departure = { month: string; dates: string[] };

export default function GroupDepartureCalendar({ departures }: { departures: Departure[] }) {
  const translate = useTranslator();
  const { locale } = useLocale();
  const ru = locale === "ru";
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedDate, setSelectedDate] = useState("");

  return <section className="k360-container gt-section" id="departures" aria-labelledby="group-departures-title">
    <h2 id="group-departures-title">{ru ? "Даты выездов в 2027 году" : "2027 departures"}</h2>
    <p>{ru ? "Выберите даты, чтобы уточнить наличие мест. Первый день — встреча в Бишкеке, затем семь дней в пути."
      : "Pick your dates to check availability. You’ll spend the first day in Bishkek and the next seven on the road."}</p>
    <div className="gt-months">
      {departures.map(({ month, dates }) => <div key={month}>
        <h3>{translate(month)}</h3>
        {dates.map(date => {
          const crossMonth = /[A-Za-z]/.test(date);
          const range = crossMonth ? date : date + " " + month;
          const label = formatDepartureLabel(range + " 2027", locale);
          return <button key={date} type="button" className={crossMonth ? "gt-cross-month" : undefined}
            aria-label={label} aria-haspopup="dialog"
            onClick={() => { setSelectedDate(label); dialog.current?.showModal(); }}>
            {formatDepartureLabel(date, locale)} <span aria-hidden="true">↗</span>
          </button>;
        })}
      </div>)}
    </div>
    <dialog ref={dialog} className="gt-dialog" aria-labelledby="group-booking-title"
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div>
        <button type="button" className="gt-close" aria-label={translate("Close booking form")}
          onClick={() => dialog.current?.close()}>×</button>
        <p className="k360-kicker">{ru ? "Групповой тур · 8 дней" : "Group tour · 8 days"}</p>
        <h2 id="group-booking-title">{selectedDate}</h2>
        {selectedDate && <InquiryForm compact groupBooking tour="Group expedition" preferredDates={selectedDate}
          submitLabel={ru ? "Уточнить наличие мест" : "Check availability"} />}
      </div>
    </dialog>
  </section>;
}
