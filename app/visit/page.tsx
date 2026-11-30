import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Crumbs } from "@/components/ui/Crumbs";
import { WaysToBook } from "@/components/sections/WaysToBook";
import { VisitMap } from "@/components/sections/VisitMap";
import { WeekTimeline, VisitStatus } from "@/components/ui/HoursTimeline";
import { EmergencyCallout } from "@/components/ui/EmergencyCallout";
import { GettingHereCard } from "@/components/cards/cards";
import { HOURS_SUMMARY, site } from "@/lib/site-config";
import { getPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a Consultation in Janakpuri, Delhi",
  description:
    "Book a consultation, see opening hours and find Aishanya Aesthetic Centre in Janakpuri, New Delhi.",
  alternates: { canonical: "/visit/" },
  openGraph: og(
    "Book a consultation with Dr. Saloni Sinha, Janakpuri",
    "Opening hours, directions and booking for Aishanya Aesthetic Centre, A2/108 Janakpuri, New Delhi.",
    "/visit/",
  ),
};

export default function Page() {
  getPage("visit");
  return (
    <main className="pg" id="top">
      <section className="vs-hero">
        <div className="wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Visit us" }]} />
          <div className="vs2-top">
            <div>
            <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
              Visit and book
            </span>
            <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
              Come and <span className="it">see us.</span>
            </h1>
            </div>
            <div className="vs2-side rv">
              <p className="vs-addr">{site.address.value}</p>
              <p>{site.insideOf.value}</p>
              <VisitStatus />
            </div>
          </div>
          <VisitMap />
        </div>
      </section>

      <section id="book">
        <div className="wrap">
          <span className="eyebrow rv">Ways to book</span>
          <h2 className="h2" style={{ margin: "18px 0 40px" }}>
            Three ways <span className="it">in.</span>
          </h2>
          <WaysToBook />
        </div>
      </section>

      <section className="vs-hours" style={{ background: "var(--night)" }}>
        <div className="wrap vs-hours-grid">
          <div>
            <span className="eyebrow" style={{ color: "var(--champagne)" }}>
              Opening hours
            </span>
            <h2 className="h2" style={{ color: "#fff", marginTop: 18 }}>
              Evenings, and <span className="it">Sunday afternoons.</span>
            </h2>
            <p className="lede" style={{ color: "var(--on-night-2)", marginTop: 18 }}>
              {HOURS_SUMMARY}. Closed on Thursdays and on some public holidays.
            </p>
          </div>
          <WeekTimeline />
        </div>
      </section>

      <section>
        <div className="wrap">
          <span className="eyebrow rv">Find us</span>
          <h2 className="h2" style={{ margin: "18px 0 40px" }}>
            Inside Prabhu Specialist Clinic, <span className="it">Block A2.</span>
          </h2>
          <div className="gh">
            <GettingHereCard
              icon={<svg viewBox="0 0 48 48"><rect x="12" y="6" width="24" height="30" rx="6" /><path d="M12 24h24M18 36l-4 6M30 36l4 6" /></svg>}
              title="By metro"
            >
              Janakpuri East and Janakpuri West metro stations both serve the area. Call us for the easiest route.
            </GettingHereCard>
            <GettingHereCard
              icon={<svg viewBox="0 0 48 48"><path d="M8 30l4-12h24l4 12v8H8z" /><circle cx="15" cy="38" r="3" /><circle cx="33" cy="38" r="3" /></svg>}
              title="By car"
              style={{ ["--d" as string]: ".06s" }}
            >
              Plus code J3FF+22, Major Deepak Tyagi Marg. Call us before you set out and we will guide you to the entrance.
            </GettingHereCard>
            <GettingHereCard
              icon={<svg viewBox="0 0 48 48"><circle cx="24" cy="10" r="4" /><path d="M24 16v14M16 22h16M18 42l6-12 6 12" /></svg>}
              title="Access"
              style={{ ["--d" as string]: ".12s" }}
            >
              Tell us when you book if you need help with steps.
            </GettingHereCard>
          </div>
          <div className="ar-text" style={{ marginTop: 48, maxWidth: "60ch" }}>
            <h2 style={{ font: "300 clamp(28px,3vw,38px)/1.2 var(--sans)" }}>What to bring</h2>
            <ul className="ar-list">
              <li><b>Past prescriptions and reports,</b> if you have them.</li>
              <li><b>A list of products and medicines</b> you use on your skin or hair.</li>
              <li><b>Any previous procedures</b> you have had done.</li>
              <li>Come without heavy makeup if the concern is on your face.</li>
            </ul>
          </div>
          <div style={{ marginTop: 40, maxWidth: "60ch" }}>
            <EmergencyCallout title="Not an emergency service">
              for a medical emergency, call 108 or 112. For everything else, book a consultation
              during clinic hours.
            </EmergencyCallout>
          </div>
        </div>
      </section>
    </main>
  );
}
