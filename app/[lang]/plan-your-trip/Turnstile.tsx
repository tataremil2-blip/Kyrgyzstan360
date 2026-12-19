"use client";

import { useEffect, useRef, useState } from "react";
import { trackPublicEvent } from "../analytics";

type Widget = {
  render: (node: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
// Cloudflare's public visible test widget. Its tokens are never sent to Siteverify.
// https://developers.cloudflare.com/turnstile/troubleshooting/testing/
const previewSiteKey = "1x00000000000000000000AA";
const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptLoad: Promise<Widget> | undefined;

function getWidget() {
  return (window as Window & { turnstile?: Widget }).turnstile;
}

function loadWidget() {
  const widget = getWidget();
  if (widget) return Promise.resolve(widget);

  scriptLoad ??= new Promise<Widget>((resolve, reject) => {
    const script = document.createElement("script");
    function fail() {
      window.clearTimeout(timeout);
      script.onload = null;
      script.onerror = null;
      script.remove();
      reject(new Error("Turnstile script unavailable"));
    }
    const timeout = window.setTimeout(fail, 12_000);
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => {
      const loaded = getWidget();
      if (!loaded) return fail();
      window.clearTimeout(timeout);
      resolve(loaded);
    };
    script.onerror = fail;
    document.head.append(script);
  }).catch((error: unknown) => {
    scriptLoad = undefined;
    throw error;
  });
  return scriptLoad;
}

const copy = {
  en: {
    unavailable: "Form verification is temporarily unavailable.",
    configuration: "Verification isn’t available at this web address. Please contact us directly.",
    expired: "Verification expired. Please verify again.",
    retry: "Retry verification",
  },
  ru: {
    unavailable: "Проверка формы временно недоступна.",
    configuration: "На этом адресе проверка недоступна. Свяжитесь с нами напрямую.",
    expired: "Срок проверки истёк. Пройдите её ещё раз.",
    retry: "Повторить проверку",
  },
};
type Failure = "unavailable" | "expired" | "configuration";

export default function Turnstile({ locale, reset, onToken, action = "trip_request", previewOnly = false, onBlocked }: {
  action?: "trip_request" | "trip_pdf" | "mini_guide"; locale: "en" | "ru"; reset: number; onToken: (token: string) => void;
  previewOnly?: boolean; onBlocked?: (blocked: boolean) => void;
}) {
  const siteKey = previewOnly && action === "trip_request" ? previewSiteKey : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const host = useRef<HTMLDivElement>(null);
  const reportedFailure = useRef<Failure | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [failure, setFailure] = useState<{ reset: number; reason: Failure } | null>(null);
  useEffect(() => {
    const node = host.current;
    function trackFailure(reason: Failure) {
      if (previewOnly || action !== "trip_request" || reportedFailure.current === reason) return;
      if (trackPublicEvent("trip_request_verification_failed", locale, reason === "configuration" ? "unavailable" : reason, "client")) {
        reportedFailure.current = reason;
      }
    }
    if (!siteKey) {
      trackFailure("unavailable");
      return;
    }
    if (!node) return;
    let active = true;
    let widget: Widget | undefined;
    let widgetId: string | undefined;
    let size: "compact" | "flexible" | undefined;
    let generation = 0;

    function reportFailure(reason: Failure) {
      if (!active) return;
      onToken("");
      setFailure({ reset, reason });
      trackFailure(reason);
    }

    function renderWidget() {
      if (!active || !widget || node?.hidden || !node?.clientWidth) return;
      const nextSize = node.clientWidth < 300 ? "compact" : "flexible";
      if (size === nextSize) return;
      size = nextSize;

      // Switching layout replaces the widget. Only its current instance may update the form token.
      const instance = ++generation;
      if (widgetId !== undefined) {
        widget.remove(widgetId);
        widgetId = undefined;
        onToken("");
      }
      const fail = (reason: Failure) => {
        if (instance === generation) reportFailure(reason);
      };

      try {
        widgetId = widget.render(node, {
          sitekey: siteKey,
          action,
          language: locale,
          size,
          retry: "never",
          "refresh-expired": "never",
          "refresh-timeout": "never",
          callback: (token: string) => {
            if (!active || instance !== generation) return;
            setFailure(null);
            reportedFailure.current = null;
            onToken(token);
          },
          "expired-callback": () => fail("expired"),
          "timeout-callback": () => fail("expired"),
          "error-callback": (code: string) => {
            // Retrying cannot repair an invalid key or a hostname that isn't allowed.
            const misconfigured = action === "trip_request" && ["110100", "110110", "110200"].includes(String(code));
            fail(misconfigured ? "configuration" : "unavailable");
            return true;
          },
        });
      } catch {
        fail("unavailable");
      }
    }

    const observer = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(renderWidget);
    if (observer) observer.observe(node);
    else window.addEventListener("resize", renderWidget);

    void loadWidget().then((loaded) => {
      widget = loaded;
      renderWidget();
    }).catch(() => reportFailure("unavailable"));

    return () => {
      active = false;
      if (observer) observer.disconnect();
      else window.removeEventListener("resize", renderWidget);
      if (widgetId !== undefined) widget?.remove(widgetId);
    };
  }, [action, attempt, locale, onToken, previewOnly, reset, siteKey]);

  const text = copy[locale];
  const problem = failure?.reset === reset ? failure.reason : null;
  useEffect(() => { onBlocked?.(!siteKey || problem !== null); }, [onBlocked, problem, siteKey]);
  if (!siteKey) return <p role="alert">{text.unavailable}</p>;
  return <>
    <div ref={host} hidden={problem !== null} />
    {problem && <div className="trip-verification-error">
      <p role="alert">{text[problem]}</p>
      {problem !== "configuration" && <button type="button" onClick={() => {
        setFailure(null);
        setAttempt((previous) => previous + 1);
      }}>{text.retry}</button>}
    </div>}
  </>;
}
