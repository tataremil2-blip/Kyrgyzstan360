import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import Rental from "./Rental";

export default async function RentPage({ params }: PageProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <Rental lang={lang} />;
}
