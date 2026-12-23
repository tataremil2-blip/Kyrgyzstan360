"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Contact, ContactDetail, ContactFilters, ContactList } from "@/lib/contacts/admin";

const sourceLabels: Record<string,string> = {
  kyrgyzmap: "KyrgyzMap", map: "KyrgyzMap", signup_requested: "Sign-in requested",
  signup_verified: "Registration confirmed", login: "Signed in", mini_guide: "Mini-guide",
  premium: "Premium", premium_request: "Premium request", premium_updated: "Premium updated",
  guide_order: "Guidebook order", guide_waitlist: "Guidebook waitlist", guide_paid: "Guidebook purchased",
  guide_refund: "Guidebook refunded", travel_request: "Trip enquiry", newsletter: "Newsletter",
  marketing_opt_in: "Newsletter opt-in", marketing_pending: "Newsletter requested",
  unsubscribe: "Unsubscribed", unknown: "Unknown",
};
const permission = { opt_in: "Opted in", pending: "Pending", unknown: "No consent", unsubscribed: "Unsubscribed" };
const premium = { active: "Active", trial: "Trial", none: "None", expired: "Expired" };
const metrics = [
  ["confirmed", "Confirmed registrations"], ["mini_guide", "Mini-guide requests"], ["travel_request", "Trip enquiries"],
  ["guide_paid", "Guidebook purchases"], ["premium_active", "Paid Premium"], ["premium_trial", "Trials"],
  ["premium_expired", "Expired Premium"], ["marketing_opt_in", "Newsletter opt-ins"],
] as const;

const dateTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Bishkek", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
});
function datetime(value: string | null) {
  return value && Number.isFinite(Date.parse(value)) ? dateTime.format(new Date(value)) : "—";
}
function label(key: string | null) {
  if (!key) return "—";
  return Object.hasOwn(sourceLabels, key) ? sourceLabels[key] : key.replaceAll("_", " ");
}
function Options({ values }: { values: Record<string,string> }) {
  return <>{Object.entries(values).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</>;
}
function attribution(data: Contact["first_attribution"]) {
  if (!data) return "";
  const initial = [data.first_source, data.first_medium, data.first_campaign].filter(Boolean).join(" / ");
  const current = [data.utm_source, data.utm_medium, data.utm_campaign].filter(Boolean).join(" / ");
  return [data.page, data.referrer, initial && "First touch " + initial, current && "UTM " + current].filter(Boolean).join(" · ");
}
function Newsletter({row}: {row:Contact}) {
  const status = row.suppressed ? "unsubscribed" : row.marketing_status;
  return <span className={"ct-state ct-" + status}>{permission[status] || "No consent"}</span>;
}
type Mutation = "delete" | "unsubscribe";
type CardProps = {
  contact: ContactDetail; owner: boolean; busy: boolean; error: string;
  onClose: () => void; onChange: (action: Mutation) => void;
};

function Card({ contact: c, owner, busy, error, onClose, onChange }: CardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [confirm, setConfirm] = useState<Mutation | null>(null);
  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => { element.close(); };
  }, []);
  return <dialog className="ct-card" ref={dialog} aria-labelledby="contact-title"
    onCancel={e => { e.preventDefault(); if (!busy) onClose(); }}>
    <header><div><small>Contact details</small><h2 id="contact-title">{c.name || c.email}</h2></div>
      <button type="button" disabled={busy} onClick={onClose}>Close</button></header>
    <div className="ct-card-content">
      <dl>{[
        ["Email", c.email], ["Email verified", c.verified_at ? datetime(c.verified_at) : "Not verified"],
        ["Language", c.locale?.toUpperCase()], ["Country", c.country], ["Contact ID", c.contact_id],
        ["User ID", c.user_id], ["Registration source", label(c.registration_source)],
        ["Registered", c.registered_at && datetime(c.registered_at)],
        ["Created", datetime(c.created_at)], ["Last seen", datetime(c.last_seen)], ["Last event", datetime(c.last_event_at)],
        ["First source", label(c.first_source)], ["First attribution", attribution(c.first_attribution)],
        ["Last source", label(c.last_source)], ["Last attribution", attribution(c.last_attribution)],
        ["Premium", [premium[c.premium_status], c.premium_until && datetime(c.premium_until)].filter(Boolean).join(" · ")],
        ["Newsletter", c.suppressed ? "Suppressed" : permission[c.marketing_status]],
        ["Last unsubscribe", c.unsubscribed_at && datetime(c.unsubscribed_at)],
        ["Consent", [c.consent_version, c.consent_source, c.consent_at && datetime(c.consent_at)].filter(Boolean).join(" · ")],
        ["Mini-guide series", [permission[c.guide_status], c.guide_consent_version, c.guide_consent_at && datetime(c.guide_consent_at)].filter(Boolean).join(" · ")],
        ["Flags", [c.is_test && "Test", c.suspect && "Review needed"].filter(Boolean).join(" · ")],
      ].map(([key, value]) => value ? <div key={key}><dt>{key}</dt><dd>{value}</dd></div> : null)}</dl>
      <h3>Contact history</h3>
      <ol>{c.events.map((e, i) => <li key={i}>
        <strong>{label(e.kind)}</strong> · {datetime(e.occurred_at)}
        <p>{[label(e.source), e.locale?.toUpperCase(), e.consent_version, attribution(e.attribution)].filter(Boolean).join(" · ")}</p>
        {e.request_id && <a href={"/admin/requests/" + encodeURIComponent(e.request_id)}>View trip enquiry</a>}
        {e.order_id && <p>Order · {e.order_id}</p>}
      </li>)}</ol>
      {owner && <div className="ct-actions">
        {error && <p role="alert">{error}</p>}
        {confirm ? <>
          <p>{confirm === "delete"
            ? "Delete this contact and its registry history? This cannot be undone. Suppression and separate source records are retained."
            : "Stop marketing emails for this address and keep the suppression record?"}</p>
          <button disabled={busy} onClick={() => setConfirm(null)}>Cancel</button>
          <button className="ct-danger" disabled={busy} onClick={() => onChange(confirm)}>
            {confirm === "delete" ? "Confirm deletion" : "Confirm unsubscribe"}</button>
        </> : <>
          <p>Inactive contacts without a purchase or marketing permission are removed after 12 months.</p>
          {!c.suppressed && <button disabled={busy} onClick={() => setConfirm("unsubscribe")}>Unsubscribe</button>}
          <button className="ct-danger" disabled={busy} onClick={() => setConfirm("delete")}>Delete contact</button>
        </>}
      </div>}
    </div>
  </dialog>;
}

