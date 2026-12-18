import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { database } from "@/lib/travel-requests/database";

type Row = {kind:"subscribers"|"requests";src:string;medium:string;campaign:string;total:number;leads:number;deposits:number;paid:number};
function rate(part:number,total:number) {
  return total ? (100*part/total).toLocaleString("en-GB",{maximumFractionDigits:2})+"%" : "—";
}
function summary(rows:Row[]){
  return rows.reduce((a,r)=>({total:a.total+r.total,leads:a.leads+r.leads,deposits:a.deposits+r.deposits,paid:a.paid+r.paid}),{total:0,leads:0,deposits:0,paid:0});
}
function Breakdown({rows,people}:{rows:Row[];people:boolean}){
  const sum=summary(rows);
  const columns=["Source","Medium","Campaign",people?"Subscribers":"Requests",people?"Inquired":"With email","Deposit","Paid","Paid %"];
  return <section>
    <h2>{people?"Subscribers by first source":"Travel requests by latest source"}</h2>
    <p>{people?"First confirmed in this period, including later unsubscribes. Each reader counts once.":"Requests received in this period, including guests who never subscribed. Each request counts once."}</p>
    <div className="crm-table"><table>
      <thead><tr>{columns.map(col=><th key={col}>{col}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}><th scope="row">{r.src}</th><td>{r.medium}</td><td>{r.campaign}</td>
        <td>{r.total}</td><td>{r.leads}</td><td>{r.deposits}</td><td>{r.paid}</td><td>{rate(r.paid,r.total)}</td></tr>)}
        {!rows.length&&<tr><td colSpan={8}>No eligible records in this period.</td></tr>}</tbody>
      <tfoot><tr><th colSpan={3}>Total</th><td>{sum.total}</td><td>{sum.leads}</td><td>{sum.deposits}</td><td>{sum.paid}</td><td>{rate(sum.paid,sum.total)}</td></tr></tfoot>
    </table></div>
  </section>;
}

export default async function Conversions({searchParams}:{searchParams:Promise<{days?:string}>}){
  await requireStaff();
  const selected=(await searchParams).days;
  const ranges=["7","30","90","365","all"];
  const range=ranges.find(r=>r===selected)||"30";
  const {data,error}=await database().rpc("k360_conversions",{days:range==="all"?0:Number(range)});
  if(error || !Array.isArray(data))return <main role="alert">Conversion report unavailable. Try again later.</main>;
  const readers=(data as Row[]).filter(r=>r.kind==="subscribers");
  const requests=(data as Row[]).filter(r=>r.kind==="requests");
  const total=summary(readers);
  const cards=[["Confirmed subscribers",total.total],["Inquired",total.leads],["Deposit recorded",total.deposits],["Fully paid",total.paid],["Subscriber → paid",rate(total.paid,total.total)]];
  return <main>
    <Link href="/admin">← Travel requests</Link>
    <h1>Conversions</h1>
    <nav className="crm-pages" style={{flexWrap:"wrap"}}>{ranges.map(r=><Link key={r} aria-current={r===range?"page":undefined} style={{fontWeight:r===range?700:400}} href={"/admin/conversions?days="+r}>{r==="all"?"All time":r+" days"}</Link>)}</nav>
    <p>Through today · Bishkek time · Excludes the operator address and test request K360-000001.</p>
    <div className="crm-metrics">{cards.map(([title,value])=><div key={title}>{title}<strong style={{display:"block",fontSize:"1.8rem"}}>{value}</strong></div>)}</div>
    <p>Subscriber → inquiry <b>{rate(total.leads,total.total)}</b> · Inquiry → paid among subscribers <b>{rate(total.paid,total.leads)}</b></p>
    <Breakdown rows={readers} people/>
    <Breakdown rows={requests} people={false}/>
    <section className="crm-panel" style={{marginTop:24}}><h2>How to read this report</h2>
    <p>We match the same email on a request made after confirmation. Phone-only inquiries and different addresses cannot be matched. Sources refer to the first or latest recognised visit in the tab session. Unknown means no attribution was stored. Unattributed means no recognised source was found.</p>
    <p>Deposit and Paid count recorded CRM stages, including past stages. They can overlap. Mark a fully paid trip as Paid before moving to Completed. These are milestones, not bank receipts or net revenue.</p>
    <a href="https://analytics.google.com/analytics/web/#/a416976808p565189912/reports/intelligenthome" target="_blank" rel="noreferrer">Open Google Analytics ↗</a></section>
  </main>;
}
