"use client";

import { resetConsent } from "@/lib/consent";

/** Footer link that clears stored consent so the banner reappears. */
export function CookieSettings() {
  return (
    <button
      type="button"
      onClick={resetConsent}
      style={{
        background: "none",
        border: 0,
        padding: 0,
        color: "inherit",
        font: "inherit",
        cursor: "pointer",
        textAlign: "left",
      }}
    >
      Cookie settings
    </button>
  );
}
