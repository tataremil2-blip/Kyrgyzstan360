import type { Locale } from "@/lib/i18n";

export default function TourPaymentNote({ lang }: { lang: Locale }) {
  return <span className="tour-payment-note">
    {lang === "ru"
      ? "При бронировании внесите 20% стоимости тура. Оставшиеся 80% оплатите при встрече с гидом в день начала тура, до выезда."
      : "Pay a 20% deposit to book. Pay the remaining 80% when you meet your guide on the first day, before departure."}{" "}
    <a href={"/" + lang + "/terms#payment"}>{lang === "ru" ? "Оплата и возврат" : "Payment and refunds"}</a>
    {" · "}
    <a href={`/${lang}/legal#registration`}>{lang === "ru" ? "Регистрация ИП" : "Business registration"}</a>
  </span>;
}
