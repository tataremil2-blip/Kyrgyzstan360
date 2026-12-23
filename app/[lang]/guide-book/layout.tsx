import { guideDescription } from "@/lib/guide-edition";
import { available } from "@/lib/payments/book";
import { guideOffer } from "@/lib/payments/guide.mjs";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { canonical, metadataFor, pageSchema, siteOrigin } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/guide-book");
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const schema = pageSchema(lang, "/guide-book");
  const url = canonical(lang, "/guide-book");
  const live = (lang === "en" || lang === "ru") && await available();
  if (live || lang === "ru") {
    const book = schema["@graph"].find(node => node["@type"] === "Book");
    const product = {
      sku: guideOffer.id,
      offers: {
        "@type": "Offer", url, priceCurrency: guideOffer.currency, price: guideOffer.minor / 100,
        availability: "https://schema.org/" + (live ? "InStock" : "OutOfStock"),
      },
    };
    if (book) Object.assign(book, { "@type": ["Book", "Product"], ...product });
    else schema["@graph"].push({
      "@type": "Product", name: "Гайдбук по Кыргызстану 2027", description: guideDescription.ru,
      image: siteOrigin + "/guide-2027.webp", ...product,
    });
  }
  return <><SeoJsonLd data={schema} />{children}</>;
}
