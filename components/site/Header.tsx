"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { NAV, BOOK_HREF } from "@/lib/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  // Escape closes; Tab is trapped inside the open menu.
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = () =>
      Array.from(
        menu?.querySelectorAll<HTMLElement>("a[href], button") ?? [],
      ).filter((el) => !el.hasAttribute("disabled"));
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="hdr" id="hdr">
        <div className="wrap">
          <Link href="/" aria-label="Aishanya Aesthetic Centre home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="logo" src="/images/brand/logo.webp" alt="Aishanya Aesthetic Centre" width="250" height="84" />
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.label} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link className="book" href={BOOK_HREF}>
            <span className="ic">
              <Icon id="i-cal" />
            </span>
            <span className="lb">Book a consultation</span>
          </Link>
          <button
            className="burger"
            type="button"
            id="burger"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
            ref={burgerRef}
          >
            <Icon id="i-menu" />
          </button>
        </div>
      </header>
      <div
        className={`menu${open ? " open" : ""}`}
        id="menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        aria-hidden={!open}
      >
        <button type="button" id="menu-x" aria-label="Close menu" onClick={() => setOpen(false)}>
          ×
        </button>
        {NAV.map((n) => (
          <Link key={n.label} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
      </div>
    </>
  );
}
