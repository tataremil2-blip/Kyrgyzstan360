"use client";

import { useRef, useState } from "react";
import { useLocale, useTranslator } from "@/app/LocaleProvider";
import { formatDepartureLabel } from "@/lib/formatting";
import InquiryForm from "./InquiryForm";

type Departure = { month: string; dates: string[] };

export default function GroupDepartureCalendar({ departures, duration, amount }: { departures: Departure[]; duration: number; amount: string }) {
  const translate = useTranslator();
  const { locale } = useLocale();
  const ru = locale === "ru";
  const dialog = useRef<HTMLDialogElement>(null);
  const [selectedDate, setSelectedDate] = useState("");

  return <section className="k360-container gt-section" id="departures" aria-labelledby="group-departures-title">
    <h2 id="group-departures-title">{locale === "fr" ? "Dates de départ en 2027" : locale === "it" ? "Date di partenza 2027" : ru ? "Даты выездов в 2027 году" : "2027 departures"}</h2>
    <p>{locale === "fr" ? "Choisissez une date. Nous partons de Bichkek tôt le premier jour et y revenons le soir du septième jour. En septembre, nous adaptons le trajet en montagne à la météo." : locale === "it" ? "Scegli la data che preferisci. Partiamo da Bishkek la mattina presto e rientriamo in città la sera del settimo giorno. A settembre adattiamo il percorso in montagna alle condizioni meteo." : ru ? "Выберите заезд. В первый день выезжаем из Бишкека рано утром, в последний возвращаемся вечером. Для сентябрьских поездок дорогу через горы согласуем по погоде."
      : "Choose a departure. We leave Bishkek early on the first day and return in the evening on the last. In September we’ll confirm the mountain route based on the weather."}</p>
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
        <p className="k360-kicker">{locale === "fr" ? `Circuit en groupe · ${duration} jours` : locale === "it" ? `Tour di gruppo · ${duration} giorni` : ru ? `Групповой тур · ${duration} дней` : `Group tour · ${duration} days`}</p>
        <h2 id="group-booking-title">{selectedDate}</h2>
        <div className="gt-price"><strong>{amount}</strong><span>{locale === "fr" ? "par personne" : locale === "it" ? "a persona" : ru ? "за человека" : "per person"}</span></div>
        {selectedDate && <InquiryForm compact groupBooking tour="Group expedition" preferredDates={selectedDate}
          duration={duration} submitLabel={locale === "fr" ? "Demander une place" : locale === "it" ? "Richiedi un posto" : ru ? "Оставить заявку" : "Request a place"} />}
        <p className="gt-request-note">{locale === "fr" ? "La demande est gratuite. Votre place est réservée après confirmation et versement d’un acompte de 20 %." : locale === "it" ? "La richiesta è gratuita. Il posto è riservato dopo la conferma e il versamento dell’acconto del 20%." : ru ? "Подача заявки бесплатна. Место закрепим после подтверждения и предоплаты 20%." : "There is no charge to enquire. Your place is secured after confirmation and a 20% deposit."}</p>
      </div>
    </dialog>
  </section>;
}
