// A share is a snapshot of the stop order. No account, title, guide or saved-trip
// identifiers belong in this URL. The fragment never reaches the page server.
/** @param {"ru"|"en"} lang @param {string[]} ids */
export function sharedPath(lang, ids) {
  const valid=ids.length>0 && ids.length<=24 && ids.every(id=>/^[a-z0-9-]{1,40}$/.test(id));
  return "/"+lang+"/shared-trip"+(valid ? "#stops="+ids.join(",") : "");
}

/** @param {string} hash @param {Record<string,string>} labels */
export function sharedStops(hash, labels) {
  if (hash.length > 1024 || !hash.startsWith("#stops=")) return [];
  const ids = hash.slice(7).split(",");
  if (ids.length > 24 || ids.some(id => !/^[a-z0-9-]{1,40}$/.test(id) || !Object.hasOwn(labels, id))) return [];
  return ids;
}
