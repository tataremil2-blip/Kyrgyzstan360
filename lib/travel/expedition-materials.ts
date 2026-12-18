import "server-only";
import {brotliDecompressSync} from "node:zlib";
import type {Locale} from "../i18n";
import {accessUntil, canExplore} from "./access.mjs";
import type {identify} from "./cloud";
import {testReader} from "./book";

type Reader = Awaited<ReturnType<typeof identify>>;
export type Expedition = "12-days-kyrgyzstan" | "25-days-central-asia";
export type ExpeditionNote = {
  day: number;
  kind: "place" | "border" | "spot" | "tip";
  title: string;
  text: string;
  url?: string;
  coords?: {lat: number; lng: number};
  mapUrl?: string;
  links?: {title: string; url: string}[];
};

type Entry = Pick<ExpeditionNote, "day" | "kind" | "url" | "coords"> & Record<Locale, Pick<ExpeditionNote, "title" | "text" | "links">>;
const isMapLink = (url: string) => /^https:\/\/maps\.app\.goo\.gl\/[A-Za-z0-9]+$/.test(url);

// Keep the private edition out of the public repository and static assets.
// Only this branch's preview functions have base64(brotli(UTF-8 JSON)).
function readNotes(lang: Locale, edition: "member" | "guide", encoded: string | undefined, days: number): ExpeditionNote[] {
  const kinds = edition === "member" ? ["spot", "tip"] : ["place", "border"];
  if (!encoded) throw Error("Missing expedition notes");
  const body = brotliDecompressSync(Buffer.from(encoded, "base64"), {maxOutputLength: 128 * 1024});
  const entries: Entry[] = JSON.parse(body.toString("utf8"));
  if (!Array.isArray(entries) || !entries.length) throw Error("Invalid expedition edition");
  return entries.map(({day, kind, url, coords, [lang]: copy}) => {
    if (!Number.isInteger(day) || day < 1 || day > days || !kinds.includes(kind) ||
        typeof copy?.title !== "string" || typeof copy.text !== "string" ||
        (url !== undefined && new URL(url).protocol !== "https:")) throw Error("Invalid expedition note");
    const links = copy.links?.map(({title, url}) => {
      if (typeof title !== "string" || !isMapLink(url)) throw Error("Invalid expedition map link");
      return {title, url};
    });
    const note = {day, kind, url, title: copy.title, text: copy.text, links};
    if (kind !== "spot") return note;
    if (!url || !isMapLink(url) || !coords ||
        !Number.isFinite(coords.lat) || Math.abs(coords.lat) > 90 ||
        !Number.isFinite(coords.lng) || Math.abs(coords.lng) > 180) throw Error("Invalid expedition spot");
    const {lat, lng} = coords;
    return {...note, coords: {lat, lng}, mapUrl: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`};
  });
}

// A simulated purchase is available to any tester. As with the book, only the
// designated reader can use that simulation for the actual paid content.
// identify() exposes a bank test sale only for the verified test buyer.
export function expeditionMaterials(user: Reader, lang: Locale, journey: Expedition = "25-days-central-asia") {
  if (!user || !user.account.id || !(user.account.expires > Date.now())) return {tier: "guest", notes: []} as const;
  // Other preview branches can still offer the base PDF without the optional edition.
  const kg = journey === "12-days-kyrgyzstan";
  const member = kg ? process.env.K360_KG12_MEMBER_BR_V1 : process.env.K360_EXPEDITION_MEMBER_BR_V1;
  const notes = member ? readNotes(lang, "member", member, kg ? 12 : 25) : [];
  const remaining = user.account.expires - Date.now();
  if (!canExplore(user.account)) return {tier: "member", notes, validForMs: remaining} as const;
  if (user.account.mode === "demo" && !testReader(user)) return {tier: "demo", notes, validForMs: remaining} as const;
  const validForMs = Math.min(user.account.expires, accessUntil(user.account.sale)) - Date.now();
  const guide = kg ? process.env.K360_KG12_GUIDE_BR_V1 : process.env.K360_EXPEDITION_NOTES_BR_V1;
  return {tier: "guide", notes: [...notes, ...readNotes(lang, "guide", guide, kg ? 12 : 25)], validForMs} as const;
}
