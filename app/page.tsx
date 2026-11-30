import type { Metadata } from "next";
import { og } from "@/lib/seo";
import Link from "next/link";
import { CoverHero } from "@/components/sections/CoverHero";
import { StoryScrolly } from "@/components/sections/StoryScrolly";
import { Bento } from "@/components/sections/Bento";
import { TreatmentWaterfall } from "@/components/sections/TreatmentWaterfall";
import { DoctorSection } from "@/components/sections/DoctorSection";
import { JourneyStack } from "@/components/sections/JourneyStack";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/Accordions";
import { EmergencyCallout } from "@/components/ui/EmergencyCallout";
import { Icon } from "@/components/art/sprite";
import { getPage, getArticles } from "@/lib/content";
import { articleHref } from "@/lib/library";
import { HOURS_SUMMARY } from "@/lib/site-config";
import { ArticleCard } from "@/components/cards/cards";
import { BookButton } from "@/components/ui/buttons";
import { WeekTimeline } from "@/components/ui/HoursTimeline";

export const metadata: Metadata = {
  title: { absolute: "Rhinoplasty and Facial Aesthetic Surgeon in Janakpuri, Delhi | Dr. Saloni Sinha" },
  description:
    "Rhinoplasty, face lift, eyelid surgery, Botox, fillers and thread lifts with ENT and facial aesthetic surgeon Dr. Saloni Sinha at Aishanya Aesthetic Centre, Janakpuri, New Delhi.",
  alternates: { canonical: "/" },
  openGraph: og(
    "Dr. Saloni Sinha | Rhinoplasty and Facial Aesthetic Surgeon, Janakpuri, Delhi",
    "Rhinoplasty, face lift, eyelid surgery, Botox, fillers and thread lifts at Aishanya Aesthetic Centre, Janakpuri, New Delhi.",
    "/",
  ),
};

export default function Home() {
  getPage("home"); // validates frontmatter at build
  return (
    <main>
      <CoverHero />
      <StoryScrolly />
      <section className="home-treatments">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="eyebrow rv">Treatments</span>
              <h2 className="h2">
                Care for skin, hair <span className="it">and more.</span>
              </h2>
            </div>
            <Link className="lnk rv" href="/treatments/">
              All treatments
              <Icon id="i-arrow" />
            </Link>
          </div>
          <p className="lede" style={{ maxWidth: "60ch", marginTop: 16 }}>
            Care for skin, hair and small procedures, grouped the way patients ask for them.
          </p>
          <TreatmentWaterfall />
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="eyebrow rv">The clinic</span>
              <h2 className="h2">
                Small clinic. <span className="it">Unhurried care.</span>
              </h2>
            </div>
          </div>
          <Bento />
        </div>
      </section>
      <DoctorSection />
      <JourneyStack />
      <section>
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="eyebrow rv">Skin library</span>
              <h2 className="h2">
                Plain explanations, <span className="it">in my own words.</span>
              </h2>
            </div>
            <Link className="lnk rv" href="/skin-library/">
              All articles
              <Icon id="i-arrow" />
            </Link>
          </div>
          <p className="lede" style={{ maxWidth: "60ch", marginTop: 16, marginBottom: 40 }}>
            Plain explanations I have written for my patients.
          </p>
          <div className="lb-grid">
            {getArticles()
              .slice(0, 3)
              .map((a, i) => (
                <ArticleCard
                  key={a.slug}
                  meta="Skin library"
                  title={a.data.title}
                  blurb={a.data.description}
                  href={articleHref(a.slug)}
                  variant={i === 2 ? "dark" : undefined}
                  style={{ ["--d" as string]: `${i * 0.05}s` }}
                />
              ))}
          </div>
        </div>
      </section>
      <section className="vs-hours" style={{ background: "var(--night)", color: "var(--on-night)" }}>
        <div className="wrap vs-hours-grid">
          <div>
            <span className="eyebrow" style={{ color: "var(--champagne)" }}>
              Visit us
            </span>
            <h2 className="h2" style={{ color: "#fff", marginTop: 18 }}>
              Block A2, <span className="it">Janakpuri.</span>
            </h2>
            <p className="lede" style={{ color: "var(--on-night-2)", marginTop: 18 }}>
              {HOURS_SUMMARY}. Inside Prabhu Specialist Clinic.
            </p>
            <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <BookButton href="/visit/#book" />
              <Link className="ghost" href="/visit/">
                <Icon id="i-pin" />
                Plan your visit
              </Link>
            </div>
          </div>
          <WeekTimeline />
        </div>
      </section>
      <section>
        <div className="wrap" style={{ maxWidth: 820 }}>
          <span className="eyebrow rv">Questions people ask</span>
          <h2 className="h2" style={{ margin: "18px 0 36px" }}>
            Before you <span className="it">visit.</span>
          </h2>
          <FaqList
            items={[
              {
                q: "What can I expect at a first visit?",
                a: "A conversation, an examination and a plan. Nothing is started without your agreement.",
              },
              {
                q: <>Do you treat men and women?</>,
                a: <>Yes.</>,
              },
              {
                q: "Will I get the same advice online?",
                a: "No. Skin and hair problems need a physical examination, so we do not advise on cases over chat.",
              },
              {
                q: "How long does a first consultation take?",
                a: "Usually 30 to 45 minutes.",
              },
            ]}
          />
          <div style={{ marginTop: 40 }}>
            <EmergencyCallout title="In an emergency">
              call 108 or 112. Aishanya is not an emergency service.
            </EmergencyCallout>
          </div>
        </div>
      </section>
      <CtaBand
        title={
          <>
            Start with a <span className="it">conversation.</span>
          </>
        }
        lede="One consultation with me. I look, explain, and you decide in your own time."
      />
    </main>
  );
}
