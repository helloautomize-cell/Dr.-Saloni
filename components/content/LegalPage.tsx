import Link from "next/link";
import { Crumbs } from "@/components/ui/Crumbs";
import type { LegalDoc } from "@/lib/content";
import { plain } from "@/lib/content";

export const LEGAL_LINKS = [
  { slug: "privacy-policy", label: "Privacy policy" },
  { slug: "terms-of-use", label: "Terms of use" },
  { slug: "medical-disclaimer", label: "Medical disclaimer" },
  { slug: "editorial-policy", label: "Editorial policy" },
  { slug: "patient-rights", label: "Patient rights" },
  { slug: "appointments-and-refunds", label: "Appointments and refunds" },
  { slug: "accessibility", label: "Accessibility" },
];

/** Legal page from resources/content/legal/*.md (.lg-grid template). */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { data } = doc;
  const summary = doc.intro.replace(/\*\*Summary:\*\*\s*/i, "").trim();
  return (
    <main className="pg" id="top">
      <section className="tp-hero" style={{ paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: plain(data.title).replace(/\s*\|.*$/, "") }]} />
          <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
            Legal
          </span>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
            {plain(data.title).replace(/\s*\|.*$/, "")}
          </h1>
          {data.legalReview ? (
            <p className="lede rv" style={{ ["--d" as string]: ".15s", fontSize: 15 }}>
              {data.legalReview}
            </p>
          ) : null}
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap lg-grid">
          <nav className="lg-nav" aria-label="Legal pages">
            <span className="tp-toc-h">Legal pages</span>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.slug} className={l.slug === doc.slug ? "on" : ""} href={`/${l.slug}/`}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="lg-text">
            <div className="lg-sum">
              <b>The short version</b>
              <p dangerouslySetInnerHTML={{ __html: summary }} />
            </div>
            {doc.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <div dangerouslySetInnerHTML={{ __html: s.html }} />
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
