import { cache } from "react";
import { guideOffer } from "@/lib/payments/guide.mjs";

// Parse just the two numeric fields in each NBKR daily currency record.
function rate(xml: string, currency: "USD" | "EUR") {
  const record = xml.split('<Currency ISOCode="' + currency + '">')[1]?.split("</Currency>")[0];
  const nominal = Number(record?.match(/<Nominal>([0-9]+)<\/Nominal>/)?.[1]);
  const value = Number(record?.match(/<Value>([0-9.,]+)<\/Value>/)?.[1].replace(",", "."));
  return nominal > 0 && value > 0 ? value / nominal : NaN;
}

const dailyRates = cache(async () => {
  try {
    const response = await fetch("https://www.nbkr.kg/XML/daily.xml", {
      next: { revalidate: 21600 }, signal: AbortSignal.timeout(4500),
    });
    return response.ok ? await response.text() : null;
  } catch {
    // The KGS price remains available during feed outages.
    return null;
  }
});

export default async function GuideEstimate({ usdOnly = false }: { usdOnly?: boolean }) {
  const xml = await dailyRates();
  if (!xml) return null;
  const usd = rate(xml, "USD");
  if (!Number.isFinite(usd)) return null;
  const price = guideOffer.minor / 100;
  const dollars = "$" + Math.round(price / usd);
  const eur = rate(xml, "EUR");
  if (usdOnly || !Number.isFinite(eur)) return " (≈ " + dollars + ")";
  return " (≈ " + dollars + " / €" + Math.round(price / eur) + ")";
}
