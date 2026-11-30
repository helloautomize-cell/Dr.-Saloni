"use client";

import { useSyncExternalStore } from "react";

/**
 * Client clock as an external store. Server snapshot is 0 so SSR never
 * bakes a time-dependent value; the client snapshot is quantized to the
 * interval so it is stable between ticks.
 */
export function useNow(intervalMs = 60_000): number {
  return useSyncExternalStore(
    (cb) => {
      const t = setInterval(cb, intervalMs);
      return () => clearInterval(t);
    },
    () => Math.floor(Date.now() / intervalMs) * intervalMs,
    () => 0,
  );
}
