import { Icon } from "@/components/art/sprite";

export type TocItem = { id: string; label: string };

/** Sticky "On this page" rail. The scrollspy (.on) is driven by SiteEffects. */
export function Toc({ items, ctaHref, ctaLabel = "Book a consultation" }: {
  items: TocItem[];
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <aside className="tp-toc" aria-label="On this page">
      <span className="tp-toc-h">On this page</span>
      <ol id="toc">
        {items.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`}>{t.label}</a>
          </li>
        ))}
      </ol>
      {ctaHref ? (
        <a className="tp-toc-cta" href={ctaHref}>
          {ctaLabel}
          <Icon id="i-arrow" />
        </a>
      ) : null}
    </aside>
  );
}

/** Mobile chip row shown instead of the TOC rail under 900px. */
export function TocChips({ items }: { items: TocItem[] }) {
  return (
    <nav className="tp-chips" aria-label="On this page">
      {items.map((t) => (
        <a key={t.id} href={`#${t.id}`}>
          {t.label}
        </a>
      ))}
    </nav>
  );
}
