import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { EmergencyCallout } from "@/components/ui/EmergencyCallout";
import { site, telHref } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <main className="pg" style={{ minHeight: "70vh" }}>
      <section className="tp-hero">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <span className="eyebrow rv">Request received</span>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".06s" }}>
            Thank <span className="it">you.</span>
          </h1>
          <p className="lede rv" style={{ ["--d" as string]: ".1s" }}>
            We have received your enquiry and will contact you soon.
          </p>
          <p className="lede rv" style={{ ["--d" as string]: ".15s", fontSize: 16 }}>
            If this is urgent, call{" "}
            <a href={telHref(site.phone.value)} style={{ color: "var(--rose-deep)" }}>
              {site.phone.value}
            </a>{" "}
            during opening hours.
          </p>
          <div style={{ marginTop: 24, maxWidth: "60ch" }}>
            <EmergencyCallout title="Medical emergency?">
              call 108 or 112. Aishanya is not an emergency service.
            </EmergencyCallout>
          </div>
          <div className="th-u-r" style={{ marginTop: 40 }}>
            <Link href="/">
              Back to home
              <Icon id="i-arrow" />
            </Link>
            <Link href="/skin-library/">
              Read the skin library
              <Icon id="i-arrow" />
            </Link>
            <Link href="/treatments/">
              See treatments
              <Icon id="i-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
