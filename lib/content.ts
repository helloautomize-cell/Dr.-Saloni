import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { z } from "zod";

const CONTENT = path.join(process.cwd(), "resources/content");
const DEV = process.env.NODE_ENV !== "production";

/* ---------- frontmatter schemas ---------- */

const faqSchema = z.object({ q: z.string(), a: z.string() });

const baseFrontmatter = z.object({
  title: z.string(),
  url: z.string(),
  description: z.string(),
  reviewer: z.string().optional(),
  lastReviewed: z.string().optional(),
  image: z.string().optional(),
  noindex: z.boolean().optional(),
});

const treatmentImage = z.string().regex(/^(treatments|textures|blog)\/[a-z0-9-]+$/);
const treatmentFrontmatter = baseFrontmatter.extend({
  group: z.enum(["Facial surgery", "Skin", "Laser", "Face and ageing", "Hair", "Minor procedures"]),
  order: z.number().optional(),
  /** title tag override; the frontmatter title is the on-page H1 */
  seoTitle: z.string().optional(),
  glance: z.array(z.object({ term: z.string(), def: z.string() })).length(4).optional(),
  procedureType: z.enum(["Surgical", "Noninvasive", "Percutaneous"]).optional(),
  related: z.array(z.string()).default([]),
  faqs: z.array(faqSchema).default([]),
  heroImage: treatmentImage.optional(),
  causeImages: z.array(treatmentImage).length(4),
  optionImages: z.array(treatmentImage).min(1),
});

const articleTag = z.enum(["Choosing care", "Skin", "Laser", "Face", "Hair", "Minor procedures", "Your visit"]);
const articleFrontmatter = baseFrontmatter.extend({
  image: z.string().optional(),
  /** title tag; the frontmatter title is the on-page H1 */
  seoTitle: z.string().optional(),
  datePublished: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  tag: articleTag.optional(),
  /** sprite symbol id for the article icon */
  art: z.string().optional(),
  /** treatment slugs this article supports (links both ways) */
  treatments: z.array(z.string()).default([]),
  relatedArticles: z.array(z.string()).default([]),
  about: z.object({ type: z.enum(["MedicalCondition", "MedicalProcedure"]), name: z.string() }).optional(),
  faqs: z.array(faqSchema).default([]),
});
const legalFrontmatter = baseFrontmatter.extend({
  lastUpdated: z.string().optional(),
  legalReview: z.string().optional(),
});

/* ---------- [CONFIRM] markers ---------- */

const CONFIRM_RE = /\[CONFIRM(?:\s*([^\]]*))?\]/g;

/** Dev: turn [CONFIRM ...] into the amber chip markup. Prod: strip to nothing. */
function markConfirms(text: string) {
  if (!DEV) return text.replace(CONFIRM_RE, "");
  return text.replace(
    CONFIRM_RE,
    (_, note) =>
      `<span class="confirm" title="Unconfirmed: ${note ? note.trim() : "client to verify"}"></span>`,
  );
}

/** Sections of a markdown doc split on ## headings. */
export type Section = { heading: string; html: string };

export function md(text: string) {
  return marked.parse(markConfirms(text), { async: false }) as string;
}

export function splitSections(body: string): { intro: string; sections: Section[] } {
  // drop the leading # title (frontmatter already has it)
  // (trim first: gray-matter can leave blank lines before the title)
  const cleaned = body.trim().replace(/^#\s+[^\n]*(\n|$)/, "").trim();
  const parts = cleaned.split(/^## /m);
  const intro = parts[0].trim();
  const sections: Section[] = parts.slice(1).map((p) => {
    const nl = p.indexOf("\n");
    return {
      heading: nl === -1 ? p.trim() : p.slice(0, nl).trim(),
      html: md(nl === -1 ? "" : p.slice(nl + 1)),
    };
  });
  return { intro, sections };
}

function load(dir: string) {
  const dirPath = path.join(CONTENT, dir);
  return readdirSync(dirPath)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const raw = readFileSync(path.join(dirPath, file), "utf8");
      return { file: `${dir}/${file}`, ...matter(raw) };
    });
}

function validate<T>(schema: z.ZodType<T>, data: unknown, file: string): T {
  const r = schema.safeParse(data);
  if (!r.success) {
    throw new Error(
      `Invalid frontmatter in ${file}:\n${r.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`,
    );
  }
  return r.data;
}

/* ---------- public API ---------- */

export type TreatmentDoc = {
  slug: string;
  group: "Facial surgery" | "Skin" | "Laser" | "Face and ageing" | "Hair" | "Minor procedures";
  data: z.infer<typeof treatmentFrontmatter>;
  intro: string;
  sections: Section[];
};

export function getTreatments(): TreatmentDoc[] {
  return load("treatments").map(({ file, data, content }) => {
    const front = validate(treatmentFrontmatter, data, file);
    const slug = path.basename(file, ".md");
    if (front.url !== `/treatments/${slug}/`)
      throw new Error(`url mismatch in ${file}: ${front.url}`);
    const { intro, sections } = splitSections(content);
    return { slug, group: front.group, data: front, intro, sections };
  });
}

export type ArticleDoc = {
  slug: string;
  data: z.infer<typeof articleFrontmatter>;
  intro: string;
  sections: Section[];
};

export function getArticles(): ArticleDoc[] {
  return load("library")
    .filter(({ file }) => !file.endsWith("_index.md"))
    .map(({ file, data, content }) => {
      const front = validate(articleFrontmatter, data, file);
      const slug = path.basename(file, ".md");
      const { intro, sections } = splitSections(content);
      return { slug, data: front, intro, sections };
    })
    .sort((a, b) => (b.data.datePublished ?? "").localeCompare(a.data.datePublished ?? ""));
}

export type LegalDoc = {
  slug: string;
  data: z.infer<typeof legalFrontmatter>;
  intro: string;
  sections: Section[];
};

export function getLegal(): LegalDoc[] {
  return load("legal").map(({ file, data, content }) => {
    const front = validate(legalFrontmatter, data, file);
    const { intro, sections } = splitSections(content);
    return { slug: path.basename(file, ".md"), data: front, intro, sections };
  });
}

export function getPage(name: string) {
  const file = `pages/${name}.md`;
  const { data, content } = matter(readFileSync(path.join(CONTENT, file), "utf8"));
  return { file, data: validate(baseFrontmatter, data, file), body: content };
}

/** Raw frontmatter data + markdown body for a content file (markers intact). */
export function getRawDoc(dir: string, slug: string) {
  const { data, content } = matter(
    readFileSync(path.join(CONTENT, dir, `${slug}.md`), "utf8"),
  );
  return { file: `${dir}/${slug}.md`, data, body: content };
}

/** Plain-text version of a slot, chips stripped (for metadata etc). */
export function plain(text: string) {
  return text.replace(CONFIRM_RE, "").trim();
}
