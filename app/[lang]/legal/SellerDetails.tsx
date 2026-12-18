import {lang} from "next/root-params";
import {getTranslator} from "@/lib/server-translations";

// The public offer and the business details page must identify the same seller.
export default async function SellerDetails() {
  const ru = (await lang()) === "ru";
  const t = await getTranslator();
  return <dl className="seller-details">
    <dt>{ru ? "Исполнитель" : "Seller"}</dt>
    <dd>{t("Individual entrepreneur Emil Zakirov")}{!ru && <><br />ИП Закиров Эмиль Маратович</>}</dd>
    <dt>{ru ? "Юридический, фактический и почтовый адрес" : "Registered, business and mailing address"}</dt>
    <dd>{ru ? "720014, Кыргызстан, г. Бишкек, ул. Иманалы Айдарбекова, 147" : "147 Imanaly Aidarbekov St., Bishkek 720014, Kyrgyzstan"}</dd>
    <dt>{t("Bank")}</dt><dd>{t("Optima Bank (business account)")}</dd>
    <dt>{ru ? "Телефон" : "Phone"}</dt>
    <dd><a href="tel:+996557444225">+996 557 444 225</a> · <a href="https://wa.me/996557444225" target="_blank" rel="noreferrer">WhatsApp</a></dd>
    <dt>{ru ? "Электронная почта" : "Email"}</dt>
    <dd><a href="mailto:tataremil2@gmail.com">tataremil2@gmail.com</a></dd>
    <dt>{ru ? "Сайт" : "Website"}</dt><dd>kyrgyzstan360.com</dd>
  </dl>;
}
