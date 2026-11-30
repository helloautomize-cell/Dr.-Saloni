import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/art/sprite";

/** Related-treatment card (.rc). */
export function RelatedCard({
  art,
  image,
  group,
  title,
  href = "/treatments/",
  style,
}: {
  art: string;
  image?: string;
  group: string;
  title: string;
  href?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Link className="rc rv" href={href} style={style}>
      <span className="rc-art">
        {image ? (
          <Image src={`/images/${image}.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 400px" />
        ) : (
          <svg viewBox="0 0 80 80" aria-hidden="true">
            <use href={`#${art}`} />
          </svg>
        )}
      </span>
      <span className="rc-g">{group}</span>
      <h3>{title}</h3>
      <span className="rc-go">
        Read more
        <Icon id="i-arrow" />
      </span>
    </Link>
  );
}

/** Skin-library article card (.la). Variants: tall, dark, rose, art image. */
export function ArticleCard({
  meta,
  readTime,
  title,
  blurb,
  variant,
  href = "/skin-library/",
  art,
  style,
}: {
  meta: string;
  readTime?: string;
  title: string;
  blurb?: string;
  variant?: "tall" | "dark" | "rose" | "a1" | "a2";
  href?: string;
  /** sprite symbol id shown as the card icon */
  art?: string | null;
  style?: React.CSSProperties;
}) {
  const cls = [
    "la rv",
    variant === "tall" || variant === "a1" || variant === "a2" ? "la-tall" : "",
    variant === "dark" ? "la-dark" : "",
    variant === "rose" ? "la-rose" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Link className={cls} href={href} style={style}>
      {variant === "a1" || variant === "a2" ? (
        <span className={`la-art la-${variant}`} aria-hidden="true"></span>
      ) : art ? (
        <span className="la-ic" aria-hidden="true">
          <svg viewBox="0 0 80 80">
            <use href={`#${art}`} />
          </svg>
        </span>
      ) : null}
      <span className="lb-meta">
        <b>{meta}</b>
        {readTime}
      </span>
      <h3>{title}</h3>
      {blurb ? <p>{blurb}</p> : null}
    </Link>
  );
}

/** Featured library article (.lb-feat). */
export function FeaturedArticle() {
  return (
    <Link className="lb-feat rv" href="/skin-library/">
      <span className="lb-feat-art">
        <span className="lb-orb"></span>
        <svg viewBox="0 0 200 200" className="lb-sun" aria-hidden="true">
          <circle cx="100" cy="100" r="34" />
          <path d="M100 30v20M100 150v20M30 100h20M150 100h20M51 51l14 14M135 135l14 14M51 149l14-14M135 65l14-14" />
        </svg>
      </span>
      <span className="lb-feat-txt">
        <span className="lb-meta">
          <b>Everyday care</b>6 min read
        </span>
        <h2>
          Sunscreen in a Delhi summer: <span className="it">a practical guide.</span>
        </h2>
        <p>
          How much to use, how often to reapply, and how to choose one that does not feel heavy on
          Indian skin.
        </p>
        <span className="lb-by">
          <span className="tp-mono">SS</span>By Dr. Saloni Sinha
        </span>
      </span>
    </Link>
  );
}

/** "Getting here" card (.gh-c). */
export function GettingHereCard({
  icon,
  title,
  children,
  style,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div className="gh-c rv" style={style}>
      {icon}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
