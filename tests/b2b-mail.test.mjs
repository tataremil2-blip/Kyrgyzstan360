import test from "node:test";
import assert from "node:assert/strict";
import { gmailQueries, prepareMessages } from "../scripts/b2b-mail.mjs";

const owner = "tataremil2@gmail.com";
const contact = "team@adventure.invalid";
const seed = [
  { id: "UK-adventure", email: contact, firstRound: true },
  { id: "IT-sharewood", email: "adventure@sharewood.io", firstRound: true },
  { id: "FR-agency", email: "" },
];
function mail(no, fields = {}) {
  return {
    id: String(no).padStart(16, "a"), thread_id: String(no).padStart(16, "a"),
    email_ts: new Date(Date.UTC(2026, 11, 23, 12, no)).toISOString(),
    from_: "Équipe montagne <TEAM@adventure.invalid>", to: ["Эмиль " + owner], labels: ["INBOX"],
    subject: "Re: Request", snippet: "Please send the brochure", ...fields,
  };
}
function sent(no, to = contact) {
  return mail(no, { from_: owner, to: [to], labels: ["SENT"], subject: "Request" });
}

test("query batches are date-bounded and include the failed alias only for the matching agency", () => {
  const large = [...seed, ...Array.from({ length: 270 }, (_, i) => ({ id: "FR-" + i, email: "a" + i + "@example.invalid" }))];
  const queries = gmailQueries(large, 1800000000);
  assert.equal(queries.length, 18);
  assert.ok(queries.every(q => q.startsWith("after:1799999999 -in:spam -in:trash -in:drafts")));
  assert.match(queries[0], /from:team@adventure.invalid to:team@adventure.invalid/);
  assert.match(queries.at(-1), /from:mailer-daemon.*partnership@sharewood.io/);
  assert.doesNotMatch(gmailQueries(seed.slice(0, 1)).join(" "), /sharewood/);
  assert.throws(() => gmailQueries(seed, -1));
  assert.throws(() => gmailQueries([{ id: "X", email: "abc) OR in:anywhere" }]));
});

test("maps sent, failed, retry and multilingual automatic acknowledgements without losing a real reply", () => {
  const old = "partnership@sharewood.io";
  const initial = sent(1, old);
  const records = [
    initial, initial,
    mail(2, { from_: "Mail Delivery Subsystem mailer-daemon@googlemail.com",
      subject: "Delivery Status Notification (Failure)", snippet: "Your message wasn't delivered to " + old + "." }),
    sent(3, "adventure@sharewood.io"),
    mail(4, { subject: "[Brand] Messaggio ricevuto! 🌎" }),
    mail(5, { subject: "Automatic reply: A private six-day itinerary" }),
    mail(6, { subject: "Ihre Nachricht ist bei uns eingegangen" }),
    mail(7, { subject: "Réponse automatique" }),
    mail(8, { subject: "Re: Automatic reply: Request", snippet: "Quelle date proposez-vous ?" }),
  ];
  const messages = prepareMessages(seed, records.reverse());
  assert.deepEqual(messages.map(m => m.kind), ["sent", "bounce", "sent", "auto", "auto", "auto", "auto", "reply"]);
  assert.ok(messages.slice(0, 3).every(m => m.partnerId === "IT-sharewood"));
  assert.equal(messages[1].address, old);
  assert.equal(messages[2].address, "adventure@sharewood.io");
  assert.equal(messages[3].address, contact);
  assert.equal(messages[0].url, "https://mail.google.com/mail/u/?authuser=tataremil2%40gmail.com#all/" + initial.id);
  assert.deepEqual(prepareMessages(seed, records), messages);
});

test("recognises duplicate quoted recipient and an AI assistant without marking a personal response as auto", () => {
  const messages = prepareMessages(seed, [
    mail(1, { to: ['"' + owner + '" ' + owner], subject: "Ihre Nachricht ist bei uns eingegangen" }),
    mail(2, { snippet: "Ciao, sono l’assistente AI di WeRoad" }),
    mail(3, { snippet: "Ciao, possiamo parlarne domani?" }),
  ]);
  assert.deepEqual(messages.map(m => m.kind), ["auto", "auto", "reply"]);
});

test("keeps contact history across a corrected business domain and recognises the cycling team's acknowledgement", () => {
  const business = {id: "ZA-4x4things", email: "admin@4x4things.co.za", contacted: true};
  const old = "admin@4x4things.com";
  const contacts = [...seed, business];
  const results = prepareMessages(contacts, [
    sent(1, old), mail(2, {from_: "mailer-daemon@googlemail.com", snippet: "Delivery failure for " + old}),
    sent(3, business.email), mail(4, {snippet: "Thank you for reaching out to TDA Global Cycling! We would love to answer any questions you may have"}),
  ]);
  assert.equal(results.length, 4);
  assert.deepEqual(results.map(m => m.kind), ["sent", "bounce", "sent", "auto"]);
  assert.ok(results.slice(0, 3).every(m => m.partnerId === business.id));
  assert.ok(gmailQueries(contacts).at(-1).includes(old));
});

test("excludes unrelated, spam, drafts, forwarded mail, mailing lists and unsafe link IDs", () => {
  const records = [
    ...["DRAFT", "SPAM", "TRASH"].map((label, i) => mail(i, { labels: [label] })),
    mail(4, { to: ["other@example.invalid"] }),
    mail(5, { from_: "Somebody <otherteam@adventure.invalid>" }),
    mail(6, { from_: "team@adventure.invalid <other@other.invalid>" }),
    mail(7, { from_: "mailer-daemon@example.invalid", snippet: "Failed for other@example.invalid" }),
    mail(8, { from_: "mailer-daemon@example.invalid", snippet: contact + " and partnership@sharewood.io" }),
    mail(9, { id: "https://untrusted.invalid" }),
    mail(10, { email_ts: "unknown" }),
    sent(11, "unrelated@example.invalid"),
    { ...sent(12), to: [contact, "someone@example.invalid"] },
    mail(13, { from_: "Team@adventure.invalid.evil" }),
    mail(14, { from_: "outside@other.invalid", labels: ["SENT"] }),
  ];
  assert.deepEqual(prepareMessages(seed, records), []);
});

test("different sender requires known thread and corporate domain, only minimal metadata retained", () => {
  const first = sent(1);
  const changed = mail(2, { from_: "Glória <sales@adventure.invalid>", thread_id: first.id,
    snippet: "\r\n Hi\0\tthere " + "x".repeat(320), body: "private", attachments: ["private"] });
  const messages = prepareMessages(seed, [changed, first, mail(3, { from_: "sales@other.invalid", thread_id: first.id })]);
  assert.equal(messages.length, 2);
  assert.equal(messages[1].kind, "reply");
  assert.equal(messages[1].snippet.length, 300);
  assert.ok(messages[1].snippet.startsWith("Hi there "));
  assert.doesNotMatch(JSON.stringify(messages), /private/);
});
