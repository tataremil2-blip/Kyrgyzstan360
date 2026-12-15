import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
import { getJourney } from "@/lib/journeys";
export default async function Layout({ children, params }: LayoutProps<"/[lang]/journeys/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang) || !(getJourney(slug))) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/journeys/" + slug)} />{children}</>;
}
