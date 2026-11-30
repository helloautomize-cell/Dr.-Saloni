// Library article helpers. Tags, icons and treatment links live in each
// article's frontmatter; the generated index is lib/library.ts.

import { TREATMENT_ARTICLES } from "@/lib/library";

export type ArticleTag =
  | "Choosing care"
  | "Skin"
  | "Laser"
  | "Face"
  | "Hair"
  | "Minor procedures"
  | "Your visit";

export const ARTICLE_TAG_ORDER: ArticleTag[] = [
  "Choosing care",
  "Skin",
  "Face",
  "Laser",
  "Hair",
  "Minor procedures",
  "Your visit",
];

export function readingTime(text: string) {
  const words = text.replace(/<[^>]+>|\*|#|\[|\]/g, " ").trim().split(/\s+/).length;
  return `${Math.max(2, Math.round(words / 180))} min read`;
}

/** Library articles that answer questions about a treatment, most specific first. */
export function articlesForTreatment(slug: string): string[] {
  return TREATMENT_ARTICLES[slug] ?? ["what-happens-at-a-first-skin-consultation"];
}
