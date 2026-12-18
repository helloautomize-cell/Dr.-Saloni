import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/art/sprite";
import { PageHero } from "@/components/sections/PageHero";
import { Toc, TocChips } from "@/components/ui/Toc";
import { FaqList } from "@/components/ui/Accordions";
import { ReviewerBox } from "@/components/ui/ReviewerBox";
import { EmergencyCallout } from "@/components/ui/EmergencyCallout";
import { CtaBand } from "@/components/ui/CtaBand";
import { RelatedCard } from "@/components/cards/cards";
import { BookButton } from "@/components/ui/buttons";
import { VideoFacade, VideoCard } from "@/components/ui/VideoFacade";
import { TREATMENTS, treatmentHref } from "@/lib/treatments";
import { videosForPage } from "@/lib/videos";
import { articlesForTreatment } from "@/lib/article-meta";
import { getArticles } from "@/lib/content";
import { ArticleCard } from "@/components/cards/cards";
import type { TreatmentDoc } from "@/lib/content";
import { site } from "@/lib/site-config";

const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
/** "November 2026" -> "2026-11" for schema.org dates. */
function isoMonth(s?: string) {
  if (!s) return undefined;
  const m = s.trim().toLowerCase().match(/^([a-z]+)\s+(\d{4})$/);
  if (!m) return undefined;
  const i = MONTHS.indexOf(m[1]);
  return i < 0 ? undefined : `${m[2]}-${String(i + 1).padStart(2, "0")}`;
}

function ledeOf(intro: string) {
  const m = intro.match(/\*\*Lede:\*\*\s*([\s\S]+)/) || intro.match(/<strong>Lede:<\/strong>\s*([\s\S]+)/);
  const raw = m ? m[1] : intro;
  return raw.replace(/<[^>]+>/g, "").replace(/\*\*/g, "").trim();
}

