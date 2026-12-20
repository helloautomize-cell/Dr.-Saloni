"use client";

import { useEffect } from "react";
import { useConsent } from "./consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // e.g. G-XXXXXXX, set on preview/prod
let loaded = false;

/**
 * Loads GA4 only after cookie consent is accepted. Before that, nothing
 * third-party is requested. Call once near the root (layout).
 */
export function useAnalytics() {
  const consent = useConsent();
  useEffect(() => {
    if (consent !== "accepted" || loaded || !GA_ID) return;
    loaded = true;
    const s = document.createElement("script");
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    s.async = true;
    document.head.appendChild(s);
    (window as unknown as Record<string, unknown>).dataLayer = [];
    // gtag.js only reads Arguments objects, not arrays.
    const gtag = function (..._args: unknown[]) {
      // eslint-disable-next-line prefer-rest-params
      ((window as unknown as Record<string, unknown[]>).dataLayer as unknown[]).push(arguments);
    };
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    (window as unknown as { gtag?: unknown }).gtag = gtag;
  }, [consent]);
}

/** Consent-gated event. No-op until GA is loaded (i.e. after Accept). */
export function track(event: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  if (gtag) gtag("event", event, params);
}
