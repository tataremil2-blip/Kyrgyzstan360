"use client";
import {useState} from "react";

export default function BookDownload({ru,setup}:{ru:boolean;setup:boolean}){
  const [busy,setBusy]=useState(false);
  const [status,setStatus]=useState("");
  async function request(file?:File){
    setBusy(true);setStatus("");
    try{
      const res=await fetch("/api/travel-preview",{method:"POST",headers:{"Content-Type":file?"application/pdf":"application/json"},
        body:file??JSON.stringify({action:"book"})});
      if(!res.ok)throw Error();
      if(file){setStatus(ru?"Книга проверена и сохранена.":"Book verified and stored.");return}
      const blob=await res.blob();
      if(blob.type!=="application/pdf")throw Error();
      const a=document.createElement("a");
      a.href=URL.createObjectURL(blob);a.download="Kyrgyzstan360-Guidebook-2027-EN.pdf";a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      setStatus(ru?"Скачивание началось. Файл можно открыть без интернета.":"Download started. You can read the PDF offline.");
    }catch{setStatus(ru?"Книга пока недоступна. Проверьте вход и повторите попытку.":"The book is unavailable. Check your sign-in and try again.")}
    finally{setBusy(false)}
  }
  return <div>
    <button className="mt-primary" disabled={busy} onClick={()=>request()}>{busy?"…":ru?"Скачать гайдбук · PDF на английском":"Download guidebook · English PDF"}</button>
    {setup&&<label>{ru?"Загрузить исходный PDF 2027":"Upload the 2027 master PDF"}<input disabled={busy} type="file" accept="application/pdf" onChange={e=>{const f=e.target.files?.[0];if(f)void request(f)}}/></label>}
    <p role="status">{status}</p>
  </div>;
}
