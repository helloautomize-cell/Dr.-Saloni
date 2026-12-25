import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { Crumbs } from "@/components/ui/Crumbs";
import { VideoCard } from "@/components/ui/VideoFacade";
import { CtaBand } from "@/components/ui/CtaBand";
import { LibraryGrid } from "@/components/content/LibraryGrid";
import { getArticles } from "@/lib/content";
import { articleHref } from "@/lib/library";
import { formatPublished } from "@/lib/format-date";
import { videosForPage } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Skin Library: Doctor-Reviewed Guides",
  description:
    "Doctor-reviewed answers on acne, scars, pigmentation, laser, injectables, hair loss, moles and choosing a clinic, from Dr. Saloni Sinha in Janakpuri, Delhi.",
  alternates: { canonical: "/skin-library/" },
  openGraph: og(
    "Skin library | Aishanya Aesthetic Centre",
    "Plain-language guides written by Dr. Saloni Sinha.",
    "/skin-library/",
  ),
};

export default function Page() {
  const articles = getArticles();
  const videos = videosForPage("/skin-library/");
  const variants = ["vc1", "vc2", "vc3"] as const;
  const [first, ...rest] = articles;
  return (
    <main className="pg" id="top">
      <section className="tp-hero" style={{ paddingBottom: "clamp(40px,5vw,64px)" }}>
        <div className="wrap">
          <Crumbs items={[{ label: "Home", href: "/" }, { label: "Skin library" }]} />
          <span className="eyebrow rv" style={{ ["--d" as string]: ".05s" }}>
            Skin library
          </span>
          <h1 className="tp-h1 rv" style={{ ["--d" as string]: ".1s" }}>
            Skin, explained <span className="it">plainly.</span>
          </h1>
          <p className="lede rv" style={{ ["--d" as string]: ".15s" }}>
            Detailed answers to the questions patients ask most, written and reviewed by Dr. Saloni
            Sinha. They inform, they do not replace a consultation.
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap">
          {first && (
            <a className="lb-feat rv" href={articleHref(first.slug)}>
              <span className="lb-feat-art">
                {first.data.image || !first.data.art ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={`/images/${first.data.image ?? "blog/skin-library-banner"}.webp`}
                    alt=""
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <span className="lb-feat-ic" aria-hidden="true">
                    <svg viewBox="0 0 80 80">
                      <use href={`#${first.data.art}`} />
                    </svg>
                  </span>
                )}
              </span>
              <span className="lb-feat-txt">
                <span className="lb-meta">
                  <b>Latest</b>
                  {first.data.tag ?? "Library"}
                  {formatPublished(first.data.datePublished)}
                </span>
                <h2>{first.data.title}</h2>
                <p>{first.data.description}</p>
                <span className="lb-by">
                  <span className="tp-mono">SS</span>By Dr. Saloni Sinha
                </span>
              </span>
            </a>
          )}
          <LibraryGrid
            articles={rest.map((a) => ({
              slug: a.slug,
              data: {
                tag: a.data.tag,
                datePublished: a.data.datePublished,
                title: a.data.title,
                description: a.data.description,
                url: a.data.url,
                art: a.data.art,
              },
            }))}
          />
          {videos.length > 0 && (
            <div className="vr" style={{ marginTop: 56 }}>
              {videos.map((video, i) => (
                <VideoCard key={video.id} video={video} variant={variants[i % 3]} style={{ ["--d" as string]: `${i * 0.06}s` }} />
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand
        title={
          <>
            Prefer to ask in <span className="it">person?</span>
          </>
        }
        lede="Bring your questions to a consultation. I will look, explain, and you decide."
      />
    </main>
  );
}
