import "server-only";
import {brotliDecompressSync} from "node:zlib";
import type {Locale} from "../i18n";
import {accessUntil, canExplore} from "./access.mjs";
import type {identify} from "./cloud";
import {testReader} from "./book";

type Reader = Awaited<ReturnType<typeof identify>>;
export type ExpeditionNote = {
  day: number;
  kind: "place" | "border" | "spot" | "tip";
  title: string;
  text: string;
  url?: string;
  coords?: {lat: number; lng: number};
  mapUrl?: string;
};

type Entry = Pick<ExpeditionNote, "day" | "kind" | "url" | "coords"> & Record<Locale, Pick<ExpeditionNote, "title" | "text">>;

// Keep the private edition out of the public repository and static assets.
// Only this branch's preview functions have base64(brotli(UTF-8 JSON)).
function readNotes(lang: Locale, edition: "member" | "guide"): ExpeditionNote[] {
  const encoded = edition === "member" ? process.env.K360_EXPEDITION_MEMBER_BR_V1 : process.env.K360_EXPEDITION_NOTES_BR_V1;
  const kinds = edition === "member" ? ["spot", "tip"] : ["place", "border"];
  if (!encoded) throw Error("Missing expedition notes");
  const body = brotliDecompressSync(Buffer.from(encoded, "base64"), {maxOutputLength: 128 * 1024});
  const entries: Entry[] = JSON.parse(body.toString("utf8"));
  if (!Array.isArray(entries) || !entries.length) throw Error("Invalid expedition edition");
  return entries.map(({day, kind, url, coords, [lang]: copy}) => {
    if (!Number.isInteger(day) || day < 1 || day > 25 || !kinds.includes(kind) ||
        typeof copy?.title !== "string" || typeof copy.text !== "string" ||
        (url !== undefined && new URL(url).protocol !== "https:")) throw Error("Invalid expedition note");
    const note = {day, kind, url, title: copy.title, text: copy.text};
    if (kind !== "spot") return note;
    if (!url || !/^https:\/\/maps\.app\.goo\.gl\/[A-Za-z0-9]+$/.test(url) || !coords ||
        !Number.isFinite(coords.lat) || Math.abs(coords.lat) > 90 ||
        !Number.isFinite(coords.lng) || Math.abs(coords.lng) > 180) throw Error("Invalid expedition spot");
    const {lat, lng} = coords;
    return {...note, coords: {lat, lng}, mapUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`};
  });
}

// A simulated purchase is available to any tester. As with the book, only the
// designated reader can use that simulation for the actual paid content.
// identify() exposes a bank test sale only for the verified test buyer.
export function expeditionMaterials(user: Reader, lang: Locale) {
  if (!user || !user.account.id || !(user.account.expires > Date.now())) return {tier: "guest", notes: []} as const;
  // Other preview branches can still offer the base PDF without the optional edition.
  const notes = process.env.K360_EXPEDITION_MEMBER_BR_V1 ? readNotes(lang, "member") : [];
  const remaining = user.account.expires - Date.now();
  if (!canExplore(user.account)) return {tier: "member", notes, validForMs: remaining} as const;
  if (user.account.mode === "demo" && !testReader(user)) return {tier: "demo", notes, validForMs: remaining} as const;
  const validForMs = Math.min(user.account.expires, accessUntil(user.account.sale)) - Date.now();
  return {tier: "guide", notes: [...notes, ...readNotes(lang, "guide")], validForMs} as const;
}
