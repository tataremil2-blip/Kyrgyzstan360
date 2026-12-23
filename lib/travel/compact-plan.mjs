import {routeParamLimit, stopLimit} from "./route-stops.mjs";
import {sharedSummary} from "./shared-plan.mjs";

// Version 1 dictionary of opaque #plan references. Slots are permanent:
// only append, even when a point is removed. Slot zero escapes new references
// so links can be produced without changing this table for every map update.
const slots = [
  "",
  "102qtev", "1046q8l", "112brno", "11apdl5", "11jtlbk", "11nl93e", "127grvd", "13w5s5f", "14hadt", "14ucil6",
  "15kxywn", "16s18h", "1707nra", "17uwx6a", "18709jb", "18jq7vl", "18u8kq5", "18x0r3n", "193ybx7", "1a7k4kw",
  "1aa24g", "1as5yor", "1bzobsh", "1d9f0cb", "1e1n07x", "1em88kr", "1gmwf1s", "1gs5izb", "1hy6b5", "1hzyt4",
  "1i68yav", "1ihkb81", "1jw2s40", "1kcz6r1", "1kw7lyx", "1lkyt5w", "1mqme17", "1n0xj0t", "1nbk5mw", "1ngcwcz",
  "1ocgizk", "1oi5mnj", "1oxb5zs", "1q8ucfi", "1qydxce", "1rv6tq", "1sn4y85", "1stu9f3", "1th0ss7", "1u5ujx1",
  "1uaowf0", "1uut71q", "1v2st8o", "1vifdir", "1vwdk0a", "1x14o8", "1x3seb2", "1xn81ct", "1y8771v", "1yjps7q",
  "27vj8", "2rouvy", "31r6oa", "493ytz", "4colm0", "5o7nka", "5ud7al", "6fc9hw", "6vjkoa", "6wn32s",
  "7c7mg", "84wjm7", "87y00c", "8awmsz", "9lyfde", "9v7b40", "a4mejh", "alq5je", "aqs6wg", "av3xvl",
  "bfmeq6", "bq14jb", "drec5v", "efoh4p", "etz8fc", "fgnabl", "fzh36n", "g1htv6", "g8tgol", "gb7y5d",
  "gq5bld", "h96kt6", "hks99a", "jpjoy7", "k7b3my", "ka61tw", "khj1ne", "kj8km4", "m12qqx", "mn5a8x",
  "mqvzir", "nxrvcd", "o3lk68", "oclfen", "od0rl9", "oorqx5", "p4k1n", "qbe6ep", "qgaj8h", "qlibix",
  "qp14ir", "qqboku", "r5sou4", "rc3dq", "rsr5q4", "t5dzev", "t6wnvg", "t93g0u", "tfcwv9", "tkko9t",
  "tz0kku", "u7ue8r", "uzww8n", "vkwbfo", "ypo4lo", "z0fux4", "zmgxej", "ztw90w",
];
const byRef = new Map(slots.map((ref, i) => [ref, i]));

const encode = raw => btoa(raw).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const decode = code => atob(code.replaceAll("-", "+").replaceAll("_", "/"));

// CRC-16 catches copy/paste damage. It never authorizes access to the map.
function checksum(bytes) {
  let crc = 0xffff;
  for (const byte of bytes) {
    crc ^= byte << 8;
    for (let i = 0; i < 8; i++) crc = ((crc << 1) ^ (crc & 0x8000 ? 0x1021 : 0)) & 0xffff;
  }
  return crc;
}

/** @param {string} hash A validated #plan from sharedPath. */
export function compactPlan(hash) {
  if (typeof hash !== "string" || !hash.startsWith("#plan=") || !sharedSummary(hash)) return "";
  const values = JSON.parse(decode(hash.slice(6)));
  if ("#plan=" + encode(JSON.stringify(values)) !== hash) return "";
  const [, refs, programme, days, km, nights, via] = values;
  const bytes = [1, refs.length];
  function write(n) {
    // Base-128 varints. Via keys can exceed 32 bits.
    while (n >= 128) {
      bytes.push(128 + n % 128);
      n = Math.floor(n / 128);
    }
    bytes.push(n);
  }
  write(days);
  write(km);
  for (const ref of refs) {
    const slot = byRef.get(ref) ?? 0;
    write(slot);
    if (!slot) {
      const value = parseInt(ref, 36);
      if (value.toString(36) !== ref) return "";
      write(value);
    }
  }
  bytes.push(programme.length);
  for (const ch of programme) bytes.push(ch.charCodeAt(0));

  // Omitted nights and explicitly clearing every night are different choices.
  write(nights === null ? 0 : 1 + nights.filter(Boolean).length);
  nights?.forEach((count, index) => {
    if (count) { write(index); write(count); }
  });
  for (const [after, key, count] of via) {
    write(count * 64 + after); // six bits for the preceding stop
    // A decimal prefix keeps leading zeroes in both kinds of numeric keys.
    write(key === "programme" ? 0 : Number(key.startsWith("gap-") ? "2" + key.slice(4) : "1" + key));
  }
  const crc = checksum(bytes);
  bytes.push(crc >> 8, crc & 255);
  return encode(String.fromCharCode(...bytes));
}

/** @param {string} code Compact URL segment. Returns the original #plan or "". */
export function expandPlan(code) {
  if (typeof code !== "string" || code.length > routeParamLimit || !/^[A-Za-z0-9_-]+$/.test(code)) return "";
  try {
    const raw = decode(code);
    if (raw.length < 9 || encode(raw) !== code) return "";
    const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0));
    const end = bytes.length - 2;
    if (bytes[0] !== 1 || checksum(bytes.subarray(0, end)) !== bytes[end] * 256 + bytes[end + 1]) return "";
    const size = bytes[1];
    if (!size || size > stopLimit) return "";
    let cursor = 2;
    function read() {
      let value = 0;
      for (let power = 0; power < 6 && cursor < end; power++) {
        const byte = bytes[cursor++];
        if (power && !byte) break;
        value += (byte & 127) * 128 ** power;
        if (byte < 128) return value;
      }
      throw new Error("Invalid compact itinerary");
    }
    const days = read(), km = read(), refs = [];
    for (let i = 0; i < size; i++) {
      const slot = read();
      if (slot >= slots.length) return "";
      refs.push(slot ? slots[slot] : read().toString(36));
    }
    const length = read();
    if (length > 8 || cursor + length > end) return "";
    const programme = raw.slice(cursor, cursor + length);
    cursor += length;
    const stays = read();
    if (stays > size + 1) return "";
    const nights = stays ? Array(size).fill(0) : null;
    for (let i = 1; i < stays; i++) {
      const index = read(), count = read();
      if (index >= size || !count || nights[index]) return "";
      nights[index] = count;
    }
    const via = [];
    while (cursor < end) {
      const packed = read(), key = String(read());
      if (key !== "0" && !/^[12][0-9]+$/.test(key)) return "";
      const viaKey = key === "0" ? "programme" : (key[0] === "2" ? "gap-" : "") + key.slice(1);
      via.push([packed % 64, viaKey, Math.floor(packed / 64)]);
    }
    const hash = "#plan=" + encode(JSON.stringify([1, refs, programme, days, km, nights, via]));
    return sharedSummary(hash) ? hash : "";
  } catch {
    return "";
  }
}
