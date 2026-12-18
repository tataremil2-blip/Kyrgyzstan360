import "server-only";
import {brotliDecompressSync} from "node:zlib";
import type {Locale} from "../i18n";
import {accessUntil, canExplore} from "./access.mjs";
import type {identify} from "./cloud";
import {testReader} from "./book";

type Reader = Awaited<ReturnType<typeof identify>>;
export type ExpeditionNote = {
  day: number;
  kind: "place" | "border";
  title: string;
  text: string;
  url?: string;
};

type Entry = Pick<ExpeditionNote, "day" | "kind" | "url"> & Record<Locale, Pick<ExpeditionNote, "title" | "text">>;

// Keep the private edition out of the public repository and static assets.
// Only this branch's preview functions have base64(brotli(UTF-8 JSON)).
function guideNotes(lang: Locale): ExpeditionNote[] {
  const encoded = process.env.K360_EXPEDITION_NOTES_BR_V1;
  if (!encoded) throw Error("Missing expedition notes");
  const body = brotliDecompressSync(Buffer.from(encoded, "base64"), {maxOutputLength: 128 * 1024});
  const entries: Entry[] = JSON.parse(body.toString("utf8"));
  if (!Array.isArray(entries) || !entries.length) throw Error("Invalid expedition edition");
  return entries.map(({day, kind, url, [lang]: copy}) => {
    if (!Number.isInteger(day) || day < 1 || day > 25 || !["place", "border"].includes(kind) ||
        typeof copy?.title !== "string" || typeof copy.text !== "string" ||
        (url !== undefined && new URL(url).protocol !== "https:")) throw Error("Invalid expedition note");
    return {day, kind, url, title: copy.title, text: copy.text};
  });
}

// A simulated purchase is available to any tester. As with the book, only the
// designated reader can use that simulation for the actual paid content.
// identify() exposes a bank test sale only for the verified test buyer.
export function expeditionMaterials(user: Reader, lang: Locale) {
  if (!user || !user.account.id || !(user.account.expires > Date.now())) return {tier: "guest", notes: []} as const;
  if (!canExplore(user.account)) return {tier: "member", notes: []} as const;
  if (user.account.mode === "demo" && !testReader(user)) return {tier: "demo", notes: []} as const;
  const validForMs = Math.min(user.account.expires, accessUntil(user.account.sale)) - Date.now();
  return {tier: "guide", notes: guideNotes(lang), validForMs} as const;
}
