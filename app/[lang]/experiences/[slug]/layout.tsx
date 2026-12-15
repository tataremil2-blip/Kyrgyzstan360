import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor, pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
import { getActivity } from "@/lib/activities";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/experiences/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !(getActivity(slug))) notFound();
  return metadataFor(lang, "/experiences/" + slug);
}
export default async function Layout({ children, params }: LayoutProps<"/[lang]/experiences/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !(getActivity(slug))) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/experiences/" + slug)} />{children}</>;
}
