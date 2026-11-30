"use client";

import { usePathname } from "next/navigation";
import { Icon } from "@/components/art/sprite";
import { site, telHref, waHref } from "@/lib/site-config";
import { NAV, LEGAL_PAGES } from "@/lib/nav";

function pageName(pathname: string) {
  if (pathname === "/") return "the homepage";
  const nav = NAV.find((n) => n.href.startsWith(pathname));
  if (nav) return `the ${nav.label} page`;
  const legal = LEGAL_PAGES.find((l) => l.href.startsWith(pathname));
  if (legal) return `the ${legal.label} page`;
  if (pathname.startsWith("/treatments/")) return "a treatment page";
  if (pathname.startsWith("/skin-library/")) return "a skin library article";
  return "the website";
}

/** Mobile action bar (under 900px) + floating WhatsApp on desktop. */
export function ActionBar() {
  const pathname = usePathname();
  const wa = waHref(
    site.whatsapp.value,
    `Hello, I am looking at ${pageName(pathname ?? "/")} on aishanyaaesthetic.com and would like to book a consultation.`,
  );
  return (
    <>
      <a className="wa" data-track="click_whatsapp" href={wa} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
        <Icon id="i-wa" />
      </a>
      <nav className="mbar" aria-label="Quick actions">
        <a href="/visit/#book" data-track="click_book">
          <Icon id="i-cal" />
          Book
        </a>
        <a href={telHref(site.phone.value)} data-track="click_call">
          <Icon id="i-phone" />
          Call
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" data-track="click_whatsapp">
          <Icon id="i-wa" />
          WhatsApp
        </a>
      </nav>
    </>
  );
}
