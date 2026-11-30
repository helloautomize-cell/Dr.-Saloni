import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { og } from "@/lib/seo";
import { Crumbs } from "@/components/ui/Crumbs";
import { ReviewerBox } from "@/components/ui/ReviewerBox";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/Accordions";
import { EmergencyCallout } from "@/components/ui/EmergencyCallout";
import { ArticleCard, RelatedCard } from "@/components/cards/cards";
import { Icon } from "@/components/art/sprite";
import { getArticles, md, plain } from "@/lib/content";
import { readingTime } from "@/lib/article-meta";
import { VideoCard } from "@/components/ui/VideoFacade";
import { videosForPage } from "@/lib/videos";
import { TREATMENTS, treatmentHref } from "@/lib/treatments";
import { HOURS_SUMMARY, site, telHref } from "@/lib/site-config";

export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticles().find((x) => x.slug === slug);
  if (!a) return {};
  const title = plain(a.data.title);
  const seo = a.data.seoTitle ? plain(a.data.seoTitle) : `${title} | Aishanya`;
  return {
    title: { absolute: seo },
    description: plain(a.data.description),
    alternates: { canonical: a.data.url },
    openGraph: og(seo, plain(a.data.description), a.data.url, "article"),
  };
}

const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
/** "17 November 2026" or "November 2026" -> ISO date for schema.org. */
function isoDate(s?: string) {
  if (!s) return undefined;
  const m = s.trim().toLowerCase().match(/^(?:(\d{1,2})\s+)?([a-z]+)\s+(\d{4})$/);
  const i = m ? MONTHS.indexOf(m[2]) : -1;
  if (!m || i < 0) return undefined;
  return `${m[3]}-${String(i + 1).padStart(2, "0")}${m[1] ? `-${m[1].padStart(2, "0")}` : ""}`;
}
function humanDate(iso?: string) {
  if (!iso) return undefined;
  const [y, mo, d] = iso.split("-").map(Number);
  const name = MONTHS[mo - 1];
  return `${d} ${name.charAt(0).toUpperCase()}${name.slice(1)} ${y}`;
}

const slugify = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const isFaq = (h: string) => /^frequently asked|^questions$/i.test(h);
const isUrgent = (h: string) => /^when to see a doctor/i.test(h);

