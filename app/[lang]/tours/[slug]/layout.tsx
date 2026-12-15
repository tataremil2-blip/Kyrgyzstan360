import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, tourSeo, pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";

export async function generateMetadata({ params }: LayoutProps<"/[lang]/tours/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !(Object.hasOwn(tourSeo, slug))) notFound();
  return metadataFor(lang, "/tours/" + slug);
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/tours/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !(Object.hasOwn(tourSeo, slug))) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/tours/" + slug)} />{children}</>;
}
