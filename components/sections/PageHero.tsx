import Image from "next/image";
import { Icon } from "@/components/art/sprite";
import { TpArchArt } from "@/components/art/tp-arch-art";
import { Crumbs, type Crumb } from "@/components/ui/Crumbs";
import { BookButton, GhostButton } from "@/components/ui/buttons";
import { site } from "@/lib/site-config";

export type GlanceItem = { term: string; def: string };

/** Inner-page hero: arched illustration frame, floating chips, at-a-glance strip. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lede,
  glance,
  image,
  imageAlt,
  showReviewedBy = true,
  photoBleed = false,
  art,
  secondaryHref = "#options",
  secondaryLabel = "See the options",
}: {
  crumbs: Crumb[];
  secondaryHref?: string;
  secondaryLabel?: string;
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  glance: GlanceItem[];
  image?: string;
  imageAlt?: string;
  showReviewedBy?: boolean;
  photoBleed?: boolean;
  /** sprite symbol shown in the arch when the page has no photograph */
  art?: string;
}) {
  return (
    <section className={`tp-hero${photoBleed ? " tp-photo-hero" : ""}`}>
      <div className="wrap tp-hero-grid">
        <div className="tp-hero-txt">
          <Crumbs items={crumbs} />
          <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
            {eyebrow}
          </span>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
            {title}
          </h1>
          <p className="lede rv" style={{ ["--d" as string]: ".15s" }}>
            {lede}
          </p>
          {showReviewedBy ? (
            <div className="tp-by rv" style={{ ["--d" as string]: ".2s" }}>
              <span className="tp-mono">SS</span>
              <span>
                <b>By Dr. Saloni Sinha</b>
                <small>
                  {site.doctor.qualifications.value} · Last reviewed November 2026
                </small>
              </span>
            </div>
          ) : null}
          <div className="tp-cta rv" style={{ ["--d" as string]: ".25s" }}>
            <BookButton href="/visit/#book" />
            <GhostButton href={secondaryHref} icon="i-arrow">
              {secondaryLabel}
            </GhostButton>
          </div>
        </div>
        <div className="tp-hero-art rv" style={{ ["--d" as string]: ".15s" }}>
          {photoBleed && image ? (
            <>
              <div className="tp-bleed">
                <Image
                  src={`/images/${image}.webp`}
                  alt={imageAlt ?? ""}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, (max-width: 1576px) 52vw, 820px"
                  className="tp-bleed-img"
                />
              </div>
              <p className="tp-photo-cap">Illustrative model. Not a patient.</p>
            </>
          ) : (
            <>
              <div className="tp-arch">
                <div className="tp-arch-in">
                  {image ? (
                    <Image
                      src={`/images/${image}.webp`}
                      alt={imageAlt ?? ""}
                      fill
                      sizes="(max-width: 960px) 90vw, 560px"
                      style={{ objectFit: "cover", borderRadius: 20 }}
                    />
                  ) : art ? (
                    <div
                      aria-hidden="true"
                      style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}
                    >
                      <svg viewBox="0 0 80 80" style={{ width: "62%", height: "62%" }}>
                        <use href={`#${art}`} />
                      </svg>
                    </div>
                  ) : (
                    <TpArchArt />
                  )}
                </div>
              </div>
              <div className="tp-float f1">
                <Icon id="i-eye" />
                <span>
                  <b>Cause first</b>
                  <small>Checked by the doctor herself</small>
                </span>
              </div>
              <div className="tp-float f2">
                <Icon id="i-doc" />
                <span>
                  <b>Plan in writing</b>
                  <small>If you would like one</small>
                </span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="wrap">
        <dl className="tp-glance rv">
          {glance.map((g) => (
            <div key={g.term}>
              <dt>{g.term}</dt>
              <dd>{g.def}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
