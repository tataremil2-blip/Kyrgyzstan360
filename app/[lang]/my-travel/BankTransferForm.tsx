"use client";

import {useState,type FormEvent} from "react";
import {guideBookProduct} from "../guide-book/product";

export default function BankTransferForm({ru,operator=false,pending=""}:{ru:boolean;operator?:boolean;pending?:string}){
  const t=(en:string,russian:string)=>ru?russian:en;
  const [reference,setReference]=useState(pending);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const amount=ru?guideBookProduct.priceRu:guideBookProduct.price;
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(busy)return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const body={
      action:operator?"transfer-approve":"transfer-request",
      email:data.get("email"),lang:ru?"ru":"en",
      ...(operator?{reference:String(data.get("reference")).trim().toUpperCase()}:{})
    };
    setBusy(true);
    setMessage("");
    try{
      const response=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      if(response.status===401)setMessage(t("Sign in again to continue.","Войдите ещё раз, чтобы продолжить."));
      else if(response.status===429)setMessage(t("Too many attempts. Please try again later.","Слишком много попыток. Повторите позже."));
      else if(!operator&&response.status===400)setMessage(t("Use the email you signed in with.","Укажите почту, с которой вы вошли в кабинет."));
      else if(operator&&[400,409].includes(response.status))setMessage(t("Check the order number and buyer email.","Сверьте номер заказа и почту покупателя."));
      else if(!response.ok)throw Error();
      else if(operator){
        form.reset();
        setMessage(t("Access confirmed.","Доступ подтверждён."));
      }else{
        const result=await response.json();
        if(!result.reference||!result.preview)throw Error();
        setReference(result.reference);
      }
    }catch{
      setMessage(t("Could not check the order. Refresh the page and try again.","Не удалось проверить заказ. Обновите страницу и повторите попытку."));
    }finally{setBusy(false)}
  }
  if(reference)return <div className="mt-example" role="status">
    <strong>{t("Sample email · Optima Bank","Образец письма · Оптима Банк")}</strong>
    <p>{t("Order","Заказ")} <b>{reference}</b> · {amount}</p>
    <p>{t("Your order is waiting for Emil’s confirmation. Bank details are hidden in this preview.","Заказ ожидает подтверждения Эмиля. В предпросмотре банковские реквизиты скрыты.")}</p>
    <button type="button" onClick={()=>location.reload()}>{t("Check access","Проверить доступ")}</button>
  </div>;
  return <form className="mt-transfer" onSubmit={submit} method="post">
    <label>{operator?t("Buyer email","Почта покупателя"):t("Your verified email","Почта, с которой вы вошли")}
      <input name="email" type="email" required maxLength={254} autoComplete={operator?"off":"email"} placeholder="name@example.com"/>
    </label>
    {operator&&<>
      <label>{t("Order number","Номер заказа")}<input name="reference" autoComplete="off" required pattern="[Kk][Mm]-[0-9A-Fa-f]{16}" maxLength={19} placeholder="KM-…"/></label>
      <label className="mt-checked"><input name="checked" type="checkbox" required/>{t("I verified the reference and receipt of ","Я сверил номер заказа и поступление ")+amount}</label>
    </>}
    <button className="mt-primary" type="submit" disabled={busy}>{busy?"…":operator?t("Confirm access","Открыть доступ"):t("Request bank details · Demo","Получить реквизиты · Демо")}</button>
    {message&&<p role="status">{message}</p>}
  </form>;
}
