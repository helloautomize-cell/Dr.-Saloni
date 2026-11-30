"use client";

import { useEffect, useRef } from "react";
import { SkinArt } from "@/components/art/skin-art";

const NAMES = ["Listening", "Looking closely", "Planning together"];
const STEPS = [
  {
    n: "01",
    h: (
      <>
        I <span className="it">listen</span> first.
      </>
    ),
    p: "How long has it been there? What have you tried? What worries you most? Your answers shape everything that follows.",
  },
  {
    n: "02",
    h: (
      <>
        I look <span className="it">closely.</span>
      </>
    ),
    p: "Your skin, hair or the area that bothers you, examined properly in good light, layer by layer. Without hurry, and without a script.",
  },
  {
    n: "03",
    h: (
      <>
        You plan <span className="it">together.</span>
      </>
    ),
    p: "The likely cause first. Then your options in plain words, what each involves, and how long it usually takes. You decide at your own pace.",
  },
];

const BUBBLES: { who: "doc" | "you"; at: number; text: string }[] = [
  { who: "doc", at: 0.04, text: "How long has it been there?" },
  { who: "you", at: 0.34, text: "A few months. It gets darker in summer." },
  { who: "doc", at: 0.64, text: "And what have you tried so far?" },
];

const CHIPS = [
  { c: "c1", x: "20%", y: "17.5%", n: "1", t: "The cause", s: "Why it is happening" },
  { c: "c2", x: "51.8%", y: "26.5%", n: "2", t: "Your options", s: "What could help" },
  { c: "c3", x: "78%", y: "17.5%", n: "3", t: "The timeline", s: "How long it takes" },
];

const READ_LABELS = (x: number) =>
  x < 165
    ? "Surface: texture and pores"
    : x < 240
      ? "Pigment: deeper than it looks"
      : x < 300
        ? "Pores and sweat glands"
        : x < 370
          ? "Uneven tone"
          : "Hair follicle and roots";

