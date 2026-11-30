import type { Metadata } from "next";
import { og } from "@/lib/seo";
import { AboutProfile } from "@/components/sections/AboutProfile";
import { getPage } from "@/lib/content";

export const metadata: Metadata = {
  title: { absolute: "Dr. Saloni Sinha | ENT, Rhinoplasty and Facial Aesthetic Surgeon, Delhi" },
  description:
    "Dr. Saloni Sinha is an ENT, rhinoplasty and facial aesthetic surgeon in Janakpuri, Delhi, with fellowships in rhinoplasty and facial aesthetic surgery. MBBS, MS (ENT), DMC reg. no. 57646.",
  alternates: { canonical: "/dr-saloni-sinha/" },
  openGraph: og(
    "Dr. Saloni Sinha | ENT, Rhinoplasty and Facial Aesthetic Surgeon",
    "MBBS, MS (ENT), Fellowship in Rhinoplasty, Fellowship in Facial Aesthetic Surgery. Aishanya Aesthetic Centre, Janakpuri, New Delhi.",
    "/dr-saloni-sinha/",
  ),
};

export default function Page() {
  getPage("about");
  return <AboutProfile />;
}
