import { policy, policyVersion } from "@/lib/payments/policy";
import { guidePages } from "@/lib/guide-edition";
import { guidePrice } from "@/lib/payments/guide.mjs";
import {available} from "@/lib/payments/book";
import {lang} from "next/root-params";
import { getTranslator } from "@/lib/server-translations";
import LegalLayout from "../legal/LegalLayout";

const sections = [
  ["Seller and acceptance","Individual entrepreneur Emil Zakirov (Kyrgyzstan360) offers travel services in the Kyrgyz Republic. Your booking confirmation specifies dates, itinerary, included services and total price. By paying the agreed deposit you accept this offer and the order details presented before payment. Please keep a copy. Existing bookings retain their agreed terms."],
  ["About Kyrgyzstan360", "Kyrgyzstan360 provides private and adventure travel experiences primarily in Kyrgyzstan. Depending on the chosen trip, these may include private road trips, 4×4 expeditions, trekking, horseback riding, skiing and freeriding, snowcat-assisted freeriding, winter expeditions, cultural experiences and remote mountain travel."],
  ["Booking and payment options","Send a request with your dates and group size. We confirm availability, the itinerary, inclusions and the total in Kyrgyz som (KGS) before payment. A request is free and does not reserve a place. Foreign currency amounts are approximate."],
  ["Booking confirmation", policy.en.balance],
  ["Card payments","Card payments for tours via Freedom Pay are awaiting activation. Once enabled, check the order total in KGS and read the offer and privacy policy. Enter your card details only on the payment page and confirm with your bank if prompted. If charged without confirmation, contact us before paying again. Never send us card security codes or one-time passwords."],
  ["Cancellations and refunds", policy.en.cancel],
  ["Cancellation by Kyrgyzstan360","If we cancel your tour or fail to deliver on time through our fault, we refund the full amount paid."],
  ["Refund processing","Email travel@kyrgyzstan360.com with your order number. We process refunds within 30 calendar days of the request or sooner if required by law. Bank posting times vary."],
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
  ["Contact", "For questions about these terms, contact Emil Zakirov / Kyrgyzstan360 using the contact details below."],
] as const;

export default async function TermsPage() {
  const translate = await getTranslator();
  const live=await available(),ru=(await lang())==="ru";
  const copy=policy[ru?"ru":"en"];
  return <LegalLayout eyebrow={translate("KYRGYZSTAN360 · LEGAL")} title={translate("Public offer")} accent={translate("Travel services")} intro={translate("Clear booking, payment and cancellation information for travelling with Kyrgyzstan360.")}>
    <section id="payment" className="policy-summary" aria-labelledby="booking-summary-title">
      <div><p>{translate("BOOKING YOUR TRIP")}</p><h2 id="booking-summary-title">{translate("Simple payment")}<br /><em>{translate("options.")}</em></h2></div>
      <div className="policy-summary-items"><article><strong>20%</strong><span>{translate("Deposit at booking")}</span></article><b>+</b><article><strong>80%</strong><span>{copy.cash}</span></article></div>
    </section>
    <section id="delivery" className="legal-content legal-document" style={{scrollMarginTop:"6rem"}}>
      <article id="guide" style={{scrollMarginTop:"6rem"}}><span>PDF</span><div>
        <h2>{ru?"Гайдбук 2027":"Guidebook 2027"}</h2>
        <p>{copy.pdf}</p>
        {!live&&<p>{ru?"Продажи пока закрыты. Оставить email можно бесплатно.":"Sales are not open yet. The notification list is free."}</p>}
        <p>{guidePrice(ru)} {ru?`за PDF на английском языке, ${guidePages} страницы, для личного использования. Оплата на странице Freedom Pay. После подтверждения платежа личная ссылка придёт на указанный email. Скачайте файл в течение 7 дней.`:`for a ${guidePages}-page English PDF for personal use. Pay on Freedom Pay. After confirmation we email a private link to the address you provide. Download within 7 days.`}</p>
        <p>{ru?"Для повторной выдачи, вопросов о списании или возврате сообщите номер заказа. Условия отмены туров к книге не применяются. Не присылайте данные карты.":"For a replacement link, billing question or refund request, provide your order number. Tour cancellation terms do not apply to the book. Never send card details."} <a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a></p>
      </div></article>
      <article id="premium"><span>MAP</span><div><h2>KyrgyzMap Premium</h2><p>{copy.map}</p></div></article>
      <article><div><h2>{ru?"Оплата и помощь":"Payments and support"}</h2><p>{copy.payments}</p><p>{copy.rights}</p><small>{policyVersion}</small></div></article>
      {translate(sections.map(([title, body], index) => <article id={title === "Cancellations and refunds" ? "refunds" : undefined} style={{scrollMarginTop: "6rem"}} key={title}><span>{translate(String(index + 1).padStart(2, "0"))}</span><div><h2>{translate(title)}</h2><p>{title === "Refund processing" && ru ? "Напишите на travel@kyrgyzstan360.com и укажите номер заказа. Возврат обрабатывается в течение 30 календарных дней после обращения или раньше, если этого требует закон. Срок зачисления зависит от банка." : title === "Seller and acceptance" && ru ? "ИП Эмиль Закиров (Kyrgyzstan360) оказывает туристические услуги в Кыргызской Республике. До оплаты проверьте даты, маршрут, состав услуг и цену. Внося предоплату, вы принимаете оферту и согласованные условия заказа. Сохраните копию. Для прежних заказов действуют исходные условия." : body === policy.en.balance ? copy.balance : body === policy.en.cancel ? copy.cancel : translate(body)}</p></div></article>))}
    </section>

  </LegalLayout>;
}
