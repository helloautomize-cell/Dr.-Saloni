import type { Metadata } from "next";
import { LegalPage } from "@/components/content/LegalPage";
import { getLegal, plain } from "@/lib/content";

const doc = () => {
  const d = getLegal().find((x) => x.slug === "appointments-and-refunds");
  if (!d) throw new Error("missing legal content: appointments-and-refunds");
  return d;
};

export const metadata: Metadata = {
  title: plain(doc().data.title).replace(/\s*\|.*$/, ""),
  description: plain(doc().data.description),
  alternates: { canonical: "/appointments-and-refunds/" },
};

export default function Page() {
  return <LegalPage doc={doc()} />;
}
