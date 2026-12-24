import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import SeoJsonLd from "../SeoJsonLd";
import Rental from "./Rental";

export async function generateMetadata({ params }: PageProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/rent");
}

export default async function RentPage({ params }: PageProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <>
    <SeoJsonLd data={pageSchema(lang, "/rent")} />
    <Rental lang={lang} />
  </>;
}
