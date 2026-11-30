import type { MetadataRoute } from "next";
import { getTreatments, getArticles } from "@/lib/content";
import { LEGAL_LINKS } from "@/components/content/LegalPage";
import { site } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain.value}`;
  const statics = [
    "",
    "/treatments/",
    "/dr-saloni-sinha/",
    "/visit/",
    "/skin-library/",
    ...LEGAL_LINKS.map((l) => `/${l.slug}/`),
  ];
  const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
  const reviewed = (s?: string) => {
    const m = s?.trim().toLowerCase().match(/^(?:(\d{1,2})\s+)?([a-z]+)\s+(\d{4})$/);
    const i = m ? MONTHS.indexOf(m[2]) : -1;
    return m && i >= 0 ? new Date(Date.UTC(Number(m[3]), i, m[1] ? Number(m[1]) : 1)) : undefined;
  };
  const urls: { url: string; lastModified?: Date }[] = [
    ...statics.map((u) => ({ url: u })),
    ...getTreatments().map((t) => ({ url: t.data.url, lastModified: reviewed(t.data.lastReviewed) })),
    ...getArticles().map((a) => ({ url: a.data.url, lastModified: reviewed(a.data.lastReviewed) })),
  ];
  return urls.map(({ url, lastModified }) => ({
    url: `${base}${url === "" ? "/" : url}`,
    ...(lastModified ? { lastModified } : {}),
  }));
}
