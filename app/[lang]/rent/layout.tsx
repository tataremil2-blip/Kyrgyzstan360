import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import LandingHeader from "../LandingHeader";
import "../phase4-home.css";
import "../landing.css";
import "./rental.css";

export default async function Layout({ children, params }: LayoutProps<"/[lang]/rent">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <main className="k360-home k360-landing rental">
    <LandingHeader lang={lang} guides />
    <div className="k360-container">{children}</div>
  </main>;
}
