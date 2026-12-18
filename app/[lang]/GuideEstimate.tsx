import { guideOffer } from "@/lib/payments/guide.mjs";

// Parse just the two numeric fields in each NBKR daily currency record.
function rate(xml: string, currency: "USD" | "EUR") {
  const record = xml.split('<Currency ISOCode="' + currency + '">')[1]?.split("</Currency>")[0];
  const nominal = Number(record?.match(/<Nominal>([0-9]+)<\/Nominal>/)?.[1]);
  const value = Number(record?.match(/<Value>([0-9.,]+)<\/Value>/)?.[1].replace(",", "."));
  return nominal > 0 && value > 0 ? value / nominal : NaN;
}

export default async function GuideEstimate() {
  try {
    const response = await fetch("https://www.nbkr.kg/XML/daily.xml", {
      next: { revalidate: 21600 }, signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) return null;
    const xml = await response.text();
    const usd = rate(xml, "USD"), eur = rate(xml, "EUR");
    if (!Number.isFinite(usd) || !Number.isFinite(eur)) return null;
    const price = guideOffer.minor / 100;
    return " (≈ $" + Math.round(price / usd) + " / €" + Math.round(price / eur) + ")";
  } catch {
    // Keep the KGS price and the rest of the page available during feed outages.
    return null;
  }
}
