"use client";

import { useEffect } from "react";
import { useAnalytics, track } from "@/lib/analytics";

/**
 * Analytics (Consent Mode v2 advanced) + delegated click tracking.
 * Elements with data-track="event_name" fire a GA4 event; cookie-free until Accept.
 */
export function Analytics() {
  useAnalytics();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest?.("[data-track]");
      if (el) track((el as HTMLElement).dataset.track!, { page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
