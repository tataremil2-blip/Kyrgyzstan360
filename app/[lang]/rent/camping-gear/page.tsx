import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";
import RentalDetail from "../RentalDetail";

const path = "/rent/camping-gear";

export async function generateMetadata({ params }: PageProps<"/[lang]/rent/camping-gear">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, path);
}

export default async function CampingGearRentalPage({ params }: PageProps<"/[lang]/rent/camping-gear">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <RentalDetail lang={lang} path={path} />;
}
