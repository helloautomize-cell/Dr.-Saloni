"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/cards/cards";
import { ARTICLE_TAG_ORDER, type ArticleTag } from "@/lib/article-meta";
import { formatPublished } from "@/lib/format-date";

/** Only what a card needs, so the page does not ship every article's full text to the browser. */
export type LibraryCardData = {
  slug: string;
  data: { tag?: ArticleTag; datePublished?: string; title: string; description: string; url: string; art?: string };
};

/** Library grid with filter chips (client for state). */
export function LibraryGrid({ articles }: { articles: LibraryCardData[] }) {
  const [filter, setFilter] = useState<ArticleTag | "All">("All");
  const tagOf = (a: LibraryCardData) => a.data.tag;
  const chips: (ArticleTag | "All")[] = [
    "All",
    ...ARTICLE_TAG_ORDER.filter((t) => articles.some((a) => tagOf(a) === t)),
  ];
  const visible = articles.filter((a) => filter === "All" || tagOf(a) === filter);
  return (
    <>
      <div className="th-tabs rv" role="tablist" style={{ marginTop: 0 }}>
        {chips.map((c) => (
          <button
            key={c}
            className={filter === c ? "on" : ""}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
            <i>{c === "All" ? articles.length : articles.filter((a) => tagOf(a) === c).length}</i>
          </button>
        ))}
      </div>
      <div className="lb-grid" style={{ marginTop: 32 }}>
        {visible.map((a, i) => (
          <ArticleCard
            key={a.slug}
            meta={tagOf(a) ?? "Library"}
            readTime={formatPublished(a.data.datePublished)}
            title={a.data.title}
            blurb={a.data.description}
            href={a.data.url}
            art={a.data.art}
            variant={i % 3 === 2 ? "dark" : undefined}
            style={{ ["--d" as string]: `${(i % 3) * 0.05}s` }}
          />
        ))}
      </div>
    </>
  );
}
