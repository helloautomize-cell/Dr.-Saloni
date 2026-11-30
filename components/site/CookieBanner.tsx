"use client";

import { useConsent, setConsent } from "@/lib/consent";

/**
 * Cookie consent banner. Nothing third-party loads before Accept;
 * Reject carries the same visual weight as Accept.
 */
export function CookieBanner() {
  const consent = useConsent();
  if (consent !== null) return null;
  return (
    <div className="ck" role="dialog" aria-label="Cookie consent" aria-live="polite">
      <div className="ck-txt">
        <strong>Your privacy</strong>
        <p>
          We use a few cookies to understand how the site is used. Nothing starts until you
          choose. Read the{" "}
          <a href="/privacy-policy/">privacy policy</a>.
        </p>
      </div>
      <div className="ck-btns">
        <button type="button" className="ck-btn" onClick={() => setConsent("accepted")}>
          Accept
        </button>
        <button type="button" className="ck-btn" onClick={() => setConsent("rejected")}>
          Reject
        </button>
      </div>
    </div>
  );
}
