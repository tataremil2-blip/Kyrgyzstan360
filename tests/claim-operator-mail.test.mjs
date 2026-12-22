import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = readFileSync(new URL("../lib/travel-requests/claim-operator-mail.ts", import.meta.url), "utf8");
const mod = {};
vm.runInNewContext(ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, { exports: mod });
const { claimOperatorMail } = mod;

const past = "2020-01-01T00:00:00.000Z";
const future = "2099-01-01T00:00:00.000Z";
function mail(id, fields = {}) {
  return {
    id, request_id: "trip-" + id, kind: "operator_email", auto_retry: true, provider_id: null,
    state: "pending", attempts: 0, available_at: past, payload: { id }, ...fields,
  };
}

// Each read returns a snapshot. Updates re-evaluate the filters on live rows,
// just as Postgres does after waiting for a concurrent writer.
function store(rows, { beforeClaim, fail } = {}) {
  return { from(table) {
    assert.equal(table, "notification_jobs");
    const predicates = [];
    const order = [];
    let fields, patch, limit, single = false;
    return {
      select(names) { fields = names.split(","); return this; },
      update(values) { patch = values; return this; },
      eq(k, v) { predicates.push(row => row[k] === v); return this; },
      is(k, v) { return this.eq(k, v); },
      in(k, values) { predicates.push(row => values.includes(row[k])); return this; },
      gte(k, v) { predicates.push(row => row[k] >= v); return this; },
      lt(k, v) { predicates.push(row => row[k] < v); return this; },
      lte(k, v) { predicates.push(row => row[k] <= v); return this; },
      order(k) { order.push(k); return this; },
      limit(n) { limit = n; return this; },
      maybeSingle() { single = true; return this; },
      then(resolve) {
        const action = !patch ? "read" : patch.state === "failed" ? "expire" : "claim";
        if (action === fail) return resolve({ error: { message: "internal database details" } });
        if (action === "claim") beforeClaim?.();
        let selected = rows.filter(row => predicates.every(matches => matches(row)));
        for (const key of order.reverse()) selected.sort((a, b) => a[key].localeCompare(b[key]));
        if (limit) selected = selected.slice(0, limit);
        if (patch) for (const row of selected) Object.assign(row, patch);
        const values = fields && selected.map(row => Object.fromEntries(fields.map(k => [k, row[k]])));
        resolve({ data: single ? values[0] ?? null : values, error: null });
      },
    };
  } };
}

test("claims only due, unacknowledged operator mail with automatic retries enabled", async () => {
  const excluded = [
    { kind: "telegram" }, { kind: "customer_email" }, { kind: "traveler_details_telegram" },
    { auto_retry: false }, { provider_id: "sent" }, { state: "sent" }, { state: "failed" },
    { available_at: future }, { state: "sending", available_at: future, attempts: 5 },
  ].map((patch, i) => mail("excluded-" + i, patch));
  const before = structuredClone(excluded);
  const rows = [mail("a"), mail("b", { state: "sending", attempts: 4 }), ...excluded];
  const started = Date.now();
  const claimed = await claimOperatorMail(store(rows));
  assert.deepEqual([...claimed], [
    { id: "a", request_id: "trip-a", kind: "operator_email", attempts: 1, payload: { id: "a" } },
    { id: "b", request_id: "trip-b", kind: "operator_email", attempts: 5, payload: { id: "b" } },
  ]);
  for (const row of rows.slice(0, 2)) {
    assert.equal(row.state, "sending");
    assert.ok(Date.parse(row.available_at) >= started + 120_000);
  }
  assert.deepEqual(excluded, before);
});

test("expires only unacknowledged operator jobs that used up the last lease", async () => {
  const exhausted = { state: "sending", attempts: 5 };
  const others = [{ kind: "telegram" }, { auto_retry: false }, { provider_id: "ok" }, { available_at: future }]
    .map((patch, i) => mail(String(i), { ...exhausted, ...patch }));
  const failed = mail("expired", exhausted);
  assert.equal((await claimOperatorMail(store([failed, ...others]))).length, 0);
  assert.equal(failed.state, "failed");
  assert.equal(failed.error_code, "retry_limit");
  for (const row of others) assert.equal(row.state, "sending");
});

test("a batch leases only the first 12 jobs in due time and id order", async () => {
  const rows = Array.from({ length: 13 }, (_, i) => mail(String(30 - i)));
  rows.push(mail("newer", { available_at: "2021-01-01T00:00:00.000Z" }));
  const db = store(rows);
  const first = await claimOperatorMail(db);
  assert.equal(first.length, 12);
  assert.deepEqual(Array.from(await claimOperatorMail(db), row => row.id), ["30", "newer"]);
});

test("concurrent workers cannot both acquire the same job", async () => {
  const row = mail("race");
  const db = store([row]);
  const jobs = (await Promise.all([claimOperatorMail(db), claimOperatorMail(db)])).flat();
  assert.equal(jobs.length, 1);
  assert.equal(row.attempts, 1);
});

test("a change made after candidate selection prevents the stale claim", async () => {
  for (const patch of [
    { state: "sent" }, { attempts: 2 }, { available_at: future }, { auto_retry: false },
    { provider_id: "delivered" }, { kind: "customer_email" },
  ]) {
    const row = mail("changed");
    const db = store([row], { beforeClaim: () => Object.assign(row, patch) });
    assert.equal((await claimOperatorMail(db)).length, 0);
    assert.deepEqual(row, mail("changed", patch));
  }
});

test("a database failure at any stage propagates without provider details", async () => {
  for (const fail of ["expire", "read", "claim"]) {
    await assert.rejects(claimOperatorMail(store([mail("error")], { fail })), /^Error: Could not .*operator mail/);
  }
});
