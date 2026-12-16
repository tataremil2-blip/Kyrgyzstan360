import SiteMark from "@/app/[lang]/SiteMark";
import type {Metadata} from "next";
import Image from "next/image";
import {notFound} from "next/navigation";
import {travelSession} from "@/lib/travel/session";
import {checkoutState} from "../checkout-state";
import {PaidMapLink,PaymentReceipt} from "../Checkout";
import "../../my-travel/travel.css";

export const metadata:Metadata={
  title:"KyrgyzMap · Freedom Pay",robots:{index:false,follow:false},referrer:"no-referrer"
};

export default async function PaymentReturn({params}:{params:Promise<{lang:string;result:string}>}){
  const {lang,result}=await params;
  if((lang!=="ru"&&lang!=="en")||(result!=="pending"&&result!=="failed"))notFound();
  const session=await travelSession();
  const state=checkoutState(session);
  if(!session.enabled)notFound();
  const ru=lang==="ru";
  const t=(en:string,russian:string)=>ru?russian:en;
  const [title,description]={
    off:[
      t("Freedom Pay testing is off","Тестовая оплата Freedom Pay отключена"),
      t("This preview only supports simulated purchases in your account.","В этой версии можно только имитировать покупку в личном кабинете.")
    ],
    guest:[
      t("Sign in to check your payment","Войдите, чтобы проверить платёж"),
      t("Use the same email address you used at checkout.","Укажите ту же почту, с которой вы оформляли заказ.")
    ],
    unavailable:[
      t("Test checkout unavailable","Тестовая оплата недоступна"),
      t("We can’t check a Freedom Pay test order for this account.","Для этого аккаунта нельзя проверить тестовый заказ Freedom Pay.")
    ],
    ready:[
      result==="failed"?t("Checkout incomplete","Оплата не завершена"):t("No confirmed order","Нет подтверждённого заказа"),
      t("We haven’t received a payment confirmation for this account. Check your account before trying again.","Для этого аккаунта нет подтверждения оплаты. Проверьте личный кабинет перед повторной попыткой.")
    ],
    confirmed:[
      t("Test payment confirmed","Тестовый платёж подтверждён"),
      t("Full access to KyrgyzMap is active. You can find your order and access dates in your account.","Полный доступ к KyrgyzMap открыт. Заказ и срок доступа указаны в личном кабинете.")
    ],
    pending:[
      t("Waiting for payment confirmation","Ждём подтверждения оплаты"),
      t("Check the status again in a moment. Please don’t pay twice.","Через минуту проверьте статус ещё раз. Повторно оплачивать не нужно.")
    ],
    failed:[
      t("Test payment failed","Тестовый платёж не прошёл"),
      t("Full access is still closed. You can try again from your account.","Полный доступ закрыт. Повторить попытку можно в личном кабинете.")
    ],
    expired:[
      t("Access has expired","Срок доступа истёк"),
      t("Your year of map access has ended. Renewal is unavailable in this test.","Год доступа к карте закончился. Продление в этом тесте недоступно.")
    ],
    refunded:[
      t("Test payment refunded","Тестовый платёж возвращён"),
      t("This order no longer gives access to the full map.","По этому заказу полный доступ к карте закрыт.")
    ]
  }[state];
  const path="/payment/"+result;
  return <main className="mt">
    <header>
      <a href={"/"+lang}><SiteMark/></a>
      <a href={(ru?"/en":"/ru")+path}>{ru?"EN":"RU"}</a>
    </header>
    <div className="mt-title">
      <p className="mt-kicker">Freedom Pay · {t("Preview · No real payments","Предпросмотр · Без списаний")}</p>
      <h1>{title}</h1>
    </div>
    <section className="mt-order">
      <Image src="/guide-2027.webp" width={105} height={105} alt="Kyrgyzstan 2027"/>
      <div>
        <h2>KyrgyzMap · Full Access</h2>
        <p role="status">{description}</p>
        <div className="mt-actions">
          {state==="confirmed"&&session.account&&<>
            <PaidMapLink lang={lang} owner={session.account.id}/>
            <PaymentReceipt lang={lang}/>
          </>}
          {state!=="confirmed"&&state!=="guest"&&state!=="off"&&
            <a className="mt-link" href={"/"+lang+path}>{t("Check status again","Обновить статус")}</a>}
          <a className={state==="guest"?"mt-link":undefined} href={"/"+lang+"/my-travel"}>
            {state==="guest"?t("Sign in by email","Войти по почте"):t("My account","Личный кабинет")} →
          </a>
        </div>
      </div>
    </section>
  </main>;
}
