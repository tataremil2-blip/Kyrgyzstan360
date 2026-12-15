import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/terms");
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/terms")} />{children}</>;
}
