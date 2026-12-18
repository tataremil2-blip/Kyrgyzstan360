import { lang } from "next/root-params";
import { getTranslator } from "@/lib/server-translations";
import LegalLayout from "../legal/LegalLayout";

import { LocalizedAnchor } from "@/app/LocalizedLink";
import { digitalTerms, tourPayment } from "@/lib/payments/policy.mjs";
import { guideBookProduct } from "../guide-book/product";
import SellerDetails from "../legal/SellerDetails";

const sections = [
  ["Cancellations and refunds","For voluntary cancellation of a tour paid directly to Kyrgyzstan360, we refund 100% of the amount paid before the service is provided, 50% within 30 calendar days of provision and 0% after that period. This schedule applies only to tours. Mandatory consumer rights remain unaffected."],
  ["Cancellation by Kyrgyzstan360","If we cancel your tour or fail to deliver on time through our fault, we refund the full amount paid."],
  ["Refund processing","For a tour refund, email a written request with the order reference to tataremil2@gmail.com and mail the original to the address below. We may request a specific form. We return funds to the original account within 30 calendar days of receiving the request. Bank posting times may vary. If the account has changed, contact us to arrange a secure update."],
  ["Bank financing","Where bank financing applies, include bank details in the request. Refunds go to the financing bank, based on funds received from it, less commissions it withheld. We do not reimburse loan interest."],
  ["Changes to itineraries", "Itineraries may need to change where needed for safety, practical operations or the conditions described below. We will communicate material changes where reasonably possible."],
  ["Weather, snow and road conditions", "Mountain travel can involve rapidly changing weather, snowfall, avalanche conditions, road closures, border or permit restrictions, local authority restrictions, mechanical or transport issues and other circumstances outside reasonable control. Safety takes priority over following an original itinerary exactly."],
  ["Adventure travel and inherent risks", "Chosen activities may take place in mountains, at high altitude, in snow, on skis or snowboards, on foot, on horseback, off-road and in remote regions. Guests should consider their experience, fitness and the requirements communicated for their selected trip."],
  ["Travel insurance", "Guests should arrange appropriate travel insurance and ensure it covers the activities included in their chosen trip where applicable. Kyrgyzstan360 does not state that travel insurance is included unless confirmed for a specific booking."],
  ["Guest responsibilities", "Guests are responsible for providing accurate information relevant to planning their trip and for following reasonable safety guidance from guides and local operators."],
  ["Documents, visas and permits", "Guests are responsible for the travel documents, visas and personal permissions required for their journey, unless specific support is confirmed in writing."],
  ["Force majeure", "Events outside reasonable control may affect travel plans. Where this occurs, Kyrgyzstan360 will work with guests on practical next steps in line with the confirmed booking terms."],
  ["Photography and media", "Any photography or media arrangements are handled separately and do not grant unrestricted commercial image rights through booking alone."],
  ["Intellectual property", "Original Kyrgyzstan360 materials may not be reproduced commercially without permission. Third-party materials remain with their respective rights holders."],
  ["Website information", "Website information is provided for general guidance and may change. Confirmed booking information takes priority."],
  ["Claims and disputes","The law of the Kyrgyz Republic applies. Please email us a written claim with your order details. We will respond in writing within ten working days of receipt. If negotiations fail, disputes may be submitted to a competent court under applicable law."],
] as const;

