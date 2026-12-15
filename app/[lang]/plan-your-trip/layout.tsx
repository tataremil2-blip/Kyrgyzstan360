import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { pageSchema } from "@/lib/seo";
import SeoJsonLd from "@/app/[lang]/SeoJsonLd";
export default async function Layout({ children, params }: LayoutProps<"/[lang]/plan-your-trip">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <><SeoJsonLd data={pageSchema(lang, "/plan-your-trip")} />{children}</>;
}
