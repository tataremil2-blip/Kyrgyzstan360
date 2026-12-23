// Only Gmail search metadata is accepted. No OAuth credentials or mail sending.
import { readFileSync } from "node:fs";

const owner = "tataremil2@gmail.com";
const sharewoodOld = "partnership@sharewood.io";
const addressPattern = /[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
const gmailId = /^[0-9a-f]{8,32}$/i;
const mailbox = /^([a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,})$/i;

function contacts(seed) {
  const result = new Map();
  for (const p of seed) {
    if (!p.email) continue;
    const email = p.email.trim().toLowerCase();
    if (!mailbox.test(email) || result.has(email) || email === owner) throw Error("Invalid address");
    result.set(email, p.id);
    if (p.id === "IT-sharewood" && email === "adventure@sharewood.io") {
      result.set(sharewoodOld, p.id);
    }
    if (p.id === "ZA-4x4things" && email === "admin@4x4things.co.za") {
      result.set("admin@4x4things.com", p.id);
    }
  }
  return result;
}

export function gmailQueries(seed, after = Date.parse("2026-12-23T00:00:00Z") / 1000) {
  if (!Number.isSafeInteger(after) || after <= 0) throw Error("Invalid date");
  const all = contacts(seed);
  const addresses = [...all.keys()];
  const queries = [];
  const range = `after:${after - 1} -in:spam -in:trash -in:drafts`;
  for (let start = 0; start < addresses.length; start += 17) {
    const terms = addresses.slice(start, start + 17).map(a => `from:${a} to:${a}`);
    queries.push(`${range} {from:${owner} to:${owner}} {${terms.join(" ")}}`);
  }
  const active = new Set(seed.filter(p => p.firstRound || p.contacted || p.messages?.length).map(p => p.id));
  const targets = addresses.filter(a => active.has(all.get(a))).map(a => `"${a}"`);
  queries.push(`${range} to:${owner} {from:mailer-daemon from:postmaster} {"Kyrgyzstan360" ${targets.join(" ")}}`);
  return queries;
}

// Gmail can return "Display name <address>" or "Display name address".
function address(value) {
  if (typeof value !== "string") return "";
  const text = value.trim();
  const repeated = text.match(/^"([^"\s]+@[^"\s]+)"\s+<?\1>?$/i);
  if (repeated && mailbox.test(repeated[1])) return repeated[1].toLowerCase();
  if (text.split("@").length !== 2) return "";
  const candidate = text.match(/<([^<>]+)>$/)?.[1] ?? text.split(/\s+/).at(-1);
  return mailbox.test(candidate) ? candidate.toLowerCase() : "";
}

function clean(text, max) {
  return typeof text === "string"
    ? text.replace(/[\p{Cc}\p{Cf}\s]+/gu, " ").trim().slice(0, max).replace(/[\ud800-\udbff]$/, "")
    : "";
}

const autoSubject = /automatic (?:reply|response)|auto[- ]?(?:reply|response)|out of (?:the )?office|messaggio ricevuto|richiesta ricevuta|risposta automatica|réponse automatique|accusé de réception|automatische antwort|abwesenheitsnotiz|ihre nachricht ist bei uns eingegangen|eingangsbestätigung|автоответ|respuesta automática|automatisch antwoord|automatyczna odpowiedź/iu;
const autoBody = /^(?:this is an? auto(?:matic|mated) (?:reply|response)|ceci est une réponse automatique|dies ist eine automatische antwort|questo è un messaggio automatico)/iu;
function inboundKind(subject, snippet) {
  // A personal reply may retain the preceding automatic acknowledgement subject.
  const reply = /^(?:re|aw|sv|r|rép|ответ|odp):/iu.test(subject);
  return (!reply && autoSubject.test(subject)) || autoBody.test(snippet) ||
    /^Thank you for reaching out to TDA Global Cycling! We would love to answer any questions/iu.test(snippet) ||
    /sono l['’]assistente (?:AI|virtuale) di WeRoad/iu.test(snippet) ? "auto" : "reply";
}

function normalise(email) {
  if (typeof email?.id !== "string" || !gmailId.test(email.id) ||
      !Array.isArray(email.labels) || !Array.isArray(email.to)) return null;
  const labels = email.labels.map(v => String(v).toUpperCase());
  if (labels.some(v => ["DRAFT", "DRAFTS", "SPAM", "TRASH"].includes(v))) return null;
  const from = address(email.from_);
  const to = email.to.map(address);
  const sent = labels.includes("SENT");
  if (!from || (sent ? from !== owner : (from === owner || !to.includes(owner)))) return null;
  const stamp = Date.parse(email.email_ts);
  if (!Number.isFinite(stamp)) return null;
  const id = email.id;
  const threadId = typeof email.thread_id === "string" && gmailId.test(email.thread_id) ? email.thread_id : id;
  const record = {
    id, threadId, at: new Date(stamp).toISOString(), subject: clean(email.subject, 240),
    snippet: clean(email.snippet, 300),
    url: `https://mail.google.com/mail/u/?authuser=${encodeURIComponent(owner)}#all/${id}`,
  };
  return { from, to, sent, record };
}

export function prepareMessages(seed, emails) {
  if (!Array.isArray(emails)) throw Error("Expected Gmail search results");
  const all = contacts(seed);
  const records = emails.map(normalise).filter(Boolean)
    .sort((a, b) => a.record.at.localeCompare(b.record.at));
  const messages = new Map();
  const threads = new Map();
  for (const { from, to, sent, record } of records) {
    if (messages.has(record.id)) continue;
    let contact = from;
    let kind = "sent";
    if (sent) {
      if (to.length !== 1 || !all.has(to[0])) continue;
      contact = to[0];
      const previous = threads.get(record.threadId);
      threads.set(record.threadId, previous === undefined || previous === contact ? contact : null);
    } else if (/^(?:mailer-daemon|postmaster)@/i.test(from)) {
      const failed = new Set((record.snippet.match(addressPattern) ?? [])
        .map(a => a.toLowerCase()).filter(a => all.has(a)));
      if (failed.size !== 1) continue;
      contact = [...failed][0];
      kind = "bounce";
    } else {
      kind = inboundKind(record.subject, record.snippet);
    }
    let partnerId = all.get(contact);
    const original = threads.get(record.threadId);
    // A team member may reply from another mailbox. Only accept the same organisation
    // in a known outgoing thread, never an arbitrary match on domain or subject.
    if (!partnerId && original && !sent &&
        !/^(?:gmail\.com|outlook\.com|hotmail\.com|yahoo\.com)$/i.test(original.split("@")[1]) &&
        contact.split("@")[1] === original.split("@")[1]) {
      partnerId = all.get(original);
    }
    if (partnerId) messages.set(record.id, { ...record, partnerId, kind, address: contact });
  }
  return [...messages.values()];
}

function readJSON(path) {
  return JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, ""));
}

if (import.meta.main) {
  try {
    const [command, arg, ...extra] = process.argv.slice(2);
    if (extra.length) throw Error("Invalid arguments");
    const seed = readJSON(process.env.B2B_SEED_FILE || new URL("../../.b2b-seed.json", import.meta.url));
    if (command === "queries") {
      console.log(JSON.stringify(gmailQueries(seed, arg ? Number(arg) : undefined)));
    } else if (command === "sync" && arg) {
      const { syncCall } = await import("./b2b-transport.mjs");
      const messages = prepareMessages(seed, readJSON(arg));
      console.log(JSON.stringify(await syncCall("sync", messages)));
    } else {
      throw Error("Invalid command");
    }
  } catch {
    console.error("B2B Gmail sync failed. Check the preview configuration and the input array.");
    process.exitCode = 1;
  }
}
