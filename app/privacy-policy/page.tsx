import type { Metadata } from "next";
import { LegalPage } from "@/components/content/LegalPage";
import { getLegal, plain } from "@/lib/content";

const doc = () => {
  const d = getLegal().find((x) => x.slug === "privacy-policy");
  if (!d) throw new Error("missing legal content: privacy-policy");
  return d;
};

export const metadata: Metadata = {
  title: plain(doc().data.title).replace(/\s*\|.*$/, ""),
  description: plain(doc().data.description),
  alternates: { canonical: "/privacy-policy/" },
};

export default function Page() {
  return <LegalPage doc={doc()} />;
}
