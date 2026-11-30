"use client";

import { useEffect } from "react";
import { useAnalytics, track } from "@/lib/analytics";

/**
 * Consent-gated analytics + delegated click tracking.
 * Elements with data-track="event_name" fire a GA4 event only after Accept.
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