/** Related treatment slugs linked in an older article's own "Related" section. */
function relatedSlugs(html: string) {
  return [...html.matchAll(/\/treatments\/([\w-]+)\//g)].map((m) => m[1]);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getArticles();
  const a = all.find((x) => x.slug === slug);
  if (!a) notFound();
  const { data } = a;
  const base = `https://${site.domain.value}`;
  const tag = data.tag ?? "Skin library";
  const readTime = readingTime(a.intro + a.sections.map((s) => s.html).join(" "));
  const videos = videosForPage(data.url);
  const variants = ["vc1", "vc2", "vc3"] as const;

  // An older article's "Related" prose becomes treatment cards; new articles list them in frontmatter
  const body = a.sections.filter((s) => !/^related$/i.test(s.heading));
  const relatedSec = a.sections.find((s) => /^related$/i.test(s.heading));
  const treatmentSlugs = [...new Set([...data.treatments, ...(relatedSec ? relatedSlugs(relatedSec.html) : [])])];
  const treatments = treatmentSlugs
    .map((s) => TREATMENTS.find((t) => t.slug === s))
    .filter((t): t is (typeof TREATMENTS)[number] => Boolean(t));
  type Doc = (typeof all)[number];
  const relatedSource: (Doc | undefined)[] = data.relatedArticles.length
    ? data.relatedArticles.map((s) => all.find((x) => x.slug === s))
    : all.filter((x) => x.slug !== slug).slice(0, 3);
  const relatedArticles = relatedSource.filter((x): x is Doc => Boolean(x));

  const toc = body
    .filter((s) => !isUrgent(s.heading))
    .map((s) => ({ id: isFaq(s.heading) ? "faqs" : slugify(s.heading), label: isFaq(s.heading) ? "Questions" : s.heading }))
    .filter((t) => !(t.id === "faqs" && !data.faqs.length));

  const published = data.datePublished;
  const reviewed = isoDate(data.lastReviewed);
  const reviewerId = `${base}/dr-saloni-sinha/#physician`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${base}${data.url}#webpage`,
        url: `${base}${data.url}`,
        name: plain(data.title),
        headline: plain(data.title),
        description: plain(data.description),
        inLanguage: "en-IN",
        ...(published ? { datePublished: published } : {}),
        ...(reviewed ? { dateModified: reviewed, lastReviewed: reviewed } : {}),
        author: { "@id": reviewerId },
        reviewedBy: { "@id": reviewerId },
        publisher: { "@id": `${base}/#clinic` },
        isPartOf: { "@id": `${base}/#website` },
        audience: { "@type": "PatientAudience" },
        ...(data.about ? { about: { "@type": data.about.type, name: data.about.name } } : {}),
        ...(treatments.length
          ? {
              mentions: treatments.map((t) => ({
                "@type": "MedicalProcedure",
                name: t.name,
                url: `${base}${treatmentHref(t.slug)}`,
              })),
            }
          : {}),
        relatedLink: relatedArticles.map((x) => `${base}${x.data.url}`),
      },
      ...(data.faqs.length
        ? [
            {
              "@type": "FAQPage",
              "@id": `${base}${data.url}#faq`,
              mainEntity: data.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <main className="pg pg-article" id="top">
      <section className="tp-hero" style={{ paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="wrap">
          <Crumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Skin library", href: "/skin-library/" },
              { label: plain(data.title) },
            ]}
          />
          <div className="ar-hero-head">
            {data.art && !data.image ? (
              <span className="th-art ar-hero-art rv" aria-hidden="true">
                <svg viewBox="0 0 80 80">
                  <use href={`#${data.art}`} />
                </svg>
              </span>
            ) : null}
            <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
              {tag}
            </span>
          </div>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
            {plain(data.title)}
          </h1>
          <p className="lede rv" style={{ ["--d" as string]: ".15s" }}>
            {plain(data.description)}
          </p>
          <div className="tp-by rv" style={{ ["--d" as string]: ".2s" }}>
            <span className="tp-mono">SS</span>
            <span>
              <b>Written and medically reviewed by Dr. Saloni Sinha</b>
              <small>
                {readTime}
                {published ? ` · Published ${humanDate(published)}` : ""}
                {data.lastReviewed ? ` · Last reviewed ${plain(data.lastReviewed)}` : ""}
              </small>
            </span>
          </div>
        </div>
        {data.image ? (
          <div className="wrap" style={{ marginTop: 48 }}>
            <div
              className="rv"
              style={{ position: "relative", height: "clamp(220px,38vw,420px)", borderRadius: 28, overflow: "hidden" }}
            >
              <Image
                src={`/images/${data.image}.webp`}
                alt="Warm abstract banner for the skin library in ivory and wine tones."
                fill
                sizes="(max-width: 960px) 100vw, 1180px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        ) : null}
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="wrap ar-grid">
          <div className="ar-text ar-article">
            {a.intro ? <div className="ar-key ar-answer" dangerouslySetInnerHTML={{ __html: md(a.intro) }} /> : null}
            {body.map((s) => {
              if (isFaq(s.heading))
                return data.faqs.length ? (
                  <section key={s.heading} id="faqs">
                    <h2 className="ar-h2">
                      Frequently asked <span className="it">questions.</span>
                    </h2>
                    <div style={{ marginTop: 16 }}>
                      <FaqList items={data.faqs} />
                    </div>
                  </section>
                ) : null;
              if (isUrgent(s.heading))
                return (
                  <div key={s.heading} id={slugify(s.heading)} style={{ marginTop: 48 }}>
                    <EmergencyCallout title={s.heading}>
                      <span dangerouslySetInnerHTML={{ __html: s.html.replace(/<\/?p>/g, " ") }} />
                    </EmergencyCallout>
                  </div>
                );
              return (
                <section key={s.heading} id={slugify(s.heading)}>
                  <h2 className="ar-h2">{s.heading}</h2>
                  <div dangerouslySetInnerHTML={{ __html: s.html }} />
                </section>
              );
            })}
            {videos.length > 0 && (
              <section id="dr-saloni-explains" style={{ paddingBlock: 0 }}>
                <h2 className="ar-h2">
                  Dr. Saloni <span className="it">explains.</span>
                </h2>
                <div className="vr" style={{ marginTop: 20 }}>
                  {videos.map((video, i) => (
                    <VideoCard key={video.id} video={video} variant={variants[i % 3]} />
                  ))}
                </div>
              </section>
            )}

            {(treatments.length > 0 || relatedArticles.length > 0) && (
              <nav className="ar-key ar-related" aria-label="Related reading" style={{ marginTop: 56 }}>
                <b>Related reading</b>
                <ul>
                  {treatments.map((t) => (
                    <li key={t.slug}>
                      <Link href={treatmentHref(t.slug)}>{t.name}</Link>
                      <span> · treatment at Aishanya</span>
                    </li>
                  ))}
                  {relatedArticles.map((x) => (
                    <li key={x.slug}>
                      <Link href={x.data.url}>{plain(x.data.title)}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            <div style={{ marginTop: 48 }}>
              <ReviewerBox lastReviewed={data.lastReviewed} />
            </div>

            <aside className="ar-key ar-visit" aria-label="Visit the clinic">
              <b>{site.name.value} · {site.doctor.name.value}</b>
              <p>
                {site.address.value} (inside {site.insideOf.value})
                <br />
                Phone and WhatsApp: <a href={telHref(site.phone.value)}>{site.phone.value}</a>
                <br />
                {HOURS_SUMMARY}
              </p>
              <p className="tp-disc">
                This page is general information and does not replace an in-person consultation. Aishanya is
                not an emergency service. In an emergency, call 108 or 112.
              </p>
            </aside>
          </div>
          <aside className="ar-side">
            {toc.length > 2 && (
              <nav className="ar-toc" aria-label="On this page">
                <span className="eyebrow">On this page</span>
                <ol>
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="ar-card" style={{ marginTop: toc.length > 2 ? 28 : 0 }}>
              <span className="eyebrow">Ask the doctor</span>
              <p>Bring your question to a consultation with Dr. Saloni.</p>
              <a className="tp-toc-cta" href="/visit/#book">
                Book a consultation
                <Icon id="i-arrow" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {treatments.length > 0 && (
        <section>
          <div className="wrap">
            <div className="head-row">
              <div>
                <span className="eyebrow">Related treatments</span>
                <h2 className="h2" style={{ fontSize: "clamp(30px,3.4vw,44px)" }}>
                  At the <span className="it">clinic.</span>
                </h2>
              </div>
              <Link className="lnk rv" href="/treatments/">
                All treatments
                <Icon id="i-arrow" />
              </Link>
            </div>
            <div className="tp-rel-row">
              {treatments.slice(0, 3).map((t, i) => (
                <RelatedCard
                  key={t.slug}
                  art={t.art}
                  group={t.group}
                  title={t.name}
                  href={treatmentHref(t.slug)}
                  style={{ ["--d" as string]: `${i * 0.06}s` }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedArticles.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="head-row">
              <div>
                <span className="eyebrow">More answers</span>
                <h2 className="h2" style={{ fontSize: "clamp(30px,3.4vw,44px)" }}>
                  Keep <span className="it">reading.</span>
                </h2>
              </div>
              <Link className="lnk rv" href="/skin-library/">
                Skin library
                <Icon id="i-arrow" />
              </Link>
            </div>
            <div className="lb-grid">
              {relatedArticles.slice(0, 3).map((x, i) => (
                <ArticleCard
                  key={x.slug}
                  meta={x.data.tag ?? "Skin library"}
                  title={plain(x.data.title)}
                  blurb={plain(x.data.description)}
                  href={x.data.url}
                  art={x.data.art}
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
        lede="One consultation with Dr. Saloni. She looks, explains, and you decide in your own time."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
    </main>
  );
}
