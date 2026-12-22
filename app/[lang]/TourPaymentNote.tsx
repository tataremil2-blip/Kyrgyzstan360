import type { Locale } from "@/lib/i18n";

export default function TourPaymentNote({ lang }: { lang: Locale }) {
  return <span className="tour-payment-note">
    {lang === "fr" ? "Payer un dépôt de 20% pour réserver. Payez le reste de 80 % lorsque vous rencontrez votre guide le premier jour, avant le départ." : lang === "it" ? "Per prenotare versa un acconto del 20%. Paga il restante 80% quando incontri la guida il primo giorno, prima della partenza." : lang === "ru"
      ? "При бронировании внесите 20% стоимости тура. Оставшиеся 80% оплатите при встрече с гидом в день начала тура, до выезда."
      : "Pay a 20% deposit to book. Pay the remaining 80% when you meet your guide on the first day, before departure."}{" "}
    <a href={"/" + lang + "/terms#payment"}>{lang === "fr" ? "Paiement et remboursement" : lang === "it" ? "Pagamento e rimborsi" : lang === "ru" ? "Оплата и возврат" : "Payment and refunds"}</a>
    {" · "}
    <a href={`/${lang}/legal#registration`}>{lang === "fr" ? "Enregistrement des entreprises" : lang === "it" ? "Registrazione dell’impresa" : lang === "ru" ? "Регистрация ИП" : "Business registration"}</a>
  </span>;
}
