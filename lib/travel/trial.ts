import "server-only";
import {createCipheriv, createDecipheriv, randomBytes} from "node:crypto";

export const day = 86_400_000;
// Records from the original one-year offer only contain firstVerifiedAt.
export type MapGrant = {firstVerifiedAt:number; term?:"month"};

export function grantEnd(grant:MapGrant) {
  const start = grant?.firstVerifiedAt;
  if (!Number.isSafeInteger(start) || start <= 0 || start > Date.now()) throw Error("Invalid activation");
  if (grant.term === undefined) {
    // Preserve the UTC anniversary originally promised, including leap day.
    const end = new Date(start);
    const month = end.getUTCMonth();
    end.setUTCFullYear(end.getUTCFullYear()+1);
    if (end.getUTCMonth() !== month) end.setUTCDate(0);
    return end.getTime();
  }
  if (grant.term !== "month") throw Error("Unknown access term");
  // The account shows dates in Bishkek (UTC+6). Clamp e.g. 31 January
  // to the last day of February at the same local time.
  const offset = 6*3_600_000;
  const end = new Date(start + offset);
  const date = end.getUTCDate();
  end.setUTCMonth(end.getUTCMonth()+1);
  if (end.getUTCDate() !== date) end.setUTCDate(0);
  return end.getTime()-offset;
}

// Each use (temporary login address, reminder, shared invitation) has its
// own key and authenticated scope. Keep the existing address format.
export function sealPayload(payload:Buffer, hexKey:string, scope:string) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm",Buffer.from(hexKey,"hex"),iv);
  cipher.setAAD(Buffer.from(scope));
  const body = Buffer.concat([cipher.update(payload),cipher.final()]);
  return Buffer.concat([iv,cipher.getAuthTag(),body]).toString("base64url");
}

export function openPayload(sealed:string, hexKey:string, scope:string) {
  const bytes = Buffer.from(sealed,"base64url");
  const decipher = createDecipheriv("aes-256-gcm",Buffer.from(hexKey,"hex"),bytes.subarray(0,12));
  decipher.setAAD(Buffer.from(scope));
  decipher.setAuthTag(bytes.subarray(12,28));
  return Buffer.concat([decipher.update(bytes.subarray(28)),decipher.final()]);
}

export function sealAddress(email:string, hexKey:string, scope:string) {
  return sealPayload(Buffer.from(email),hexKey,scope);
}

export function openAddress(sealed:string, hexKey:string, scope:string) {
  return openPayload(sealed,hexKey,scope).toString("utf8");
}

export type Reminder =
  | {state:"pending"; sealed:string; lang:"ru" | "en" | "it" | "fr"; consentAt:number; consentVersion:1; leaseUntil?:number}
  | {state:"cancelled"|"sent"|"expired"};

export function reminderPath(uid:string, due:number) {
  return "trial-mail/"+new Date(due).toISOString().slice(0,10)+"/"+due+"-"+uid+".json";
}
