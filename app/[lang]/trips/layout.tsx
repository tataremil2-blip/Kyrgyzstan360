import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/trips">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/trips");
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/trips">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/trips")} />{children}</>;
}
