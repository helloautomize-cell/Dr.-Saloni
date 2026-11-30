import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="pg" style={{ minHeight: "70vh" }}>
      <section className="tp-hero">
        <div className="wrap" style={{ textAlign: "center", maxWidth: 720, margin: "0 auto" }}>
          <span className="eyebrow plain" style={{ justifyContent: "center" }}>
            Page not found
          </span>
          <h1 className="tp-h1" style={{ margin: "22px 0 20px" }}>
            That page is <span className="it">not here.</span>
          </h1>
          <p className="lede" style={{ margin: "0 auto 36px" }}>
            It may have moved. Try a link below.
          </p>
          <div className="th-u-r" style={{ justifyContent: "center" }}>
            <Link href="/treatments/">
              Treatments
              <Icon id="i-arrow" />
            </Link>
            <Link href="/dr-saloni-sinha/">
              Dr. Saloni
              <Icon id="i-arrow" />
            </Link>
            <Link href="/visit/">
              Visit and book
              <Icon id="i-arrow" />
            </Link>
            <Link href="/skin-library/">
              Skin library
              <Icon id="i-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
