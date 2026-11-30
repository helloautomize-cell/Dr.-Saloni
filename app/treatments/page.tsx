import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Crumbs } from "@/components/ui/Crumbs";
import { TreatmentsHub } from "@/components/ui/HubTabs";
import { BookButton } from "@/components/ui/buttons";
import { Icon } from "@/components/art/sprite";
import { getPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments: Rhinoplasty, Face Lift, Botox, Fillers and Skin Care",
  description:
    "Facial surgery (rhinoplasty, face lift, blepharoplasty, otoplasty, brow and lip lift), Botox, fillers, thread lifts, skin and laser care with Dr. Saloni Sinha in Janakpuri, Delhi.",
  alternates: { canonical: "/treatments/" },
  openGraph: og(
    "Treatments at Aishanya Aesthetic Centre, Janakpuri",
    "Rhinoplasty, face lift, eyelid surgery, Botox, fillers, thread lifts, skin and laser care with Dr. Saloni Sinha.",
    "/treatments/",
  ),
};

export default function Page() {
  getPage("treatments-hub"); // validates frontmatter at build
  return (
    <main className="pg" id="top">
      <section className="tp-hero" style={{ paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Treatments" }]} />
          <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
            Treatments
          </span>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
            Facial surgery, injectables <span className="it">and skin care.</span>
          </h1>
          <p className="lede rv" style={{ ["--d" as string]: ".15s" }}>
            Every treatment page explains what it involves, who it may suit, the risks and limits,
            and when to see a doctor sooner. Which one is right for you is decided at consultation.
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          <TreatmentsHub />
          <div className="th-unsure" style={{ marginTop: 64 }}>
            <div className="th-unsure-in">
              <div className="th-u-l">
                <span className="eyebrow">Not sure where to start?</span>
                <h2 className="h2">
                  Start with the concern, <span className="it">not the treatment.</span>
                </h2>
                <p className="lede">
                  Book a consultation and describe what bothers you. The doctor will guide you.
                </p>
              </div>
              <div className="th-u-r">
                {["My nose", "Sagging or jowls", "Heavy eyelids", "Fine lines", "Dark patches", "A mole or tag"].map(
                  (c) => (
                    <a href="/visit/#book" key={c}>
                      {c}
                      <Icon id="i-arrow" />
                    </a>
                  ),
                )}
                <BookButton href="/visit/#book" />
              </div>
            </div>
          </div>
          <p className="lede" style={{ marginTop: 40, fontSize: 15 }}>
            I perform every treatment listed here myself. Results vary and
            no outcome is guaranteed.
          </p>
        </div>
      </section>
    </main>
  );
}