export default async function TermsPage() {
  const translate = await getTranslator();
  const locale = (await lang()) === "ru" ? "ru" : "en";
  const t = (en: string, ru: string) => locale === "ru" ? ru : en;
  const price = locale === "ru" ? guideBookProduct.priceRu : guideBookProduct.price;
  const orderSections = [
    {
      id: "offer",
      title: t("Seller and acceptance", "Исполнитель и принятие условий"),
      text: t("Individual entrepreneur Emil Zakirov operates Kyrgyzstan360. This offer covers tours and the KyrgyzMap digital package with the 2027 guidebook. Payment confirms acceptance of the offer and the order details shown before payment. Earlier orders keep their original terms.",
        "ИП Закиров Эмиль Маратович работает под брендом Kyrgyzstan360. Оферта распространяется на туры и цифровой пакет KyrgyzMap с путеводителем 2027 года. Оплачивая заказ, вы принимаете оферту и согласованные до оплаты условия заказа. Для прежних заказов сохраняются условия на дату покупки."),
    },
    {
      id: "booking",
      title: t("Booking a tour", "Бронирование тура"),
      text: t("A request is free and does not reserve a place. Before you pay, we confirm the dates, itinerary, inclusions, total in Kyrgyz som (KGS) and deposit amount in writing. ",
        "Заявка бесплатна и сама по себе не бронирует место. До оплаты мы письменно согласуем даты, программу, состав услуг, итоговую стоимость в сомах и размер предоплаты. ") + tourPayment[locale],
    },
    {
      id: "delivery",
      title: t("How you receive your tour", "Как получить услуги по туру"),
      text: t("Once the deposit is confirmed, we email your booking confirmation, payment confirmation and tour agreement to the address in your request. The agreement specifies the meeting point, time and services for your dates. Meet your guide there on the first day. If the email does not arrive, check spam and contact us before paying again.",
        "После подтверждения предоплаты мы отправляем на почту из заявки подтверждение бронирования и оплаты, а также договор на тур. В договоре указываем время и место встречи с гидом, даты и состав услуг. В первый день тура приезжайте к месту встречи. Если письмо не пришло, проверьте папку «Спам» и свяжитесь с нами до повторной оплаты."),
    },
    {
      id: "guidebook",
      title: t("KyrgyzMap and guidebook", "KyrgyzMap и гайдбук"),
      text: t("The package costs ", "Стоимость пакета — ") + price + t(" (about USD 14.99). Sales are paused until card payments are enabled. ", " (около 14,99 USD). Продажи приостановлены до подключения оплаты. ") + digitalTerms[locale],
      more: t("Once sales open, sign in with your email before paying. After payment is confirmed, sign in with that same email on any device. In My account you can open the full map and download the English guidebook (72-page PDF). Save your own routes and export them as PDFs. There is no physical shipment. Tours are sold separately.",
        "После открытия продаж войдите по электронной почте перед покупкой. Когда оплата будет подтверждена, войдите с той же почтой на любом устройстве. В личном кабинете можно будет открыть полную карту и скачать гайдбук на английском языке (PDF, 72 страницы). Свои маршруты можно сохранять и скачивать в PDF. Физической доставки нет. Туры оплачиваются отдельно."),
    },
    {
      id: "methods",
      title: t("How to pay", "Как оплатить заказ"),
      text: t("Card payments via Freedom Pay are not active yet. Once enabled, check the order and total in KGS, read this offer and the privacy policy, then enter your card details only on the Freedom Pay payment page. Confirm with your bank if asked. Other currencies are shown for reference only. Wait for payment confirmation before trying again.",
        "Оплата картой через Freedom Pay пока не подключена. После подключения проверьте заказ и сумму в сомах, прочитайте оферту и политику конфиденциальности. Введите данные карты только на платёжной странице Freedom Pay и при необходимости подтвердите операцию в банке. Суммы в других валютах указаны для ориентира. Дождитесь подтверждения платежа, прежде чем повторять попытку."),
      more: t("If you cannot pay by card, contact us to arrange a transfer to our business account at Optima Bank. We provide transfer details and the amount for your confirmed order individually. Do not transfer money for products that are not yet on sale. Never send card security codes or bank passwords. If you have been charged twice or have not received access, email us with the order reference so we can check the payment.",
        "Если оплатить картой не получается, свяжитесь с нами и согласуйте перевод на счёт ИП в Оптима Банке. Реквизиты и сумму для подтверждённого заказа сообщим лично. Не переводите деньги за товары, продажи которых ещё не открыты. Никому не сообщайте коды безопасности карты и пароли банка. Если деньги списали дважды или доступ не открылся, напишите нам номер заказа для проверки платежа."),
    },
  ];
  return <LegalLayout eyebrow={translate("KYRGYZSTAN360 · LEGAL")} title={translate("Public offer")}
    accent={t("Tours and KyrgyzMap", "Туры и KyrgyzMap")} showContact={false}
    intro={t("Booking, payment, delivery and refunds for tours and the KyrgyzMap package.", "Как забронировать тур, оплатить заказ и получить доступ к KyrgyzMap.")}>
    <nav className="offer-nav" aria-label={t("Offer sections", "Разделы оферты")}>
      <a href="#payment">{t("Tour payments", "Оплата тура")}</a>
      <a href="#delivery">{t("Receiving your order", "Получение заказа")}</a>
      <a href="#guidebook">KyrgyzMap + PDF</a>
      <a href="#methods">{t("Payment methods", "Способы оплаты")}</a>
      <a href="#refunds">{t("Refunds", "Возвраты")}</a>
      <a href="#operator">{t("Seller", "Реквизиты ИП")}</a>
    </nav>
    <section id="payment" className="policy-summary" aria-labelledby="booking-summary-title">
      <div><p>{translate("BOOKING YOUR TRIP")}</p><h2 id="booking-summary-title">{t("Tour payments", "Оплата тура")}</h2></div>
      <div className="policy-summary-items">
        <article><strong>20%</strong><span>{t("At booking", "При бронировании")}</span><small>{t("After we confirm your dates and price.", "После согласования дат и цены.")}</small></article>
        <article><strong>80%</strong><span>{t("On the first day", "В день начала тура")}</span><small>{t("When you meet your guide, before departure.", "При встрече с гидом, до выезда.")}</small></article>
      </div>
    </section>
    <section className="legal-content legal-document">
      {orderSections.map(({id,title,text,more},index) => <article key={id} id={id}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h2>{title}</h2><p>{text}</p>{more && <p>{more}</p>}
          {id === "delivery" && <p><a href="#guidebook">{t("How to get KyrgyzMap and the PDF", "Как получить KyrgyzMap и PDF")}</a></p>}
          {id === "methods" && <p><LocalizedAnchor href="/privacy">{translate("Privacy Policy")}</LocalizedAnchor> · <a href="#operator">{t("Contact the seller", "Связаться с исполнителем")}</a></p>}
          {id === "guidebook" && <p><LocalizedAnchor href="/guide-book#purchase">{t("See the package", "Состав пакета")}</LocalizedAnchor> · <a href="#operator">{t("Support", "Поддержка")}</a></p>}
        </div>
      </article>)}
      {sections.map(([title,body],index) => <article key={title} id={title === "Cancellations and refunds" ? "refunds" : undefined}>
        <span>{String(orderSections.length + index + 1).padStart(2, "0")}</span>
        <div><h2>{translate(title)}</h2><p>{translate(body)}</p>
          {title === "Cancellations and refunds" && <p><a href="#guidebook">{t("Separate policy for KyrgyzMap and the guide", "Отдельные условия для KyrgyzMap и гайдбука")}</a></p>}
        </div>
      </article>)}
      <article id="operator"><span>{orderSections.length + sections.length + 1}</span>
        <div><h2>{t("Seller details and support", "Реквизиты исполнителя и поддержка")}</h2><SellerDetails /></div>
      </article>
    </section>
  </LegalLayout>;
}
