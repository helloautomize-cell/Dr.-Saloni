import type { Metadata } from "next";
import { LegalPage } from "@/components/content/LegalPage";
import { getLegal, plain } from "@/lib/content";

const doc = () => {
  const d = getLegal().find((x) => x.slug === "terms-of-use");
  if (!d) throw new Error("missing legal content: terms-of-use");
  return d;
};

export const metadata: Metadata = {
  title: plain(doc().data.title).replace(/\s*\|.*$/, ""),
  description: plain(doc().data.description),
  alternates: { canonical: "/terms-of-use/" },
};

export default function Page() {
  return <LegalPage doc={doc()} />;
}
