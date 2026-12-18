import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { database } from "@/lib/travel-requests/database";

const groups = { all:"All readers", active:"Confirmed", pending:"Awaiting confirmation", guide_only:"PDF only", unsubscribed:"Unsubscribed" };
const labels=["PDF only","Confirmation","1 · Guide","2 · Story","3 · Guidebook","4 · Tour"];
function date(value:string|null){
  return value ? new Date(value).toLocaleString("en-GB",{timeZone:"Asia/Bishkek",dateStyle:"short",timeStyle:"short"}) : "—";
}
type Mail={step:number;due:string|null;sent_at:string|null;attempts:number;cancelled:boolean};

export default async function Subscribers({searchParams}:{searchParams:Promise<{status?:string;p?:string}>}){
  await requireStaff();
  const params=await searchParams;
  const filter=Object.keys(groups).find(key=>key===params.status)||"all";
  const page=Math.max(1,Math.min(100000,parseInt(params.p||"1")||1));
  const db=database();
  const counts=await Promise.all(Object.keys(groups).map(key=>{
    const q=db.from("guide_subscribers").select("id",{count:"exact",head:true});
    return key==="all"?q:q.eq("status",key);
  }));
  let query=db.from("guide_subscribers").select("email,locale,status,source_page,created_at,requested_at,confirmed_at,unsubscribed_at,guide_mail(step,due,sent_at,attempts,cancelled)",{count:"exact"});
  if(filter!=="all")query=query.eq("status",filter);
  const {data,error,count}=await query.order("created_at",{ascending:false}).order("created_at",{referencedTable:"guide_mail",ascending:false}).limit(10,{referencedTable:"guide_mail"}).range((page-1)*40,page*40-1);
  if(error||counts.some(c=>c.error))return <main role="alert">Subscribers unavailable. Try again later.</main>;
  const href=(p:number)=>"/admin/subscribers?status="+filter+"&p="+p;
  return <main>
    <Link href="/admin">← Travel requests</Link>
    <h1>Mini-guide subscribers</h1>
    <div className="crm-metrics">{Object.entries(groups).map(([key,label],i)=>
      <div key={key}><Link href={"/admin/subscribers?status="+key} aria-current={filter===key?"page":undefined}>{label} · {counts[i].count}</Link></div>)}</div>
    <p>Only confirmed readers receive the series. Times are shown in Bishkek time. Sent means accepted by the email provider.</p>
    <div className="crm-table"><table><thead><tr>{["Reader","Status","Source","Created","Confirmed","Unsubscribed","Recent mail"].map(h=><th key={h}>{h}</th>)}</tr></thead>
    <tbody>{data.map(row=><tr key={row.email}>
      <td>{row.email} · {row.locale}</td><td>{groups[row.status as keyof typeof groups]}
        {row.status==="pending" ? " · expires "+date(new Date(Date.parse(row.requested_at)+172800000).toISOString()):""}</td>
      <td>{row.source_page||"—"}</td><td>{date(row.created_at)}</td><td>{date(row.confirmed_at)}</td><td>{date(row.unsubscribed_at)}</td>
      <td>{row.guide_mail.map((m:Mail,i:number)=><div key={i}>{labels[m.step+1]} · {m.sent_at?"Sent "+date(m.sent_at):m.cancelled?"Cancelled":m.attempts>=5?"Failed":"Next "+date(m.due)}</div>)}</td>
    </tr>)}</tbody></table></div>
    {!data.length&&<p>No readers in this group.</p>}
    <nav className="crm-pages">{page>1&&<Link href={href(page-1)}>Previous</Link>}{page*40<(count||0)&&<Link href={href(page+1)}>Next</Link>}</nav>
  </main>;
}
