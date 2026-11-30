import Link from "next/link";
import { site } from "@/lib/site-config";

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail with BreadcrumbList structured data. */
export function Crumbs({ items, style }: { items: Crumb[]; style?: React.CSSProperties }) {
  const base = `https://${site.domain.value}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: base + c.href } : {}),
    })),
  };
  return (
    <>
      <nav className="crumb rv" aria-label="Breadcrumb" style={style}>
        {items.map((c, i) => (
          <span key={i} style={{ display: "contents" }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href && i < items.length - 1 ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined}>{c.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
