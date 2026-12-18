import { guidePrice } from "@/lib/payments/guide.mjs";
import {cookies} from "next/headers";
import {notFound} from "next/navigation";
import Link from "next/link";
import {database} from "@/lib/travel-requests/database";
import PaymentStatus from "./PaymentStatus";
import "../../plan-your-trip/trip-request.css";

export const metadata={robots:{index:false,follow:false},referrer:"no-referrer" as const};
export default async function Payment({params}:{params:Promise<{lang:string;outcome:string}>}){
  const {lang,outcome}=await params;
  if(!["failed","pending"].includes(outcome))notFound();
  const ru=lang==="ru";
  const id=(await cookies()).get("__Host-k360-order")?.value;
  const row=id&&/^k360-[a-f0-9]{32}$/.test(id)?(await database().from("book_orders").select("id,state,mode").eq("id",id).maybeSingle()).data:null;
  const state=row?.state||"unknown";
  const [title,body]=state==="paid"?
    (ru?["Оплата подтверждена","Отправляем ссылку на почту. Проверьте также папку «Спам». Сохраните PDF в течение 7 дней."]:["Payment confirmed","We’re emailing your link. Check your spam folder too. Save the PDF within 7 days."]):
    state==="refunded"?(ru?["Возврат оформлен","Ссылка на скачивание больше не действует."]:["Refund recorded","The download link is no longer active."]):
    state==="failed"?(ru?["Платёж не прошёл","Если списания не было, можно повторить оплату."]:["Payment failed","If you were not charged, you can try again."]):
    (ru?["Проверяем оплату","Пока нет подтверждения. Не платите повторно. Если письмо не пришло, свяжитесь с нами."]:["Checking payment","We’re waiting for confirmation. Please don’t pay twice. Contact us if your email doesn’t arrive."]);
  return <main className="trip-request"><section className="trip-form-shell" style={{marginTop:80,overflowWrap:"anywhere"}}>
    <strong>KYRGYZSTAN360 · {row?.mode==="test"?"TEST · ":""}{guidePrice(ru)}</strong>
    <h1>{title}</h1><p>{body}</p>{row&&<p>{ru?"Заказ":"Order"} {row.id}</p>}
    <PaymentStatus state={state} transaction={row?.mode==="live"&&state==="paid"?row.id:null} lang={ru?"ru":"en"}/>
    <p><a href="mailto:travel@kyrgyzstan360.com">travel@kyrgyzstan360.com</a></p>
    <Link href={"/"+lang+"/guide-book#purchase"}>{ru?"Вернуться к гайдбуку":"Back to guidebook"}</Link>
  </section></main>;
}
