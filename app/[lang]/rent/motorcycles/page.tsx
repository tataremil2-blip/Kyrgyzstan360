import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { metadataFor } from "@/lib/seo";
import RentalDetail from "../RentalDetail";

const path = "/rent/motorcycles";

export async function generateMetadata({ params }: PageProps<"/[lang]/rent/motorcycles">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return metadataFor(lang, path);
}

export default async function MotorcycleRentalPage({ params }: PageProps<"/[lang]/rent/motorcycles">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <RentalDetail lang={lang} path={path} />;
}
