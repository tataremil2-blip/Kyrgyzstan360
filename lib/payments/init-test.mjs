// Server-to-server initiation only. Access still requires a signed result callback.
// https://freedompay.kg/docs/merchant-api/pay
const endpoint = "https://api.freedompay.kg/init_payment.php";
const maxBytes = 32 * 1024;

function check(valid) {
  if (!valid) throw new Error("Invalid test checkout");
}

async function readXml(response) {
  if (!response.ok || response.redirected || Number(response.headers.get("content-length")) > maxBytes) {
    await response.body?.cancel();
    throw new Error("Unexpected checkout response");
  }
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let xml = "", size = 0;
  for await (const chunk of response.body) {
    size += chunk.byteLength;
    check(size <= maxBytes);
    xml += decoder.decode(chunk, { stream: true });
  }
  return xml + decoder.decode();
}

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function fieldText(raw) {
  check(!raw.includes("]]>"));
  const text = raw.replace(/&(?:(amp|lt|gt|quot|apos|#[0-9]{1,7}|#x[0-9a-fA-F]{1,6});)?/g, (_, ref) => {
    check(ref); // No bare ampersands or custom entities.
    if (ref[0] !== "#") return entities[ref];
    const code = ref[1] === "x" ? parseInt(ref.slice(2), 16) : Number(ref.slice(1));
    return String.fromCodePoint(code);
  });
  check(!/[^\u0020-\ud7ff\ue000-\ufffd\u{10000}-\u{10ffff}]/u.test(text));
  return text;
}

// Only the documented flat UTF-8 response. Consume every byte in order so
// attributes, nested tags, DTDs, comments and trailing content cannot be skipped.
function parseInit(xml) {
  const declaration = /^<\?xml[ \t\r\n]+version=(["'])1\.0\1(?:[ \t\r\n]+encoding=(["'])[uU][tT][fF]-8\2)?[ \t\r\n]*\?>/;
  const content = xml.replace(declaration, "");
  const root = /^[ \t\r\n]*<response>[ \t\r\n]*/.exec(content);
  check(root);
  const fields = new Map();
  const field = /<(pg_[A-Za-z0-9_]{1,77})>([^<]*)<\/\1>[ \t\r\n]*/y;
  field.lastIndex = root[0].length;
  while (!content.startsWith("</response>", field.lastIndex)) {
    const match = field.exec(content);
    check(match && !fields.has(match[1]));
    fields.set(match[1], fieldText(match[2]));
  }
  check(fields.size && /^<\/response>[ \t\r\n]*$/.test(content.slice(field.lastIndex)));
  return fields;
}

export async function initTestPayment(merchant, order) {
  try {
    const { url, fields } = merchant.prepare(order);
    check(url === endpoint && order.mode === "test" && fields.pg_testing_mode === "1");
    check(order.merchantId === fields.pg_merchant_id && order.id === fields.pg_order_id);
    const body = new FormData();
    for (const [key, value] of Object.entries(fields)) body.set(key, value);
    const response = await fetch(url, {
      method: "POST", body, redirect: "error", cache: "no-store", credentials: "omit",
      signal: AbortSignal.timeout(10_000),
    });
    const result = parseInit(await readXml(response));
    for (const key of ["pg_testing_mode", "pg_order_id", "pg_merchant_id", "pg_currency"]) {
      if (result.has(key)) check(result.get(key) === fields[key]);
    }
    return merchant.readInit(result.entries());
  } catch {
    // Never surface payment page tokens, provider body or signed request fields.
    throw new Error("Freedom Pay test checkout unavailable");
  }
}
