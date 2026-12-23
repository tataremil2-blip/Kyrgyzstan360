import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { exportPartners, readPartners } from "../scripts/b2b-import.mjs";

function fixture(filename = ":memory:") {
  const db = new DatabaseSync(filename);
  db.exec(`
    CREATE TABLE contacts (id, name, market, website, itinerary_url, contact_url, email, channel,
      priority, reason, proposal, notes, status, comments, followup, category);
    CREATE TABLE mail_log (contact_id, gmail_url);
    WITH RECURSIVE ids(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM ids WHERE n<308)
    INSERT INTO contacts
      SELECT 'FR-a'||n, 'Agency '||n, 'FR', 'https://www.travel'||n||'.invalid',
        'https://example.invalid/product', 'https://example.invalid/contact',
        CASE WHEN n<=272 THEN 'TEAM@travel'||n||'.invalid' ELSE '' END,
        'Contact', 'B', 'Interest', 'Offer', 'Notes',
        CASE WHEN n<=3 THEN 'Автоответ' WHEN n<=8 THEN 'Отправлено' ELSE 'Не связывались' END,
        NULL, NULL, CASE WHEN n<=300 THEN 'agency' ELSE 'external' END FROM ids;
    INSERT INTO mail_log SELECT id,'private message' FROM contacts LIMIT 8;
    INSERT INTO mail_log VALUES ('FR-a1', 'retry');
    UPDATE contacts SET comments='Owner note', followup='2027-01-19' WHERE id='FR-a1';
  `);
  return db;
}

test("exports exactly the agencies once, preserves owner notes and dates, skips private mail", t => {
  const dir = mkdtempSync(join(tmpdir(), "b2b-test-"));
  const input = join(dir, "mock.sqlite"), output = join(dir, "private.json");
  t.after(() => {
    for (const file of [input, output]) if (existsSync(file)) unlinkSync(file);
    rmdirSync(dir);
  });
  fixture(input).close();
  assert.deepEqual(exportPartners(input, output), { total: 300, email: 272, reminders: 8 });
  const content = readFileSync(output, "utf8");
  assert.doesNotMatch(content, /private message|retry/);
  const records = JSON.parse(content);
  assert.equal(records[0].note, "Owner note");
  assert.equal(records[0].remindOn, "2027-01-19");
  assert.equal(records[0].email, "team@travel1.invalid");
  assert.equal(records[1].remindOn, "2027-01-11");
  assert.equal(records[8].remindOn, "");
  assert.equal(records.filter(p => p.firstRound).length, 8);
  assert.ok(records.every(p => p.revision === 0 && p.messages.length === 0));
  assert.throws(() => exportPartners(input, output), { code: "EEXIST" });
  assert.equal(readFileSync(output, "utf8"), content);
});

test("rejects incomplete, duplicate and invalid snapshots", t => {
  const db = fixture();
  t.after(() => db.close());
  for (const [field, value] of [
    ["email", "team@TRAVEL1.invalid"], ["website", "https://travel1.invalid/other"],
    ["name", " Agency 1 "], ["contact_url", "javascript:void(0)"],
    ["itinerary_url", "https://password@example.invalid/"], ["followup", "2027-02-29"],
    ["status", "Автоответ"], ["category", "external"],
  ]) {
    db.exec("SAVEPOINT changed");
    db.prepare(`UPDATE contacts SET ${field}=? WHERE id='FR-a300'`).run(value);
    assert.throws(() => readPartners(db), /Invalid B2B snapshot/, field);
    db.exec("ROLLBACK TO changed; RELEASE changed");
  }
});
