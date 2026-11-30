"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { NAV, BOOK_HREF } from "@/lib/nav";
import { site, telHref } from "@/lib/site-config";

/** Homepage-only cover hero: dark wine stage, giant masthead, portrait. */
export function CoverHero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("in")));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    };
    c.addEventListener("pointermove", move);
    return () => c.removeEventListener("pointermove", move);
  }, []);

  const openMenu = () => document.getElementById("burger")?.click();

  return (
    <div className="cv" id="cover" ref={ref}>
      <div className="cv-sky"></div>
      <div className="cv-frame"></div>
      <div className="cv-hd">
        <Link className="cv-brand" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/brand/logo-mark.webp" alt="" width="84" height="84" />
          <span>
            <b>Aishanya</b>
            <small>Aesthetic Centre</small>
          </span>
        </Link>
        <nav aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link className="cv-pill cv-top" href={BOOK_HREF}>
          Book a consultation
        </Link>
        <button className="cv-menu" type="button" aria-label="Open menu" onClick={openMenu}>
          <svg
            width="18"
            height="10"
            viewBox="0 0 18 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M0 1h18M0 9h18" />
          </svg>
        </button>
      </div>
      <div className="cv-issue cv-cap cv-fade cd3">
        <span>The face issue</span>
        <span>Janakpuri, New Delhi</span>
      </div>
      <div className="cv-mast" aria-hidden="true">
        <span className="cv-mask">
          <span>Aishanya</span>
        </span>
      </div>
      <div className="cv-rim"></div>
      <div className="cv-her">
        <Image
          src="/images/doctor/dr-saloni-cutout.webp"
          alt="Dr. Saloni Sinha, ENT, rhinoplasty and facial aesthetic surgeon at Aishanya Aesthetic Centre"
          width={1122}
          height={1402}
          priority
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 45vw"
        />
      </div>
      <div className="cv-lines cv-l">
        <div className="cv-ln cv-fade cd4">
          <div className="cv-cap">Inside</div>
          <span className="cv-big">Nose, face, skin</span>
          <p>I look at every concern myself.</p>
        </div>
        <div className="cv-ln cv-fade cd5">
          <div className="cv-cap">The promise</div>
          <p>Options explained in plain words. Nothing starts until you are ready.</p>
        </div>
      </div>
      <div className="cv-lines cv-r">
        <div className="cv-ln cv-fade cd4">
          <div className="cv-cap">Your doctor</div>
          <span className="cv-big">Dr. Saloni Sinha</span>
          <p>
            {site.doctor.qualifications.value}
          </p>
        </div>
        <div className="cv-ln cv-fade cd5">
          <div className="cv-cap">In practice</div>
          <p>
            {site.doctor.experience.value}
          </p>
        </div>
      </div>
      <div className="cv-foot">
        <h1>
          <span className="cv-mask">
            <span>Face and skin,</span>
          </span>
          <span className="cv-mask">
            <span style={{ transitionDelay: ".12s" }}>
              <span className="cv-serif">quietly</span> considered.
            </span>
          </span>
        </h1>
        <div className="cv-cta cv-fade cd6">
          <Link className="cv-pill cv-main" href={BOOK_HREF}>
            Book a consultation{" "}
            <span className="cv-ar">
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" />
              </svg>
            </span>
          </Link>
          <a className="cv-small" href={telHref(site.phone.value)} style={{ color: "inherit" }}>
            or call {site.phone.value}
          </a>
        </div>
      </div>
    </div>
  );
}