/** Homepage chapter 1: pinned, scroll-scrubbed skin consultation story. */
export function StoryScrolly() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tr = track.current;
    const st = stage.current;
    if (!tr || !st) return;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = Array.from(tr.querySelectorAll<HTMLElement>(".st-step"));
    const segs = Array.from(tr.querySelectorAll<HTMLElement>(".st-seg"));
    const bubbles = Array.from(st.querySelectorAll<HTMLElement>(".st-b"));
    const rows = Array.from(st.querySelectorAll<HTMLElement>(".st-plan li"));
    const tag = st.querySelector<HTMLElement>("#st-tag");
    const lcc = st.querySelector<SVGCircleElement>("#st-lcc");
    const ring = st.querySelector<SVGGElement>("#st-ring");
    const zoom = st.querySelector<SVGUseElement>("#st-zoom");
    const pig = st.querySelector<SVGGElement>("#st-pig");
    const read = st.querySelector<HTMLElement>("#st-read");
    const readT = st.querySelector<HTMLElement>("#st-read-t");
    let cur = 0;
    let lx = 120;
    let target = 120;
    let running = false;
    let last = "";
    const cl = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    function setStep(s: number) {
      if (s === cur) return;
      steps.forEach((el, i) => {
        const on = i === s - 1;
        if (el.classList.contains("on") && !on) {
          el.classList.add("out");
          setTimeout(() => el.classList.remove("out"), 450);
        }
        el.classList.toggle("on", on);
      });
      st!.dataset.s = String(s);
      if (tag) tag.textContent = NAMES[s - 1];
      cur = s;
    }
    function placeLens(x: number) {
      lcc?.setAttribute("cx", String(x));
      ring?.setAttribute("transform", `translate(${x - 190} 0)`);
      zoom?.setAttribute(
        "transform",
        `translate(${x} 300) scale(2.1) translate(${-x} -300)`,
      );
      if (read) {
        read.style.left = `${(x / 560) * 100}%`;
        read.style.top = `${((300 - 92) / 640) * 100}%`;
      }
      const t = READ_LABELS(x);
      if (t !== last) {
        if (readT) readT.textContent = t;
        last = t;
      }
      pig?.classList.toggle("on", Math.abs(x - 192) < 70);
    }
    function tick() {
      lx += (target - lx) * (rm ? 1 : 0.14);
      placeLens(lx);
      if (Math.abs(target - lx) > 0.3) requestAnimationFrame(tick);
      else running = false;
    }
    function update() {
      const r = tr!.getBoundingClientRect();
      const h = tr!.offsetHeight - innerHeight;
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = cl(-r.top / h);
      const s = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
      const t = cl((p - (s - 1) / 3) * 3);
      setStep(s);
      segs.forEach((sg, i) => {
        const f = cl(p * 3 - i);
        sg.querySelector("b")!.style.setProperty("--f", f.toFixed(3));
        sg.classList.toggle("on", i === s - 1);
      });
      bubbles.forEach((b) => b.classList.toggle("in", s === 1 && t >= Number(b.dataset.at)));
      const tt = s === 2 ? ease(cl((t - 0.08) / 0.84)) : s < 2 ? 0 : 1;
      target = 110 + (470 - 110) * tt;
      if (!running) {
        running = true;
        requestAnimationFrame(tick);
      }
      st!.classList.toggle("on-c1", s === 3 && t > 0.06);
      st!.classList.toggle("on-c2", s === 3 && t > 0.28);
      st!.classList.toggle("on-c3", s === 3 && t > 0.5);
      rows.forEach((li) => li.classList.toggle("in", s === 3 && t >= Number(li.dataset.at)));
    }
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
    placeLens(lx);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <section id="story" className="st" aria-labelledby="st-h">
      <div className="wrap st-head-m rv">
        <span className="eyebrow">Your first minutes</span>
        <h2 className="h2" style={{ marginTop: 18 }}>
          Every skin has a <span className="it">story.</span>
        </h2>
        <p className="lede" style={{ marginTop: 16 }}>
          Before any treatment, I read yours. Here is how a first consultation unfolds.
        </p>
      </div>
      <div className="st-track" id="st-track" ref={track}>
        <div className="st-pin">
          <div className="wrap st-grid">
            <div className="st-left">
              <div className="st-head">
                <span className="eyebrow">Your first minutes</span>
                <h2 className="h2" id="st-h">
                  Every skin has a <span className="it">story.</span>
                </h2>
                <p className="st-lede">
                  Before any treatment, I read yours. Scroll to see how a first
                  consultation unfolds.
                </p>
              </div>
              <div className="st-steps" aria-live="polite">
                {STEPS.map((s, i) => (
                  <article className={`st-step${i === 0 ? " on" : ""}`} data-i={i + 1} key={i}>
                    <div className="st-n">
                      <span>{s.n}</span>
                      <small>of 03</small>
                    </div>
                    <h3>{s.h}</h3>
                    <p>{s.p}</p>
                  </article>
                ))}
              </div>
              <div className="st-rail" role="list">
                {["Listen", "Look", "Plan"].map((l) => (
                  <div className="st-seg" role="listitem" key={l}>
                    <span>{l}</span>
                    <i>
                      <b></b>
                    </i>
                  </div>
                ))}
              </div>
            </div>
            <div className="st-stage" id="st-stage" data-s="1" ref={stage}>
              <div className="st-tag">
                <span className="st-dot"></span>
                <span id="st-tag">Listening</span>
              </div>
              <div className="st-art">
                <SkinArt />
              </div>
              <div className="st-chat">
                {BUBBLES.map((b, i) => (
                  <div className={`st-b ${b.who}`} data-at={b.at} key={i}>
                    {b.who === "doc" ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src="/images/doctor/dr-saloni-hero.webp" alt="" />
                    ) : null}
                    <span>{b.text}</span>
                  </div>
                ))}
              </div>
              <div className="st-read" id="st-read">
                <span id="st-read-t">Surface: texture and pores</span>
              </div>
              {CHIPS.map((c) => (
                <div className={`st-chip ${c.c}`} style={{ left: c.x, top: c.y }} key={c.c}>
                  <b>{c.n}</b>
                  <span>
                    <strong>{c.t}</strong>
                    {c.s}
                  </span>
                </div>
              ))}
              <div className="st-plan">
                <div className="st-plan-h">
                  <span className="cap-s">Your plan</span>
                  <span className="it">in plain words</span>
                </div>
                <ul>
                  <li data-at=".3">
                    <i></i>Cause explained
                  </li>
                  <li data-at=".55">
                    <i></i>Options compared
                  </li>
                  <li data-at=".8">
                    <i></i>Your pace agreed
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
