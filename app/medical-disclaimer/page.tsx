import type { Metadata } from "next";
import { LegalPage } from "@/components/content/LegalPage";
import { getLegal, plain } from "@/lib/content";

const doc = () => {
  const d = getLegal().find((x) => x.slug === "medical-disclaimer");
  if (!d) throw new Error("missing legal content: medical-disclaimer");
  return d;
};

export const metadata: Metadata = {
  title: plain(doc().data.title).replace(/\s*\|.*$/, ""),
  description: plain(doc().data.description),
  alternates: { canonical: "/medical-disclaimer/" },
};

export default function Page() {
  return <LegalPage doc={doc()} />;
}
