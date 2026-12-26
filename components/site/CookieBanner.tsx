"use client";

import { useConsent, setConsent } from "@/lib/consent";

/**
 * Cookie consent banner. Analytics cookies wait for Accept (Consent Mode v2 advanced);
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
          We use a few cookies to understand how the site is used, only if you accept.
          {" "}If you decline, Google Analytics still receives anonymous, cookie-free signals that a page was visited, with no ID linked to you. Read the{" "}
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
