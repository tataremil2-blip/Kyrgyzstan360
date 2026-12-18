import { available } from "@/lib/payments/book";
import {guideOffer} from "@/lib/payments/guide.mjs";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/guide-book");
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/guide-book">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const schema=pageSchema(lang, "/guide-book");
  const url="https://www.kyrgyzstan360.com/"+lang+"/guide-book";
  schema["@graph"].push({"@type":"Product",name:"Kyrgyzstan360 Travel Guide 2027",sku:guideOffer.id,
    description:"72-page English PDF guide to Bishkek, Chuy, Naryn and Issyk-Kul by Emil Zakirov.",
    image:"https://www.kyrgyzstan360.com/guide-2027.webp",
    offers:{"@type":"Offer",url,priceCurrency:guideOffer.currency,price:guideOffer.minor/100,
      availability:"https://schema.org/"+(await available()?"InStock":"OutOfStock")}});
  return <><SeoJsonLd data={schema} />{children}</>;
}
