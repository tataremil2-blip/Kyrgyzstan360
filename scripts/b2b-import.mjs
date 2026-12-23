// One-time extraction of the 2027 Partners Desk snapshot. Run locally with Node 24.
// node scripts/b2b-import.mjs <input.sqlite> <new-private-output.json>
import { DatabaseSync } from "node:sqlite";
import { realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, join, sep } from "node:path";

const markets = new Set(["FR", "IT", "DE", "UK", "ES", "CH", "NL", "PL"]);
const initial = "Не связывались";
const firstStages = new Set(["Отправлено", "Автоответ"]);

function check(valid, field) {
  if (!valid) throw new Error(`Invalid B2B snapshot (${field})`);
}

function webAddress(value) {
  check(typeof value === "string" && /^https:\/\//i.test(value) &&
    !/[\u0000-\u0020\\]/.test(value) && URL.canParse(value), "link");
  const url = new URL(value);
  check(url.hostname.includes(".") && !url.username && !url.password, "host");
  return url;
}

function validDay(day) {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(Date.parse(day)) &&
    new Date(day).toISOString().slice(0, 10) === day;
}

export function readPartners(db) {
  // EXISTS keeps the initial failed address and the successful retry on a single card.
  const rows = db.prepare(`
    SELECT id, name, market, website, itinerary_url AS productUrl, contact_url AS contactUrl,
      email, channel AS contactType, priority, reason AS fit, proposal AS pitch, notes,
      status AS stage, coalesce(comments, '') AS note, coalesce(followup, '') AS remindOn,
      EXISTS(SELECT 1 FROM mail_log m WHERE m.contact_id = c.id) AS firstRound
    FROM contacts c WHERE category = 'agency'
    ORDER BY firstRound DESC, c.rowid LIMIT 301
  `).all();
  check(rows.length === 300 && rows.filter(r => r.firstRound).length === 8, "size");
  const ids = new Set(), names = new Set(), emails = new Set(), hosts = new Set();
  function unique(keys, value, field) {
    const key = value.normalize("NFC").trim().toLowerCase();
    check(key && !keys.has(key), field);
    keys.add(key);
  }
  return rows.map(({ firstRound, ...row }) => {
    check(Object.values(row).every(value => typeof value === "string"), "field type");
    check(markets.has(row.market) && row.id.startsWith(row.market + "-") &&
      /^[A-Z]{2}-[a-z0-9-]+$/.test(row.id) && /^[ABC]$/.test(row.priority), "identity");
    unique(ids, row.id, "id");
    unique(names, row.name, "name");
    unique(hosts, webAddress(row.website).hostname.replace(/^www\./, ""), "domain");
    webAddress(row.productUrl);
    webAddress(row.contactUrl);
    row.email = row.email.trim().toLowerCase();
    if (row.email) {
      check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email), "email");
      unique(emails, row.email, "email");
    }
    check(firstRound ? firstStages.has(row.stage) : row.stage === initial, "stage");
    check(!row.remindOn || validDay(row.remindOn), "date");
    if (!row.remindOn && firstRound) row.remindOn = "2027-01-11";
    return { ...row, revision: 0, firstRound: Boolean(firstRound), messages: [] };
  });
}

export function exportPartners(source, destination) {
  const directory = realpathSync(dirname(destination));
  check(!directory.toLowerCase().split(sep).includes("public") &&
    destination.endsWith(".json"), "private output path");
  const db = new DatabaseSync(realpathSync(source), { readOnly: true });
  try {
    db.exec("PRAGMA trusted_schema=OFF");
    const partners = readPartners(db);
    writeFileSync(join(directory, basename(destination)), JSON.stringify(partners), {
      encoding: "utf8", flag: "wx", mode: 0o600,
    });
    return { total: partners.length, email: partners.filter(r => r.email).length,
      reminders: partners.filter(r => r.remindOn).length };
  } finally {
    db.close();
  }
}

if (import.meta.main) {
  try {
    if (process.argv.length !== 4) throw new Error("Expected input SQLite and output JSON paths");
    console.log(JSON.stringify(exportPartners(process.argv[2], process.argv[3])));
  } catch (error) {
    // Avoid printing local paths, URLs or contact details.
    console.error(error.message.startsWith("Invalid B2B snapshot") ? error.message :
      "Extraction failed. Check the SQLite source and choose a new private JSON path.");
    process.exitCode = 1;
  }
}
