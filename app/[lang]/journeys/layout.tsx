import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";
export async function generateMetadata({ params }: LayoutProps<"/[lang]/journeys">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, "/journeys");
}
export default function Layout({ children }: LayoutProps<"/[lang]/journeys">) {
  return children;
}
