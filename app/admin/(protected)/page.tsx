import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { database } from "@/lib/travel-requests/database";
import { formatCountries, statuses } from "@/lib/travel-requests/validation";

const stages = statuses.slice(0, 12);
const outcomes = statuses.slice(12);
const bishkek = "Asia/Bishkek";

const limit = 25;
function value(input: string | string[] | undefined) { return typeof input === "string" ? input : ""; }
function statusLabel(status: string) { return status.replaceAll("_", " "); }

export default async function Dashboard({ searchParams }: PageProps<"/admin">) {
  await requireStaff();
  const db = database();
  const params = await searchParams;
  const search = value(params.q).trim().slice(0, 80);
  const status = value(params.status);
  const now = new Date();
  const today = new Intl.DateTimeFormat("sv-SE", { timeZone: bishkek }).format(now);
  const due = value(params.due);
  const sort = value(params.sort);
  const page = Math.min(10000, Math.max(1, parseInt(value(params.page), 10) || 1));
  let query = db.from("travel_requests")
    .select("id,reference_number,customer_name,details,next_contact,countries,start_date,end_date,preferred_period,adults,children,budget,status,created_at,manager_id", { count: "exact" });
  if (search) {
    const escaped = search.replace(/[\\%_"]/g, (char) => "\\" + char);
    query = query.or(["reference_number", "customer_name", "customer_email", "details->>reference", "details->>phone", "details->>telegram"]
      .map((field) => field + '.ilike."%' + escaped + '%"').join(","));
  }
  if (statuses.some((item) => item === status)) query = query.eq("status", status);
  if (due === "overdue") query = query.lt("next_contact", today);
  if (due === "today") query = query.eq("next_contact", today);
  const [requests, managers, summary] = await Promise.all([
    query.order(sort === "budget" ? "budget" : "created_at", { ascending: sort === "oldest" })
      .order("id").range((page - 1) * limit, page * limit - 1),
    db.from("staff_members").select("user_id,display_name"),
    db.rpc("crm_summary"),
  ]);
  if (requests.error || managers.error || summary.error || !summary.data) return <p role="alert">Unable to load requests. Please try again.</p>;
  const { stages: counts, checkedAt, overdue, pending, failed } = summary.data;
  const total = statuses.reduce((sum, key) => sum + Number(counts?.[key] ?? 0), 0);
  const stale = !checkedAt || now.getTime() - Date.parse(checkedAt) > 15 * 60 * 1000;
  const stageLinks = (items: readonly string[]) => items.map(key =>
    <Link key={key} href={"/admin?status=" + key} aria-current={key === status ? "page" : undefined}>
      <span>{statusLabel(key)}</span><strong>{counts?.[key] ?? 0}</strong>
    </Link>);
  const names = new Map(managers.data.map((manager) => [manager.user_id, manager.display_name]));
  const pages = Math.max(1, Math.ceil((requests.count ?? 0) / limit));
  const href = (number: number) => "/admin?" + new URLSearchParams({ q: search, status, sort, due, page: String(number) });
  return <>
    <h1>Travel requests</h1>
    <aside className="crm-monitor" aria-label="CRM health">
      <span className={stale ? "crm-warn" : ""}>Last database check · {checkedAt ? new Date(checkedAt).toLocaleString("en-GB", {timeZone: bishkek}) + " Bishkek" : "Awaiting first check"}{stale && checkedAt ? " · Delayed" : ""}</span>
      <span>Email &amp; Telegram · {pending} pending · <b className={failed ? "crm-warn" : ""}>{failed} failed</b></span>
    </aside>
    <div className="crm-overview"><h2>Sales pipeline</h2><Link href="/admin">All requests · {total}</Link>
      <Link className={overdue ? "crm-warn" : ""} href="/admin?due=overdue">Overdue · {overdue}</Link></div>
    <nav className="crm-pipeline" aria-label="Pipeline stages">{stageLinks(stages)}</nav>
    <nav className="crm-outcomes" aria-label="Other statuses">{stageLinks(outcomes)}</nav>
    <form key={href(1)} className="crm-filters">
      <label>Search<input name="q" defaultValue={search} placeholder="ID, name, email or contact" maxLength={80} /></label>
      <label>Status<select name="status" defaultValue={status}>
        <option value="">All statuses</option>{statuses.map((item) => <option key={item} value={item}>{statusLabel(item)}</option>)}
      </select></label>
      <label>Next contact<select name="due" defaultValue={due}>
        <option value="">All dates</option><option value="today">Today</option><option value="overdue">Overdue</option>
      </select></label>
      <label>Sort<select name="sort" defaultValue={sort}>
        <option value="">Newest first</option><option value="oldest">Oldest first</option><option value="budget">Highest budget</option>
      </select></label><button>Apply</button>
    </form>
    <div className="crm-table" tabIndex={0} role="region" aria-label="Travel requests table"><table>
      <thead><tr>{["Request ID","Client","Status","Next contact","Trip / countries","Dates","Travelers","Budget","Created At","Assigned Manager"].map((label) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{requests.data.map((trip) => <tr key={trip.id}>
        <td><Link href={"/admin/requests/" + trip.id}>{trip.reference_number}</Link></td>
        <td>{trip.customer_name}</td><td className="crm-status">{statusLabel(trip.status)}</td>
        <td className={trip.next_contact && trip.next_contact < today ? "crm-warn" : ""}>{trip.next_contact || "—"}</td>
        <td className="crm-tour">{trip.details?.trip || formatCountries(trip.countries ?? [])}</td>
        <td>{trip.start_date ? trip.start_date + " – " + trip.end_date : trip.preferred_period || "Not specified"}</td>
        <td>{trip.adults ?? "Not specified"}</td><td>{trip.budget === null ? "Not specified" : "$" + trip.budget}</td>
        <td>{new Date(trip.created_at).toISOString().slice(0, 10)}</td><td>{names.get(trip.manager_id) ?? "Unassigned"}</td>
      </tr>)}</tbody>
    </table></div>
    {!requests.data.length && <p>No requests found.</p>}
    <nav className="crm-pages" aria-label="Request list pages">
      {page > 1 && <Link href={href(Math.min(page - 1, pages))}>Previous</Link>}
      <span>Page {page} of {pages}</span>
      {page < pages && <Link href={href(page + 1)}>Next</Link>}
    </nav>
  </>;
}
