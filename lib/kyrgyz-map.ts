// Enable only after DNS, TLS and route checks. Rebuild to switch or roll back.
const platform = "https://kyrgyzcraft-journey.iphone11proemil.chatgpt.site";
const branded = "https://map.kyrgyzstan360.com";

export function kyrgyzMapUrl(lang: "en" | "ru", tour?: string, pdf = false) {
  const host = process.env.NEXT_PUBLIC_K360_MAP_DOMAIN === "map.kyrgyzstan360.com"
    ? branded
    : process.env.NODE_ENV === "development" && !tour && !pdf
      ? "http://127.0.0.1:3884" : platform;
  const url = new URL(pdf ? "/premium" : "/", host);
  url.searchParams.set("lang", lang);
  if (pdf) url.searchParams.set("feature", "pdf");
  if (tour) url.searchParams.set("tour", tour);
  return url.href;
}
