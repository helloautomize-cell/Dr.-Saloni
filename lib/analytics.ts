"use client";

import { useEffect } from "react";
import { useConsent } from "./consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID; // e.g. G-XXXXXXX, set on preview/prod
let loaded = false;

type Gtag = (...args: unknown[]) => void;
const win = () => window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };

/**
 * GA4 with Consent Mode v2 (advanced). The tag loads on every visit with all
 * storage denied, so a visitor who has not accepted sends only anonymous,
 * cookie-free pings. Accept grants analytics_storage; ad signals stay denied.
 * Call once near the root (layout).
 */
export function useAnalytics() {
  const consent = useConsent();
  useEffect(() => {
    if (!GA_ID) return;
    if (!loaded) {
      loaded = true;
      const w = win();
      w.dataLayer = w.dataLayer || [];
      // gtag.js only reads Arguments objects, not arrays.
      const gtag: Gtag = function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
      };
      w.gtag = gtag;
      gtag("consent", "default", {
        analytics_storage: consent === "accepted" ? "granted" : "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        wait_for_update: 500,
      });
      gtag("js", new Date());
      gtag("config", GA_ID, { anonymize_ip: true });
      const s = document.createElement("script");
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      s.async = true;
      document.head.appendChild(s);
      return;
    }
    win().gtag?.("consent", "update", {
      analytics_storage: consent === "accepted" ? "granted" : "denied",
    });
  }, [consent]);
}

/** GA4 event. Sent cookie-free until the visitor accepts. */
export function track(event: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  win().gtag?.("event", event, params);
}