async function request(body: object, endpoint = "data", signal?: AbortSignal) {
  const result = await fetch("/admin/contacts/" + endpoint, {
    method: "POST", cache: "no-store", credentials: "same-origin", redirect: "error", signal,
    headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  if (!result.ok) throw result.status;
  return result;
}
async function readList(filters: ContactFilters, page: number, signal?: AbortSignal): Promise<ContactList> {
  const result = await request({ action: "list", filters, page }, "data", signal);
  return result.json();
}
function errorText(code: unknown) {
  if (code === 401 || code === 403) return "Staff access required. Sign in again or check your permissions.";
  if (code === 400) return "Check the filters and date range.";
  if (code === 409) return "No file downloaded. Check the segment or narrow the date range to at most 10,000 contacts.";
  if (code === 404) return "This contact is no longer available.";
  return "Contacts unavailable. Try again later.";
}

const defaults = { test: "no" };
export default function Contacts({ initial }: { initial?: ContactList }) {
  const [list, setList] = useState(initial);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<ContactFilters>(defaults);
  const [dirty, setDirty] = useState(false);
  const [detail, setDetail] = useState<ContactDetail>();
  const [busy, setBusy] = useState(!initial);
  const [error, setError] = useState("");
  const marketing = filters.segment === "marketing";
  const form = useRef<HTMLFormElement>(null);

  function fail(code: unknown) {
    if (code === 401 || code === 403) {
      setList(undefined);
      setDetail(undefined);
    }
    setError(errorText(code));
  }

  async function load(filters: ContactFilters, page: number, afterMutation = false) {
    setBusy(true);
    setError("");
    try {
      const next = await readList(filters, page);
      setList(next);
      setFilters(filters);
      setPage(page);
      setDirty(false);
    } catch (code) {
      if (afterMutation) setList(undefined);
      fail(code);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    if (initial) return;
    const controller = new AbortController();
    const { signal } = controller;
    void readList(defaults, 1, signal).then(next => {
      if (!signal.aborted) setList(next);
    }).catch(code => {
      if (!signal.aborted) setError(errorText(code));
    }).finally(() => {
      if (!signal.aborted) setBusy(false);
    });
    return () => controller.abort();
  }, [initial]);

  async function operate(action: "detail" | "export" | Mutation, id?: string) {
    setBusy(true);
    setError("");
    try {
      if (action === "export") {
        const response = await request({ action, filters }, "export");
        const url = URL.createObjectURL(await response.blob());
        const a = document.createElement("a");
        a.href = url;
        a.download = marketing ? "k360-newsletter.csv" : "k360-contacts.csv";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } else if (action === "detail") {
        setDetail(await (await request({ action, id })).json());
      } else {
        await request({ action, id, confirm: action + ":" + id });
        setDetail(undefined);
        await load(filters, 1, true);
      }
    } catch (code) {
      fail(code);
    } finally {
      setBusy(false);
    }
  }

  function apply(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = Object.fromEntries(new FormData(e.currentTarget)) as ContactFilters;
    if (marketing) next.segment = "marketing";
    void load(next, 1);
  }

  function clear(segment = false) {
    form.current?.reset();
    setDirty(true);
    void load(segment ? { ...defaults, segment: "marketing" } : defaults, 1);
  }

  return <section className="ct" aria-busy={busy}>
    <header className="ct-heading">
      <div><small>KyrgyzMap users &amp; leads</small><h1>Contacts</h1></div>
      {list && <div className="ct-controls">
        <div className="ct-switch">
          <button disabled={busy} aria-pressed={!marketing} onClick={() => clear()}>All contacts</button>
          <button disabled={busy} aria-pressed={marketing} onClick={() => clear(true)}>Newsletter opt-ins</button>
        </div>
        {list.owner && <button disabled={busy || dirty || !list.total} onClick={() => operate("export")}>
          {marketing ? "Export newsletter CSV" : "Export CSV"} ↓</button>}
      </div>}
    </header>
    {!detail && error && <p role="alert">{error}</p>}
    {!list && (busy ? <p role="status">Loading contacts…</p> : <button onClick={() => clear()}>Retry</button>)}
    {list && <>
      <p className="ct-note">{marketing
        ? "Verified contacts with separate newsletter consent only. Unsubscribed, flagged and test addresses are excluded."
        : "A registration or a guide download does not give permission to send newsletters."}
        {list.owner && " CSV exports are logged."}</p>
      <div className="ct-metrics">{[
        ["Matching contacts", list.total], ["New today", list.counts.today],
        ["Yesterday", list.counts.yesterday], ["Last 7 days", list.counts.week], ["Last 30 days", list.counts.month],
      ].map(([title, value]) => <div key={title}><span>{title}</span><strong>{value}</strong></div>)}</div>
      <p className="ct-note">Days start at midnight in Bishkek (UTC+6). New contact counts use their own dates. The other totals follow the selected creation dates.</p>
      <div className="ct-breakdown">{metrics.map(([key, title]) => <div key={key}><span>{title}</span><strong>{list.counts[key]}</strong></div>)}</div>
      <form className="ct-filters" method="post" autoComplete="off" ref={form} onChange={() => setDirty(true)} onSubmit={apply}>
        <fieldset disabled={busy}>
          <label className="ct-query">Search<input name="q" type="search" maxLength={254} placeholder="Name or email" /></label>
          <label>Language<select name="locale"><option value="">All languages</option>
            {Array.from(new Set(["en","fr","it","ru",...list.locales])).map(l => <option key={l} value={l}>{l === "unknown" ? "Unknown" : l.toUpperCase()}</option>)}
          </select></label>
          <label>Source<select name="source"><option value="">All sources</option>
            {list.sources.map(s => <option key={s} value={s}>{label(s)}</option>)}
          </select></label>
          <label>Created from<input type="date" name="from" /></label>
          <label>Created through<input type="date" name="to" /></label>
          {!marketing && <label>Email<select name="verified"><option value="">Any status</option>
            <option value="yes">Verified</option><option value="no">Unverified</option></select></label>}
          <label>Premium<select name="premium"><option value="">All plans</option><Options values={premium} /></select></label>
          {!marketing && <>
            <label>Newsletter<select name="marketing"><option value="">Any permission</option><Options values={permission} /></select></label>
            <label>Test accounts<select name="test" defaultValue="no"><option value="no">Exclude tests</option>
              <option value="yes">Tests only</option><option value="all">Include tests</option></select></label>
          </>}
          <div className="ct-controls"><button type="submit">Apply</button><button type="button" className="ct-link" onClick={() => clear(marketing)}>Reset</button></div>
        </fieldset>
      </form>
      <div className="ct-results"><h2>{list.total} {list.total === 1 ? "contact" : "contacts"}</h2>
        {!marketing && <span>{list.counts.tests} test accounts in this period</span>}
        {dirty && <strong>Apply filters to update results</strong>}
        {busy && <span role="status">Working…</span>}
      </div>
      {list.rows.length ? <div className="crm-table"><table><thead><tr>
        {["Contact", "Language", "Latest source", "Email", "Premium", "Newsletter", "Created"].map(h => <th key={h}>{h}</th>)}
      </tr></thead><tbody>
        {list.rows.map(row => <tr key={row.contact_id}>
          <td><button className="ct-link" disabled={busy} onClick={() => operate("detail", row.contact_id)}>{row.name || row.email}</button>
            {row.name && <div className="ct-address">{row.email}</div>}
            {row.is_test && <span className="ct-state">Test</span>}{row.suspect && <span className="ct-state ct-pending">Review</span>}</td>
          <td>{row.locale === "unknown" ? "—" : row.locale?.toUpperCase()}</td><td>{label(row.last_source)}</td>
          <td>{row.verified_at ? "Verified" : "Unverified"}</td>
          <td><span className={"ct-state ct-" + row.premium_status}>{premium[row.premium_status]}</span></td>
          <td><Newsletter row={row}/></td><td>{datetime(row.created_at)}</td>
        </tr>)}
      </tbody></table></div> : <p>No contacts match these filters.</p>}
      {list.total > 40 && <nav className="crm-pages" aria-label="Contact pages">
        <button disabled={busy || dirty || page === 1} onClick={() => load(filters, page - 1)}>Previous</button>
        Page {page} of {Math.ceil(list.total / 40)}
        <button disabled={busy || dirty || page * 40 >= list.total} onClick={() => load(filters, page + 1)}>Next</button>
      </nav>}
      {detail && <Card contact={detail} owner={list.owner} busy={busy} error={error}
        onChange={action => operate(action, detail.contact_id)} onClose={() => { setDetail(undefined); setError(""); }} />}
    </>}
  </section>;
}
