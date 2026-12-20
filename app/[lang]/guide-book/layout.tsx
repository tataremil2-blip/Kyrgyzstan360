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
  schema["@graph"].push({"@type":"Product",name:lang==="ru"?"Гайдбук по Кыргызстану 2027":"Kyrgyzstan Travel Guide 2027",sku:guideOffer.id,
    description:lang==="ru"
      ?"Путеводитель Эмиля Закирова на английском языке. В PDF на 72 страницах собраны 70 мест и 9 маршрутов по Кыргызстану."
      :"Emil Zakirov’s 72-page English PDF guide to 70 places and 9 itineraries in Kyrgyzstan.",
    image:"https://www.kyrgyzstan360.com/guide-2027.webp",
    offers:{"@type":"Offer",url,priceCurrency:guideOffer.currency,price:guideOffer.minor/100,
      availability:"https://schema.org/"+(await available()?"InStock":"OutOfStock")}});
  return <><SeoJsonLd data={schema} />{children}</>;
}
