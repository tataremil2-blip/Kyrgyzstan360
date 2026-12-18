import { tourPayment } from "@/lib/payments/policy.mjs";
import type { Locale } from "@/lib/i18n";

export default function TourPaymentNote({ lang }: { lang: Locale }) {
  return <span className="tour-payment-note">
    {tourPayment[lang]}{" "}
    <a href={"/" + lang + "/terms#payment"}>{lang === "ru" ? "Оплата и возврат" : "Payment and refunds"}</a>
  </span>;
}
