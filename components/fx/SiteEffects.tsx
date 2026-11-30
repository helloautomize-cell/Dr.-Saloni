"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Global scroll and reveal effects, used across the site.
 * DOM-driven so page sections can stay server components:
 *  - .rv elements get .pre when below the fold, .in-view when revealed
 *  - #progress scaleX, #hdr .scrolled
 *  - [data-p] parallax (desktop only)
 *  - #toc scrollspy
 *  - #journey .sk stacking progress (--p), timelines (--tp)
 *  - .tilt bento hover tilt, [data-count] count-up
 * Everything no-ops under prefers-reduced-motion.
 */
export function SiteEffects() {
  const pathname = usePathname();
  useEffect(() => {
    // Inner pages get .pg-page: hides the topbar and slims the footer.
    document.body.classList.toggle("pg-page", pathname !== "/");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $$ = <T extends Element>(s: string, r: ParentNode = document) =>
      Array.from(r.querySelectorAll<T>(s));
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    /* ---------- reveals ---------- */
    let io: IntersectionObserver | null = null;
    if (!reduce && "IntersectionObserver" in window) {
      const vh = innerHeight;
      io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.remove("pre");
              e.target.classList.add("in-view");
              if (e.target.id === "journey" || e.target.id === "visits")
                (e.target as HTMLElement).style.setProperty("--vp", "1");
              io!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
      );
      $$<HTMLElement>(".rv,.imgreveal,.cell,.letter,.sig,.ticks,.fan,.c-hours,.wk").forEach(
        (el) => {
          const r = el.getBoundingClientRect();
          if (
            (el.classList.contains("rv") || el.classList.contains("imgreveal")) &&
            r.top > vh * 0.96
          )
            el.classList.add("pre");
          io!.observe(el);
        },
      );
    } else {
      $$<HTMLElement>(".cell,.letter,.ticks,.fan,.c-hours,.wk,.sig").forEach((e) =>
        e.classList.add("in-view"),
      );
      const v = document.getElementById("visits");
      if (v) v.style.setProperty("--vp", "1");
    }

    /* ---------- count-up ---------- */
    const counters = $$<HTMLElement>("[data-count]");
    let co: IntersectionObserver | null = null;
    if (counters.length && !reduce && "IntersectionObserver" in window) {
      co = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            const to = Number(el.dataset.count);
            const t0 = performance.now();
            (function f(t: number) {
              const p = clamp((t - t0) / 1400, 0, 1);
              el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(f);
            })(t0);
            co!.unobserve(el);
          });
        },
        { threshold: 0.6 },
      );
      counters.forEach((el) => {
        el.textContent = "0";
        co!.observe(el);
      });
    }

    /* ---------- scroll-linked effects ---------- */
    const prog = document.getElementById("progress");
    const hdr = document.getElementById("hdr");
    const par = $$<HTMLElement>("[data-p]");
    const journey = document.getElementById("journey");
    const sks = journey ? $$<HTMLElement>(".sk", journey) : [];
    const tls = $$<HTMLElement>(".dr-tl, .tl, .a2-tl");
    let ticking = false;
    function frame() {
      ticking = false;
      const sy = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = `scaleX(${max > 0 ? sy / max : 0})`;
      if (hdr) {
        hdr.classList.toggle("scrolled", sy > 8);
        const cvr = document.getElementById("cover");
        if (cvr) {
          hdr.classList.toggle("show", cvr.getBoundingClientRect().bottom < 70);
          if (!reduce) cvr.style.setProperty("--sy", String(Math.min(sy, 900)));
        } else {
          hdr.classList.add("show");
        }
      }
      if (!reduce && innerWidth > 760) {
        par.forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -300 || r.top > innerHeight + 300) return;
          const c = r.top + r.height / 2 - innerHeight / 2;
          el.style.setProperty("--py", `${(-c * parseFloat(el.dataset.p || "0")).toFixed(1)}px`);
        });
      }
      if (journey && sks.length) {
        const vh = innerHeight;
        sks.forEach((s, k) => {
          const n = sks[k + 1];
          const inn = s.firstElementChild as HTMLElement | null;
          if (!n || !inn) {
            inn?.style.setProperty("--p", "0");
            return;
          }
          const r = n.getBoundingClientRect().top;
          const st = parseFloat(getComputedStyle(s).top) || 0;
          inn.style.setProperty("--p", Math.max(0, Math.min(1, 1 - (r - st) / (vh * 0.75))).toFixed(3));
        });
      }
      tls.forEach((tl) => {
        const tr = tl.getBoundingClientRect();
        const isAbout = tl.classList.contains("a2-tl");
        const dots = isAbout ? $$<HTMLElement>(".pt-dot", tl) : [];
        const centers = dots.map((dot) => {
          const r = dot.getBoundingClientRect();
          return r.top + r.height / 2;
        });
        const trigger = innerHeight * 0.6;
        const tp = isAbout && centers.length > 1
          ? clamp((trigger - centers[0]) / (centers[centers.length - 1] - centers[0]), 0, 1)
          : clamp((trigger - tr.top) / tr.height, 0, 1);
        if (isAbout && !reduce && centers.length > 1) {
          tl.style.setProperty("--line-start", `${(centers[0] - tr.top).toFixed(1)}px`);
          tl.style.setProperty("--line-end", `${(tr.bottom - centers[centers.length - 1]).toFixed(1)}px`);
          tl.classList.add("timeline-animated");
        }
        tl.style.setProperty("--tp", tp.toFixed(3));
        $$<HTMLElement>("li", tl).forEach((li) => {
          if (isAbout && reduce) return;
          const r = li.getBoundingClientRect();
          const dot = isAbout ? li.querySelector<HTMLElement>(".pt-dot") : null;
          const marker = dot ? dot.getBoundingClientRect().top + dot.offsetHeight / 2 : r.top;
          li.classList.toggle("on", marker < trigger);
        });
      });
      const tocLinks = $$<HTMLAnchorElement>("#toc a");
      if (tocLinks.length) {
        let cur = 0;
        tocLinks.forEach((a, i) => {
          const t = document.querySelector(a.getAttribute("href") || "");
          if (t && t.getBoundingClientRect().top < innerHeight * 0.35) cur = i;
        });
        tocLinks.forEach((a, i) => a.classList.toggle("on", i === cur));
      }
    }
    function req() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(frame);
      }
    }
    addEventListener("scroll", req, { passive: true });
    addEventListener("resize", req);
    frame();

    /* ---------- tilt on bento ---------- */
    const tiltCleanup: (() => void)[] = [];
    if (!reduce && matchMedia("(hover:hover)").matches) {
      $$<HTMLElement>(".tilt").forEach((c) => {
        const move = (e: PointerEvent) => {
          const r = c.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          c.style.transition = "box-shadow .3s";
          c.style.transform = `perspective(900px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
        };
        const leave = () => {
          c.style.transition = "transform .6s cubic-bezier(.22,1,.36,1),box-shadow .3s";
          c.style.transform = "";
        };
        c.addEventListener("pointermove", move);
        c.addEventListener("pointerleave", leave);
        tiltCleanup.push(() => {
          c.removeEventListener("pointermove", move);
          c.removeEventListener("pointerleave", leave);
        });
      });
    }

    return () => {
      removeEventListener("scroll", req);
      removeEventListener("resize", req);
      io?.disconnect();
      co?.disconnect();
      tiltCleanup.forEach((f) => f());
    };
  }, [pathname]);
  return null;
}
