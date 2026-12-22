"use client";
import { useLocale } from "@/app/LocaleProvider";
import { usePathname } from "next/navigation";
import Link from "@/app/LocalizedLink";
import "./inquiry-form.css";

type Props = { compact?: boolean; winter?: boolean; preferredDates?: string; duration?: number; tour?: string; groupBooking?: boolean; submitLabel?: string; message?: string; showDescription?: boolean; successMessage?: string };
export default function InquiryForm({ tour, preferredDates, duration, message, winter, groupBooking, submitLabel }: Props) {
  const { locale } = useLocale();
  const from = usePathname();
  const ru = locale === "ru";
  const labels: Record<string, string> = {
    "Group expedition": "Групповая экспедиция", "Group tour": "Групповой тур",
    "Individual tour": "Индивидуальный тур", "Rent service request": "Аренда снаряжения",
    "Extreme add-on request": "Дополнительный день активного отдыха",
    "Winter Freeride": "Зимний фрирайд", "Custom trip planner": "Индивидуальный маршрут",
  };
  const title = tour || (winter ? "Winter Freeride" : "");
  const frenchLabels: Record<string, string> = {
    "Group expedition": "Circuit en groupe au Kirghizistan en 4×4",
    "Group tour": "Circuit en groupe au Kirghizistan en 4×4",
    "Individual tour": "Circuit privé en 4×4",
    "Extreme add-on request": "Journée supplémentaire en montagne",
  };
  const italianLabels: Record<string, string> = {
    "Group expedition": "Tour di gruppo in 4×4 in Kirghizistan",
    "Group tour": "Tour di gruppo in 4×4 in Kirghizistan",
    "Individual tour": "Tour privato in 4×4",
    "Extreme add-on request": "Giornata extra in montagna",
  };
  const tripTitle = locale === "fr" ? frenchLabels[title] : locale === "it" ? italianLabels[title] : ru ? labels[title] : undefined;
  const context = [tripTitle ?? title, message].filter(Boolean).join("\n").slice(0, 1500);
  const query = new URLSearchParams({ from });
  if (context) query.set("trip", context);
  if (preferredDates) query.set("dates", preferredDates);
  if (duration) query.set("duration", String(duration));
  if (winter) query.set("source", "winter-freeride-8-days");
  else if (/\/tours\/(group|individual)$/.test(from)) query.set("source", from.split("/").pop()!);
  return <div className="inquiry-form">
    <p>{locale === "fr" ? "Remplissez ce court formulaire. Emil vous recontactera pour préparer votre voyage." : locale === "it" ? "Compila il modulo. Emil ti ricontatterà per organizzare il viaggio." : locale === "ru" ? "Расскажите о поездке в короткой форме — Эмиль свяжется с вами." : "Tell us about your trip in our short form. Emil will get in touch."}</p>
    <Link className={groupBooking ? "button k360-primary-button" : "button"} data-build-adventure href={"/plan-your-trip" + "?" + query.toString()}>{(groupBooking && submitLabel) || (locale === "fr" ? "Construisez votre aventure" : locale === "it" ? "Crea la tua avventura" : locale === "ru" ? "Создать путешествие" : "Build your adventure")} →</Link>
  </div>;
}