/** Renders a resources/content/treatments/*.md doc in the reference template. */
export function TreatmentPage({ doc }: { doc: TreatmentDoc }) {
  const { data } = doc;
  const self = TREATMENTS.find((t) => t.slug === doc.slug);
  const photo = data.heroImage ?? data.image ?? self?.image ?? null;
  const base = `https://${site.domain.value}`;
  const videos = videosForPage(`/treatments/${doc.slug}/`);
  const section = (name: string) =>
    doc.sections.find((s) => s.heading.toLowerCase().startsWith(name.toLowerCase()));

  const tocItems = [
    ...doc.sections
      .filter((s) => !/next step/i.test(s.heading) && !/frequently asked|questions/i.test(s.heading))
      .map((s, i) => ({ id: `sec-${i}`, label: s.heading })),
    ...(videos.length ? [{ id: "explains", label: "Dr. Saloni explains" }] : []),
    ...(data.faqs.length ? [{ id: "faqs", label: "Questions" }] : []),
  ];
  const idOf = (heading: string) =>
    doc.sections.findIndex((s) => s.heading === heading) >= 0
      ? `sec-${doc.sections.findIndex((s) => s.heading === heading)}`
      : "";

  const options = section("Options");
  // Hero "See the options" jumps to #options; pages without an Options section
  // jump to the closest equivalent (types / steps / assessment) instead.
  const altIdx = doc.sections.findIndex((s) => /^(types|the steps|peels by|how the doctor|treatment)/i.test(s.heading));
  const heroSecondary = options
    ? { href: "#options", label: "See the options" }
    : { href: `#sec-${altIdx >= 0 ? altIdx : 0}`, label: altIdx >= 0 && /^the steps/i.test(doc.sections[altIdx].heading) ? "See how it works" : "See the options" };
  const optionBlocks = options
    ? options.html
        .split(/<h3[^>]*>/)
        .slice(1)
        .map((chunk) => {
          const close = chunk.indexOf("</h3>");
          const title = chunk.slice(0, close).replace(/<[^>]+>/g, "").trim();
          const body = `<div>${chunk.slice(close + 5)}</div>`;
          return { title, body };
        })
    : [];
  const causes = section("Why it happens");
  const causeCards = causes
    ? Array.from(causes.html.matchAll(/<li><strong>(.*?)<\/strong>\s*([\s\S]*?)<\/li>/g), ([, title, body]) => ({
        title,
        body,
      }))
    : [];

  const next = section("Next step");
  const related = data.related
    .map((slug) => TREATMENTS.find((t) => t.slug === slug))
    .filter(Boolean);
  const all = getArticles();
  const articles = (articlesForTreatment(doc.slug)
    .map((s) => all.find((x) => x.slug === s))
    .filter(Boolean) as typeof all).slice(0, 3);

  return (
    <main className="pg pg-treatment" id="top">
      <PageHero
        secondaryHref={heroSecondary.href}
        secondaryLabel={heroSecondary.label}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Treatments", href: "/treatments/" },
          { label: data.title },
        ]}
        eyebrow={data.group}
        title={data.title}
        lede={ledeOf(doc.intro)}
        glance={
          data.glance ?? [
            { term: "First step", def: "A consultation and check" },
            { term: "Sessions", def: "Decided after assessment" },
            { term: "Downtime", def: "Depends on the option" },
            { term: "Important", def: "See risks and limits" },
          ]
        }
        image={photo ?? undefined}
        imageAlt={`Illustrative photograph for the ${data.title} page. The person shown is a model.`}
        photoBleed={Boolean(photo)}
        art={photo ? undefined : self?.art}
      />

      <section className="tp-detail-body" style={{ paddingTop: 0 }}>
        <div className="wrap tp-grid">
          <div>
            <Toc items={tocItems} ctaHref="/visit/#book" />
          </div>
          <div className="tp-art">
            <TocChips items={tocItems} />
            {doc.sections.map((s) => {
              const id = idOf(s.heading);
              const h = s.heading.toLowerCase();
              if (/next step/i.test(h)) return null;
              if (h.startsWith("options"))
                return (
                  <section key={s.heading} id={id} className="ar-text">
                    <span id="options" />
                    <h2>
                      {s.heading}
                    </h2>
                    {optionBlocks.length ? (
                      <div className="opt" style={{ marginTop: 24 }}>
                        {optionBlocks.map((o, i) => (
                          <details key={o.title}>
                            <summary>
                              <span className="opt-ic">
                                {photo ? (
                                  <Image
                                    src={`/images/${data.optionImages[i] ?? "textures/travertine"}.webp`}
                                    alt=""
                                    width={68}
                                    height={68}
                                    sizes="(max-width: 900px) 52px, 68px"
                                  />
                                ) : (
                                  <svg viewBox="0 0 80 80" aria-hidden="true" style={{ width: "100%", height: "100%", padding: 8 }}>
                                    <use href={`#${self?.art ?? "t-mnrf"}`} />
                                  </svg>
                                )}
                              </span>
                              <b>{o.title}</b>
                            </summary>
                            <div className="opt-b" dangerouslySetInnerHTML={{ __html: o.body }} />
                          </details>
                        ))}
                      </div>
                    ) : (
                      <div dangerouslySetInnerHTML={{ __html: options!.html }} />
                    )}
                  </section>
                );
              if (/see a doctor sooner/i.test(h))
                return (
                  <div key={s.heading} id={id} style={{ marginTop: 48 }}>
                    <EmergencyCallout title="See a doctor sooner if">
                      <span dangerouslySetInnerHTML={{ __html: s.html.replace(/<\/?p>/g, " ") }} />
                    </EmergencyCallout>
                  </div>
                );
              if (/frequently asked|questions/i.test(h))
                return data.faqs.length ? (
                  <section key={s.heading} id="faqs" className="ar-text">
                    <h2>
                      Questions
                    </h2>
                    <div style={{ marginTop: 16 }}>
                      <FaqList items={data.faqs} />
                    </div>
                  </section>
                ) : null;
              if (h.startsWith("why it happens") && causeCards.length === 4)
                return (
                  <section key={s.heading} id={id} className="ar-text">
                    <h2>{s.heading}</h2>
                    <div className="tp-cause-grid">
                      {causeCards.map((cause, i) => (
                        <article className={`tp-cause-card${i === 0 ? " tp-cause-feature" : ""}`} key={cause.title}>
                          <div className="tp-cause-image">
                            <Image
                              src={`/images/${data.causeImages[i]}.webp`}
                              alt=""
                              fill
                              sizes={i === 0 ? "(max-width: 900px) 100vw, 400px" : "(max-width: 900px) 100vw, 250px"}
                            />
                          </div>
                          <div className="tp-cause-copy">
                            <h3>{cause.title}</h3>
                            <p dangerouslySetInnerHTML={{ __html: cause.body }} />
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              return (
                <section key={s.heading} id={id} className="ar-text">
                  <h2>
                    {s.heading}
                  </h2>
                  <div dangerouslySetInnerHTML={{ __html: s.html }} />
                </section>
              );
            })}

            {videos.length > 0 && (
              <section className="ar-text tp-explains" id="explains">
                <VideoFacade video={videos[0]} />
                {videos.length > 1 && (
                  <div className="vr">
                    {videos.slice(1).map((video, i) => (
                      <VideoCard key={video.id} video={video} variant={(["vc1", "vc2", "vc3"] as const)[i % 3]} style={{ ["--d" as string]: `${i * 0.06}s` }} />
                    ))}
                  </div>
                )}
              </section>
            )}

            {next && (
              <div style={{ marginTop: 56 }}>
                <BookButton href="/visit/#book" />
                <p className="tp-disc" style={{ marginTop: 16 }}>
                  Please do not share medical details in the booking form.
                </p>
              </div>
            )}

            <div style={{ marginTop: 48 }}>
              <ReviewerBox lastReviewed={data.lastReviewed} />
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="tp-detail-related">
          <div className="wrap">
            <div className="head-row">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 className="h2" style={{ fontSize: "clamp(30px,3.4vw,44px)" }}>
                  Related <span className="it">treatments.</span>
                </h2>
              </div>
              <Link className="lnk rv" href="/treatments/">
                All treatments
                <Icon id="i-arrow" />
              </Link>
            </div>
            <div className="tp-rel-row">
              {related.map((t, i) => (
                <RelatedCard
                  key={t!.slug}
                  art={t!.art}
                  image={t!.image ?? undefined}
                  group={t!.group}
                  title={t!.name}
                  href={treatmentHref(t!.slug)}
                  style={{ ["--d" as string]: `${i * 0.06}s` }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="tp-detail-library" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head-row">
              <div>
                <span className="eyebrow">Questions, answered</span>
                <h2 className="h2" style={{ fontSize: "clamp(30px,3.4vw,44px)" }}>
                  In-depth <span className="it">answers.</span>
                </h2>
              </div>
              <Link className="lnk rv" href="/skin-library/">
                Skin library
                <Icon id="i-arrow" />
              </Link>
            </div>
            <div className="lb-grid">
              {articles.map((ar, i) => (
                <ArticleCard
                  key={ar.slug}
                  art={ar.data.art}
                  meta={ar.data.tag ?? "Skin library"}
                  title={ar.data.title}
                  blurb={ar.data.description}
                  href={ar.data.url}
                  style={{ ["--d" as string]: `${i * 0.05}s` }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        title={
          <>
            Start with a <span className="it">conversation.</span>
          </>
        }
        lede="One consultation with me. I look, explain, and you decide in your own time."
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            "@id": `${base}${data.url}#webpage`,
            url: `${base}${data.url}`,
            name: data.title,
            description: data.description,
            inLanguage: "en-IN",
            lastReviewed: isoMonth(data.lastReviewed),
            reviewedBy: { "@id": `${base}/dr-saloni-sinha/#physician` },
            author: { "@id": `${base}/dr-saloni-sinha/#physician` },
            publisher: { "@id": `${base}/#clinic` },
            about: {
              "@type": "MedicalProcedure",
              name: data.title,
              description: data.description,
              ...(data.procedureType
                ? { procedureType: `https://schema.org/${data.procedureType}Procedure` }
                : {}),
            },
          }),
        }}
      />
      {data.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: data.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            }),
          }}
        />
      )}
    </main>
  );
}
