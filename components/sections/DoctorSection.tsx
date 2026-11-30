"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/art/sprite";
import { site } from "@/lib/site-config";

/**
 * Homepage "Meet your doctor" chapter: sticky portrait plate whose caption
 * swaps as credential chapters scroll past, plus --dy depth drift.
 */
export function DoctorSection() {
  const port = useRef<HTMLElement>(null);
  const plate = useRef<HTMLElement>(null);
  const cn = useRef<HTMLSpanElement>(null);
  const ct = useRef<HTMLElement>(null);

  useEffect(() => {
    const p = port.current;
    if (!p) return;
    let cur = "01";
    let o: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      o = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            const t = e.target as HTMLElement;
            const n = t.dataset.n;
            const c = t.dataset.c;
            if (!n || n === cur) return;
            cur = n;
            plate.current?.classList.add("sw");
            setTimeout(() => {
              if (cn.current) cn.current.textContent = n;
              if (ct.current) ct.current.textContent = c || "";
              plate.current?.classList.remove("sw");
            }, 300);
          });
        },
        { rootMargin: "-45% 0px -45% 0px" },
      );
      document.querySelectorAll(".dr-ch").forEach((c) => o!.observe(c));
    }
    // signature wipe: reveal when the note card is in view
    const sig = document.querySelector(".dr-sig");
    let sigIO: IntersectionObserver | null = null;
    if (sig && "IntersectionObserver" in window) {
      sigIO = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in-view");
              sigIO!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.6 },
      );
      sigIO.observe(sig);
    } else {
      sig?.classList.add("in-view");
    }
    let onScroll: (() => void) | null = null;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const sec = document.getElementById("doctor");
      onScroll = () => {
        if (!sec) return;
        const r = sec.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        p.style.setProperty(
          "--dy",
          Math.max(-200, Math.min(200, (r.top + r.height / 2 - innerHeight / 2) * 0.08)).toFixed(1),
        );
      };
      addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      o?.disconnect();
      if (onScroll) removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="doctor" className="dr" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <header className="dr-top">
          <div>
            <span className="eyebrow rv">Meet your doctor</span>
            <h2 className="dr-name rv">
              <span>Dr. Saloni</span> <span className="it">Sinha.</span>
            </h2>
          </div>
          <p className="dr-intro rv" style={{ ["--d" as string]: ".1s" }}>
            I am an ENT surgeon specialising in rhinoplasty and facial aesthetic surgery. I also treat
            skin and hair concerns, and I see every patient myself.
          </p>
        </header>

        <div className="dr-grid">
          <aside className="dr-side">
            <figure className="dr-port" id="docvis" ref={port}>
              <div className="dr-glow"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="dr-cut"
                src="/images/doctor/dr-saloni-cutout.webp"
                alt="Dr. Saloni Sinha in a white coat against a dark wine background"
              />
              <div className="dr-seal" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="dr-c"
                      d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"
                    />
                  </defs>
                  <text>
                    <textPath href="#dr-c">MBBS · MS (ENT) · RHINOPLASTY · FACIAL AESTHETIC SURGERY ·</textPath>
                  </text>
                </svg>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/brand/logo-mark.webp" alt="" width="84" height="84" />
              </div>
              <figcaption className="dr-plate" ref={plate}>
                <span className="dr-plate-n" id="dr-cn" ref={cn} hidden></span>
                <span>
                  <strong>Dr. Saloni Sinha</strong>
                  <em id="dr-ct" ref={ct}>
                    ENT and Facial Aesthetic Surgeon, Janakpuri
                  </em>
                </span>
              </figcaption>
            </figure>
          </aside>

          <div className="dr-main">
            <div className="dr-ch" data-n="01" data-c="ENT and Facial Aesthetic Surgeon, Janakpuri">
              <span className="dr-k rv">Credentials</span>
              <div className="dr-creds">
                <div className="rv">
                  <span className="dr-big">MBBS</span>
                  <span>
                    Bachelor of Medicine and Surgery
                  </span>
                </div>
                <div className="rv" style={{ ["--d" as string]: ".06s" }}>
                  <span className="dr-big">
                    MS <small>ENT</small>
                  </span>
                  <span>
                    Surgical training in the ear, nose, throat and face
                  </span>
                </div>
                <div className="rv" style={{ ["--d" as string]: ".12s" }}>
                  <span className="dr-big">Fellowships</span>
                  <span>
                    Rhinoplasty, and facial aesthetic surgery
                  </span>
                </div>
                <div className="rv" style={{ ["--d" as string]: ".18s" }}>
                  <span className="dr-big">
                    20<sup>+</sup>
                  </span>
                  <span>
                    years in medicine
                  </span>
                </div>
              </div>
              <dl className="dr-meta rv">
                <div>
                  <dt>Registration</dt>
                  <dd>
                    {site.doctor.registration.value}
                  </dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>
                    {site.doctor.languages.value.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="dr-ch" data-n="02" data-c="Her training">
              <span className="dr-k rv">Her path</span>
              <ol className="dr-tl" id="tl">
                <li>
                  <span className="yr">2005</span>
                  <div>
                    <strong>MBBS</strong>
                    <p>
                      Bharati Vidyapeeth University, Pune.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="yr">2012</span>
                  <div>
                    <strong>MS in ENT</strong>
                    <p>
                      Surgical training in the ear, nose, throat and face.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="yr">Fellowship</span>
                  <div>
                    <strong>Fellowship in Rhinoplasty</strong>
                    <p>
                      Surgical and functional reshaping of the nose.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="yr">Fellowship</span>
                  <div>
                    <strong>Fellowship in Facial Aesthetic Surgery</strong>
                    <p>
                      Face lift, eyelid, brow, lip, ear and chin surgery.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="yr">Today</span>
                  <div>
                    <strong>Aishanya Aesthetic Centre</strong>
                    <p>Her own practice in Janakpuri, open six days a week.</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="dr-ch" data-n="03" data-c="How I work">
              <span className="dr-k rv">How I work</span>
              <ul className="dr-how">
                <li className="rv">
                  <span className="n">i.</span>
                  <div>
                    <strong>Look before acting.</strong>
                    <p>The cause decides the plan, not the other way round.</p>
                  </div>
                </li>
                <li className="rv" style={{ ["--d" as string]: ".06s" }}>
                  <span className="n">ii.</span>
                  <div>
                    <strong>Say it plainly.</strong>
                    <p>Options, downtime and cost, in words you can repeat at home.</p>
                  </div>
                </li>
                <li className="rv" style={{ ["--d" as string]: ".12s" }}>
                  <span className="n">iii.</span>
                  <div>
                    <strong>Go at your pace.</strong>
                    <p>You can think it over. Nothing starts until you say yes.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="dr-ch" data-n="04" data-c="From Dr. Saloni">
              <span className="dr-k rv">From Dr. Saloni</span>
              <blockquote className="dr-note rv">
                <span className="dr-q" aria-hidden="true">
                  &ldquo;
                </span>
                <p>
                  When you walk in, I would like you to feel that you have time. Time to explain
                  what is bothering you, to ask the questions you have been saving, and to leave
                  knowing exactly what we will do and why.
                </p>
                <p>
                  That is the kind of clinic I wanted to build.
                  <span className="dr-qc" aria-hidden="true">
                    &rdquo;
                  </span>
                </p>
                <footer>
                  <span className="sig dr-sig" aria-hidden="true">
                    Saloni Sinha
                  </span>
                  <span>
                    <strong>Dr. Saloni Sinha</strong>Founder, Aishanya Aesthetic Centre
                  </span>
                </footer>
              </blockquote>
              <Link className="book dr-book rv" href="/visit/#book">
                <span className="ic">
                  <Icon id="i-cal" />
                </span>
                <span className="lb">Book a consultation with Dr. Saloni</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
