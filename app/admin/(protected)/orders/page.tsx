import { guidePrice } from "@/lib/payments/guide.mjs";
import {requireStaff} from "@/lib/admin/auth";
import {database} from "@/lib/travel-requests/database";
import {available,bookFile,config,deliverBooks,digest,validBook} from "@/lib/payments/book";
import {revalidatePath} from "next/cache";
import {redirect} from "next/navigation";
import Link from "next/link";
import Checkout from "@/app/[lang]/guide-book/Checkout";
import "@/app/[lang]/plan-your-trip/trip-request.css";

const path="/admin/orders";
async function upload(data:FormData){
  "use server";
  await requireStaff();
  const file=data.get("book");
  if(!(file instanceof File)||file.size>700000)redirect(path+"?notice=file");
  const bytes=Buffer.from(await file.arrayBuffer());
  if(!validBook(bytes))redirect(path+"?notice=file");
  const {error}=await database().from("book_assets").insert({digest,body:bytes.toString("base64")});
  if(error&&error.code!=="23505")redirect(path+"?notice=error");
  revalidatePath(path);
  redirect(path);
}
async function manage(data:FormData){
  "use server";
  const staff=await requireStaff();
  const oid=String(data.get("id")),operation=String(data.get("operation"));
  if(!/^k360-[a-f0-9]{32}$/.test(oid)||!["resend","refund_recorded"].includes(operation)||data.get("check")!=="on")redirect(path+"?notice=error");
  const {error}=await database().rpc("manage_book",{oid,staff:staff.user_id,operation});
  if(error)redirect(path+"?notice=error");
  if(operation==="resend")await deliverBooks(oid);
  revalidatePath(path);
  redirect(path);
}
export default async function Orders({searchParams}:{searchParams:Promise<{notice?:string;p?:string}>}){
  await requireStaff();
  const {notice,p}=await searchParams;
  const page=Math.max(1,Math.min(100000,parseInt(p||"1")||1));
  const db=database();
  const {data,error,count}=await db.from("book_orders").select("id,state,email,mode,payment,created_at,paid_at,refunded_at,book_delivery(sent_at,attempts,expires_at,revision)",{count:"exact"}).order("created_at",{ascending:false}).range((page-1)*30,page*30-1);
  const file=await bookFile().then(()=>true).catch(()=>false);
  const enabled=await available(), test=config()?.mode==="test";
  return <main>
    <Link href="/admin">← CRM</Link><h1>Guidebook orders</h1>
    <div className="crm-metrics">
      <div>Guide 2027 · EN<br/><strong>{guidePrice()}</strong></div>
      <div>Private PDF<br/><strong>{file?"Verified · 72 pages":"Not verified"}</strong></div>
      <div>Freedom Pay<br/><strong>{enabled?"Live":test?"Staff test only":"Sales off"}</strong></div>
    </div>
    {notice&&<p role="alert">{notice==="file"?"File does not match the approved edition.":"Action failed. Check the order before retrying."}</p>}
    {!file&&<section className="crm-panel"><h2>Prepare private PDF</h2>
      <form action={upload}><label>Verified English edition · {guidePrice()}<input type="file" name="book" accept="application/pdf" required/></label>
      <button>Store private PDF</button></form></section>}
    <h2>Orders · {count??"—"}</h2>
    {error?<p role="alert">Orders unavailable.</p>:!data.length?<p>No orders yet.</p>:data.map(r=>{
      const delivery=Array.isArray(r.book_delivery)?r.book_delivery[0]:r.book_delivery;
      return <section className="crm-panel" key={r.id} style={{marginBottom:16,overflowWrap:"anywhere"}}>
        <strong>{r.mode} · {r.state} · {r.email}</strong>
        <p>{r.id} · Freedom Pay {r.payment||"—"} · {r.created_at}</p>
        {delivery&&<p>Delivery #{delivery.revision} · {delivery.sent_at?"Sent "+delivery.sent_at:delivery.attempts>=5?"Failed":"Pending"} · Expires {delivery.expires_at}</p>}
        {r.state==="paid"&&<>
          <details><summary>Replace delivery link</summary><form action={manage}>
            <input type="hidden" name="id" value={r.id}/><label><input type="checkbox" name="check" required/>Invalidate the old link and send a new one to this buyer</label>
            <button name="operation" value="resend">Send replacement</button>
          </form></details>
          <details><summary>Record completed refund</summary><form action={manage}>
            <input type="hidden" name="id" value={r.id}/><label><input type="checkbox" name="check" required/>I verified the full refund in Freedom Pay. Revoke access. This does not move money.</label>
            <button name="operation" value="refund_recorded">Record refund</button>
          </form></details>
        </>}
      </section>;
    })}
    <nav className="crm-pages">{page>1&&<Link href={path+"?p="+(page-1)}>Previous</Link>}{page*30<(count||0)&&<Link href={path+"?p="+(page+1)}>Next</Link>}</nav>
    <h2>{test?"Staff test · no paid PDF":"Checkout preview · disabled"}</h2>
    <p>Kyrgyzstan360 Travel Guide 2027 · 72 pages · English PDF</p>
    <div className="book-preview"><Checkout lang="ru" preview={!test} testEmail={test?process.env.TRIP_REQUEST_OPERATOR_EMAIL:undefined}/></div>
  </main>;
}
