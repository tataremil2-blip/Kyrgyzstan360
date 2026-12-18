import { getTranslator } from "@/lib/server-translations";
import { lang } from "next/root-params";
import { tourPayment } from "@/lib/payments/policy.mjs";
import SellerDetails from "./SellerDetails";
import LegalLayout from "./LegalLayout";
import Link from "@/app/LocalizedLink";

export default async function LegalPage() {
  const translate = await getTranslator();
  const ru = (await lang()) === "ru";
  return <LegalLayout showContact={false} eyebrow={translate("KYRGYZSTAN360 · LEGAL")} title={translate("Legal")} accent={translate("information")} intro={translate("Everything you need to know about using Kyrgyzstan360, booking our adventures and how we handle your information.")}>
    <section className="legal-content" id="operator">
      <article><span>01</span><div><h2>{translate("Kyrgyzstan360")}</h2><SellerDetails /></div></article>
      <article><span>02</span><div><h2>{translate("Booking and payment")}</h2><p>{tourPayment[ru ? "ru" : "en"]}</p><p>{ru ? "Подключаем оплату картой через Freedom Pay. По согласованию можно оплатить подтверждённый заказ переводом на счёт ИП в Оптима Банке." : "Card payments via Freedom Pay are being set up. You can arrange a transfer to our Optima Bank business account for a confirmed order."} <Link href="/terms#methods">{ru ? "Способы оплаты" : "Payment methods"}</Link></p></div></article>
      <article><span>03</span><div><h2>{translate("Cancellations and refunds")}</h2><p><Link href="/terms#refunds">{translate("Cancellations and refunds")}</Link> · <Link href="/terms#guidebook">KyrgyzMap + {translate("Guidebook")}</Link></p></div></article>
      <article><span>04</span><div><h2>{translate("Website information")}</h2><p>{translate("Kyrgyzstan360 presents private and adventure travel experiences in Kyrgyzstan. Tour availability, routes, accommodation and final pricing are confirmed directly with the guest before booking.")}</p></div></article>
      <article><span>05</span><div><h2>{translate("Intellectual property")}</h2><p>{translate("Unless otherwise stated, Kyrgyzstan360 branding, logo, website design, original written content and owned photographs or video may not be reproduced commercially without permission. Third-party materials remain the property of their respective rights holders.")}</p></div></article>
      <article><span>06</span><div><h2>{translate("Photography and media")}</h2><p>{translate("Photography and video may be created during tours only in line with any separate consent agreed with guests. Booking does not itself grant unrestricted commercial rights to a guest's image.")}</p></div></article>
    </section>
  </LegalLayout>;
}
