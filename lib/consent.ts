"use client";

import { useSyncExternalStore } from "react";

export type Consent = "accepted" | "rejected" | null;

const KEY = "aishanya-consent";
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): Consent {
  const v = localStorage.getItem(KEY);
  return v === "accepted" || v === "rejected" ? v : null;
}

const getServerSnapshot = () => null;

/** Cookie consent as a cached external-store snapshot (null = undecided). */
export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function setConsent(v: Exclude<Consent, null>) {
  localStorage.setItem(KEY, v);
  listeners.forEach((cb) => cb());
}

/** Clear the stored choice so the banner reappears (footer "Cookie settings"). */
export function resetConsent() {
  localStorage.removeItem(KEY);
  listeners.forEach((cb) => cb());
}

/** Gate for anything that should only run after analytics consent. */
export function useConsentGranted() {
  return useConsent() === "accepted";
}
