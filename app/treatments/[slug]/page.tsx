import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { notFound } from "next/navigation";
import { TreatmentPage } from "@/components/content/TreatmentPage";
import { getTreatments, plain } from "@/lib/content";

export function generateStaticParams() {
  return getTreatments().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const t = getTreatments().find((x) => x.slug === slug);
  if (!t) return {};
  const name = plain(t.data.title);
  return {
    title: { absolute: t.data.seoTitle ? plain(t.data.seoTitle) : `${name} in Janakpuri, Delhi | Dr. Saloni Sinha` },
    description: plain(t.data.description),
    alternates: { canonical: t.data.url },
    openGraph: og(`${name} | Dr. Saloni Sinha, Aishanya Aesthetic Centre`, plain(t.data.description), t.data.url, "article"),
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getTreatments().find((x) => x.slug === slug);
  if (!doc) notFound();
  return <TreatmentPage doc={doc} />;
}
