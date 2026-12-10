// Google Analytics wiring. The measurement id is inlined at build time; when
// it is missing every helper is a no-op, so local and preview builds stay
// silent.

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

type EventParams = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", event: string, params?: EventParams) => void;
  }
}

export function trackEvent(event: string, params: EventParams = {}): void {
  if (!GA_MEASUREMENT_ID) return;
  window.gtag?.("event", event, params);
}

/**
 * Delegated click reporter: CTA buttons and links that leave the site.
 * Runs on the capture phase so it still sees the click when the target is a
 * link that swaps the page.
 */
export function trackClick(target: EventTarget | null): void {
  if (!(target instanceof Element)) return;

  const anchor = target.closest<HTMLAnchorElement>("a[href]");
  if (!anchor) return;

  const cta = anchor.closest("[data-cta]");
  if (cta) {
    trackEvent("cta_click", {
      link_text: anchor.textContent?.trim().slice(0, 60) ?? "",
      link_url: anchor.href,
      page_path: window.location.pathname,
    });
    return;
  }

  let url: URL;
  try {
    url = new URL(anchor.href);
  } catch {
    return;
  }

  if (url.origin === window.location.origin) return;

  trackEvent(url.protocol === "mailto:" ? "contact_click" : "outbound_click", {
    link_domain: url.hostname,
    link_url: anchor.href,
    page_path: window.location.pathname,
  });
}
