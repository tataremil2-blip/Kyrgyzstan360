"use client";

import { useLocale } from "@/app/LocaleProvider";
import { stripLocale } from "@/lib/i18n";
import Link from "@/app/LocalizedLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import "./back-button.css";

export default function BackButton({ inline = false }: { inline?: boolean }) {
  const pathname = usePathname();
  const { dictionary } = useLocale();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current !== pathname) {
      history.replaceState({ ...history.state, k360Internal: true }, "");
      previous.current = pathname;
    }
  }, [pathname]);

  if (stripLocale(pathname) === "/") return null;
  return <Link className={inline ? "trip-back" : "back-button"} href="/" onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const nav = (window as Window & { navigation?: { currentEntry?: { index: number } } }).navigation;
    const internal = nav?.currentEntry ? nav.currentEntry.index > 0 :
      history.state?.k360Internal || document.referrer.startsWith(location.origin + "/");
    if (internal && history.length > 1) {
      event.preventDefault();
      history.back();
    }
  }}>
    <span aria-hidden="true">←</span> {dictionary.back}
  </Link>;
}
