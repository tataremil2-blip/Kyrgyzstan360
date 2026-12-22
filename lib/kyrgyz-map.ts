const host = "https://map.kyrgyzstan360.com";

export function kyrgyzMapUrl(lang: "en" | "ru" | "it" | "fr", tour?: string, pdf = false) {
  const url = new URL(pdf ? "/premium" : "/", host);
  url.searchParams.set("lang", lang);
  if (pdf) url.searchParams.set("feature", "pdf");
  if (tour) url.searchParams.set("tour", tour);
  return url.href;
}
